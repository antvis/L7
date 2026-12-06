const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/webgl-device-DtNU-BVe.js","assets/styles-jn6Q3y0C.js","assets/header-Bio5R7gp.js","assets/styles-Cr-GQIpW.css","assets/geotiff-1u3BxcAy.js","assets/dist-B_SjKkvJ.js","assets/text-iterators-dJjLYSHk.js","assets/dist-Dkf42RRm.js","assets/convert-mesh-to-table-BcGA08Xj.js","assets/dist-CaIc_ZH8.js"])))=>i.map(i=>d[i]);
import{_ as Cr}from"./styles-jn6Q3y0C.js";const zc=[[121.47,31.23],[139.69,35.69],[103.82,1.35],[151.21,-33.87],[55.27,25.2],[-.13,51.51],[13.4,52.52],[28.05,-26.2],[-74.01,40.71],[-122.42,37.77],[-46.63,-23.55],[-99.13,19.43],[77.21,28.61],[106.85,-6.21],[-58.38,-34.6],[31.24,30.04]],o_=[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,12],[2,3],[2,7],[2,13],[4,7],[4,15],[5,8],[5,10],[5,15],[8,9],[8,10],[8,11],[9,11],[10,14],[11,14]],a_={EPSILON:1e-12,debug:!1,precision:4,printTypes:!1,printDegrees:!1,printRowMajor:!0,_cartographicRadians:!1};globalThis.mathgl=globalThis.mathgl||{config:{...a_}};const Pt=globalThis.mathgl.config;function c_(t,{precision:e=Pt.precision}={}){return t=l_(t),`${parseFloat(t.toPrecision(e))}`}function xo(t){return Array.isArray(t)||ArrayBuffer.isView(t)&&!(t instanceof DataView)}function dm(t,e,n){const r=Pt.EPSILON;try{if(t===e)return!0;if(xo(t)&&xo(e)){if(t.length!==e.length)return!1;for(let i=0;i<t.length;++i)if(!dm(t[i],e[i]))return!1;return!0}return t&&t.equals?t.equals(e):e&&e.equals?e.equals(t):typeof t=="number"&&typeof e=="number"?Math.abs(t-e)<=Pt.EPSILON*Math.max(1,Math.abs(t),Math.abs(e)):!1}finally{Pt.EPSILON=r}}function l_(t){return Math.round(t/Pt.EPSILON)*Pt.EPSILON}let Xl=class extends Array{clone(){return new this.constructor().copy(this)}fromArray(e,n=0){for(let r=0;r<this.ELEMENTS;++r)this[r]=e[r+n];return this.check()}toArray(e=[],n=0){for(let r=0;r<this.ELEMENTS;++r)e[n+r]=this[r];return e}toObject(e){return e}from(e){return Array.isArray(e)?this.copy(e):this.fromObject(e)}to(e){return e===this?this:xo(e)?this.toArray(e):this.toObject(e)}toTarget(e){return e?this.to(e):this}toString(){return this.formatString(Pt)}formatString(e){let n="";for(let r=0;r<this.ELEMENTS;++r)n+=(r>0?", ":"")+c_(this[r],e);return`${e.printTypes?this.constructor.name:""}[${n}]`}equals(e){if(!e||this.length!==e.length)return!1;for(let n=0;n<this.ELEMENTS;++n)if(!dm(this[n],e[n]))return!1;return!0}exactEquals(e){if(!e||this.length!==e.length)return!1;for(let n=0;n<this.ELEMENTS;++n)if(this[n]!==e[n])return!1;return!0}negate(){for(let e=0;e<this.ELEMENTS;++e)this[e]=-this[e];return this.check()}lerp(e,n,r){if(r===void 0)return this.lerp(this,e,n);for(let i=0;i<this.ELEMENTS;++i){const s=e[i],o=typeof n=="number"?n:n[i];this[i]=s+r*(o-s)}return this.check()}min(e){for(let n=0;n<this.ELEMENTS;++n)this[n]=Math.min(e[n],this[n]);return this.check()}max(e){for(let n=0;n<this.ELEMENTS;++n)this[n]=Math.max(e[n],this[n]);return this.check()}clamp(e,n){for(let r=0;r<this.ELEMENTS;++r)this[r]=Math.min(Math.max(this[r],e[r]),n[r]);return this.check()}add(...e){for(const n of e)for(let r=0;r<this.ELEMENTS;++r)this[r]+=n[r];return this.check()}subtract(...e){for(const n of e)for(let r=0;r<this.ELEMENTS;++r)this[r]-=n[r];return this.check()}scale(e){if(typeof e=="number")for(let n=0;n<this.ELEMENTS;++n)this[n]*=e;else for(let n=0;n<this.ELEMENTS&&n<e.length;++n)this[n]*=e[n];return this.check()}multiplyByScalar(e){for(let n=0;n<this.ELEMENTS;++n)this[n]*=e;return this.check()}check(){if(Pt.debug&&!this.validate())throw new Error(`math.gl: ${this.constructor.name} some fields set to invalid numbers'`);return this}validate(){let e=this.length===this.ELEMENTS;for(let n=0;n<this.ELEMENTS;++n)e=e&&Number.isFinite(this[n]);return e}};function u_(t,e){if(t.length!==e)return!1;for(let n=0;n<t.length;++n)if(!Number.isFinite(t[n]))return!1;return!0}function tt(t){if(!Number.isFinite(t))throw new Error(`Invalid number ${JSON.stringify(t)}`);return t}function fo(t,e,n=""){if(Pt.debug&&!u_(t,e))throw new Error(`math.gl: ${n} some fields set to invalid numbers'`);return t}let pm=class extends Xl{toString(){let e="[";if(Pt.printRowMajor){e+="row-major:";for(let n=0;n<this.RANK;++n)for(let r=0;r<this.RANK;++r)e+=` ${this[r*this.RANK+n]}`}else{e+="column-major:";for(let n=0;n<this.ELEMENTS;++n)e+=` ${this[n]}`}return e+="]",e}getElementIndex(e,n){return n*this.RANK+e}getElement(e,n){return this[n*this.RANK+e]}setElement(e,n,r){return this[n*this.RANK+e]=tt(r),this}getColumn(e,n=new Array(this.RANK).fill(-0)){const r=e*this.RANK;for(let i=0;i<this.RANK;++i)n[i]=this[r+i];return n}setColumn(e,n){const r=e*this.RANK;for(let i=0;i<this.RANK;++i)this[r+i]=n[i];return this}};function qf(t,e){if(!t)throw new Error(`math.gl assertion ${e}`)}let f_=class extends Xl{get x(){return this[0]}set x(e){this[0]=tt(e)}get y(){return this[1]}set y(e){this[1]=tt(e)}len(){return Math.sqrt(this.lengthSquared())}magnitude(){return this.len()}lengthSquared(){let e=0;for(let n=0;n<this.ELEMENTS;++n)e+=this[n]*this[n];return e}magnitudeSquared(){return this.lengthSquared()}distance(e){return Math.sqrt(this.distanceSquared(e))}distanceSquared(e){let n=0;for(let r=0;r<this.ELEMENTS;++r){const i=this[r]-e[r];n+=i*i}return tt(n)}dot(e){let n=0;for(let r=0;r<this.ELEMENTS;++r)n+=this[r]*e[r];return tt(n)}normalize(){const e=this.magnitude();if(e!==0)for(let n=0;n<this.ELEMENTS;++n)this[n]/=e;return this.check()}multiply(...e){for(const n of e)for(let r=0;r<this.ELEMENTS;++r)this[r]*=n[r];return this.check()}divide(...e){for(const n of e)for(let r=0;r<this.ELEMENTS;++r)this[r]/=n[r];return this.check()}lengthSq(){return this.lengthSquared()}distanceTo(e){return this.distance(e)}distanceToSquared(e){return this.distanceSquared(e)}getComponent(e){return qf(e>=0&&e<this.ELEMENTS,"index is out of range"),tt(this[e])}setComponent(e,n){return qf(e>=0&&e<this.ELEMENTS,"index is out of range"),this[e]=n,this.check()}addVectors(e,n){return this.copy(e).add(n)}subVectors(e,n){return this.copy(e).subtract(n)}multiplyVectors(e,n){return this.copy(e).multiply(n)}addScaledVector(e,n){for(let r=0;r<this.ELEMENTS;++r)this[r]+=e[r]*n;return this.check()}};const De=1e-6;let Hc=typeof Float32Array<"u"?Float32Array:Array;function Xf(t,e,n){return t[0]=e[0]+n[0],t[1]=e[1]+n[1],t}function h_(t,e){return t[0]=-e[0],t[1]=-e[1],t}function mm(t,e,n,r){const i=e[0],s=e[1];return t[0]=i+r*(n[0]-i),t[1]=s+r*(n[1]-s),t}function d_(t,e,n){const r=e[0],i=e[1];return t[0]=n[0]*r+n[3]*i+n[6],t[1]=n[1]*r+n[4]*i+n[7],t}function p_(t,e,n){const r=e[0],i=e[1];return t[0]=n[0]*r+n[4]*i+n[12],t[1]=n[1]*r+n[5]*i+n[13],t}function m_(t,e,n){const r=e[0],i=e[1],s=n[3]*r+n[7]*i||1;return t[0]=(n[0]*r+n[4]*i)/s,t[1]=(n[1]*r+n[5]*i)/s,t}function gm(t,e,n){const r=e[0],i=e[1],s=e[2],o=n[3]*r+n[7]*i+n[11]*s||1;return t[0]=(n[0]*r+n[4]*i+n[8]*s)/o,t[1]=(n[1]*r+n[5]*i+n[9]*s)/o,t[2]=(n[2]*r+n[6]*i+n[10]*s)/o,t}function g_(t,e,n){const r=e[0],i=e[1];return t[0]=n[0]*r+n[2]*i,t[1]=n[1]*r+n[3]*i,t[2]=e[2],t}function b_(t,e,n){const r=e[0],i=e[1],s=e[2];return t[0]=n[0]*r+n[3]*i+n[6]*s,t[1]=n[1]*r+n[4]*i+n[7]*s,t[2]=n[2]*r+n[5]*i+n[8]*s,t[3]=e[3],t}function y_(){const t=new Hc(3);return Hc!==Float32Array&&(t[0]=0,t[1]=0,t[2]=0),t}function v_(t){const e=t[0],n=t[1],r=t[2];return Math.sqrt(e*e+n*n+r*r)}function Yf(t,e,n){const r=new Hc(3);return r[0]=t,r[1]=e,r[2]=n,r}function __(t,e,n){return t[0]=e[0]+n[0],t[1]=e[1]+n[1],t[2]=e[2]+n[2],t}function x_(t,e,n){return t[0]=e[0]*n[0],t[1]=e[1]*n[1],t[2]=e[2]*n[2],t}function w_(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t}function S_(t,e){const n=e[0],r=e[1],i=e[2];let s=n*n+r*r+i*i;return s>0&&(s=1/Math.sqrt(s)),t[0]=e[0]*s,t[1]=e[1]*s,t[2]=e[2]*s,t}function bm(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function ho(t,e,n){const r=e[0],i=e[1],s=e[2],o=n[0],a=n[1],c=n[2];return t[0]=i*c-s*a,t[1]=s*o-r*c,t[2]=r*a-i*o,t}function ym(t,e,n){const r=e[0],i=e[1],s=e[2];let o=n[3]*r+n[7]*i+n[11]*s+n[15];return o=o||1,t[0]=(n[0]*r+n[4]*i+n[8]*s+n[12])/o,t[1]=(n[1]*r+n[5]*i+n[9]*s+n[13])/o,t[2]=(n[2]*r+n[6]*i+n[10]*s+n[14])/o,t}function vm(t,e,n){const r=e[0],i=e[1],s=e[2];return t[0]=r*n[0]+i*n[3]+s*n[6],t[1]=r*n[1]+i*n[4]+s*n[7],t[2]=r*n[2]+i*n[5]+s*n[8],t}function A_(t,e,n){const r=n[0],i=n[1],s=n[2],o=n[3],a=e[0],c=e[1],l=e[2];let u=i*l-s*c,f=s*a-r*l,h=r*c-i*a,d=i*h-s*f,p=s*u-r*h,m=r*f-i*u;const g=o*2;return u*=g,f*=g,h*=g,d*=2,p*=2,m*=2,t[0]=a+u+d,t[1]=c+f+p,t[2]=l+h+m,t}function T_(t,e,n,r){const i=[],s=[];return i[0]=e[0]-n[0],i[1]=e[1]-n[1],i[2]=e[2]-n[2],s[0]=i[0],s[1]=i[1]*Math.cos(r)-i[2]*Math.sin(r),s[2]=i[1]*Math.sin(r)+i[2]*Math.cos(r),t[0]=s[0]+n[0],t[1]=s[1]+n[1],t[2]=s[2]+n[2],t}function M_(t,e,n,r){const i=[],s=[];return i[0]=e[0]-n[0],i[1]=e[1]-n[1],i[2]=e[2]-n[2],s[0]=i[2]*Math.sin(r)+i[0]*Math.cos(r),s[1]=i[1],s[2]=i[2]*Math.cos(r)-i[0]*Math.sin(r),t[0]=s[0]+n[0],t[1]=s[1]+n[1],t[2]=s[2]+n[2],t}function E_(t,e,n,r){const i=[],s=[];return i[0]=e[0]-n[0],i[1]=e[1]-n[1],i[2]=e[2]-n[2],s[0]=i[0]*Math.cos(r)-i[1]*Math.sin(r),s[1]=i[0]*Math.sin(r)+i[1]*Math.cos(r),s[2]=i[2],t[0]=s[0]+n[0],t[1]=s[1]+n[1],t[2]=s[2]+n[2],t}function I_(t,e){const n=t[0],r=t[1],i=t[2],s=e[0],o=e[1],a=e[2],c=Math.sqrt((n*n+r*r+i*i)*(s*s+o*o+a*a)),l=c&&bm(t,e)/c;return Math.acos(Math.min(Math.max(l,-1),1))}const C_=x_,L_=v_,za=[0,0,0];let Cs,_e=class _m extends f_{static get ZERO(){return Cs||(Cs=new _m(0,0,0),Object.freeze(Cs)),Cs}constructor(e=0,n=0,r=0){super(-0,-0,-0),arguments.length===1&&xo(e)?this.copy(e):(Pt.debug&&(tt(e),tt(n),tt(r)),this[0]=e,this[1]=n,this[2]=r)}set(e,n,r){return this[0]=e,this[1]=n,this[2]=r,this.check()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this.check()}fromObject(e){return Pt.debug&&(tt(e.x),tt(e.y),tt(e.z)),this[0]=e.x,this[1]=e.y,this[2]=e.z,this.check()}toObject(e){return e.x=this[0],e.y=this[1],e.z=this[2],e}get ELEMENTS(){return 3}get z(){return this[2]}set z(e){this[2]=tt(e)}angle(e){return I_(this,e)}cross(e){return ho(this,this,e),this.check()}rotateX({radians:e,origin:n=za}){return T_(this,this,n,e),this.check()}rotateY({radians:e,origin:n=za}){return M_(this,this,n,e),this.check()}rotateZ({radians:e,origin:n=za}){return E_(this,this,n,e),this.check()}transform(e){return this.transformAsPoint(e)}transformAsPoint(e){return ym(this,this,e),this.check()}transformAsVector(e){return gm(this,this,e),this.check()}transformByMatrix3(e){return vm(this,this,e),this.check()}transformByMatrix2(e){return g_(this,this,e),this.check()}transformByQuaternion(e){return A_(this,this,e),this.check()}};function R_(t,e){if(t===e){const n=e[1],r=e[2],i=e[5];t[1]=e[3],t[2]=e[6],t[3]=n,t[5]=e[7],t[6]=r,t[7]=i}else t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8];return t}function N_(t,e){const n=e[0],r=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=-u*s+a*c,d=l*s-o*c;let p=n*f+r*h+i*d;return p?(p=1/p,t[0]=f*p,t[1]=(-u*r+i*l)*p,t[2]=(a*r-i*o)*p,t[3]=h*p,t[4]=(u*n-i*c)*p,t[5]=(-a*n+i*s)*p,t[6]=d*p,t[7]=(-l*n+r*c)*p,t[8]=(o*n-r*s)*p,t):null}function P_(t){const e=t[0],n=t[1],r=t[2],i=t[3],s=t[4],o=t[5],a=t[6],c=t[7],l=t[8];return e*(l*s-o*c)+n*(-l*i+o*a)+r*(c*i-s*a)}function Jf(t,e,n){const r=e[0],i=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=n[0],d=n[1],p=n[2],m=n[3],g=n[4],v=n[5],y=n[6],b=n[7],_=n[8];return t[0]=h*r+d*o+p*l,t[1]=h*i+d*a+p*u,t[2]=h*s+d*c+p*f,t[3]=m*r+g*o+v*l,t[4]=m*i+g*a+v*u,t[5]=m*s+g*c+v*f,t[6]=y*r+b*o+_*l,t[7]=y*i+b*a+_*u,t[8]=y*s+b*c+_*f,t}function B_(t,e,n){const r=e[0],i=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=n[0],d=n[1];return t[0]=r,t[1]=i,t[2]=s,t[3]=o,t[4]=a,t[5]=c,t[6]=h*r+d*o+l,t[7]=h*i+d*a+u,t[8]=h*s+d*c+f,t}function O_(t,e,n){const r=e[0],i=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=Math.sin(n),d=Math.cos(n);return t[0]=d*r+h*o,t[1]=d*i+h*a,t[2]=d*s+h*c,t[3]=d*o-h*r,t[4]=d*a-h*i,t[5]=d*c-h*s,t[6]=l,t[7]=u,t[8]=f,t}function Zf(t,e,n){const r=n[0],i=n[1];return t[0]=r*e[0],t[1]=r*e[1],t[2]=r*e[2],t[3]=i*e[3],t[4]=i*e[4],t[5]=i*e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function F_(t,e){const n=e[0],r=e[1],i=e[2],s=e[3],o=n+n,a=r+r,c=i+i,l=n*o,u=r*o,f=r*a,h=i*o,d=i*a,p=i*c,m=s*o,g=s*a,v=s*c;return t[0]=1-f-p,t[3]=u-v,t[6]=h+g,t[1]=u+v,t[4]=1-l-p,t[7]=d-m,t[2]=h-g,t[5]=d+m,t[8]=1-l-f,t}const D_=Object.freeze([1,0,0,0,1,0,0,0,1]);let Yt=class extends pm{static get IDENTITY(){return k_()}static get ZERO(){return U_()}get ELEMENTS(){return 9}get RANK(){return 3}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this.check()}identity(){return this.copy(D_)}fromObject(e){return this.check()}fromQuaternion(e){return F_(this,e),this.check()}fromMatrix4(e){return this.set(e[0],e[1],e[2],e[4],e[5],e[6],e[8],e[9],e[10])}set(e,n,r,i,s,o,a,c,l){return this[0]=e,this[1]=n,this[2]=r,this[3]=i,this[4]=s,this[5]=o,this[6]=a,this[7]=c,this[8]=l,this.check()}setRowMajor(e,n,r,i,s,o,a,c,l){return this[0]=e,this[1]=i,this[2]=a,this[3]=n,this[4]=s,this[5]=c,this[6]=r,this[7]=o,this[8]=l,this.check()}determinant(){return P_(this)}transpose(){return R_(this,this),this.check()}invert(){return N_(this,this),this.check()}multiplyLeft(e){return Jf(this,e,this),this.check()}multiplyRight(e){return Jf(this,this,e),this.check()}rotate(e){return O_(this,this,e),this.check()}scale(e){return Array.isArray(e)?Zf(this,this,e):Zf(this,this,[e,e]),this.check()}translate(e){return B_(this,this,e),this.check()}transform(e,n){let r;switch(e.length){case 2:r=d_(n||[-0,-0],e,this);break;case 3:r=vm(n||[-0,-0,-0],e,this);break;case 4:r=b_(n||[-0,-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return fo(r,e.length),r}},Ls,Rs=null;function U_(){return Ls||(Ls=new Yt([0,0,0,0,0,0,0,0,0]),Object.freeze(Ls)),Ls}function k_(){return Rs||(Rs=new Yt,Object.freeze(Rs)),Rs}function V_(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function j_(t,e){if(t===e){const n=e[1],r=e[2],i=e[3],s=e[6],o=e[7],a=e[11];t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=n,t[6]=e[9],t[7]=e[13],t[8]=r,t[9]=s,t[11]=e[14],t[12]=i,t[13]=o,t[14]=a}else t[0]=e[0],t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=e[1],t[5]=e[5],t[6]=e[9],t[7]=e[13],t[8]=e[2],t[9]=e[6],t[10]=e[10],t[11]=e[14],t[12]=e[3],t[13]=e[7],t[14]=e[11],t[15]=e[15];return t}function xm(t,e){const n=e[0],r=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],m=e[13],g=e[14],v=e[15],y=n*a-r*o,b=n*c-i*o,_=n*l-s*o,x=r*c-i*a,S=r*l-s*a,I=i*l-s*c,L=u*m-f*p,N=u*g-h*p,P=u*v-d*p,U=f*g-h*m,F=f*v-d*m,G=h*v-d*g;let k=y*G-b*F+_*U+x*P-S*N+I*L;return k?(k=1/k,t[0]=(a*G-c*F+l*U)*k,t[1]=(i*F-r*G-s*U)*k,t[2]=(m*I-g*S+v*x)*k,t[3]=(h*S-f*I-d*x)*k,t[4]=(c*P-o*G-l*N)*k,t[5]=(n*G-i*P+s*N)*k,t[6]=(g*_-p*I-v*b)*k,t[7]=(u*I-h*_+d*b)*k,t[8]=(o*F-a*P+l*L)*k,t[9]=(r*P-n*F-s*L)*k,t[10]=(p*S-m*_+v*y)*k,t[11]=(f*_-u*S-d*y)*k,t[12]=(a*N-o*U-c*L)*k,t[13]=(n*U-r*N+i*L)*k,t[14]=(m*b-p*x-g*y)*k,t[15]=(u*x-f*b+h*y)*k,t):null}function G_(t){const e=t[0],n=t[1],r=t[2],i=t[3],s=t[4],o=t[5],a=t[6],c=t[7],l=t[8],u=t[9],f=t[10],h=t[11],d=t[12],p=t[13],m=t[14],g=t[15],v=e*o-n*s,y=e*a-r*s,b=n*a-r*o,_=l*p-u*d,x=l*m-f*d,S=u*m-f*p,I=e*S-n*x+r*_,L=s*S-o*x+a*_,N=l*b-u*y+f*v,P=d*b-p*y+m*v;return c*I-i*L+g*N-h*P}function Li(t,e,n){const r=e[0],i=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=e[9],d=e[10],p=e[11],m=e[12],g=e[13],v=e[14],y=e[15];let b=n[0],_=n[1],x=n[2],S=n[3];return t[0]=b*r+_*a+x*f+S*m,t[1]=b*i+_*c+x*h+S*g,t[2]=b*s+_*l+x*d+S*v,t[3]=b*o+_*u+x*p+S*y,b=n[4],_=n[5],x=n[6],S=n[7],t[4]=b*r+_*a+x*f+S*m,t[5]=b*i+_*c+x*h+S*g,t[6]=b*s+_*l+x*d+S*v,t[7]=b*o+_*u+x*p+S*y,b=n[8],_=n[9],x=n[10],S=n[11],t[8]=b*r+_*a+x*f+S*m,t[9]=b*i+_*c+x*h+S*g,t[10]=b*s+_*l+x*d+S*v,t[11]=b*o+_*u+x*p+S*y,b=n[12],_=n[13],x=n[14],S=n[15],t[12]=b*r+_*a+x*f+S*m,t[13]=b*i+_*c+x*h+S*g,t[14]=b*s+_*l+x*d+S*v,t[15]=b*o+_*u+x*p+S*y,t}function wo(t,e,n){const r=n[0],i=n[1],s=n[2];let o,a,c,l,u,f,h,d,p,m,g,v;return e===t?(t[12]=e[0]*r+e[4]*i+e[8]*s+e[12],t[13]=e[1]*r+e[5]*i+e[9]*s+e[13],t[14]=e[2]*r+e[6]*i+e[10]*s+e[14],t[15]=e[3]*r+e[7]*i+e[11]*s+e[15]):(o=e[0],a=e[1],c=e[2],l=e[3],u=e[4],f=e[5],h=e[6],d=e[7],p=e[8],m=e[9],g=e[10],v=e[11],t[0]=o,t[1]=a,t[2]=c,t[3]=l,t[4]=u,t[5]=f,t[6]=h,t[7]=d,t[8]=p,t[9]=m,t[10]=g,t[11]=v,t[12]=o*r+u*i+p*s+e[12],t[13]=a*r+f*i+m*s+e[13],t[14]=c*r+h*i+g*s+e[14],t[15]=l*r+d*i+v*s+e[15]),t}function Yl(t,e,n){const r=n[0],i=n[1],s=n[2];return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t[4]=e[4]*i,t[5]=e[5]*i,t[6]=e[6]*i,t[7]=e[7]*i,t[8]=e[8]*s,t[9]=e[9]*s,t[10]=e[10]*s,t[11]=e[11]*s,t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}function $_(t,e,n,r){let i=r[0],s=r[1],o=r[2],a=Math.sqrt(i*i+s*s+o*o),c,l,u,f,h,d,p,m,g,v,y,b,_,x,S,I,L,N,P,U,F,G,k,T;return a<De?null:(a=1/a,i*=a,s*=a,o*=a,l=Math.sin(n),c=Math.cos(n),u=1-c,f=e[0],h=e[1],d=e[2],p=e[3],m=e[4],g=e[5],v=e[6],y=e[7],b=e[8],_=e[9],x=e[10],S=e[11],I=i*i*u+c,L=s*i*u+o*l,N=o*i*u-s*l,P=i*s*u-o*l,U=s*s*u+c,F=o*s*u+i*l,G=i*o*u+s*l,k=s*o*u-i*l,T=o*o*u+c,t[0]=f*I+m*L+b*N,t[1]=h*I+g*L+_*N,t[2]=d*I+v*L+x*N,t[3]=p*I+y*L+S*N,t[4]=f*P+m*U+b*F,t[5]=h*P+g*U+_*F,t[6]=d*P+v*U+x*F,t[7]=p*P+y*U+S*F,t[8]=f*G+m*k+b*T,t[9]=h*G+g*k+_*T,t[10]=d*G+v*k+x*T,t[11]=p*G+y*k+S*T,e!==t&&(t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t)}function wm(t,e,n){const r=Math.sin(n),i=Math.cos(n),s=e[4],o=e[5],a=e[6],c=e[7],l=e[8],u=e[9],f=e[10],h=e[11];return e!==t&&(t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[4]=s*i+l*r,t[5]=o*i+u*r,t[6]=a*i+f*r,t[7]=c*i+h*r,t[8]=l*i-s*r,t[9]=u*i-o*r,t[10]=f*i-a*r,t[11]=h*i-c*r,t}function z_(t,e,n){const r=Math.sin(n),i=Math.cos(n),s=e[0],o=e[1],a=e[2],c=e[3],l=e[8],u=e[9],f=e[10],h=e[11];return e!==t&&(t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*i-l*r,t[1]=o*i-u*r,t[2]=a*i-f*r,t[3]=c*i-h*r,t[8]=s*r+l*i,t[9]=o*r+u*i,t[10]=a*r+f*i,t[11]=c*r+h*i,t}function Sm(t,e,n){const r=Math.sin(n),i=Math.cos(n),s=e[0],o=e[1],a=e[2],c=e[3],l=e[4],u=e[5],f=e[6],h=e[7];return e!==t&&(t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*i+l*r,t[1]=o*i+u*r,t[2]=a*i+f*r,t[3]=c*i+h*r,t[4]=l*i-s*r,t[5]=u*i-o*r,t[6]=f*i-a*r,t[7]=h*i-c*r,t}function H_(t,e){const n=e[0],r=e[1],i=e[2],s=e[3],o=n+n,a=r+r,c=i+i,l=n*o,u=r*o,f=r*a,h=i*o,d=i*a,p=i*c,m=s*o,g=s*a,v=s*c;return t[0]=1-f-p,t[1]=u+v,t[2]=h-g,t[3]=0,t[4]=u-v,t[5]=1-l-p,t[6]=d+m,t[7]=0,t[8]=h+g,t[9]=d-m,t[10]=1-l-f,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function W_(t,e,n,r,i,s,o){const a=1/(n-e),c=1/(i-r),l=1/(s-o);return t[0]=s*2*a,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s*2*c,t[6]=0,t[7]=0,t[8]=(n+e)*a,t[9]=(i+r)*c,t[10]=(o+s)*l,t[11]=-1,t[12]=0,t[13]=0,t[14]=o*s*2*l,t[15]=0,t}function K_(t,e,n,r,i){const s=1/Math.tan(e/2);if(t[0]=s/n,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=-1,t[12]=0,t[13]=0,t[15]=0,i!=null&&i!==1/0){const o=1/(r-i);t[10]=(i+r)*o,t[14]=2*i*r*o}else t[10]=-1,t[14]=-2*r;return t}const Am=K_;function q_(t,e,n,r,i,s,o){const a=1/(e-n),c=1/(r-i),l=1/(s-o);return t[0]=-2*a,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=-2*c,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=2*l,t[11]=0,t[12]=(e+n)*a,t[13]=(i+r)*c,t[14]=(o+s)*l,t[15]=1,t}const X_=q_;function Y_(t,e,n,r,i,s,o,a,c,l){if(!i&&!s&&!o||!e&&!n&&!r)return hi(t,0,0,0);if((n*o-r*s!==0||r*i-e*o!==0||e*s-n*i!==0)&&(hi(t,n*l-r*c,r*a-e*l,e*c-n*a),t[0]||t[1]||t[2]))return t;const u=Math.abs(a),f=Math.abs(c),h=Math.abs(l),d=u>=f&&u>=h?Math.sign(e)*Math.sign(a):f>=h?Math.sign(n)*Math.sign(c):Math.sign(r)*Math.sign(l);return h<=u&&h<=f?hi(t,d*c,-d*a,0):u<=f?hi(t,0,d*l,-d*c):hi(t,-d*l,0,d*a)}function hi(t,e,n,r){let i=e*e+n*n+r*r;if(i===0||i===1/0){const s=Math.max(Math.abs(e),Math.abs(n),Math.abs(r));!s||s===1/0?i=0:(e/=s,n/=s,r/=s,i=e*e+n*n+r*r)}return i>0?(i=1/Math.sqrt(i),t[0]=e*i,t[1]=n*i,t[2]=r*i):(t[0]=0,t[1]=0,t[2]=0),t}const J_=[0,0,0];function Z_(t,e,n,r){let i,s,o,a,c,l,u,f,h,d;const p=e[0],m=e[1],g=e[2],v=r[0],y=r[1],b=r[2],_=n[0],x=n[1],S=n[2];if(Math.abs(p-_)<De&&Math.abs(m-x)<De&&Math.abs(g-S)<De)return V_(t);f=p-_,h=m-x,d=g-S;const I=f,L=h,N=d;return i=1/Math.sqrt(f*f+h*h+d*d),f*=i,h*=i,d*=i,[s,o,a]=Y_(J_,v,y,b,I,L,N,f,h,d),c=h*a-d*o,l=d*s-f*a,u=f*o-h*s,i=Math.sqrt(c*c+l*l+u*u),i?(i=1/i,c*=i,l*=i,u*=i):(c=0,l=0,u=0),t[0]=s,t[1]=c,t[2]=f,t[3]=0,t[4]=o,t[5]=l,t[6]=h,t[7]=0,t[8]=a,t[9]=u,t[10]=d,t[11]=0,t[12]=-(s*p+o*m+a*g),t[13]=-(c*p+l*m+u*g),t[14]=-(f*p+h*m+d*g),t[15]=1,t}function Qf(t,e){const n=t[0],r=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],m=t[13],g=t[14],v=t[15],y=e[0],b=e[1],_=e[2],x=e[3],S=e[4],I=e[5],L=e[6],N=e[7],P=e[8],U=e[9],F=e[10],G=e[11],k=e[12],T=e[13],M=e[14],C=e[15];return Math.abs(n-y)<=De*Math.max(1,Math.abs(n),Math.abs(y))&&Math.abs(r-b)<=De*Math.max(1,Math.abs(r),Math.abs(b))&&Math.abs(i-_)<=De*Math.max(1,Math.abs(i),Math.abs(_))&&Math.abs(s-x)<=De*Math.max(1,Math.abs(s),Math.abs(x))&&Math.abs(o-S)<=De*Math.max(1,Math.abs(o),Math.abs(S))&&Math.abs(a-I)<=De*Math.max(1,Math.abs(a),Math.abs(I))&&Math.abs(c-L)<=De*Math.max(1,Math.abs(c),Math.abs(L))&&Math.abs(l-N)<=De*Math.max(1,Math.abs(l),Math.abs(N))&&Math.abs(u-P)<=De*Math.max(1,Math.abs(u),Math.abs(P))&&Math.abs(f-U)<=De*Math.max(1,Math.abs(f),Math.abs(U))&&Math.abs(h-F)<=De*Math.max(1,Math.abs(h),Math.abs(F))&&Math.abs(d-G)<=De*Math.max(1,Math.abs(d),Math.abs(G))&&Math.abs(p-k)<=De*Math.max(1,Math.abs(p),Math.abs(k))&&Math.abs(m-T)<=De*Math.max(1,Math.abs(m),Math.abs(T))&&Math.abs(g-M)<=De*Math.max(1,Math.abs(g),Math.abs(M))&&Math.abs(v-C)<=De*Math.max(1,Math.abs(v),Math.abs(C))}function eh(t){if(t.length!==16||Array.from(t).some(i=>!Number.isFinite(i))||t[3]!==0||t[7]!==0||t[11]!==0||t[15]!==1)throw new RangeError("Expected a finite affine matrix");const e=[Math.hypot(t[0],t[1],t[2]),Math.hypot(t[4],t[5],t[6]),Math.hypot(t[8],t[9],t[10])];if(e.some(i=>i===0||!Number.isFinite(i)))throw new RangeError("Singular transform");const n=Array.from({length:9},(i,s)=>t[Math.floor(s/3)*4+s%3]/e[Math.floor(s/3)]);for(const[i,s]of[[0,3],[0,6],[3,6]])if(Math.abs(n[i]*n[s]+n[i+1]*n[s+1]+n[i+2]*n[s+2])>1e-7)throw new RangeError("Sheared transforms do not have a TRS decomposition");if(n[0]*(n[4]*n[8]-n[5]*n[7])-n[3]*(n[1]*n[8]-n[2]*n[7])+n[6]*(n[1]*n[5]-n[2]*n[4])<0){e[0]=-e[0];for(let i=0;i<3;i++)n[i]=-n[i]}return{rotation:n,scale:e,translation:[t[12],t[13],t[14]]}}function Q_(t,e,n){return t[0]=e[0]+n[0],t[1]=e[1]+n[1],t[2]=e[2]+n[2],t[3]=e[3]+n[3],t}function Tm(t,e,n){return t[0]=e[0]*n,t[1]=e[1]*n,t[2]=e[2]*n,t[3]=e[3]*n,t}function ex(t){const e=t[0],n=t[1],r=t[2],i=t[3];return Math.sqrt(e*e+n*n+r*r+i*i)}function tx(t){const e=t[0],n=t[1],r=t[2],i=t[3];return e*e+n*n+r*r+i*i}function nx(t,e){const n=e[0],r=e[1],i=e[2],s=e[3];let o=n*n+r*r+i*i+s*s;return o>0&&(o=1/Math.sqrt(o)),t[0]=n*o,t[1]=r*o,t[2]=i*o,t[3]=s*o,t}function rx(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]+t[3]*e[3]}function ix(t,e,n,r){const i=e[0],s=e[1],o=e[2],a=e[3];return t[0]=i+r*(n[0]-i),t[1]=s+r*(n[1]-s),t[2]=o+r*(n[2]-o),t[3]=a+r*(n[3]-a),t}function Mm(t,e,n){const r=e[0],i=e[1],s=e[2],o=e[3];return t[0]=n[0]*r+n[4]*i+n[8]*s+n[12]*o,t[1]=n[1]*r+n[5]*i+n[9]*s+n[13]*o,t[2]=n[2]*r+n[6]*i+n[10]*s+n[14]*o,t[3]=n[3]*r+n[7]*i+n[11]*s+n[15]*o,t}const sx=45*Math.PI/180,ox=1,Ha=.1,Wa=500,ax=Object.freeze([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);class ie extends pm{static get IDENTITY(){return lx()}static get ZERO(){return cx()}get ELEMENTS(){return 16}get RANK(){return 4}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this[9]=e[9],this[10]=e[10],this[11]=e[11],this[12]=e[12],this[13]=e[13],this[14]=e[14],this[15]=e[15],this.check()}set(e,n,r,i,s,o,a,c,l,u,f,h,d,p,m,g){return this[0]=e,this[1]=n,this[2]=r,this[3]=i,this[4]=s,this[5]=o,this[6]=a,this[7]=c,this[8]=l,this[9]=u,this[10]=f,this[11]=h,this[12]=d,this[13]=p,this[14]=m,this[15]=g,this.check()}setRowMajor(e,n,r,i,s,o,a,c,l,u,f,h,d,p,m,g){return this[0]=e,this[1]=s,this[2]=l,this[3]=d,this[4]=n,this[5]=o,this[6]=u,this[7]=p,this[8]=r,this[9]=a,this[10]=f,this[11]=m,this[12]=i,this[13]=c,this[14]=h,this[15]=g,this.check()}toRowMajor(e){return e[0]=this[0],e[1]=this[4],e[2]=this[8],e[3]=this[12],e[4]=this[1],e[5]=this[5],e[6]=this[9],e[7]=this[13],e[8]=this[2],e[9]=this[6],e[10]=this[10],e[11]=this[14],e[12]=this[3],e[13]=this[7],e[14]=this[11],e[15]=this[15],e}identity(){return this.copy(ax)}fromObject(e){return this.check()}fromQuaternion(e){return H_(this,e),this.check()}fromMatrix3(e){return this.set(e[0],e[1],e[2],0,e[3],e[4],e[5],0,e[6],e[7],e[8],0,0,0,0,1)}frustum(e){const{left:n,right:r,bottom:i,top:s,near:o=Ha,far:a=Wa}=e;return a===1/0?ux(this,n,r,i,s,o):W_(this,n,r,i,s,o,a),this.check()}lookAt(e){const{eye:n,center:r=[0,0,0],up:i=[0,1,0]}=e;return Z_(this,n,r,i),this.check()}ortho(e){const{left:n,right:r,bottom:i,top:s,near:o=Ha,far:a=Wa}=e;return X_(this,n,r,i,s,o,a),this.check()}orthographic(e){const{fovy:n=sx,aspect:r=ox,focalDistance:i=1,near:s=Ha,far:o=Wa}=e;th(n);const a=n/2,c=i*Math.tan(a),l=c*r;return this.ortho({left:-l,right:l,bottom:-c,top:c,near:s,far:o})}perspective(e){const{fovy:n=45*Math.PI/180,aspect:r=1,near:i=.1,far:s=500}=e;return th(n),Am(this,n,r,i,s),this.check()}determinant(){return G_(this)}getScale(e=[-0,-0,-0]){return e[0]=Math.sqrt(this[0]*this[0]+this[1]*this[1]+this[2]*this[2]),e[1]=Math.sqrt(this[4]*this[4]+this[5]*this[5]+this[6]*this[6]),e[2]=Math.sqrt(this[8]*this[8]+this[9]*this[9]+this[10]*this[10]),e}getTranslation(e=[-0,-0,-0]){return e[0]=this[12],e[1]=this[13],e[2]=this[14],e}getRotation(e,n){const{rotation:r,scale:i}=eh(this);if(e=e||new Array(16),n)for(let s=0;s<3;s++)n[s]=i[s];for(let s=0;s<16;s++)e[s]=0;for(let s=0;s<9;s++)e[Math.floor(s/3)*4+s%3]=r[s];return e[15]=1,e}getRotationMatrix3(e,n){const{rotation:r,scale:i}=eh(this);if(e=e||new Array(9),n)for(let s=0;s<3;s++)n[s]=i[s];for(let s=0;s<9;s++)e[s]=r[s];return e}transpose(){return j_(this,this),this.check()}invert(){return xm(this,this),this.check()}multiplyLeft(e){return Li(this,e,this),this.check()}multiplyRight(e){return Li(this,this,e),this.check()}rotateX(e){return wm(this,this,e),this.check()}rotateY(e){return z_(this,this,e),this.check()}rotateZ(e){return Sm(this,this,e),this.check()}rotateXYZ(e){return this.rotateX(e[0]).rotateY(e[1]).rotateZ(e[2])}rotateAxis(e,n){return $_(this,this,e,n),this.check()}scale(e){return Yl(this,this,Array.isArray(e)?e:[e,e,e]),this.check()}translate(e){return wo(this,this,e),this.check()}transform(e,n){return e.length===4?(n=Mm(n||[-0,-0,-0,-0],e,this),fo(n,4),n):this.transformAsPoint(e,n)}transformAsPoint(e,n){const{length:r}=e;let i;switch(r){case 2:i=p_(n||[-0,-0],e,this);break;case 3:i=ym(n||[-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return fo(i,e.length),i}transformAsVector(e,n){let r;switch(e.length){case 2:r=m_(n||[-0,-0],e,this);break;case 3:r=gm(n||[-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return fo(r,e.length),r}makeRotationX(e){return this.identity().rotateX(e)}makeTranslation(e,n,r){return this.identity().translate([e,n,r])}}let Ns,Ps;function cx(){return Ns||(Ns=new ie([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),Object.freeze(Ns)),Ns}function lx(){return Ps||(Ps=new ie,Object.freeze(Ps)),Ps}function th(t){if(t>Math.PI*2)throw Error("expected radians")}function ux(t,e,n,r,i,s){const o=2*s/(n-e),a=2*s/(i-r),c=(n+e)/(n-e),l=(i+r)/(i-r),u=-1,f=-1,h=-2*s;return t[0]=o,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=a,t[6]=0,t[7]=0,t[8]=c,t[9]=l,t[10]=u,t[11]=f,t[12]=0,t[13]=0,t[14]=h,t[15]=0,t}function fx(t){return t[0]=0,t[1]=0,t[2]=0,t[3]=1,t}function Em(t,e,n){n=n*.5;const r=Math.sin(n);return t[0]=r*e[0],t[1]=r*e[1],t[2]=r*e[2],t[3]=Math.cos(n),t}function nh(t,e,n){const r=e[0],i=e[1],s=e[2],o=e[3],a=n[0],c=n[1],l=n[2],u=n[3];return t[0]=r*u+o*a+i*l-s*c,t[1]=i*u+o*c+s*a-r*l,t[2]=s*u+o*l+r*c-i*a,t[3]=o*u-r*a-i*c-s*l,t}function hx(t,e,n){n*=.5;const r=e[0],i=e[1],s=e[2],o=e[3],a=Math.sin(n),c=Math.cos(n);return t[0]=r*c+o*a,t[1]=i*c+s*a,t[2]=s*c-i*a,t[3]=o*c-r*a,t}function dx(t,e,n){n*=.5;const r=e[0],i=e[1],s=e[2],o=e[3],a=Math.sin(n),c=Math.cos(n);return t[0]=r*c-s*a,t[1]=i*c+o*a,t[2]=s*c+r*a,t[3]=o*c-i*a,t}function px(t,e,n){n*=.5;const r=e[0],i=e[1],s=e[2],o=e[3],a=Math.sin(n),c=Math.cos(n);return t[0]=r*c+i*a,t[1]=i*c-r*a,t[2]=s*c+o*a,t[3]=o*c-s*a,t}function mx(t,e){const n=e[0],r=e[1],i=e[2];return t[0]=n,t[1]=r,t[2]=i,t[3]=Math.sqrt(Math.abs(1-n*n-r*r-i*i)),t}function Im(t,e,n,r){const i=e[0],s=e[1],o=e[2],a=e[3];let c=n[0],l=n[1],u=n[2],f=n[3],h,d,p,m,g;return h=i*c+s*l+o*u+a*f,h<0&&(h=-h,c=-c,l=-l,u=-u,f=-f),1-h>De?(d=Math.acos(h),g=Math.sin(d),p=Math.sin((1-r)*d)/g,m=Math.sin(r*d)/g):(p=1-r,m=r),t[0]=p*i+m*c,t[1]=p*s+m*l,t[2]=p*o+m*u,t[3]=p*a+m*f,t}function gx(t,e){const n=e[0],r=e[1],i=e[2],s=e[3],o=n*n+r*r+i*i+s*s,a=o?1/o:0;return t[0]=-n*a,t[1]=-r*a,t[2]=-i*a,t[3]=s*a,t}function bx(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t[3]=e[3],t}function yx(t,e){const n=e[0]+e[4]+e[8];let r;if(n>0)r=Math.sqrt(n+1),t[3]=.5*r,r=.5/r,t[0]=(e[5]-e[7])*r,t[1]=(e[6]-e[2])*r,t[2]=(e[1]-e[3])*r;else{let i=0;e[4]>e[0]&&(i=1),e[8]>e[i*3+i]&&(i=2);const s=(i+1)%3,o=(i+2)%3;r=Math.sqrt(e[i*3+i]-e[s*3+s]-e[o*3+o]+1),t[i]=.5*r,r=.5/r,t[3]=(e[s*3+o]-e[o*3+s])*r,t[s]=(e[s*3+i]+e[i*3+s])*r,t[o]=(e[o*3+i]+e[i*3+o])*r}return t}const vx=Q_,_x=Tm,xx=rx,wx=ix,Sx=ex,Ax=tx,Tx=nx,Mx=(function(){const t=y_(),e=Yf(1,0,0),n=Yf(0,1,0);return function(r,i,s){const o=bm(i,s);return o<-.999999?(ho(t,e,i),L_(t)<1e-6&&ho(t,n,i),S_(t,t),Em(r,t,Math.PI),r):o>.999999?(r[0]=0,r[1]=0,r[2]=0,r[3]=1,r):(ho(t,i,s),r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=1+o,Tx(r,r))}})();function Ex(t,e,n,r){if(e.length!==4||n.length!==4||[...Array.from(e),...Array.from(n),r].some(h=>!Number.isFinite(h)))throw new RangeError("Expected finite quaternions and step");if(e.length!==4||r<0)throw new RangeError("Expected quaternions and a nonnegative step");const i=Math.max(...Array.from(e,Math.abs)),s=Math.max(...Array.from(n,Math.abs));if(!i||!s)throw new RangeError("Zero quaternion");const o=Array.from(e,h=>h/i),a=Array.from(n,h=>h/s),c=Math.hypot(...o),l=Math.hypot(...a);for(let h=0;h<4;h++)o[h]/=c,a[h]/=l;const u=o.reduce((h,d,p)=>h+d*a[p],0),f=2*Math.acos(Math.min(1,Math.abs(u)));if(t.length<4)throw new RangeError("Result buffer is too short");return Im(t,o,a,f===0?0:Math.min(1,r/f)),t}class Ix extends Xl{constructor(e=0,n=0,r=0,i=1){super(-0,-0,-0,-0),Array.isArray(e)&&arguments.length===1?this.copy(e):this.set(e,n,r,i)}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this.check()}set(e,n,r,i){return this[0]=e,this[1]=n,this[2]=r,this[3]=i,this.check()}fromObject(e){return this[0]=e.x,this[1]=e.y,this[2]=e.z,this[3]=e.w,this.check()}fromMatrix3(e){return yx(this,e),this.check()}fromEuler(e){switch(this.identity(),e.order){case"xyz":return this.rotateX(e.x).rotateY(e.y).rotateZ(e.z);case"yxz":return this.rotateY(e.y).rotateX(e.x).rotateZ(e.z);case"zxy":return this.rotateZ(e.z).rotateX(e.x).rotateY(e.y);case"zyx":return this.rotateZ(e.z).rotateY(e.y).rotateX(e.x);case"yzx":return this.rotateY(e.y).rotateZ(e.z).rotateX(e.x);case"xzy":return this.rotateX(e.x).rotateZ(e.z).rotateY(e.y);default:throw new Error("Unknown Euler angle order")}}fromAxisRotation(e,n){return Em(this,e,n),this.check()}rotateTowards(e,n){return Ex(this,this,e,n)}identity(){return fx(this),this.check()}setAxisAngle(e,n){return this.fromAxisRotation(e,n)}get ELEMENTS(){return 4}get x(){return this[0]}set x(e){this[0]=tt(e)}get y(){return this[1]}set y(e){this[1]=tt(e)}get z(){return this[2]}set z(e){this[2]=tt(e)}get w(){return this[3]}set w(e){this[3]=tt(e)}len(){return Sx(this)}lengthSquared(){return Ax(this)}dot(e){return xx(this,e)}rotationTo(e,n){return Mx(this,e,n),this.check()}add(e){return vx(this,this,e),this.check()}calculateW(){return mx(this,this),this.check()}conjugate(){return bx(this,this),this.check()}invert(){return gx(this,this),this.check()}lerp(e,n,r){return r===void 0?this.lerp(this,e,n):(wx(this,e,n,r),this.check())}multiplyRight(e){return nh(this,this,e),this.check()}multiplyLeft(e){return nh(this,e,this),this.check()}normalize(){const e=this.len(),n=e>0?1/e:0;return this[0]=this[0]*n,this[1]=this[1]*n,this[2]=this[2]*n,this[3]=this[3]*n,e===0&&(this[3]=1),this.check()}rotateX(e){return hx(this,this,e),this.check()}rotateY(e){return dx(this,this,e),this.check()}rotateZ(e){return px(this,this,e),this.check()}scale(e){return _x(this,this,e),this.check()}slerp(e,n,r){let i,s,o;return arguments.length===2?(i=this,s=e,o=n):(i=e,s=n,o=r),Im(this,i,s,o),this.check()}lengthSq(){return this.lengthSquared()}setFromAxisAngle(e,n){return this.setAxisAngle(e,n)}premultiply(e){return this.multiplyLeft(e)}multiply(e){return this.multiplyRight(e)}}function po(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function Lr(t,e){const n=Mm([],e,t);return Tm(n,n,1/n[3]),n}function Wc(t,e,n){return t<e?e:t>n?n:t}function Cx(t){return Math.log(t)*Math.LOG2E}const Lx=Math.log2||Cx;function Bn(t,e){if(!t)throw new Error(e||"@math.gl/geospatial/web-mercator: assertion failed.")}const jt=Math.PI,Cm=jt/4,Jt=jt/180,Kc=180/jt,ji=512,rh=4003e4,Tr=85.051129,Lm=1.5;function Rx(t){return Math.pow(2,t)}function Nn(t){const[e,n]=t;Bn(Number.isFinite(e)),Bn(Number.isFinite(n)&&n>=-90&&n<=90,"invalid latitude");const r=e*Jt,i=n*Jt,s=ji*(r+jt)/(2*jt),o=ji*(jt+Math.log(Math.tan(Cm+i*.5)))/(2*jt);return[s,o]}function Rr(t){const[e,n]=t,r=e/ji*(2*jt)-jt,i=2*(Math.atan(Math.exp(n/ji*(2*jt)-jt))-Cm);return[r*Kc,i*Kc]}function Rm(t){const{latitude:e,longitude:n,highPrecision:r=!1}=t;Bn(Number.isFinite(e)&&Number.isFinite(n));const i=ji,s=Math.cos(e*Jt),o=i/360,a=o/s,c=i/rh/s,l={unitsPerMeter:[c,c,c],metersPerUnit:[1/c,1/c,1/c],unitsPerDegree:[o,a,c],degreesPerUnit:[1/o,1/a,1/c]};if(r){const u=Jt*Math.tan(e*Jt)/s,f=o*u/2,h=i/rh*u,d=h/a*c;l.unitsPerDegree2=[0,f,h],l.unitsPerMeter2=[d,0,d]}return l}function Nx(t,e){const[n,r,i]=t,[s,o,a]=e,{unitsPerMeter:c,unitsPerMeter2:l}=Rm({longitude:n,latitude:r,highPrecision:!0}),u=Nn(t);u[0]+=s*(c[0]+l[0]*o),u[1]+=o*(c[1]+l[1]*o);const f=Rr(u),h=(i||0)+(a||0);return Number.isFinite(i)||Number.isFinite(a)?[f[0],f[1],h]:f}function Px(t){const{height:e,pitch:n,bearing:r,altitude:i,scale:s,center:o}=t,a=po();wo(a,a,[0,0,-i]),wm(a,a,-n*Jt),Sm(a,a,r*Jt);const c=s/e;return Yl(a,a,[c,c,c]),o&&wo(a,a,w_([],o)),a}function Bx(t){const{width:e,height:n,altitude:r,pitch:i=0,offset:s,center:o,scale:a,nearZMultiplier:c=1,farZMultiplier:l=1}=t;let{fovy:u=So(Lm)}=t;r!==void 0&&(u=So(r));const f=u*Jt,h=i*Jt,d=Nm(u);let p=d;o&&(p+=o[2]*a/Math.cos(h)/n);const m=f*(.5+(s?s[1]:0)/n),g=Math.sin(m)*p/Math.sin(Wc(Math.PI/2-h-m,.01,Math.PI-.01)),v=Math.sin(h)*g+p,y=p*10,b=Math.min(v*l,y);return{fov:f,aspect:e/n,focalDistance:d,near:c,far:b}}function Ox(t){const{fov:e,aspect:n,near:r,far:i}=Bx(t);return Am([],e,n,r,i)}function So(t){return 2*Math.atan(.5/t)*Kc}function Nm(t){return .5/Math.tan(.5*t*Jt)}function Fx(t,e){const[n,r,i=0]=t;return Bn(Number.isFinite(n)&&Number.isFinite(r)&&Number.isFinite(i)),Lr(e,[n,r,i,1])}function ih(t,e,n=0){const[r,i,s]=t;if(Bn(Number.isFinite(r)&&Number.isFinite(i),"invalid pixel coordinate"),Number.isFinite(s))return Lr(e,[r,i,s,1]);const o=Lr(e,[r,i,0,1]),a=Lr(e,[r,i,1,1]),c=o[2],l=a[2],u=c===l?0:((n||0)-c)/(l-c);return mm([],o,a,u)}function Dx(t){const{width:e,height:n,bounds:r,minExtent:i=0,maxZoom:s=24,offset:o=[0,0]}=t,[[a,c],[l,u]]=r,f=Ux(t.padding),h=Nn([a,Wc(u,-Tr,Tr)]),d=Nn([l,Wc(c,-Tr,Tr)]),p=[Math.max(Math.abs(d[0]-h[0]),i),Math.max(Math.abs(d[1]-h[1]),i)],m=[e-f.left-f.right-Math.abs(o[0])*2,n-f.top-f.bottom-Math.abs(o[1])*2];Bn(m[0]>0&&m[1]>0);const g=m[0]/p[0],v=m[1]/p[1],y=Math.min(s,Lx(Math.abs(Math.min(g,v))));Bn(Number.isFinite(y));const b=2**y,_=(f.left-f.right)/2+o[0],x=(f.top-f.bottom)/2+o[1],S=Rr([(d[0]+h[0])/2-_/b,(d[1]+h[1])/2+x/b]);return{longitude:S[0],latitude:S[1],zoom:y}}function Ux(t=0){return typeof t=="number"?{top:t,bottom:t,left:t,right:t}:(Bn(Number.isFinite(t.top)&&Number.isFinite(t.bottom)&&Number.isFinite(t.left)&&Number.isFinite(t.right)),t)}const sh=Math.PI/180;function kx(t,e=0){const{width:n,height:r,unproject:i}=t,s={targetZ:e},o=i([0,r],s),a=i([n,r],s);let c,l;const u=t.fovy?.5*t.fovy*sh:Math.atan(.5/t.altitude),f=(90-t.pitch)*sh;return u>f-.01?(c=oh(t,0,e),l=oh(t,n,e)):(c=i([0,0],s),l=i([n,0],s)),[o,a,l,c]}function oh(t,e,n){const{pixelUnprojectionMatrix:r}=t,i=Lr(r,[e,0,1,1]),s=Lr(r,[e,t.height,1,1]),a=(n*t.distanceScales.unitsPerMeter[2]-i[2])/(s[2]-i[2]),c=mm([],i,s,a),l=Rr(c);return l.push(n),l}let Pm=class qc{constructor(e={width:1,height:1}){this.equals=v=>v instanceof qc?v.width===this.width&&v.height===this.height&&Qf(v.projectionMatrix,this.projectionMatrix)&&Qf(v.viewMatrix,this.viewMatrix):!1,this.project=(v,y={})=>{const{topLeft:b=!0}=y,_=this.projectPosition(v),x=Fx(_,this.pixelProjectionMatrix),[S,I]=x,L=b?I:this.height-I;return v.length===2?[S,L]:[S,L,x[2]]},this.unproject=(v,y={})=>{const{topLeft:b=!0,targetZ:_=void 0}=y,[x,S,I]=v,L=b?S:this.height-S,N=_&&_*this.distanceScales.unitsPerMeter[2],P=ih([x,L,I],this.pixelUnprojectionMatrix,N),[U,F,G]=this.unprojectPosition(P);return Number.isFinite(I)?[U,F,G]:Number.isFinite(_)?[U,F,_]:[U,F]},this.projectPosition=v=>{const[y,b]=Nn(v),_=(v[2]||0)*this.distanceScales.unitsPerMeter[2];return[y,b,_]},this.unprojectPosition=v=>{const[y,b]=Rr(v),_=(v[2]||0)*this.distanceScales.metersPerUnit[2];return[y,b,_]};let{width:n,height:r,altitude:i=null,fovy:s=null}=e;const{latitude:o=0,longitude:a=0,zoom:c=0,pitch:l=0,bearing:u=0,position:f=null,nearZMultiplier:h=.02,farZMultiplier:d=1.01}=e;n=n||1,r=r||1,s===null&&i===null?(i=Lm,s=So(i)):s===null?s=So(i):i===null&&(i=Nm(s));const p=Rx(c);i=Math.max(.75,i);const m=Rm({longitude:a,latitude:o}),g=Nn([a,o]);g.push(0),f&&__(g,g,C_([],f,m.unitsPerMeter)),this.projectionMatrix=Ox({width:n,height:r,scale:p,center:g,pitch:l,fovy:s,nearZMultiplier:h,farZMultiplier:d}),this.viewMatrix=Px({height:r,scale:p,center:g,pitch:l,bearing:u,altitude:i}),this.width=n,this.height=r,this.scale=p,this.latitude=o,this.longitude=a,this.zoom=c,this.pitch=l,this.bearing=u,this.altitude=i,this.fovy=s,this.center=g,this.meterOffset=f||[0,0,0],this.distanceScales=m,this._initMatrices(),Object.freeze(this)}_initMatrices(){const{width:e,height:n,projectionMatrix:r,viewMatrix:i}=this,s=po();Li(s,s,r),Li(s,s,i),this.viewProjectionMatrix=s;const o=po();Yl(o,o,[e/2,-n/2,1]),wo(o,o,[1,-1,0]),Li(o,o,s);const a=xm(po(),o);if(!a)throw new Error("Pixel project matrix not invertible");this.pixelProjectionMatrix=o,this.pixelUnprojectionMatrix=a}projectFlat(e){return Nn(e)}unprojectFlat(e){return Rr(e)}getMapCenterByLngLatPosition({lngLat:e,pos:n}){const r=ih(n,this.pixelUnprojectionMatrix),i=Nn(e),s=Xf([],i,h_([],r)),o=Xf([],this.center,s);return Rr(o)}fitBounds(e,n={}){const{width:r,height:i}=this,{longitude:s,latitude:o,zoom:a}=Dx(Object.assign({width:r,height:i,bounds:e},n));return new qc({width:r,height:i,longitude:s,latitude:o,zoom:a})}getBounds(e){const n=this.getBoundingRegion(e),r=Math.min(...n.map(a=>a[0])),i=Math.max(...n.map(a=>a[0])),s=Math.min(...n.map(a=>a[1])),o=Math.max(...n.map(a=>a[1]));return[[r,s],[i,o]]}getBoundingRegion(e={}){return kx(this,e.z||0)}};const ah=512,Bs=85.05112878;class ra{constructor(e,n,r,i=1,s=!0){this.wrapLongitude=s,this.camera=e,this.width=n,this.height=r,this.dpr=i,this.viewport=new Pm({width:n,height:r,longitude:e.longitude,latitude:Math.max(-Bs,Math.min(Bs,e.latitude)),zoom:e.zoom+Math.log2(i),bearing:e.bearing,pitch:e.pitch})}get worldSize(){return ah*2**this.camera.zoom*this.dpr}get centerPixels(){const[e,n]=this.viewport.center;return[e*2**this.camera.zoom*this.dpr,(ah-n)*2**this.camera.zoom*this.dpr]}get bearing(){return this.camera.bearing}get zoom(){return this.camera.zoom}get pitch(){return this.camera.pitch}get viewProjectionMatrix(){return this.viewport.viewProjectionMatrix}get centerWorld(){return this.viewport.center}get unitsPerMeter(){return this.viewport.distanceScales.unitsPerMeter[2]}project(e){const n=this.wrapLongitude?e[0]-Math.round((e[0]-this.camera.longitude)/360)*360:e[0],[r,i]=this.viewport.project([n,Math.max(-Bs,Math.min(Bs,e[1]))]);return[r,i]}unproject(e){const[n,r]=this.viewport.unproject(e,{targetZ:0});return[n,r]}}function mo([t,e]){const n=t*Math.PI/180,r=e*Math.PI/180;return[Math.cos(r)*Math.cos(n),Math.cos(r)*Math.sin(n),Math.sin(r)]}function Xc(t,e,n,r){const[i,s]=t.transformAsPoint(e);return[(i+1)*n/2,(1-s)*r/2]}function Yc(t,[e,n],r,i,s){return Array.from(t.transformAsPoint([2*e/i-1,1-2*n/s,r]))}class Vx{constructor(e,n,r,i){this.width=n,this.height=r,this.dpr=i,this.projection="simple",this.unitsPerMeter=1,this.zoom=e.zoom,this.centerWorld=[e.longitude,e.latitude,0];const s=2**e.zoom*i;this.viewProjectionMatrix=new ie().scale([2*s/n,2*s/r,-1/1e7]).rotateX(-e.pitch*Math.PI/180).rotateZ(e.bearing*Math.PI/180).translate([-e.longitude,-e.latitude,0]),this.inverse=this.viewProjectionMatrix.clone().invert()}project(e){return Xc(this.viewProjectionMatrix,[...e,0],this.width,this.height)}unproject(e){const n=Yc(this.inverse,e,0,this.width,this.height),r=Yc(this.inverse,e,1,this.width,this.height),i=-n[2]/(r[2]-n[2]);return[n[0]+(r[0]-n[0])*i,n[1]+(r[1]-n[1])*i]}}class Jl{constructor(e,n,r,i){this.width=n,this.height=r,this.dpr=i,this.projection="globe",this.unitsPerMeter=1/63710088e-1,this.zoom=e.zoom,this.radius=Math.min(n,r)*.45*2**e.zoom;const s=e.longitude*Math.PI/180,o=e.latitude*Math.PI/180,a=Math.cos(s),c=Math.sin(s),l=Math.cos(o),u=Math.sin(o),f=new ie().rotateX(-e.pitch*Math.PI/180).rotateZ(e.bearing*Math.PI/180).multiplyRight([-c,-a*u,a*l,0,a,-c*u,c*l,0,0,l,u,0,0,0,-1,1]);this.normal=[f[2],f[6],f[10]],f[14]=0,this.viewProjectionMatrix=new ie().translate([0,0,1]).scale([2*this.radius/n,2*this.radius/r,-1]).multiplyRight(f),this.inverse=this.viewProjectionMatrix.clone().invert(),this.centerWorld=mo([e.longitude,e.latitude])}get centerPixel(){return Xc(this.viewProjectionMatrix,[0,0,0],this.width,this.height)}project(e){return Xc(this.viewProjectionMatrix,mo(e),this.width,this.height)}projectDepth(e){const[n,r,i]=mo(e);return 1-(n*this.normal[0]+r*this.normal[1]+i*this.normal[2])}unproject(e){const[n,r,i]=Yc(this.inverse,e,1,this.width,this.height),s=1-(n*n+r*r+i*i);if(s<-1e-12)return[NaN,NaN];const o=Math.sqrt(Math.max(0,s)),a=Math.atan2(r+o*this.normal[1],n+o*this.normal[0]),c=Math.asin(Math.max(-1,Math.min(1,i+o*this.normal[2])));return[a*180/Math.PI,c*180/Math.PI]}}const Ka=globalThis,ch=globalThis.process||{},Kk=globalThis.navigator||{};function jx(t){if(typeof window<"u"&&window.process?.type==="renderer"||typeof process<"u"&&process.versions?.electron)return!0;const n=typeof navigator<"u"&&navigator.userAgent;return!!(n&&n.indexOf("Electron")>=0)}function ia(){return!(typeof process=="object"&&String(process)==="[object process]"&&!process?.browser)||jx()}const Bm="5.0.0";function Zl(t,e){if(!t)throw new Error("Assertion failed")}function Om(t){if(!t)return 0;let e;switch(typeof t){case"number":e=t;break;case"object":e=t.logLevel||t.priority||0;break;default:return 0}return Zl(Number.isFinite(e)&&e>=0),e}function Gx(t){const{logLevel:e,message:n}=t;t.logLevel=Om(e);const r=t.args?Array.from(t.args):[];for(;r.length&&r.shift()!==n;);switch(typeof e){case"string":case"function":n!==void 0&&r.unshift(n),t.message=e;break;case"object":Object.assign(t,e);break}typeof t.message=="function"&&(t.message=t.message());const i=typeof t.message;return Zl(i==="string"||i==="object"),Object.assign(t,{args:r},t.opts)}const Mr=()=>{};let $x=class{constructor({level:e=0}={}){this.userData={},this._onceCache=new Set,this._level=e}set level(e){this.setLevel(e)}get level(){return this.getLevel()}setLevel(e){return this._level=e,this}getLevel(){return this._level}warn(e,...n){return this._log("warn",0,e,n,{once:!0})}error(e,...n){return this._log("error",0,e,n)}log(e,n,...r){return this._log("log",e,n,r)}info(e,n,...r){return this._log("info",e,n,r)}once(e,n,...r){return this._log("once",e,n,r,{once:!0})}_log(e,n,r,i,s={}){const o=Gx({logLevel:n,message:r,args:this._buildArgs(n,r,i),opts:s});return this._createLogFunction(e,o,s)}_buildArgs(e,n,r){return[e,n,...r]}_createLogFunction(e,n,r){if(!this._shouldLog(n.logLevel))return Mr;const i=this._getOnceTag(r.tag??n.tag??n.message);if((r.once||n.once)&&i!==void 0){if(this._onceCache.has(i))return Mr;this._onceCache.add(i)}return this._emit(e,n)}_shouldLog(e){return this.getLevel()>=Om(e)}_getOnceTag(e){if(e!==void 0)try{return typeof e=="string"?e:String(e)}catch{return}}};function zx(t){try{const e=window[t],n="__storage_test__";return e.setItem(n,n),e.removeItem(n),e}catch{return null}}let Hx=class{constructor(e,n,r="sessionStorage"){this.storage=zx(r),this.id=e,this.config=n,this._loadConfiguration()}getConfiguration(){return this.config}setConfiguration(e){if(Object.assign(this.config,e),this.storage){const n=JSON.stringify(this.config);this.storage.setItem(this.id,n)}}_loadConfiguration(){let e={};if(this.storage){const n=this.storage.getItem(this.id);e=n?JSON.parse(n):{}}return Object.assign(this.config,e),this}};function Wx(t){let e;return t<10?e=`${t.toFixed(2)}ms`:t<100?e=`${t.toFixed(1)}ms`:t<1e3?e=`${t.toFixed(0)}ms`:e=`${(t/1e3).toFixed(2)}s`,e}function Kx(t,e=8){const n=Math.max(e-t.length,0);return`${" ".repeat(n)}${t}`}var Ao;(function(t){t[t.BLACK=30]="BLACK",t[t.RED=31]="RED",t[t.GREEN=32]="GREEN",t[t.YELLOW=33]="YELLOW",t[t.BLUE=34]="BLUE",t[t.MAGENTA=35]="MAGENTA",t[t.CYAN=36]="CYAN",t[t.WHITE=37]="WHITE",t[t.BRIGHT_BLACK=90]="BRIGHT_BLACK",t[t.BRIGHT_RED=91]="BRIGHT_RED",t[t.BRIGHT_GREEN=92]="BRIGHT_GREEN",t[t.BRIGHT_YELLOW=93]="BRIGHT_YELLOW",t[t.BRIGHT_BLUE=94]="BRIGHT_BLUE",t[t.BRIGHT_MAGENTA=95]="BRIGHT_MAGENTA",t[t.BRIGHT_CYAN=96]="BRIGHT_CYAN",t[t.BRIGHT_WHITE=97]="BRIGHT_WHITE"})(Ao||(Ao={}));const qx=10;function lh(t){return typeof t!="string"?t:(t=t.toUpperCase(),Ao[t]||Ao.WHITE)}function Xx(t,e,n){return!ia&&typeof t=="string"&&(e&&(t=`\x1B[${lh(e)}m${t}\x1B[39m`),n&&(t=`\x1B[${lh(n)+qx}m${t}\x1B[49m`)),t}function Yx(t,e=["constructor"]){const n=Object.getPrototypeOf(t),r=Object.getOwnPropertyNames(n),i=t;for(const s of r){const o=i[s];typeof o=="function"&&(e.find(a=>s===a)||(i[s]=o.bind(t)))}}let Fm=class{getHighResolutionTimer(){let e;if(ia()&&Ka.performance)e=Ka?.performance?.now?.();else if("hrtime"in ch){const n=ch?.hrtime?.();e=n[0]*1e3+n[1]/1e6}else e=Date.now();return e}getMemoryUsageMB(){const n=Ka?.performance?.memory?.usedJSHeapSize;return n==null?null:Math.trunc(n/1024/1024)}};const Cn=new Fm;globalThis.Probe=Fm;globalThis.probe=Cn;const fr={debug:ia()&&console.debug||console.log,log:console.log,info:console.info,warn:console.warn,error:console.error},qa={enabled:!0,level:0};let Ql=class extends $x{constructor({id:e}={id:""}){super({level:0}),this.VERSION=Bm,this._startTs=Cn.getHighResolutionTimer(),this._deltaTs=Cn.getHighResolutionTimer(),this.userData={},this.LOG_THROTTLE_TIMEOUT=0,this.id=e,this.userData={},this._storage=new Hx(`__probe-${this.id}__`,{[this.id]:qa}),this.timeStamp(`${this.id} started`),Yx(this),Object.seal(this)}isEnabled(){return this._getConfiguration().enabled}getLevel(){return this._getConfiguration().level}getTotal(){return Number((Cn.getHighResolutionTimer()-this._startTs).toPrecision(10))}getDelta(){return Number((Cn.getHighResolutionTimer()-this._deltaTs).toPrecision(10))}set priority(e){this.level=e}get priority(){return this.level}getPriority(){return this.level}enable(e=!0){return this._updateConfiguration({enabled:e}),this}setLevel(e){return this._updateConfiguration({level:e}),this}get(e){return this._getConfiguration()[e]}set(e,n){this._updateConfiguration({[e]:n})}settings(){console.table?console.table(this._storage.config):console.log(this._storage.config)}assert(e,n){if(!e)throw new Error(n||"Assertion failed")}warn(e,...n){return this._log("warn",0,e,n,{method:fr.warn,once:!0})}error(e,...n){return this._log("error",0,e,n,{method:fr.error})}deprecated(e,n){return this.warn(`\`${e}\` is deprecated and will be removed in a later version. Use \`${n}\` instead`)}removed(e,n){return this.error(`\`${e}\` has been removed. Use \`${n}\` instead`)}probe(e,n,...r){const i=Cn.getMemoryUsageMB();if(i!==null){const s=`${i}MB `;typeof n=="function"?n=()=>`${s}${n()}`:typeof n=="string"&&(n=`${s}${n}`)}return this._log("log",e,n,r,{method:fr.log,time:!0,once:!0})}log(e,n,...r){return this._log("log",e,n,r,{method:fr.debug})}info(e,n,...r){return this._log("info",e,n,r,{method:console.info})}once(e,n,...r){return this._log("once",e,n,r,{method:fr.debug||fr.info,once:!0})}table(e,n,r){return n?this._log("table",e,n,r&&[r]||[],{method:console.table||Mr,tag:Zx(n)}):Mr}time(e,n){return this._log("time",e,n,[],{method:console.time?console.time:console.info})}timeEnd(e,n){return this._log("time",e,n,[],{method:console.timeEnd?console.timeEnd:console.info})}timeStamp(e,n){return this._log("time",e,n,[],{method:console.timeStamp||Mr})}group(e,n,r={collapsed:!1}){const i=(r.collapsed?console.groupCollapsed:console.group)||console.info;return this._log("group",e,n,[],{method:i})}groupCollapsed(e,n,r={}){return this.group(e,n,Object.assign({},r,{collapsed:!0}))}groupEnd(e){return this._log("groupEnd",e,"",[],{method:console.groupEnd||Mr})}withGroup(e,n,r){this.group(e,n)();try{r()}finally{this.groupEnd(e)()}}trace(){console.trace&&console.trace()}_shouldLog(e){return this.isEnabled()&&super._shouldLog(e)}_emit(e,n){const r=n.method;Zl(r),n.total=this.getTotal(),n.delta=this.getDelta(),this._deltaTs=Cn.getHighResolutionTimer();const i=Jx(this.id,n.message,n);return r.bind(console,i,...n.args)}_getConfiguration(){return this._storage.config[this.id]||this._updateConfiguration(qa),this._storage.config[this.id]}_updateConfiguration(e){const n=this._storage.config[this.id]||{...qa};this._storage.setConfiguration({[this.id]:{...n,...e}})}};Ql.VERSION=Bm;function Jx(t,e,n){if(typeof e=="string"){const r=n.time?Kx(Wx(n.total)):"";e=n.time?`${t}: ${r}  ${e}`:`${t}: ${e}`,e=Xx(e,n.color,n.background)}return e}function Zx(t){for(const e in t)for(const n in t[e])return n||"untitled";return"empty"}globalThis.probe||(globalThis.probe=Cn);new Ql({id:"@probe.gl/log"});const B=new Ql({id:"luma.gl"}),Dm={id:null,powerPreference:"default",failIfMajorPerformanceCaveat:!1,featureLevel:void 0,optionalFeatures:[],xrCompatible:!1,requiredLimits:void 0,createCanvasContext:void 0,webgl:{},onError:(t,e)=>{},onResize:(t,e)=>{const[n,r]=t.getDevicePixelSize();B.log(1,`${t} resized => ${n}x${r}px`)()},onPositionChange:(t,e)=>{const[n,r]=t.getPosition();B.log(1,`${t} repositioned => ${n},${r}`)()},onVisibilityChange:t=>B.log(1,`${t} Visibility changed ${t.isVisible}`)(),onDevicePixelRatioChange:(t,e)=>B.log(1,`${t} DPR changed ${e.oldRatio} => ${t.devicePixelRatio}`)(),debug:e1(),debugGPUTime:!1,debugShaders:B.get("debug-shaders")||void 0,debugFramebuffers:!!B.get("debug-framebuffers"),debugFactories:!!B.get("debug-factories"),debugWebGL:!!B.get("debug-webgl"),debugSpectorJS:void 0,debugSpectorJSUrl:void 0,ownsHandle:void 0,_reuseDevices:!1,_cacheShaders:!0,_destroyShaders:!1,_cachePipelines:!0,_sharePipelines:!0,_destroyPipelines:!1,_initializeFeatures:!0,_disabledFeatures:{"compilation-status-async-webgl":!0},_handle:void 0};function Qx(t,e,n){return n&&new URLSearchParams(n).has("debug")?!0:t!=null?!!t:e!==void 0?e!=="production":!1}function e1(){return Qx(B.get("debug"),n1(),t1())}function t1(){return typeof location>"u"?void 0:location.search}function n1(){const t=globalThis.process;if(t?.env)return t.env.NODE_ENV}const r1="LUMA_WEBGPU_ADAPTER_UNAVAILABLE";class i1{get pageLoaded(){return a1()}}const s1=ia()&&typeof document<"u",o1=()=>s1&&document.readyState==="complete";let Os=null;function a1(){return Os||(o1()||typeof window>"u"?Os=Promise.resolve():Os=new Promise(t=>window.addEventListener("load",()=>t()))),Os}function uh(){let t;if(typeof window<"u"&&window.performance)t=window.performance.now();else if(typeof process<"u"&&process.hrtime){const e=process.hrtime();t=e[0]*1e3+e[1]/1e6}else t=Date.now();return t}class fh{constructor(e,n){this.sampleSize=1,this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this.name=e,this.type=n,this.reset()}reset(){return this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this}setSampleSize(e){return this.sampleSize=e,this}incrementCount(){return this.addCount(1),this}decrementCount(){return this.subtractCount(1),this}addCount(e){return this._count+=e,this._samples++,this._checkSampling(),this}subtractCount(e){return this._count-=e,this._samples++,this._checkSampling(),this}addTime(e){return this._time+=e,this.lastTiming=e,this._samples++,this._checkSampling(),this}timeStart(){return this._startTime=uh(),this._timerPending=!0,this}timeEnd(){return this._timerPending?(this.addTime(uh()-this._startTime),this._timerPending=!1,this._checkSampling(),this):this}getSampleAverageCount(){return this.sampleSize>0?this.lastSampleCount/this.sampleSize:0}getSampleAverageTime(){return this.sampleSize>0?this.lastSampleTime/this.sampleSize:0}getSampleHz(){return this.lastSampleTime>0?this.sampleSize/(this.lastSampleTime/1e3):0}getAverageCount(){return this.samples>0?this.count/this.samples:0}getAverageTime(){return this.samples>0?this.time/this.samples:0}getHz(){return this.time>0?this.samples/(this.time/1e3):0}_checkSampling(){this._samples===this.sampleSize&&(this.lastSampleTime=this._time,this.lastSampleCount=this._count,this.count+=this._count,this.time+=this._time,this.samples+=this._samples,this._time=0,this._count=0,this._samples=0)}}class c1{constructor(e){this.stats={},this.id=e.id,this.stats={},this._initializeStats(e.stats),Object.seal(this)}get(e,n="count"){return this._getOrCreate({name:e,type:n})}get size(){return Object.keys(this.stats).length}reset(){for(const e of Object.values(this.stats))e.reset();return this}forEach(e){for(const n of Object.values(this.stats))e(n)}getTable(){const e={};return this.forEach(n=>{e[n.name]={time:n.time||0,count:n.count||0,average:n.getAverageTime()||0,hz:n.getHz()||0}}),e}_initializeStats(e=[]){e.forEach(n=>this._getOrCreate(n))}_getOrCreate(e){const{name:n,type:r}=e;let i=this.stats[n];return i||(e instanceof fh?i=e:i=new fh(n,r),this.stats[n]=i),i}}const l1="GPU Time and Memory",u1=["Adapter","GPU","GPU Type","GPU Backend","Frame Rate","CPU Time","GPU Time","GPU Memory","Buffer Memory","Texture Memory","External Buffer Memory","External Texture Memory","Swap Chain Texture"],hh=new WeakMap,dh=new WeakMap;class f1{stats=new Map;getStats(e){return this.get(e)}get(e){this.stats.has(e)||this.stats.set(e,new c1({id:e}));const n=this.stats.get(e);return e===l1&&h1(n,u1),n}}const Um=new f1;function h1(t,e){const n=t.stats;let r=!1;for(const c of e)n[c]||(t.get(c),r=!0);const i=Object.keys(n).length,s=hh.get(t);if(!r&&s?.orderedStatNames===e&&s.statCount===i)return;const o={};let a=dh.get(e);a||(a=new Set(e),dh.set(e,a));for(const c of e)n[c]&&(o[c]=n[c]);for(const[c,l]of Object.entries(n))a.has(c)||(o[c]=l);for(const c of Object.keys(n))delete n[c];Object.assign(n,o),hh.set(t,{orderedStatNames:e,statCount:i})}const d1="set luma.log.level=1 (or higher) to trace rendering",ph="No matching device found. Ensure `@luma.gl/core/webgl` and/or `@luma.gl/core/webgpu` modules are imported.";class To{static defaultProps={...Dm,type:"best-available",adapters:void 0,waitForPageLoad:!0};stats=Um;log=B;VERSION="10.0.0";spector;preregisteredAdapters=new Map;constructor(){if(globalThis.luma){if(globalThis.luma.VERSION!==this.VERSION)throw B.error(`Found luma.gl ${globalThis.luma.VERSION} while initialzing ${this.VERSION}`)(),B.error("'yarn why @luma.gl/core' can help identify the source of the conflict")(),new Error("luma.gl - multiple versions detected: see console log");B.error("This version of luma.gl has already been initialized")()}B.log(1,`${this.VERSION} - ${d1}`)(),globalThis.luma=this}async createDevice(e={}){const n={...To.defaultProps,...e};try{const r=this.selectAdapter(n.type,n.adapters);if(!r)throw new Error(ph);return n.waitForPageLoad&&await r.pageLoaded,await r.create(n).catch(i=>{if(n.type==="best-available"&&r.type==="webgpu"&&i?.code===r1){const s=this.selectAdapter("webgl",n.adapters);if(s?.isSupported())return s.create(n)}throw i})}catch(r){throw n.debug&&p1(r),r}}async attachDevice(e,n){const r=this._getTypeFromHandle(e,n.adapters),i=r&&this.selectAdapter(r,n.adapters);if(!i)throw new Error(ph);return await i?.attach?.(e,n)}registerAdapters(e){for(const n of e)this.preregisteredAdapters.set(n.type,n)}getSupportedAdapters(e=[]){const n=this._getAdapterMap(e);return Array.from(n).map(([,r])=>r).filter(r=>r.isSupported?.()).map(r=>r.type)}getBestAvailableAdapterType(e=[]){const n=["webgpu","webgl","null"],r=this._getAdapterMap(e);for(const i of n)if(r.get(i)?.isSupported?.())return i;return null}selectAdapter(e,n=[]){let r=e;e==="best-available"&&(r=this.getBestAvailableAdapterType(n));const i=this._getAdapterMap(n);return r&&i.get(r)||null}enforceWebGL2(e=!0,n=[]){const i=this._getAdapterMap(n).get("webgl");i||B.warn("enforceWebGL2: webgl adapter not found")(),i?.enforceWebGL2?.(e)}setDefaultDeviceProps(e){Object.assign(To.defaultProps,e)}_getAdapterMap(e=[]){const n=new Map(this.preregisteredAdapters);for(const r of e)n.set(r.type,r);return n}_getTypeFromHandle(e,n=[]){return e instanceof WebGL2RenderingContext?"webgl":typeof GPUDevice<"u"&&e instanceof GPUDevice||e?.queue?"webgpu":e===null?"null":(e instanceof WebGLRenderingContext?B.warn("WebGL1 is not supported",e)():B.warn("Unknown handle type",e)(),null)}}function p1(t){typeof alert>"u"||alert(t instanceof Error?t.message:String(t))}const m1=new To,Xa={};function er(t="id"){Xa[t]=Xa[t]||1;const e=Xa[t]++;return`${t}-${e}`}function j(t,e){if(!t){const n=new Error(e??"luma.gl assertion failed.");throw Error.captureStackTrace?.(n,j),n}}function Zk(t,e){return j(t,e),t}class g1{_owner=null;_ownedResources=new Set;_state="live";_destroyingOwnedResources=!1;_destroyRequested=!1;get owner(){return this._owner}get ownedResources(){return Array.from(this._ownedResources)}get destroyed(){return this._state==="destroyed"}transferOwnershipTo(e){j(this._state==="live"&&!this._destroyingOwnedResources),j(!this._owner||this._owner.canChangeOwnership()),j(!e||e.canChangeOwnership());for(let n=e;n;n=n._owner)j(n!==this);return e!==this._owner&&(this._owner?._ownedResources.delete(this),this._owner=e,e?._ownedResources.add(this)),this}destroy(){if(this._state!=="live")return;if(this._destroyingOwnedResources){this._destroyRequested=!0;return}this._destroyRequested=!1,this._state="destroying",this._owner?._ownedResources.delete(this),this._owner=null;const e=[];try{try{this.onBeforeDestroy()}catch(n){e.push(n)}this.destroyChildren(e);try{this.onDestroy()}catch(n){e.push(n)}}finally{this._state="destroyed"}if(e.length)throw new AggregateError(e,"Resource cleanup failed")}delete(){return this.destroy(),this}attachResource(e){e.transferOwnershipTo(this)}detachResource(e){e._owner===this&&e.transferOwnershipTo(null)}destroyAttachedResource(e){e._owner===this&&e.destroy()}destroyAttachedResources(){if(this._state!=="live"||this._destroyingOwnedResources)return;const e=[];if(this.destroyChildren(e),this._destroyRequested)try{this.destroy()}catch(n){e.push(n)}if(e.length)throw new AggregateError(e,"Resource cleanup failed")}onBeforeDestroy(){}onDestroy(){}canChangeOwnership(){return this._state==="live"&&!this._destroyingOwnedResources}destroyChildren(e){this._destroyingOwnedResources=!0;try{for(const n of this._ownedResources)try{n.destroy()}catch(r){e.push(r)}}finally{this._ownedResources.clear(),this._destroyingOwnedResources=!1}}}const b1="cpu-hotspot-profiler",mh="GPU Resource Counts",gh="Resource Counts",bh="GPU Time and Memory",y1=["Resources","Buffers","Textures","Samplers","TextureViews","Framebuffers","QuerySets","Shaders","RenderPipelines","ComputePipelines","PipelineLayouts","VertexArrays","RenderPasss","RenderBundleEncoders","RenderBundles","ComputePasss","CommandEncoders","CommandBuffers"],v1=["Resources","Buffers","Textures","Samplers","TextureViews","Framebuffers","QuerySets","Shaders","RenderPipelines","SharedRenderPipelines","ComputePipelines","PipelineLayouts","VertexArrays","RenderPasss","RenderBundleEncoders","RenderBundles","ComputePasss","CommandEncoders","CommandBuffers"],_1=y1.flatMap(t=>[`${t} Created`,`${t} Active`]),x1=v1.flatMap(t=>[`${t} Created`,`${t} Active`]),yh=new WeakMap,vh=new WeakMap;class rt extends g1{static defaultProps={id:"undefined",handle:void 0,_isHandleBorrowed:!1,userData:void 0};toString(){return`${this[Symbol.toStringTag]||this.constructor.name}:"${this.id}"`}toJSON(){return this.toString()}id;props;userData={};_device;allocatedBytes=0;allocatedBytesName=null;get ownsHandle(){return(this.props.handle===void 0||this.props.handle===null)&&!this.isHandleBorrowed}get isHandleBorrowed(){return!!this.props._isHandleBorrowed}constructor(e,n,r){if(super(),!e)throw new Error("no device");this._device=e,this.props=w1(n,r);const i=this.props.id!=="undefined"?this.props.id:er(this[Symbol.toStringTag]);this.props.id=i,this.id=i,this.userData=this.props.userData||{},this.addStats()}getProps(){return this.props}destroyHandle(){}onDestroy(){try{this.destroyHandle()}finally{this.trackDeallocatedMemory(),this.removeStats()}}removeStats(){const e=Ti(this._device),n=e?En():0,r=[this._device.statsManager.getStats(mh),this._device.statsManager.getStats(gh)],i=xh(this._device);for(const o of r)_h(o,i);const s=this.getStatsName();for(const o of r)o.get("Resources Active").decrementCount(),o.get(`${s}s Active`).decrementCount();e&&(e.statsBookkeepingCalls=(e.statsBookkeepingCalls||0)+1,e.statsBookkeepingTimeMs=(e.statsBookkeepingTimeMs||0)+(En()-n))}trackAllocatedMemory(e,n=this.getStatsName()){const r=Ti(this._device),i=r?En():0,s=this._device.statsManager.getStats(bh);this.allocatedBytes>0&&this.allocatedBytesName&&(s.get("GPU Memory").subtractCount(this.allocatedBytes),s.get(`${this.allocatedBytesName} Memory`).subtractCount(this.allocatedBytes)),s.get("GPU Memory").addCount(e),s.get(`${n} Memory`).addCount(e),r&&(r.statsBookkeepingCalls=(r.statsBookkeepingCalls||0)+1,r.statsBookkeepingTimeMs=(r.statsBookkeepingTimeMs||0)+(En()-i)),this.allocatedBytes=e,this.allocatedBytesName=n}trackReferencedMemory(e,n=this.getStatsName()){this.trackAllocatedMemory(e,`External ${n}`)}trackDeallocatedMemory(e=this.getStatsName()){if(this.allocatedBytes===0){this.allocatedBytesName=null;return}const n=Ti(this._device),r=n?En():0,i=this._device.statsManager.getStats(bh);i.get("GPU Memory").subtractCount(this.allocatedBytes),i.get(`${this.allocatedBytesName||e} Memory`).subtractCount(this.allocatedBytes),n&&(n.statsBookkeepingCalls=(n.statsBookkeepingCalls||0)+1,n.statsBookkeepingTimeMs=(n.statsBookkeepingTimeMs||0)+(En()-r)),this.allocatedBytes=0,this.allocatedBytesName=null}trackDeallocatedReferencedMemory(e=this.getStatsName()){this.trackDeallocatedMemory(`Referenced ${e}`)}addStats(){const e=this.getStatsName(),n=Ti(this._device),r=n?En():0,i=[this._device.statsManager.getStats(mh),this._device.statsManager.getStats(gh)],s=xh(this._device);for(const o of i)_h(o,s);for(const o of i)o.get("Resources Created").incrementCount(),o.get("Resources Active").incrementCount(),o.get(`${e}s Created`).incrementCount(),o.get(`${e}s Active`).incrementCount();n&&(n.statsBookkeepingCalls=(n.statsBookkeepingCalls||0)+1,n.statsBookkeepingTimeMs=(n.statsBookkeepingTimeMs||0)+(En()-r)),S1(this._device,e)}getStatsName(){return A1(this)}}function w1(t,e){const n={...e};for(const r in t)t[r]!==void 0&&(n[r]=t[r]);return n}function _h(t,e){const n=t.stats;let r=!1;for(const c of e)n[c]||(t.get(c),r=!0);const i=Object.keys(n).length,s=yh.get(t);if(!r&&s?.orderedStatNames===e&&s.statCount===i)return;const o={};let a=vh.get(e);a||(a=new Set(e),vh.set(e,a));for(const c of e)n[c]&&(o[c]=n[c]);for(const[c,l]of Object.entries(n))a.has(c)||(o[c]=l);for(const c of Object.keys(n))delete n[c];Object.assign(n,o),yh.set(t,{orderedStatNames:e,statCount:i})}function xh(t){return t.type==="webgl"?x1:_1}function Ti(t){const e=t.userData[b1];return e?.enabled?e:null}function En(){return globalThis.performance?.now?.()??Date.now()}function S1(t,e){const n=Ti(t);if(!(!n||!n.activeDefaultFramebufferAcquireDepth))switch(n.transientCanvasResourceCreates=(n.transientCanvasResourceCreates||0)+1,e){case"Texture":n.transientCanvasTextureCreates=(n.transientCanvasTextureCreates||0)+1;break;case"TextureView":n.transientCanvasTextureViewCreates=(n.transientCanvasTextureViewCreates||0)+1;break;case"Sampler":n.transientCanvasSamplerCreates=(n.transientCanvasSamplerCreates||0)+1;break;case"Framebuffer":n.transientCanvasFramebufferCreates=(n.transientCanvasFramebufferCreates||0)+1;break}}function A1(t){let e=Object.getPrototypeOf(t);for(;e;){const n=Object.getPrototypeOf(e);if(!n||n===rt.prototype)return T1(e)||t[Symbol.toStringTag]||t.constructor.name;e=n}return t[Symbol.toStringTag]||t.constructor.name}function T1(t){const e=Object.getOwnPropertyDescriptor(t,Symbol.toStringTag);return typeof e?.get=="function"?e.get.call(t):typeof e?.value=="string"?e.value:null}class se extends rt{static INDEX=16;static VERTEX=32;static UNIFORM=64;static STORAGE=128;static INDIRECT=256;static QUERY_RESOLVE=512;static MAP_READ=1;static MAP_WRITE=2;static COPY_SRC=4;static COPY_DST=8;get[Symbol.toStringTag](){return"Buffer"}usage;indexType;updateTimestamp;constructor(e,n){const r={...n};(n.usage||0)&se.INDEX&&!n.indexType&&(n.data instanceof Uint32Array?r.indexType="uint32":n.data instanceof Uint16Array?r.indexType="uint16":n.data instanceof Uint8Array&&(r.indexType="uint8")),delete r.data,super(e,r,se.defaultProps),this.usage=r.usage||0,this.indexType=r.indexType,this.updateTimestamp=e.incrementTimestamp()}clone(e){return this.device.createBuffer({...this.props,...e})}static DEBUG_DATA_MAX_LENGTH=32;debugData=new ArrayBuffer(0);_setDebugData(e,n,r){if(!this.device.props.debug)return;let i=null,s;ArrayBuffer.isView(e)?(i=e,s=e.buffer):s=e;const o=Math.min(e?e.byteLength:r,se.DEBUG_DATA_MAX_LENGTH);if(s===null)this.debugData=new ArrayBuffer(o);else{const a=Math.min(i?.byteOffset||0,s.byteLength),c=Math.max(0,s.byteLength-a),l=Math.min(o,c);this.debugData=new Uint8Array(s,a,l).slice().buffer}}static defaultProps={...rt.defaultProps,handle:void 0,usage:0,byteLength:0,byteOffset:0,data:null,indexType:"uint16",onMapped:void 0}}const Jc=globalThis.Float16Array;function km(){return Jc??Uint16Array}function M1(t){return!!(Jc&&t===Jc)}function Vm(t){const e=eu(t),n=Gm[e];if(!n)throw new Error(`Unsupported variable shader type: ${t}`);return n}const wh=new Map;function E1(t){const e=jm(t),n=wh.get(e);if(n)return n;const r=R1[e];if(!r)throw new Error(`Unsupported attribute shader type: ${t}`);const[i,s]=r,o=i==="i32"||i==="u32",a=i!=="u32",c=L1[i]*s,l=Object.freeze({primitiveType:i,components:s,byteLength:c,integer:o,signed:a});return wh.set(e,l),l}class I1{getVariableShaderTypeInfo(e){return Vm(e)}getAttributeShaderTypeInfo(e){return E1(e)}makeShaderAttributeType(e,n){return C1(e,n)}resolveAttributeShaderTypeAlias(e){return jm(e)}resolveVariableShaderTypeAlias(e){return eu(e)}}function C1(t,e){return e===1?t:`vec${e}<${t}>`}function jm(t){return N1[t]||t}function eu(t){return P1[t]||t}const Kr=new I1,L1={f32:4,f16:2,i32:4,u32:4},R1={f32:["f32",1],"vec2<f32>":["f32",2],"vec3<f32>":["f32",3],"vec4<f32>":["f32",4],f16:["f16",1],"vec2<f16>":["f16",2],"vec3<f16>":["f16",3],"vec4<f16>":["f16",4],i32:["i32",1],"vec2<i32>":["i32",2],"vec3<i32>":["i32",3],"vec4<i32>":["i32",4],u32:["u32",1],"vec2<u32>":["u32",2],"vec3<u32>":["u32",3],"vec4<u32>":["u32",4]},Gm={f32:{type:"f32",components:1},f16:{type:"f16",components:1},i32:{type:"i32",components:1},u32:{type:"u32",components:1},"vec2<f32>":{type:"f32",components:2},"vec3<f32>":{type:"f32",components:3},"vec4<f32>":{type:"f32",components:4},"vec2<f16>":{type:"f16",components:2},"vec3<f16>":{type:"f16",components:3},"vec4<f16>":{type:"f16",components:4},"vec2<i32>":{type:"i32",components:2},"vec3<i32>":{type:"i32",components:3},"vec4<i32>":{type:"i32",components:4},"vec2<u32>":{type:"u32",components:2},"vec3<u32>":{type:"u32",components:3},"vec4<u32>":{type:"u32",components:4},"mat2x2<f32>":{type:"f32",components:4},"mat2x3<f32>":{type:"f32",components:6},"mat2x4<f32>":{type:"f32",components:8},"mat3x2<f32>":{type:"f32",components:6},"mat3x3<f32>":{type:"f32",components:9},"mat3x4<f32>":{type:"f32",components:12},"mat4x2<f32>":{type:"f32",components:8},"mat4x3<f32>":{type:"f32",components:12},"mat4x4<f32>":{type:"f32",components:16},"mat2x2<f16>":{type:"f16",components:4},"mat2x3<f16>":{type:"f16",components:6},"mat2x4<f16>":{type:"f16",components:8},"mat3x2<f16>":{type:"f16",components:6},"mat3x3<f16>":{type:"f16",components:9},"mat3x4<f16>":{type:"f16",components:12},"mat4x2<f16>":{type:"f16",components:8},"mat4x3<f16>":{type:"f16",components:12},"mat4x4<f16>":{type:"f16",components:16},"mat2x2<i32>":{type:"i32",components:4},"mat2x3<i32>":{type:"i32",components:6},"mat2x4<i32>":{type:"i32",components:8},"mat3x2<i32>":{type:"i32",components:6},"mat3x3<i32>":{type:"i32",components:9},"mat3x4<i32>":{type:"i32",components:12},"mat4x2<i32>":{type:"i32",components:8},"mat4x3<i32>":{type:"i32",components:12},"mat4x4<i32>":{type:"i32",components:16},"mat2x2<u32>":{type:"u32",components:4},"mat2x3<u32>":{type:"u32",components:6},"mat2x4<u32>":{type:"u32",components:8},"mat3x2<u32>":{type:"u32",components:6},"mat3x3<u32>":{type:"u32",components:9},"mat3x4<u32>":{type:"u32",components:12},"mat4x2<u32>":{type:"u32",components:8},"mat4x3<u32>":{type:"u32",components:12},"mat4x4<u32>":{type:"u32",components:16}};for(const t of Object.values(Gm))Object.freeze(t);const N1={vec2i:"vec2<i32>",vec3i:"vec3<i32>",vec4i:"vec4<i32>",vec2u:"vec2<u32>",vec3u:"vec3<u32>",vec4u:"vec4<u32>",vec2f:"vec2<f32>",vec3f:"vec3<f32>",vec4f:"vec4<f32>",vec2h:"vec2<f16>",vec3h:"vec3<f16>",vec4h:"vec4<f16>"},P1={vec2i:"vec2<i32>",vec3i:"vec3<i32>",vec4i:"vec4<i32>",vec2u:"vec2<u32>",vec3u:"vec3<u32>",vec4u:"vec4<u32>",vec2f:"vec2<f32>",vec3f:"vec3<f32>",vec4f:"vec4<f32>",vec2h:"vec2<f16>",vec3h:"vec3<f16>",vec4h:"vec4<f16>",mat2x2f:"mat2x2<f32>",mat2x3f:"mat2x3<f32>",mat2x4f:"mat2x4<f32>",mat3x2f:"mat3x2<f32>",mat3x3f:"mat3x3<f32>",mat3x4f:"mat3x4<f32>",mat4x2f:"mat4x2<f32>",mat4x3f:"mat4x3<f32>",mat4x4f:"mat4x4<f32>",mat2x2i:"mat2x2<i32>",mat2x3i:"mat2x3<i32>",mat2x4i:"mat2x4<i32>",mat3x2i:"mat3x2<i32>",mat3x3i:"mat3x3<i32>",mat3x4i:"mat3x4<i32>",mat4x2i:"mat4x2<i32>",mat4x3i:"mat4x3<i32>",mat4x4i:"mat4x4<i32>",mat2x2u:"mat2x2<u32>",mat2x3u:"mat2x3<u32>",mat2x4u:"mat2x4<u32>",mat3x2u:"mat3x2<u32>",mat3x3u:"mat3x3<u32>",mat3x4u:"mat3x4<u32>",mat4x2u:"mat4x2<u32>",mat4x3u:"mat4x3<u32>",mat4x4u:"mat4x4<u32>",mat2x2h:"mat2x2<f16>",mat2x3h:"mat2x3<f16>",mat2x4h:"mat2x4<f16>",mat3x2h:"mat3x2<f16>",mat3x3h:"mat3x3<f16>",mat3x4h:"mat3x4<f16>",mat4x2h:"mat4x2<f16>",mat4x3h:"mat4x3<f16>",mat4x4h:"mat4x4<f16>"};function Xt(t,e){switch(e){case 1:return t;case 2:return t+t%2;default:return t+(4-t%4)%4}}function B1(t,e={}){const n={...t},r=e.layout??"std140",i={};let s=0;for(const[o,a]of Object.entries(n))s=Zc(i,o,a,s,r);return s=Xt(s,On(n,r)),{layout:r,byteLength:s*4,uniformTypes:n,fields:i}}function sa(t,e){const n=eu(t),r=Vm(n),i=/^mat(\d)x(\d)<.+>$/.exec(n);if(i){const o=Number(i[1]),a=Number(i[2]),c=Sh(a,n,r.type),l=F1(c.size,c.alignment,e);return{alignment:c.alignment,size:o*l,components:o*a,columns:o,rows:a,columnStride:l,shaderType:n,type:r.type}}const s=/^vec(\d)<.+>$/.exec(n);return s?Sh(Number(s[1]),n,r.type):{alignment:1,size:1,components:1,columns:1,rows:1,columnStride:1,shaderType:n,type:r.type}}function $m(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function Zc(t,e,n,r,i){if(typeof n=="string"){const s=sa(n,i),o=Xt(r,s.alignment);return t[e]={offset:o,...s},o+s.size}if(Array.isArray(n)){if(Array.isArray(n[0]))throw new Error(`Nested arrays are not supported for ${e}`);const s=n[0],o=n[1],a=Hm(s,i),c=Xt(r,On(n,i));for(let l=0;l<o;l++)Zc(t,`${e}[${l}]`,s,c+l*a,i);return c+a*o}if($m(n)){const s=On(n,i);let o=Xt(r,s);for(const[a,c]of Object.entries(n))o=Zc(t,`${e}.${a}`,c,o,i);return Xt(o,s)}throw new Error(`Unsupported CompositeShaderType for ${e}`)}function zm(t,e){if(typeof t=="string")return sa(t,e).size;if(Array.isArray(t)){const r=t[0],i=t[1];if(Array.isArray(r))throw new Error("Nested arrays are not supported");return Hm(r,e)*i}let n=0;for(const r of Object.values(t)){const i=r;n=Xt(n,On(i,e)),n+=zm(i,e)}return Xt(n,On(t,e))}function On(t,e){if(typeof t=="string")return sa(t,e).alignment;if(Array.isArray(t)){const r=t[0],i=On(r,e);return Wm(e)?Math.max(i,4):i}let n=1;for(const r of Object.values(t)){const i=On(r,e);n=Math.max(n,i)}return D1(e)?Math.max(n,4):n}function Sh(t,e,n,r){return{alignment:t===2?2:4,size:t===3?3:t,components:t,columns:1,rows:t,columnStride:t===3?3:t,shaderType:e,type:n}}function Hm(t,e){const n=zm(t,e),r=On(t,e);return O1(n,r,e)}function O1(t,e,n){return Xt(t,Wm(n)?4:e)}function F1(t,e,n){return n==="std140"?4:Xt(t,e)}function Wm(t){return t==="std140"||t==="wgsl-uniform"}function D1(t){return t==="std140"||t==="wgsl-uniform"}const Ah=new Map;function U1(t){const e=Ah.get(t);if(e)return e;const n=Object.freeze(k1(t));return Object.hasOwn(oa,t)&&Ah.set(t,n),n}function k1(t){const e=t.includes("norm"),n=!e&&!t.startsWith("float"),r=t.startsWith("s"),i=oa[t],[s,o,a]=i||["uint8 ","i32",1];return{signedType:s,primitiveType:o,byteLength:a,normalized:e,integer:n,signed:r}}function V1(t){const e=t;switch(e){case"uint8":return"unorm8";case"sint8":return"snorm8";case"uint16":return"unorm16";case"sint16":return"snorm16";default:return e}}function j1(t){const e=ArrayBuffer.isView(t)?t.constructor:t;if(M1(e))return"float16";if(e===Uint8ClampedArray)return"uint8";const n=Object.values(oa).find(r=>e===r[4]);if(!n)throw new Error(e.name);return n[0]}function G1(t){return j1(t)}function $1(t){if(t==="float16")return km();const e=oa[t];if(!e)throw new Error(t);const[,,,,n]=e;return n}function z1(t){return $1(t)}const oa={uint8:["uint8","u32",1,!1,Uint8Array],sint8:["sint8","i32",1,!1,Int8Array],unorm8:["uint8","f32",1,!0,Uint8Array],snorm8:["sint8","f32",1,!0,Int8Array],uint16:["uint16","u32",2,!1,Uint16Array],sint16:["sint16","i32",2,!1,Int16Array],unorm16:["uint16","u32",2,!0,Uint16Array],snorm16:["sint16","i32",2,!0,Int16Array],float16:["float16","f16",2,!1,Uint16Array],float32:["float32","f32",4,!1,Float32Array],uint32:["uint32","u32",4,!1,Uint32Array],sint32:["sint32","i32",4,!1,Int32Array]};class H1{getDataTypeInfo(e){return U1(e)}getNormalizedDataType(e){return V1(e)}alignTo(e,n){return Xt(e,n)}getDataType(e){return G1(e)}getTypedArrayConstructor(e){return z1(e)}}const Gi=new H1,Th=new Map;class W1{getVertexFormatInfo(e){let n=Th.get(e);return n||(n=Object.freeze(this._decodeVertexFormatInfo(e)),Th.set(e,n)),n}_decodeVertexFormatInfo(e){if(e==="unorm10-10-10-2")return{type:"unorm8",components:4,byteLength:4,integer:!1,signed:!1,normalized:!0};let n=e==="unorm8x4-bgra"?"unorm8x4":e,r;n.endsWith("-webgl")&&(n=n.slice(0,-6),r=!0);const i=n.split("x");if(i.length>2)throw new Error(`Unsupported vertex format: ${e}`);const[s,o]=i,a=s,c=q1(e,o),l=K1(e,a);let u;try{u=r?X1(e,a,c):this.makeVertexFormat(l.signedType,c,l.normalized)}catch{throw new Error(`Unsupported vertex format: ${e}`)}if(u!==(r?e:n))throw new Error(`Unsupported vertex format: ${e}`);const f={type:a,components:c,byteLength:l.byteLength*c,integer:l.integer,signed:l.signed,normalized:l.normalized};return r&&(f.webglOnly=!0),f}makeVertexFormat(e,n,r){const i=r?Gi.getNormalizedDataType(e):e;switch(i){case"unorm8":return n===1?"unorm8":n===3?"unorm8x3-webgl":`${i}x${n}`;case"snorm8":return n===1?"snorm8":n===3?"snorm8x3-webgl":`${i}x${n}`;case"uint8":case"sint8":if(n===3)throw new Error(`size: ${n}`);return n===1?i:`${i}x${n}`;case"uint16":return n===1?"uint16":n===3?"uint16x3-webgl":`${i}x${n}`;case"sint16":return n===1?"sint16":n===3?"sint16x3-webgl":`${i}x${n}`;case"unorm16":return n===1?"unorm16":n===3?"unorm16x3-webgl":`${i}x${n}`;case"snorm16":return n===1?"snorm16":n===3?"snorm16x3-webgl":`${i}x${n}`;case"float16":if(n===3)throw new Error(`size: ${n}`);return n===1?i:`${i}x${n}`;default:return n===1?i:`${i}x${n}`}}getVertexFormatFromAttribute(e,n,r){if(!n||n>4)throw new Error(`size ${n}`);const i=n,s=Gi.getDataType(e);return this.makeVertexFormat(s,i,r)}getCompatibleVertexFormat(e){let n;switch(e.primitiveType){case"f32":n="float32";break;case"i32":n="sint32";break;case"u32":n="uint32";break;case"f16":return e.components<=2?"float16x2":"float16x4"}return e.components===1?n:`${n}x${e.components}`}}const Ft=new W1;function K1(t,e){try{return Gi.getDataTypeInfo(e)}catch{throw new Error(`Unsupported vertex format: ${t}`)}}function q1(t,e){if(!e)return 1;const n=Number(e);if(n===2||n===3||n===4)return n;throw new Error(`Unsupported vertex format: ${t}`)}function X1(t,e,n){if(n!==3)throw new Error(`Unsupported vertex format: ${t}`);switch(e){case"uint8":case"sint8":case"unorm8":case"snorm8":case"uint16":case"sint16":case"unorm16":case"snorm16":return`${e}x3-webgl`;default:throw new Error(`Unsupported vertex format: ${t}`)}}const it="texture-compression-bc",Me="texture-compression-astc",zt="texture-compression-etc2",Mh="texture-compression-etc1-webgl",Fs="texture-compression-pvrtc-webgl",Ya="texture-compression-atc-webgl",Ds="float32-renderable-webgl",Ja="float16-renderable-webgl",Y1="rgb9e5ufloat-renderable-webgl",Za="snorm8-renderable-webgl",In="norm16-webgl",Qa="norm16-renderable-webgl",ec="snorm16-renderable-webgl",Us="float32-filterable",Eh="float16-filterable-webgl",is=1,ss=2,tu=4,nu=8,qr=16,aa=5,Km=10,qe=is|ss,ks=is|tu,un=is|ss|tu|nu,Ht=is|ss|qr,J1=is|tu|qr,Qc=un|qr,Ih=(ss|nu|qr)<<aa,Z1=(ss|nu)<<aa,lt=qr<<aa,hr=Qc<<aa,Q1=un<<Km,tc=qr<<Km;function ru(t){const e=qm[t];if(!e)throw new Error(`Unsupported texture format ${t}`);return e}function ew(){return qm}const tw={r8unorm:{webgpu:un|lt},rg8unorm:{webgpu:un|lt},"rgb8unorm-webgl":{},rgba8unorm:{webgpu:Qc},"rgba8unorm-srgb":{webgpu:un},r8snorm:{render:Za,webgpu:ks|Ih},rg8snorm:{render:Za,webgpu:ks|Ih},"rgb8snorm-webgl":{},rgba8snorm:{render:Za,webgpu:J1|Z1},r8uint:{webgpu:qe|lt},rg8uint:{webgpu:qe|lt},rgba8uint:{webgpu:Ht},r8sint:{webgpu:qe|lt},rg8sint:{webgpu:qe|lt},rgba8sint:{webgpu:Ht},bgra8unorm:{webgpu:un},"bgra8unorm-srgb":{webgpu:Q1},r16unorm:{f:In,render:Qa,webgpu:hr},rg16unorm:{f:In,render:Qa,webgpu:hr},"rgb16unorm-webgl":{f:In,render:!1},rgba16unorm:{f:In,render:Qa,webgpu:hr},r16snorm:{f:In,render:ec,webgpu:hr},rg16snorm:{f:In,render:ec,webgpu:hr},"rgb16snorm-webgl":{f:In,render:!1},rgba16snorm:{f:In,render:ec,webgpu:hr},r16uint:{webgpu:qe|lt},rg16uint:{webgpu:qe|lt},rgba16uint:{webgpu:Ht},r16sint:{webgpu:qe|lt},rg16sint:{webgpu:qe|lt},rgba16sint:{webgpu:Ht},r16float:{render:Ja,filter:"float16-filterable-webgl",webgpu:un|lt},rg16float:{render:Ja,filter:Eh,webgpu:un|lt},rgba16float:{render:Ja,filter:Eh,webgpu:Qc},r32uint:{webgpu:Ht},rg32uint:{webgpu:qe|tc},rgba32uint:{webgpu:Ht},r32sint:{webgpu:Ht},rg32sint:{webgpu:qe|tc},rgba32sint:{webgpu:Ht},r32float:{render:Ds,filter:Us,webgpu:Ht},rg32float:{render:!1,filter:Us,webgpu:qe|tc},"rgb32float-webgl":{render:Ds,filter:Us},rgba32float:{render:Ds,filter:Us,webgpu:Ht},"rgba4unorm-webgl":{channels:"rgba",bitsPerChannel:[4,4,4,4],packed:!0},"rgb565unorm-webgl":{channels:"rgb",bitsPerChannel:[5,6,5,0],packed:!0},"rgb5a1unorm-webgl":{channels:"rgba",bitsPerChannel:[5,5,5,1],packed:!0},rgb9e5ufloat:{channels:"rgb",packed:!0,render:Y1,webgpu:ks},rg11b10ufloat:{channels:"rgb",bitsPerChannel:[11,11,10,0],packed:!0,p:1,render:Ds,webgpu:ks|lt},rgb10a2unorm:{channels:"rgba",bitsPerChannel:[10,10,10,2],packed:!0,p:1,webgpu:un|lt},rgb10a2uint:{channels:"rgba",bitsPerChannel:[10,10,10,2],packed:!0,p:1,webgpu:qe|lt},stencil8:{attachment:"stencil",bitsPerChannel:[8,0,0,0],dataType:"uint8",webgpu:qe},depth16unorm:{attachment:"depth",bitsPerChannel:[16,0,0,0],dataType:"uint16",webgpu:qe},depth24plus:{attachment:"depth",bitsPerChannel:[24,0,0,0],dataType:"uint32",webgpu:qe},depth32float:{attachment:"depth",bitsPerChannel:[32,0,0,0],dataType:"float32",webgpu:qe},"depth24plus-stencil8":{attachment:"depth-stencil",bitsPerChannel:[24,8,0,0],packed:!0,webgpu:qe},"depth32float-stencil8":{attachment:"depth-stencil",bitsPerChannel:[32,8,0,0],packed:!0,f:"depth32float-stencil8",webgpu:qe}},nw={"bc1-rgb-unorm-webgl":{f:it},"bc1-rgb-unorm-srgb-webgl":{f:it},"bc1-rgba-unorm":{f:it},"bc1-rgba-unorm-srgb":{f:it},"bc2-rgba-unorm":{f:it},"bc2-rgba-unorm-srgb":{f:it},"bc3-rgba-unorm":{f:it},"bc3-rgba-unorm-srgb":{f:it},"bc4-r-unorm":{f:it},"bc4-r-snorm":{f:it},"bc5-rg-unorm":{f:it},"bc5-rg-snorm":{f:it},"bc6h-rgb-ufloat":{f:it},"bc6h-rgb-float":{f:it},"bc7-rgba-unorm":{f:it},"bc7-rgba-unorm-srgb":{f:it},"etc2-rgb8unorm":{f:zt},"etc2-rgb8unorm-srgb":{f:zt},"etc2-rgb8a1unorm":{f:zt},"etc2-rgb8a1unorm-srgb":{f:zt},"etc2-rgba8unorm":{f:zt},"etc2-rgba8unorm-srgb":{f:zt},"eac-r11unorm":{f:zt},"eac-r11snorm":{f:zt},"eac-rg11unorm":{f:zt},"eac-rg11snorm":{f:zt},"astc-4x4-unorm":{f:Me},"astc-4x4-unorm-srgb":{f:Me},"astc-5x4-unorm":{f:Me},"astc-5x4-unorm-srgb":{f:Me},"astc-5x5-unorm":{f:Me},"astc-5x5-unorm-srgb":{f:Me},"astc-6x5-unorm":{f:Me},"astc-6x5-unorm-srgb":{f:Me},"astc-6x6-unorm":{f:Me},"astc-6x6-unorm-srgb":{f:Me},"astc-8x5-unorm":{f:Me},"astc-8x5-unorm-srgb":{f:Me},"astc-8x6-unorm":{f:Me},"astc-8x6-unorm-srgb":{f:Me},"astc-8x8-unorm":{f:Me},"astc-8x8-unorm-srgb":{f:Me},"astc-10x5-unorm":{f:Me},"astc-10x5-unorm-srgb":{f:Me},"astc-10x6-unorm":{f:Me},"astc-10x6-unorm-srgb":{f:Me},"astc-10x8-unorm":{f:Me},"astc-10x8-unorm-srgb":{f:Me},"astc-10x10-unorm":{f:Me},"astc-10x10-unorm-srgb":{f:Me},"astc-12x10-unorm":{f:Me},"astc-12x10-unorm-srgb":{f:Me},"astc-12x12-unorm":{f:Me},"astc-12x12-unorm-srgb":{f:Me},"pvrtc-rgb4unorm-webgl":{f:Fs},"pvrtc-rgba4unorm-webgl":{f:Fs},"pvrtc-rgb2unorm-webgl":{f:Fs},"pvrtc-rgba2unorm-webgl":{f:Fs},"etc1-rgb-unorm-webgl":{f:Mh},"etc1-rbg-unorm-webgl":{f:Mh},"atc-rgb-unorm-webgl":{f:Ya},"atc-rgba-unorm-webgl":{f:Ya},"atc-rgbai-unorm-webgl":{f:Ya}},qm={...tw,...nw},rw=/^(r|rg|rgb|rgba|bgra)([0-9]*)([a-z]*)(-srgb)?(-webgl)?$/,iw=["rgb","rgba","bgra"],sw=["depth","stencil"],ow=5,aw=["bc1","bc2","bc3","bc4","bc5","bc6","bc7","etc1","etc2","eac","atc","astc","pvrtc"];class cw{isColor(e){return iw.some(n=>e.startsWith(n))}isDepthStencil(e){return sw.some(n=>e.startsWith(n))}isCompressed(e){return aw.some(n=>e.startsWith(n))}getInfo(e){return Ym(e)}getCapabilities(e){return uw(e)}getWebGPUCapabilities(e){const n=ru(e);return n.webgpu!==void 0?n.webgpu:this.isCompressed(e)&&!e.endsWith("-webgl")?ow:0}computeMemoryLayout(e,n){return lw(e,n)}}const Zt=new cw;function lw({format:t,width:e,height:n,depth:r,byteAlignment:i},s={}){const o=Zt.getInfo(t),{bytesPerPixel:a,blockHeight:c=1,compressed:l=!1}=o,u=Xm(o,e,i),f=l?Math.ceil(n/c):n;return s.bytesPerPixel=a,s.bytesPerRow=u,s.rowsPerImage=f,s.depthOrArrayLayers=r,s.bytesPerImage=u*f,s.byteLength=s.bytesPerImage*r,s}function Xm(t,e,n){const{bytesPerPixel:r,bytesPerBlock:i=r,blockWidth:s=1,compressed:o=!1}=t,a=o?Math.ceil(e/s):e;return Math.ceil(a*i/n)*n}function uw(t){const e=ru(t),n={format:t,create:e.f??!0,render:e.render??!0,filter:e.filter??!0,blend:e.blend??!0,store:e.store??!0},r=Ym(t),i=t.startsWith("depth")||t.startsWith("stencil"),s=r?.signed,o=r?.integer,a=r?.webgl,c=!!r?.compressed;return n.render&&=!i&&!c,n.filter&&=!i&&!s&&!o&&!a,n}const Ch=new Map;function Ym(t){let e=Ch.get(t);if(!e){const n=fw(t);n.bitsPerChannel=Object.freeze([...n.bitsPerChannel]),e=Object.freeze(n),Ch.set(t,e)}return e}function fw(t){let e=hw(t);if(Zt.isCompressed(t)){e.channels="rgb",e.components=3,e.bytesPerPixel=1,e.srgb=!1,e.compressed=!0,e.bytesPerBlock=pw(t);const r=dw(t);r&&(e.blockWidth=r.blockWidth,e.blockHeight=r.blockHeight)}const n=e.packed?null:rw.exec(t);if(n){const[,r,i,s,o,a]=n,c=`${s}${i}`,l=Gi.getDataTypeInfo(c),u=l.byteLength*8,f=r?.length??1,h=[u,f>=2?u:0,f>=3?u:0,f>=4?u:0];e={format:t,attachment:e.attachment,dataType:l.signedType,components:f,channels:r,integer:l.integer,signed:l.signed,normalized:l.normalized,bitsPerChannel:h,bytesPerPixel:l.byteLength*f,packed:e.packed,srgb:e.srgb},a==="-webgl"&&(e.webgl=!0),o==="-srgb"&&(e.srgb=!0)}return t.endsWith("-webgl")&&(e.webgl=!0),t.endsWith("-srgb")&&(e.srgb=!0),e}function hw(t){const e={...ru(t)},n=e.bytesPerPixel||1,r=e.bitsPerChannel||[8,8,8,8];return delete e.bitsPerChannel,delete e.bytesPerPixel,delete e.f,delete e.render,delete e.filter,delete e.blend,delete e.store,delete e.webgpu,{...e,format:t,attachment:e.attachment||"color",channels:e.channels||"r",components:e.components||e.channels?.length||1,bytesPerPixel:n,bitsPerChannel:r,dataType:e.dataType||"uint8",srgb:e.srgb??!1,packed:e.packed??!1,webgl:e.webgl??!1,integer:e.integer??!1,signed:e.signed??!1,normalized:e.normalized??!1,compressed:e.compressed??!1}}function dw(t){const n=/.*-(\d+)x(\d+)-.*/.exec(t);if(n){const[,r,i]=n;return{blockWidth:Number(r),blockHeight:Number(i)}}return t.startsWith("bc")||t.startsWith("etc1")||t.startsWith("etc2")||t.startsWith("eac")||t.startsWith("atc")?{blockWidth:4,blockHeight:4}:t.startsWith("pvrtc-rgb4")||t.startsWith("pvrtc-rgba4")?{blockWidth:4,blockHeight:4}:t.startsWith("pvrtc-rgb2")||t.startsWith("pvrtc-rgba2")?{blockWidth:8,blockHeight:4}:null}function pw(t){return t.startsWith("bc1")||t.startsWith("bc4")||t.startsWith("etc1")||t.startsWith("etc2-rgb8")||t.startsWith("etc2-rgb8a1")||t.startsWith("eac-r11")||t==="atc-rgb-unorm-webgl"?8:t.startsWith("bc2")||t.startsWith("bc3")||t.startsWith("bc5")||t.startsWith("bc6h")||t.startsWith("bc7")||t.startsWith("etc2-rgba8")||t.startsWith("eac-rg11")||t.startsWith("astc")||t==="atc-rgba-unorm-webgl"||t==="atc-rgbai-unorm-webgl"?16:t.startsWith("pvrtc")?8:16}function iu(t){return typeof ImageData<"u"&&t instanceof ImageData||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement||typeof VideoFrame<"u"&&t instanceof VideoFrame||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&t instanceof OffscreenCanvas}function Jm(t){if(typeof ImageData<"u"&&t instanceof ImageData||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&t instanceof OffscreenCanvas)return{width:t.width,height:t.height};if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement)return{width:t.naturalWidth,height:t.naturalHeight};if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)return{width:t.videoWidth,height:t.videoHeight};if(typeof VideoFrame<"u"&&t instanceof VideoFrame)return{width:t.displayWidth,height:t.displayHeight};throw new Error("Unknown image type")}class Qk{}function mw(t,e){const n=el(t),r=e.map(el).filter(i=>i!==void 0);return[n,...r].filter(i=>i!==void 0)}function el(t){if(t!==void 0){if(t===null||typeof t=="string"||typeof t=="number"||typeof t=="boolean")return t;if(t instanceof Error)return t.message;if(Array.isArray(t))return t.map(el);if(typeof t=="object"){if(gw(t)){const e=String(t);if(e!=="[object Object]")return e}return bw(t)?yw(t):t.constructor?.name||"Object"}return String(t)}}function gw(t){return"toString"in t&&typeof t.toString=="function"&&t.toString!==Object.prototype.toString}function bw(t){return"message"in t&&"type"in t}function yw(t){const e=typeof t.type=="string"?t.type:"message",n=typeof t.message=="string"?t.message:"",r=typeof t.lineNum=="number"?t.lineNum:null,i=typeof t.linePos=="number"?t.linePos:null,s=r!==null&&i!==null?` @ ${r}:${i}`:r!==null?` @ ${r}`:"";return`${e}${s}: ${n}`.trim()}class eV{features;disabledFeatures;constructor(e=[],n){this.features=new Set(e),this.disabledFeatures=n||{}}*[Symbol.iterator](){yield*this.features}has(e){return!this.disabledFeatures?.[e]&&this.features.has(e)}}function tV(){if(typeof HTMLCanvasElement>"u")return!1;const t=HTMLCanvasElement.prototype;return"layoutSubtree"in t&&typeof t.requestPaint=="function"}class Mo{get ownsHandle(){return this.props.ownsHandle??!this.props._handle}static defaultProps={...Dm};get[Symbol.toStringTag](){return"Device"}toString(){return`Device(${this.id})`}toJSON(){return this.toString()}id;props;userData={};statsManager=Um;_factories={};timestamp=0;_reused=!1;_moduleData={};wgslLanguageFeatures=new Set;_textureCaps={};_debugGPUTimeQuery=null;constructor(e){this.props={...Mo.defaultProps,...e},this.id=this.props.id||er(this[Symbol.toStringTag].toLowerCase())}getVertexFormatInfo(e){return Ft.getVertexFormatInfo(e)}isVertexFormatSupported(e){return!0}getTextureFormatInfo(e){return Zt.getInfo(e)}getTextureFormatCapabilities(e){let n=this._textureCaps[e];if(!n){const r=this._getDeviceTextureFormatCapabilities(e);n=this._getDeviceSpecificTextureFormatCapabilities(r),this._textureCaps[e]=n}return n}getMipLevelCount(e,n,r=1){const i=Math.max(e,n,r);return 1+Math.floor(Math.log2(i))}isExternalImage(e){return iu(e)}getExternalImageSize(e){return Jm(e)}isTextureFormatSupported(e){return this.getTextureFormatCapabilities(e).create}isTextureFormatFilterable(e){return this.getTextureFormatCapabilities(e).filter}isTextureFormatRenderable(e){return this.getTextureFormatCapabilities(e).render}isTextureFormatCompressed(e){return Zt.isCompressed(e)}getSupportedCompressedTextureFormats(){const e=[];for(const n of Object.keys(ew()))this.isTextureFormatCompressed(n)&&this.isTextureFormatSupported(n)&&e.push(n);return e}pushDebugGroup(e){this.commandEncoder.pushDebugGroup(e)}popDebugGroup(){this.commandEncoder?.popDebugGroup()}insertDebugMarker(e){this.commandEncoder?.insertDebugMarker(e)}loseDevice(){return!1}incrementTimestamp(){return this.timestamp++}reportError(e,n,...r){if(!this.props.onError(e,n)){const s=mw(n,r);return B.error(this.type==="webgl"?"%cWebGL":"%cWebGPU","color: white; background: red; padding: 2px 6px; border-radius: 3px;",e.message,...s)}return()=>{}}debug(){if(this.props.debug)debugger;else B.once(0,`'Type luma.log.set({debug: true}) in console to enable debug breakpoints',
or create a device with the 'debug: true' prop.`)()}getDefaultCanvasContext(){if(!this.canvasContext)throw new Error("Device has no default CanvasContext. See props.createCanvasContext");return this.canvasContext}async createRenderPipelineAsync(e){return this.createRenderPipeline(e)}async createComputePipelineAsync(e){return this.createComputePipeline(e)}createFence(){throw new Error("createFence() not implemented")}beginRenderPass(e){return this.commandEncoder.beginRenderPass(e)}beginComputePass(e){return this.commandEncoder.beginComputePass(e)}writeBufferViaCommandEncoder(e,n,r,i=0){throw new Error("writeBufferViaCommandEncoder() not implemented")}generateMipmapsWebGPU(e){throw new Error("not implemented")}_createSharedRenderPipelineWebGL(e){throw new Error("_createSharedRenderPipelineWebGL() not implemented")}_createBindGroupLayoutWebGPU(e,n){throw new Error("_createBindGroupLayoutWebGPU() not implemented")}_createBindGroupWebGPU(e,n,r,i,s){throw new Error("_createBindGroupWebGPU() not implemented")}_supportsDebugGPUTime(){return this.features.has("timestamp-query")&&!!(this.props.debug||this.props.debugGPUTime)}_enableDebugGPUTime(e=256){if(!this._supportsDebugGPUTime())return null;if(this._debugGPUTimeQuery)return this._debugGPUTimeQuery;try{this._debugGPUTimeQuery=this.createQuerySet({type:"timestamp",count:e}),this.commandEncoder=this.createCommandEncoder({id:this.commandEncoder.props.id,timeProfilingQuerySet:this._debugGPUTimeQuery})}catch{this._debugGPUTimeQuery=null}return this._debugGPUTimeQuery}_disableDebugGPUTime(){this._debugGPUTimeQuery&&(this.commandEncoder.getTimeProfilingQuerySet()===this._debugGPUTimeQuery&&(this.commandEncoder=this.createCommandEncoder({id:this.commandEncoder.props.id})),this._debugGPUTimeQuery.destroy(),this._debugGPUTimeQuery=null)}_isDebugGPUTimeEnabled(){return this._debugGPUTimeQuery!==null}getCanvasContext(){return this.getDefaultCanvasContext()}readPixelsToArrayWebGL(e,n){throw new Error("not implemented")}readPixelsToBufferWebGL(e,n){throw new Error("not implemented")}setParametersWebGL(e){throw new Error("not implemented")}getParametersWebGL(e){throw new Error("not implemented")}withParametersWebGL(e,n){throw new Error("not implemented")}clearWebGL(e){throw new Error("not implemented")}resetWebGL(){throw new Error("not implemented")}getModuleData(e){return this._moduleData[e]||={},this._moduleData[e]}static _getCanvasContextProps(e){return e.createCanvasContext===!0?{}:e.createCanvasContext}_getDeviceTextureFormatCapabilities(e){const n=Zt.getCapabilities(e),r=s=>(typeof s=="string"?this.features.has(s):s)??!0,i=r(n.create);return{format:e,create:i,render:i&&r(n.render),filter:i&&r(n.filter),blend:i&&r(n.blend),store:i&&r(n.store)}}_normalizeBufferProps(e){(e instanceof ArrayBuffer||ArrayBuffer.isView(e))&&(e={data:e});const n={...e};if((e.usage||0)&se.INDEX&&(e.indexType||(e.data instanceof Uint32Array?n.indexType="uint32":e.data instanceof Uint16Array?n.indexType="uint16":e.data instanceof Uint8Array&&(n.data=new Uint16Array(e.data),n.indexType="uint16")),!n.indexType))throw new Error("indices buffer content must be of type uint16 or uint32");return n}}class tr extends rt{static defaultProps={...rt.defaultProps,type:"color-sampler",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge",magFilter:"nearest",minFilter:"nearest",mipmapFilter:"none",lodMinClamp:0,lodMaxClamp:32,compare:"less-equal",maxAnisotropy:1};get[Symbol.toStringTag](){return"Sampler"}constructor(e,n){n=tr.normalizeProps(e,n),super(e,n,tr.defaultProps)}static normalizeProps(e,n){return n}}function Zm(t,e){const n=e instanceof tr?e:t.device.createSampler(e);if(n===t.sampler)return;e instanceof tr||n.transferOwnershipTo(t);const r=t.sampler;t.sampler=n,r?.owner===t&&r.destroy()}const Lh=[],vw=Object.freeze({}),_w={"1d":"1d","2d":"2d","2d-array":"2d",cube:"2d","cube-array":"2d","3d":"3d"};class he extends rt{static SAMPLE=4;static STORAGE=8;static RENDER=16;static COPY_SRC=1;static COPY_DST=2;static TEXTURE=4;static RENDER_ATTACHMENT=16;dimension;baseDimension;format;width;height;depth;mipLevels;samples;byteAlignment;ready=Promise.resolve(this);isReady=!0;updateTimestamp;get[Symbol.toStringTag](){return"Texture"}toString(){return`Texture(${this.id},${this.format},${this.width}x${this.height})`}constructor(e,n,r){if(n=he.normalizeProps(e,n),super(e,n,he.defaultProps),this.dimension=this.props.dimension,this.baseDimension=_w[this.dimension],this.format=this.props.format,this.width=this.props.width,this.height=this.props.height,this.depth=this.props.depth,this.mipLevels=this.props.mipLevels,this.samples=this.props.samples||1,this.dimension==="cube"&&(this.depth=6),this.props.width===void 0||this.props.height===void 0)if(e.isExternalImage(n.data)){const i=e.getExternalImageSize(n.data);this.width=i?.width||1,this.height=i?.height||1}else this.width=1,this.height=1,(this.props.width===void 0||this.props.height===void 0)&&B.warn(`${this} created with undefined width or height. This is deprecated. Use DynamicTexture instead.`)();this.byteAlignment=r?.byteAlignment||1,this.updateTimestamp=e.incrementTimestamp()}clone(e){return this.device.createTexture({...this.props,...e})}setSampler(e){Zm(this,e)}copyImageData(e){const{data:n,depth:r,...i}=e;this.writeData(n,{...i,depthOrArrayLayers:i.depthOrArrayLayers??r})}computeMemoryLayout(e=vw,n){const r=Lh.pop()||{readOptions:{},layoutOptions:{}};try{const i=this._normalizeTextureReadOptions(e,r.readOptions),s=r.layoutOptions;return s.format=this.format,s.width=i.width,s.height=i.height,s.depth=i.depthOrArrayLayers,s.byteAlignment=this.byteAlignment,Zt.computeMemoryLayout(s,n)}finally{Lh.push(r)}}readBuffer(e,n){throw new Error("readBuffer not implemented")}readDataAsync(e){throw new Error("readBuffer not implemented")}writeBuffer(e,n){throw new Error("readBuffer not implemented")}writeData(e,n){throw new Error("readBuffer not implemented")}readDataSyncWebGL(e){throw new Error("readDataSyncWebGL not available")}generateMipmapsWebGL(){throw new Error("generateMipmapsWebGL not available")}static normalizeProps(e,n){const r={...n},{width:i,height:s}=r;return typeof i=="number"&&(r.width=Math.max(1,Math.ceil(i))),typeof s=="number"&&(r.height=Math.max(1,Math.ceil(s))),r}_initializeData(e){this.device.isExternalImage(e)?this.copyExternalImage({image:e,width:this.width,height:this.height,depth:this.depth,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1}):e&&this.copyImageData({data:e,mipLevel:0,x:0,y:0,z:0,aspect:"all"})}_normalizeCopyImageDataOptions(e,n={}){const{data:r,depth:i,depthOrArrayLayers:s}=e;if(this._normalizeTextureWriteOptions(e,n),s===void 0&&i!==void 0){const o=this.dimension==="3d"?Math.max(1,this.depth>>n.mipLevel):this.depth;n.depthOrArrayLayers=Math.min(i,o-n.z)}return n.data=r,n.depth=n.depthOrArrayLayers,n}_normalizeCopyExternalImageOptions(e,n={}){const{width:r,height:i}=e,s=this.device.getExternalImageSize(e.image),o=he._normalizeOptions(e,he.defaultCopyExternalImageOptions,n),a=Math.max(1,this.width>>o.mipLevel),c=this.baseDimension==="1d"?1:Math.max(1,this.height>>o.mipLevel),l=this.dimension==="3d"?Math.max(1,this.depth>>o.mipLevel):this.depth;return o.width=Math.min(r??s.width,a-o.x),o.height=Math.min(i??s.height,c-o.y),o.depth=Math.min(o.depth,l-o.z),o}_normalizeCopyElementImageOptions(e,n={}){const r=he._normalizeOptions(e,he.defaultCopyElementImageOptions,n),i=Math.max(1,this.width>>r.mipLevel),s=this.baseDimension==="1d"?1:Math.max(1,this.height>>r.mipLevel),o=this.dimension==="3d"?Math.max(1,this.depth>>r.mipLevel):this.depth;return r.width=Math.min(r.width??i,i-r.x),r.height=Math.min(r.height??s,s-r.y),r.depth=Math.min(r.depth,o-r.z),r}_normalizeTextureReadOptions(e,n={}){const{depthOrArrayLayers:r}=e,i=he._normalizeOptions(e,he.defaultTextureReadOptions,n),s=Math.max(1,this.width>>i.mipLevel),o=this.baseDimension==="1d"?1:Math.max(1,this.height>>i.mipLevel),a=this.dimension==="3d"?Math.max(1,this.depth>>i.mipLevel):this.depth;return i.width=Math.min(i.width??s,s-i.x),i.height=Math.min(i.height??o,o-i.y),i.depthOrArrayLayers=Math.min(r??a,a-i.z),i}_getSupportedColorReadOptions(e){const n=this._normalizeTextureReadOptions(e),r=Zt.getInfo(this.format);switch(this._validateColorReadAspect(n),this._validateColorReadFormat(r),this.dimension){case"2d":case"cube":case"cube-array":case"2d-array":case"3d":return n;default:throw new Error(`${this} color readback does not support ${this.dimension} textures`)}}_validateColorReadAspect(e){if(e.aspect!=="all")throw new Error(`${this} color readback only supports aspect 'all'`)}_validateColorReadFormat(e){if(e.compressed)throw new Error(`${this} color readback does not support compressed formats (${this.format})`);switch(e.attachment){case"color":return;case"depth":throw new Error(`${this} color readback does not support depth formats (${this.format})`);case"stencil":throw new Error(`${this} color readback does not support stencil formats (${this.format})`);case"depth-stencil":throw new Error(`${this} color readback does not support depth-stencil formats (${this.format})`);default:throw new Error(`${this} color readback does not support format ${this.format}`)}}_normalizeTextureWriteOptions(e,n={}){const{byteOffset:r=0,bytesPerRow:i,rowsPerImage:s}=e;this._normalizeTextureReadOptions(e,n);const o=n;o.byteOffset=r;const a=this.device.getTextureFormatInfo(this.format),c=a.bytesPerPixel*o.width;if(o.bytesPerRow=i??Xm(a,o.width,this.byteAlignment),o.rowsPerImage=s??o.height,o.bytesPerRow<c)throw new Error(`bytesPerRow (${o.bytesPerRow}) must be at least ${c} for ${this.format}`);if(o.rowsPerImage<o.height)throw new Error(`rowsPerImage (${o.rowsPerImage}) must be at least ${o.height} for ${this.format}`);const{bytesPerPixel:l}=a;if(l&&o.bytesPerRow%l!==0)throw new Error(`bytesPerRow (${o.bytesPerRow}) must be a multiple of bytesPerPixel (${l}) for ${this.format}`);return o}_getMipLevelSize(e){const n=Math.max(1,this.width>>e),r=this.baseDimension==="1d"?1:Math.max(1,this.height>>e),i=this.dimension==="3d"?Math.max(1,this.depth>>e):this.depth;return{width:n,height:r,depthOrArrayLayers:i}}getAllocatedByteLength(){let e=0;for(let n=0;n<this.mipLevels;n++){const{width:r,height:i,depthOrArrayLayers:s}=this._getMipLevelSize(n);e+=Zt.computeMemoryLayout({format:this.format,width:r,height:i,depth:s,byteAlignment:1}).byteLength}return e*this.samples}static _normalizeOptions(e,n,r){for(const i in n)r[i]=e[i]===void 0?n[i]:e[i];return r}static defaultProps={...rt.defaultProps,data:null,dimension:"2d",format:"rgba8unorm",usage:he.SAMPLE|he.RENDER|he.COPY_DST,width:void 0,height:void 0,depth:1,mipLevels:1,samples:void 0,sampler:{},view:void 0};static defaultCopyDataOptions={data:void 0,byteOffset:0,bytesPerRow:void 0,rowsPerImage:void 0,width:void 0,height:void 0,depthOrArrayLayers:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all"};static defaultCopyExternalImageOptions={image:void 0,sourceX:0,sourceY:0,width:void 0,height:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1};static defaultCopyElementImageOptions={element:void 0,width:void 0,height:void 0,sourceX:0,sourceY:0,sourceWidth:void 0,sourceHeight:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1};static defaultTextureReadOptions={x:0,y:0,z:0,width:void 0,height:void 0,depthOrArrayLayers:1,mipLevel:0,aspect:"all"}}class os extends rt{get[Symbol.toStringTag](){return"TextureView"}constructor(e,n){super(e,n,os.defaultProps)}static defaultProps={...rt.defaultProps,format:void 0,dimension:void 0,aspect:"all",baseMipLevel:0,mipLevelCount:void 0,baseArrayLayer:0,arrayLayerCount:void 0}}class ca extends rt{width;height;setSampler(e){return Zm(this,e),this}updateTimestamp;get[Symbol.toStringTag](){return"ExternalTexture"}constructor(e,n){super(e,n,ca.defaultProps);const r=this.props.source?e.getExternalImageSize(this.props.source):null;this.width=this.props.width||r?.width||0,this.height=this.props.height||r?.height||0,this.updateTimestamp=e.incrementTimestamp()}static defaultProps={...rt.defaultProps,source:void 0,width:0,height:0,colorSpace:"srgb",sampler:{}}}function xw(t,e,n){let r="";const i=e.split(/\r?\n/),s=t.slice().sort((o,a)=>o.lineNum-a.lineNum);switch(n?.showSourceCode||"no"){case"all":let o=0;for(let a=1;a<=i.length;a++){const c=i[a-1],l=s[o];for(c&&l&&(r+=Qm(c,a,n));s.length>o&&l.lineNum===a;){const u=s[o++];u&&(r+=nc(u,i,u.lineNum,{...n,inlineSource:!1}))}}for(;s.length>o;){const a=s[o++];a&&(r+=nc(a,[],0,{...n,inlineSource:!1}))}return r;case"issues":case"no":for(const a of t)r+=nc(a,i,a.lineNum,{inlineSource:n?.showSourceCode!=="no"});return r}}function nc(t,e,n,r){if(r?.inlineSource){const s=ww(e,n),o=t.linePos>0?`${" ".repeat(t.linePos+5)}^^^
`:"";return`
${s}${o}${t.type.toUpperCase()}: ${t.message}

`}const i=t.type==="error"?"red":"orange";return r?.html?`<div class='luma-compiler-log-${t.type}' style="color:${i};"><b> ${t.type.toUpperCase()}: ${t.message}</b></div>`:`${t.type.toUpperCase()}: ${t.message}`}function ww(t,e,n){let r="";for(let i=e-2;i<=e;i++){const s=t[i-1];s!==void 0&&(r+=Qm(s,e,n))}return r}function Qm(t,e,n){const r=n?.html?Aw(t):t;return`${Sw(String(e),4)}: ${r}${n?.html?"<br/>":`
`}`}function Sw(t,e){let n="";for(let r=t.length;r<e;++r)n+=" ";return n+t}function Aw(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}class su extends rt{get[Symbol.toStringTag](){return"Shader"}stage;source;compilationStatus="pending";constructor(e,n){n={...n,debugShaders:n.debugShaders||e.props.debugShaders||"errors"},super(e,{id:Tw(n),...n},su.defaultProps),this.stage=this.props.stage,this.source=this.props.source}getCompilationInfoSync(){return null}getTranslatedSource(){return null}async debugShader(){const e=this.props.debugShaders;switch(e){case"never":return;case"errors":if(this.compilationStatus==="success")return;break}try{const n=await this.getCompilationInfo();if(e==="warnings"&&n?.length===0)return;this._displayShaderLog(n,this.id)}catch(n){B.warn(`Shader ${this.id}: failed to fetch compilation info during debug logging`,n)()}}_displayShaderLog(e,n){if(typeof document>"u"||!document?.createElement)return;const r=n,i=`${this.stage} shader "${r}"`,s=xw(e,this.source,{showSourceCode:"all",html:!0}),o=this.getTranslatedSource(),a=document.createElement("div");a.innerHTML=`<h1>Compilation error in ${i}</h1>
<div style="display:flex;position:fixed;top:10px;right:20px;gap:2px;">
<button id="copy">Copy source</button><br/>
<button id="close">Close</button>
</div>
<code><pre>${s}</pre></code>`,o&&(a.innerHTML+=`<br /><h1>Translated Source</h1><br /><br /><code><pre>${o}</pre></code>`),a.style.top="0",a.style.left="0",a.style.background="white",a.style.position="fixed",a.style.zIndex="9999",a.style.maxWidth="100vw",a.style.maxHeight="100vh",a.style.overflowY="auto",document.body.appendChild(a),a.querySelector(".luma-compiler-log-error")?.scrollIntoView(),a.querySelector("button#close").onclick=()=>{a.remove()},a.querySelector("button#copy").onclick=()=>{navigator.clipboard.writeText(this.source)}}static defaultProps={...rt.defaultProps,language:"auto",stage:void 0,source:"",sourceMap:null,entryPoint:"main",debugShaders:void 0}}function Tw(t){return Mw(t.source)||t.id||er(`unnamed ${t.stage}-shader`)}function Mw(t,e="unnamed"){return/#define[\s*]SHADER_NAME[\s*]([A-Za-z0-9_-]+)[\s*]/.exec(t)?.[1]??e}function Eo(t,e){return{compare:e?.compare??t.stencilCompare,failOp:e?.failOp??t.stencilFailOperation,depthFailOp:e?.depthFailOp??t.stencilDepthFailOperation,passOp:e?.passOp??t.stencilPassOperation}}function nV(t){return!!(t.stencilFront||t.stencilBack||t.stencilCompare||t.stencilFailOperation||t.stencilDepthFailOperation||t.stencilPassOperation)}function rV(t){if(t.stencilWriteMask===0)return!1;const e=Eo(t,t.stencilFront),n=Eo(t,t.stencilBack);return t.cullMode!=="front"&&Io(e)||t.cullMode!=="back"&&Io(n)}function Io(t){return[t.failOp,t.depthFailOp,t.passOp].some(e=>e!==void 0&&e!=="keep")}function Ew(t,e){const n=e.parameters??{},r=Eo(n,n.stencilFront),i=Eo(n,n.stencilBack),s=r.compare!==void 0&&r.compare!=="always"||i.compare!==void 0&&i.compare!=="always"||Io(r)||Io(i),o=s?e.depthStencilAttachmentFormat??n.depthFormat??"depth24plus-stencil8":n.depthFormat??e.depthStencilAttachmentFormat;if(o&&s){const c=Zt.getInfo(o).attachment;if(c!=="stencil"&&c!=="depth-stencil")throw new Error("Active stencil state requires a stencil attachment format.")}const a=t.preferredDepthFormat;return o??(n.depthWriteEnabled?a==="depth16"?"depth16unorm":a:void 0)}class fn extends rt{get[Symbol.toStringTag](){return"RenderPipeline"}shaderLayout;bufferLayout;linkStatus="pending";hash="";sharedRenderPipeline=null;get isPending(){return this.linkStatus==="pending"||this.vs.compilationStatus==="pending"||this.fs?.compilationStatus==="pending"}get isErrored(){return this.linkStatus==="error"||this.vs.compilationStatus==="error"||this.fs?.compilationStatus==="error"}constructor(e,n){super(e,n,fn.defaultProps),this.shaderLayout=this.props.shaderLayout,this.bufferLayout=this.props.bufferLayout||[],this.sharedRenderPipeline=this.props._sharedRenderPipeline||null}static defaultProps={...rt.defaultProps,vs:null,vertexEntryPoint:"vertexMain",vsConstants:{},fs:null,fragmentEntryPoint:"fragmentMain",fsConstants:{},shaderLayout:null,bufferLayout:[],topology:"triangle-list",colorAttachmentFormats:void 0,depthStencilAttachmentFormat:void 0,parameters:{},varyings:void 0,bufferMode:void 0,disableWarnings:!1,_sharedRenderPipeline:void 0,_uniformBlockLayouts:[],bindings:void 0,bindGroups:void 0}}class Ri extends rt{get[Symbol.toStringTag](){return"ComputePipeline"}hash="";shaderLayout;constructor(e,n){super(e,n,Ri.defaultProps),this.shaderLayout=n.shaderLayout}static defaultProps={...rt.defaultProps,shader:void 0,entryPoint:void 0,constants:{},shaderLayout:void 0}}const di=new WeakMap;class Ln{static defaultProps={...fn.defaultProps};static getDefaultPipelineFactory(e){const n=e.getModuleData("@luma.gl/core");return n.defaultPipelineFactory||=new Ln(e),n.defaultPipelineFactory}static beginAsyncCompilation(e){if(di.has(e))throw new Error("An asynchronous pipeline compilation scope is already active");const n=[];return di.set(e,n),n}static getAsyncCompilation(e){return di.get(e)}static endAsyncCompilation(e,n){if(di.get(e)!==n)throw new Error("The asynchronous pipeline compilation scope is not active");di.delete(e)}device;_hashCounter=0;_hashes={};_renderPipelineCache={};_computePipelineCache={};_pendingRenderPipelineCache={};_pendingComputePipelineCache={};_sharedRenderPipelineCache={};get[Symbol.toStringTag](){return"PipelineFactory"}toString(){return`PipelineFactory(${this.device.id})`}constructor(e){this.device=e}createRenderPipeline(e){if(!this.device.props._cachePipelines)return this.device.createRenderPipeline(e);const n={...fn.defaultProps,...e},r=this._renderPipelineCache,i=this._hashRenderPipeline(n);let s=r[i]?.resource;if(s)r[i].useCount++,this.device.props.debugFactories&&B.log(3,`${this}: ${r[i].resource} reused, count=${r[i].useCount}, (id=${e.id})`)();else{const o=this.device.type==="webgl"&&this.device.props._sharePipelines?this.createSharedRenderPipeline(n):void 0;s=this.device.createRenderPipeline({...n,id:n.id?`${n.id}-cached`:er("unnamed-cached"),_sharedRenderPipeline:o}),s.hash=i,r[i]={resource:s,useCount:1},this.device.props.debugFactories&&B.log(3,`${this}: ${s} created, count=${r[i].useCount}`)()}return s}async createRenderPipelineAsync(e){if(!this.device.props._cachePipelines)return await this.device.createRenderPipelineAsync(e);const n={...fn.defaultProps,...e},r=this._hashRenderPipeline(n);return await this._createPipelineAsync(this._renderPipelineCache,this._pendingRenderPipelineCache,r,()=>{const i=this.device.type==="webgl"&&this.device.props._sharePipelines?this.createSharedRenderPipeline(n):void 0;return this.device.createRenderPipelineAsync({...n,id:n.id?`${n.id}-cached`:er("unnamed-cached"),_sharedRenderPipeline:i})})}createComputePipeline(e){if(!this.device.props._cachePipelines)return this.device.createComputePipeline(e);const n={...Ri.defaultProps,...e},r=this._computePipelineCache,i=this._hashComputePipeline(n);let s=r[i]?.resource;return s?(r[i].useCount++,this.device.props.debugFactories&&B.log(3,`${this}: ${r[i].resource} reused, count=${r[i].useCount}, (id=${e.id})`)()):(s=this.device.createComputePipeline({...n,id:n.id?`${n.id}-cached`:void 0}),s.hash=i,r[i]={resource:s,useCount:1},this.device.props.debugFactories&&B.log(3,`${this}: ${s} created, count=${r[i].useCount}`)()),s}async createComputePipelineAsync(e){if(!this.device.props._cachePipelines)return await this.device.createComputePipelineAsync(e);const n={...Ri.defaultProps,...e},r=this._hashComputePipeline(n);return await this._createPipelineAsync(this._computePipelineCache,this._pendingComputePipelineCache,r,()=>this.device.createComputePipelineAsync({...n,id:n.id?`${n.id}-cached`:void 0}))}release(e){if(!this.device.props._cachePipelines){e.destroy();return}const n=this._getCache(e),r=e.hash;n[r].useCount--,n[r].useCount===0?(this._destroyPipeline(e),this.device.props.debugFactories&&B.log(3,`${this}: ${e} released and destroyed`)()):n[r].useCount<0?(B.error(`${this}: ${e} released, useCount < 0, resetting`)(),n[r].useCount=0):this.device.props.debugFactories&&B.log(3,`${this}: ${e} released, count=${n[r].useCount}`)()}createSharedRenderPipeline(e){const n=this._hashSharedRenderPipeline(e);let r=this._sharedRenderPipelineCache[n];return r||(r={resource:this.device._createSharedRenderPipelineWebGL(e),useCount:0},this._sharedRenderPipelineCache[n]=r),r.useCount++,r.resource}releaseSharedRenderPipeline(e){if(!e.sharedRenderPipeline)return;const n=this._hashSharedRenderPipeline(e.sharedRenderPipeline.props),r=this._sharedRenderPipelineCache[n];r&&(r.useCount--,r.useCount===0&&(r.resource.destroy(),delete this._sharedRenderPipelineCache[n]))}async _createPipelineAsync(e,n,r,i){const s=e[r];if(s)return s.useCount++,s.resource;const o=n[r];if(o)return o.useCount++,await o.promise;const a={promise:void 0,useCount:1};return a.promise=i().then(c=>{delete n[r];const l=e[r];return l?(l.useCount+=a.useCount,c.destroy(),c instanceof fn&&this.releaseSharedRenderPipeline(c),l.resource):(c.hash=r,e[r]={resource:c,useCount:a.useCount},c)}).catch(c=>{throw delete n[r],c}),n[r]=a,await a.promise}_destroyPipeline(e){const n=this._getCache(e);return this.device.props._destroyPipelines?(delete n[e.hash],e.destroy(),e instanceof fn&&this.releaseSharedRenderPipeline(e),!0):!1}_getCache(e){let n;if(e instanceof Ri&&(n=this._computePipelineCache),e instanceof fn&&(n=this._renderPipelineCache),!n)throw new Error(`${this}`);if(!n[e.hash])throw new Error(`${this}: ${e} matched incorrect entry`);return n}_hashComputePipeline(e){const n=this._getHash(e.shader.source),r=this._getHash(JSON.stringify([e.shaderLayout,e.entryPoint??"main",e.constants]));return`${n}/${r}`}_hashRenderPipeline(e){const n=e.vs?this._getHash(e.vs.source):0,r=e.fs?this._getHash(e.fs.source):0,i=this._getWebGLVaryingHash(e),s=this._getHash(JSON.stringify(e.shaderLayout)),o=this._getHash(JSON.stringify(e._uniformBlockLayouts)),a=this._getHash(JSON.stringify(e.bufferLayout)),{type:c}=this.device;if(c==="webgl"){const l=this._getHash(JSON.stringify(e.parameters));return`${c}/R/${n}/${r}V${i}T${e.topology}P${l}SL${s}UBL${o}BL${a}`}else{const u=this._getHash(JSON.stringify({vertexEntryPoint:e.vertexEntryPoint,fragmentEntryPoint:e.fragmentEntryPoint})),f=this._getHash(JSON.stringify(e.parameters)),h=this._getWebGPUAttachmentHash(e);return`${c}/R/${n}/${r}V${i}T${e.topology}EP${u}P${f}SL${s}BL${a}A${h}`}}_hashSharedRenderPipeline(e){const n=e.vs?this._getHash(e.vs.source):0,r=e.fs?this._getHash(e.fs.source):0,i=this._getWebGLVaryingHash(e);return`webgl/S/${n}/${r}V${i}`}_getHash(e){return this._hashes[e]===void 0&&(this._hashes[e]=this._hashCounter++),this._hashes[e]}_getWebGLVaryingHash(e){const{varyings:n=[],bufferMode:r=null}=e;return this._getHash(JSON.stringify({varyings:n,bufferMode:r}))}_getWebGPUAttachmentHash(e){const n=e.colorAttachmentFormats??[this.device.preferredColorFormat],r=Ew(this.device,e)??null;return this._getHash(JSON.stringify({colorAttachmentFormats:n,depthStencilAttachmentFormat:r}))}}class ou{static defaultProps={...su.defaultProps};static getDefaultShaderFactory(e){const n=e.getModuleData("@luma.gl/core");return n.defaultShaderFactory||=new ou(e),n.defaultShaderFactory}device;_cache={};get[Symbol.toStringTag](){return"ShaderFactory"}toString(){return`${this[Symbol.toStringTag]}(${this.device.id})`}constructor(e){this.device=e}createShader(e){if(!this.device.props._cacheShaders)return this.device.createShader(e);const n=this._hashShader(e);let r=this._cache[n];if(r)r.useCount++,this.device.props.debugFactories&&B.log(3,`${this}: Reusing shader ${r.resource.id} count=${r.useCount}`)();else{const i=this.device.createShader({...e,id:e.id?`${e.id}-cached`:void 0});this._cache[n]=r={resource:i,useCount:1},this.device.props.debugFactories&&B.log(3,`${this}: Created new shader ${i.id}`)()}return r.resource}release(e){if(!this.device.props._cacheShaders){e.destroy();return}const n=this._hashShader(e),r=this._cache[n];if(r)if(r.useCount--,r.useCount===0)this.device.props._destroyShaders&&(delete this._cache[n],r.resource.destroy(),this.device.props.debugFactories&&B.log(3,`${this}: Releasing shader ${e.id}, destroyed`)());else{if(r.useCount<0)throw new Error(`ShaderFactory: Shader ${e.id} released too many times`);this.device.props.debugFactories&&B.log(3,`${this}: Releasing shader ${e.id} count=${r.useCount}`)()}}_hashShader(e){return`${e.stage}:${e.source}`}}const Rh="uniforms";function eg(t,e,n){const r=e.toLowerCase(),i=r.endsWith(Rh)?r.slice(0,-Rh.length):void 0,s=t.bindings.find(o=>o.name===e||i!==void 0&&o.name.toLowerCase()===i);return!s&&!n?.ignoreWarnings&&B.warn(`Binding ${e} not set: Not found in shader layout.`)(),s||null}function Iw(t,e){if(!e)return{};if(Cw(e))return Object.fromEntries(Object.entries(e).map(([i,s])=>[Number(i),{...s}]));const n={};for(const[r,i]of Object.entries(e)){const o=eg(t,r)?.group??0;n[o]||={},n[o][r]=i}return n}function iV(t){const e={};for(const n of Object.values(t))Object.assign(e,n);return e}function Cw(t){const e=Object.keys(t);return e.length>0&&e.every(n=>/^\d+$/.test(n))}let Vs;function tg(t){return(!Vs||Vs.byteLength<t)&&(Vs=new ArrayBuffer(t)),Vs}function sV(t,e){const n=tg(t.BYTES_PER_ELEMENT*e);return new t(n,0,e)}function Lw(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Co(t){return Array.isArray(t)?t.length===0||typeof t[0]=="number":Lw(t)}class Rw{layout;constructor(e){this.layout=e}has(e){return!!this.layout.fields[e]}get(e){const n=this.layout.fields[e];return n?{offset:n.offset,size:n.size}:void 0}getFlatUniformValues(e){const n={};for(const[r,i]of Object.entries(e)){const s=this.layout.uniformTypes[r];s?this._flattenCompositeValue(n,r,s,i):this.layout.fields[r]&&(n[r]=i)}return n}getData(e){const n=tg(this.layout.byteLength);new Uint8Array(n,0,this.layout.byteLength).fill(0);const r={i32:new Int32Array(n),u32:new Uint32Array(n),f32:new Float32Array(n),f16:new Uint16Array(n)},i=this.getFlatUniformValues(e);for(const[s,o]of Object.entries(i))this._writeLeafValue(r,s,o);return new Uint8Array(n,0,this.layout.byteLength)}_flattenCompositeValue(e,n,r,i){if(i!==void 0){if(typeof r=="string"||this.layout.fields[n]){e[n]=i;return}if(Array.isArray(r)){const s=r[0],o=r[1];if(Array.isArray(s))throw new Error(`Nested arrays are not supported for ${n}`);if(typeof s=="string"&&Co(i)){this._flattenPackedArray(e,n,s,o,i);return}if(!Array.isArray(i)){B.warn(`Unsupported uniform array value for ${n}:`,i)();return}for(let a=0;a<Math.min(i.length,o);a++){const c=i[a];c!==void 0&&this._flattenCompositeValue(e,`${n}[${a}]`,s,c)}return}if($m(r)&&Nw(i)){for(const[s,o]of Object.entries(i)){if(o===void 0)continue;const a=`${n}.${s}`;this._flattenCompositeValue(e,a,r[s],o)}return}B.warn(`Unsupported uniform value for ${n}:`,i)()}}_flattenPackedArray(e,n,r,i,s){const o=s,c=sa(r,this.layout.layout).components;for(let l=0;l<i;l++){const u=l*c;if(u>=o.length)break;c===1?e[`${n}[${l}]`]=Number(o[u]):e[`${n}[${l}]`]=Pw(s,u,u+c)}}_writeLeafValue(e,n,r){const i=this.layout.fields[n];if(!i){B.warn(`Uniform ${n} not found in layout`)();return}const{type:s,components:o,columns:a,rows:c,offset:l,columnStride:u}=i,f=e[s];if(o===1){f[l]=Number(r);return}const h=r;if(a===1){for(let p=0;p<o;p++)f[l+p]=Number(h[p]??0);return}let d=0;for(let p=0;p<a;p++){const m=l+p*u;for(let g=0;g<c;g++)f[m+g]=Number(h[d++]??0)}}}function Nw(t){return!!t&&typeof t=="object"&&!Array.isArray(t)&&!ArrayBuffer.isView(t)}function Pw(t,e,n){return Array.prototype.slice.call(t,e,n)}const Bw=128;function Ow(t,e,n=16){if(t===e)return!0;const r=t,i=e;if(!Co(r)||!Co(i)||r.length!==i.length)return!1;const s=Math.min(n,Bw);if(r.length>s)return!1;for(let o=0;o<r.length;++o)if(i[o]!==r[o])return!1;return!0}function Fw(t){return Co(t)?t.slice():t}class Dw{name;uniforms={};modifiedUniforms={};modified=!0;bindingLayout={};needsRedraw="initialized";constructor(e){if(this.name=e?.name||"unnamed",e?.name&&e?.shaderLayout){const n=e?.shaderLayout.bindings?.find(i=>i.type==="uniform"&&i.name===e?.name);if(!n)throw new Error(e?.name);const r=n;for(const i of r.uniforms||[])this.bindingLayout[i.name]=i}}setUniforms(e){for(const[n,r]of Object.entries(e))this._setUniform(n,r)&&!this.needsRedraw&&this.setNeedsRedraw(`${this.name}.${n}=${r}`)}setNeedsRedraw(e){this.needsRedraw=this.needsRedraw||e}getAllUniforms(){return this.modifiedUniforms={},this.needsRedraw=!1,this.uniforms||{}}_setUniform(e,n){return Ow(this.uniforms[e],n)?!1:(this.uniforms[e]=Fw(n),this.modifiedUniforms[e]=!0,this.modified=!0,!0)}}const Uw=1024;class tl{device;uniformBlocks=new Map;shaderBlockLayouts=new Map;shaderBlockWriters=new Map;uniformBuffers=new Map;constructor(e,n){this.device=e;for(const[r,i]of Object.entries(n)){const s=r,o=B1(i.uniformTypes??{},{layout:i.layout??kw(e)}),a=new Rw(o);this.shaderBlockLayouts.set(s,o),this.shaderBlockWriters.set(s,a);const c=new Dw({name:r});c.setUniforms(a.getFlatUniformValues(i.defaultUniforms||{})),this.uniformBlocks.set(s,c)}}destroy(){for(const e of this.uniformBuffers.values())e.destroy()}setUniforms(e,n){for(const[r,i]of Object.entries(e)){const s=r,a=this.shaderBlockWriters.get(s)?.getFlatUniformValues(i||{});this.uniformBlocks.get(s)?.setUniforms(a||{})}this.updateUniformBuffers(n)}getUniformBufferByteLength(e){const n=this.shaderBlockLayouts.get(e)?.byteLength||0;return Math.max(n,Uw)}getUniformBufferData(e){const n=this.uniformBlocks.get(e)?.getAllUniforms()||{};return this.shaderBlockWriters.get(e)?.getData(n)||new Uint8Array(0)}createUniformBuffer(e,n){n&&this.setUniforms(n);const r=this.getUniformBufferByteLength(e),i=this.device.createBuffer({usage:se.UNIFORM|se.COPY_DST,byteLength:r}),s=this.getUniformBufferData(e);return i.write(s),i}getManagedUniformBuffer(e){if(!this.uniformBuffers.get(e)){const n=this.getUniformBufferByteLength(e),r=this.device.createBuffer({usage:se.UNIFORM|se.COPY_DST,byteLength:n});this.uniformBuffers.set(e,r)}return this.uniformBuffers.get(e)}updateUniformBuffers(e){let n=!1;for(const r of this.uniformBlocks.keys()){const i=this.updateUniformBuffer(r,e);n||=i}return n&&B.log(3,`UniformStore.updateUniformBuffers(): ${n}`)(),n}updateUniformBuffer(e,n){const r=this.uniformBlocks.get(e);let i=this.uniformBuffers.get(e),s=!1;if(i&&r?.needsRedraw){s||=r.needsRedraw;const o=this.getUniformBufferData(e);if(i=this.uniformBuffers.get(e),i&&(n?this.device.writeBufferViaCommandEncoder(n,i,o):i.write(o)),B.level>=4){const a=this.uniformBlocks.get(e)?.getAllUniforms();B.log(4,`Writing to uniform buffer ${String(e)}`,o,a)()}}return s}}function kw(t){return t.type==="webgpu"?"wgsl-uniform":"std140"}function nl(t){return t.attributes?t.attributes.map(e=>e.attribute):[t.name]}function Vw(t){return Object.fromEntries(t.attributes.map(e=>[e.name,e.location]))}function Nh(t){let e=1/0;for(const n of t)n!==void 0&&(e=Math.min(e,n));return e}function jw(t,e,n){Gw(e);const r=new Map;for(const i of e){const s=$w(i);if(i.attributes)for(const o of i.attributes)r.has(o.attribute)||r.set(o.attribute,{bufferName:i.name,stepMode:i.stepMode,vertexFormat:o.format,byteOffset:o.byteOffset,byteStride:s});else i.format&&!r.has(i.name)&&r.set(i.name,{bufferName:i.name,stepMode:i.stepMode,vertexFormat:i.format,byteOffset:0,byteStride:s})}return t.attributes.map(i=>{const s=r.get(i.name);!s&&n?.warnOnMissingBufferLayout&&B.warn(`layout for attribute "${i.name}" not present in buffer layout`)();const o=Kr.getAttributeShaderTypeInfo(i.type),a=s?.vertexFormat||Ft.getCompatibleVertexFormat(o);return{attributeName:i.name,bufferName:s?.bufferName||i.name,location:i.location,vertexFormat:a,byteOffset:s?.byteOffset??0,byteStride:s?.byteStride??Ft.getVertexFormatInfo(a).byteLength,stepMode:s?.stepMode||i.stepMode||(i.name.startsWith("instance")?"instance":"vertex")}}).sort((i,s)=>i.location-s.location)}function Gw(t){for(const e of t)(e.attributes&&e.format||!e.attributes&&!e.format)&&B.warn(`BufferLayout ${e.name} must have either 'attributes' or 'format' field`)()}function $w(t){if(typeof t.byteStride=="number")return t.byteStride;if(t.attributes){let e=0;for(const n of t.attributes)e+=Ft.getVertexFormatInfo(n.format).byteLength;return e}return Ft.getVertexFormatInfo(t.format).byteLength}function zw(t,e){const n={},r=jw(t,e,{warnOnMissingBufferLayout:!0});for(const i of r){const s=Hw(t,i);n[i.attributeName]=s}return n}function Hw(t,e){const n=Ww(t,e.attributeName),r=Kr.getAttributeShaderTypeInfo(n.type),i=e.vertexFormat,s=Ft.getVertexFormatInfo(i);return{attributeName:e.attributeName,bufferName:e.bufferName,location:n.location,shaderType:n.type,primitiveType:r.primitiveType,shaderComponents:r.components,vertexFormat:i,bufferDataType:s.type,bufferComponents:s.components,normalized:s.normalized,integer:r.integer,stepMode:e.stepMode,byteOffset:e.byteOffset,byteStride:e.byteStride}}function Ww(t,e){const n=t.attributes.find(r=>r.name===e);return n||B.warn(`shader layout attribute "${e}" not present in shader`)(),n||null}class Kw{name;playing=!0;speed=1;startTime=0;constructor(e={}){this.name=e.name||"unnamed",Object.assign(this,e)}setTime(e){if(!this.playing)return;const r=(e/1e3-this.startTime)*this.speed;this.applyTime(r)}}class qw{clips;animations;constructor(e){this.clips=e,this.animations=e}animate(e){B.warn(`${this.constructor.name}#animate is deprecated. Use ${this.constructor.name}#setTime instead`)(),this.setTime(e)}setTime(e){this.clips.forEach(n=>n.setTime(e))}getAnimations(){return this.clips}}function Xw(t,e,n="vector"){const{input:r,output:i,interpolation:s="LINEAR"}=e;if(!r.length||!i.length||!Number.isFinite(t))return null;const o=r.length-1;if(t<=r[0]||o===0)return rc(i,s,0,n);if(t>=r[o])return rc(i,s,o,n);let a=0,c=o;for(;c-a>1;){const d=Math.floor((a+c)/2);r[d]<=t?a=d:c=d}const l=r[a],f=r[c]-l;if(f<=0||s==="STEP")return rc(i,s,a,n);const h=(t-l)/f;switch(s){case"LINEAR":{const d=i[a],p=i[c];return!d||!p?null:n==="quaternion"?rl(d,p,h):Yw(d,p,h)}case"CUBICSPLINE":{const d=i[a*3+1],p=i[a*3+2],m=i[c*3],g=i[c*3+1];if(!d||!p||!m||!g)return null;const v=Jw(d,p,m,g,f,h);return n==="quaternion"?Er(v):v}default:return null}}function rl(t,e,n){const r=Er(t),i=Er(e);let s=r.reduce((f,h,d)=>f+h*i[d],0);const o=s<0?-1:1;if(s=Math.min(Math.abs(s),1),s>.9995)return Er(r.map((f,h)=>f+n*(i[h]*o-f)));const a=Math.acos(s),c=Math.sin(a),l=Math.sin((1-n)*a)/c,u=Math.sin(n*a)/c*o;return Er(r.map((f,h)=>f*l+i[h]*u))}function rc(t,e,n,r){const i=t[e==="CUBICSPLINE"?n*3+1:n];return i?r==="quaternion"?Er(i):[...i]:null}function Yw(t,e,n){return t.map((r,i)=>(1-n)*r+n*e[i])}function Jw(t,e,n,r,i,s){const o=s*s,a=o*s;return t.map((c,l)=>(2*a-3*o+1)*c+(a-2*o+s)*e[l]*i+(-2*a+3*o)*r[l]+(a-o)*n[l]*i)}function Er(t){const e=Math.hypot(...t);return e>0?t.map(n=>n/e):[0,0,0,1]}class Mi{name;times;values;interpolation;valueType;binding;constructor(e){this.name=e.name||e.binding.id||"unnamed",this.times=e.times,this.values=e.values,this.interpolation=e.interpolation||"LINEAR",this.valueType=e.valueType||"vector",this.binding=e.binding}get duration(){return this.times[this.times.length-1]||0}get sampler(){return{input:this.times,output:this.values,interpolation:this.interpolation}}evaluate(e){return Xw(e,this.sampler,this.valueType)}}class au{name;tracks;duration;constructor(e){this.name=e.name||"unnamed",this.tracks=e.tracks,this.duration=e.duration??Math.max(0,...e.tracks.map(n=>n.duration))}}class Zw{clip;mixer;time=0;timeScale;weight;loop;repetitions;paused=!1;playing=!1;elapsedTime=0;fade=null;constructor(e,n,r={}){this.mixer=e,this.clip=n,this.loop=r.loop||"repeat",this.repetitions=r.repetitions??Number.POSITIVE_INFINITY,this.timeScale=r.timeScale??1,this.weight=r.weight??1}play(){return this.playing=!0,this.paused=!1,this}pause(){return this.paused=!0,this}resume(){return this.playing=!0,this.paused=!1,this}stop(){return this.playing=!1,this.paused=!1,this.fade=null,this.reset()}reset(){return this.elapsedTime=0,this.time=0,this}setTime(e){return this.elapsedTime=e,this.time=this.resolveLocalTime(e),this}setLoop(e,n=Number.POSITIVE_INFINITY){return this.loop=e,this.repetitions=n,this.time=this.resolveLocalTime(this.elapsedTime),this}setEffectiveWeight(e){return this.weight=Math.max(0,e),this.fade=null,this}setEffectiveTimeScale(e){return this.timeScale=e,this}fadeIn(e){return this.scheduleFade(1,e)}fadeOut(e){return this.scheduleFade(0,e)}crossFadeTo(e,n){return e.weight=0,e.play().fadeIn(n),this.fadeOut(n)}crossFadeFrom(e,n){return e.crossFadeTo(this,n),this}advance(e){!this.playing||this.paused||(this.advanceFade(Math.abs(e)),this.elapsedTime+=e*this.timeScale,this.time=this.resolveLocalTime(this.elapsedTime),this.hasFinished()&&(this.playing=!1))}get shouldApply(){return(this.playing||this.hasFinished())&&this.weight>0}scheduleFade(e,n){return n<=0?(this.weight=e,this.fade=null,this):(this.fade={duration:n,elapsedTime:0,startWeight:this.weight,endWeight:e},this)}advanceFade(e){if(!this.fade)return;this.fade.elapsedTime+=e;const n=Math.min(this.fade.elapsedTime/this.fade.duration,1);this.weight=this.fade.startWeight+(this.fade.endWeight-this.fade.startWeight)*n,n===1&&(this.fade=null)}hasFinished(){const e=this.clip.duration;return e<=0?this.loop==="once":this.loop==="once"?this.elapsedTime>=e||this.elapsedTime<0:Number.isFinite(this.repetitions)&&Math.abs(this.elapsedTime)>=e*this.repetitions}resolveLocalTime(e){const n=this.clip.duration;if(n<=0)return 0;if(this.loop==="once")return Math.min(Math.max(e,0),n);if(Number.isFinite(this.repetitions)&&Math.abs(e)>=n*this.repetitions)return this.loop==="ping-pong"&&this.repetitions%2===0||e<0?0:n;const r=e>=0&&e<n?e:(e%n+n)%n;if(this.loop==="repeat")return r;const i=Math.floor(e/n);return Math.abs(i%2)===0?r:n-r}}class cu{time=0;timeScale=1;clips=new Map;actions=new Map;initialValues=new Map;constructor(e=[]){e.forEach(n=>this.addClip(n))}addClip(e){return this.clips.set(e.name,e),this}clipAction(e,n){const r=typeof e=="string"?this.clips.get(e):e;if(!r)throw new Error(`Unknown animation clip: ${e}`);this.addClip(r);let i=this.actions.get(r);return i||(i=new Zw(this,r,n),this.actions.set(r,i)),i}getAction(e){const n=this.clips.get(e);return n?this.actions.get(n):void 0}update(e){return this.advance(e),this.applyValues(),this}advance(e){const n=e*this.timeScale;return this.time+=n,this.actions.forEach(r=>r.advance(n)),this}setTime(e){return this.time=e,this.actions.forEach(n=>{n.paused||n.setTime(e*n.timeScale)}),this.applyValues(),this}stopAllAction(){return this.actions.forEach(e=>e.stop()),this}applyValues(){const e=new Map;this.actions.forEach(n=>{!n.shouldApply&&!(n.playing&&n.weight===0)||n.clip.tracks.forEach(r=>{const i=r.evaluate(n.time);if(!i)return;const s=r.binding.id||r.binding;if(!this.initialValues.has(s)){const l=r.binding.getValue?.();l&&this.initialValues.set(s,[...l])}if(n.weight===0&&!this.initialValues.has(s))return;const o=e.get(s);if(!o){e.set(s,{binding:r.binding,value:[...i],valueType:r.valueType,weight:n.weight});return}if(n.weight===0)return;const a=o.weight+n.weight,c=n.weight/a;o.value=r.valueType==="quaternion"?rl(o.value,i,c):o.value.map((l,u)=>l+(i[u]-l)*c),o.weight=a})}),e.forEach(({binding:n,value:r,valueType:i,weight:s},o)=>{const a=s<1?this.initialValues.get(o):void 0;a&&a.length===r.length&&(r=i==="quaternion"?rl(a,r,s):r.map((c,l)=>a[l]+(c-a[l])*s)),n.setValue(r)})}}function Ph(t,e,n={},r){const i=(d,p=0)=>({layout:null,estimatedByteLength:p,fallbackReason:d});if(n.enabled===!1)return i("disabled");if(!t.length)return i("no-animations");const s=n.sampleRate??30,o=n.maxFrames??8192,a=n.maxBytes??64*1024*1024;if(!Number.isFinite(s)||s<=0||!Number.isSafeInteger(o)||o<=0||!Number.isSafeInteger(a)||a<=0)return i("invalid-options");if(new Set(t.map(d=>d.name)).size!==t.length)return i("unsupported-scene");let c=0;const l=[];for(const{name:d,duration:p}of t){if(!Number.isFinite(p)||p<0)return i("invalid-animation");const m=Math.max(1,Math.ceil(p*s)+1);if(!Number.isSafeInteger(m)||c+m>o)return i("frame-budget");l.push({name:d,duration:p,frameOffset:c,frameCount:m}),c+=m}let u=0,f=0,h=0;for(const{jointCount:d,morphTargetCount:p,count:m=1}of e){if(!Number.isSafeInteger(d)||d<0||!Number.isSafeInteger(p)||p<0||!Number.isSafeInteger(m)||m<1)return i("invalid-options");const g=lu(d,p),v=c*g*16;h=Math.max(h,g),f=Math.max(f,v),u+=v*m}if(!Number.isSafeInteger(u)||u>a)return i("byte-budget",u);if(r?.type==="webgpu"){if(f>Math.min(r.limits.maxBufferSize,r.limits.maxStorageBufferBindingSize))return i("buffer-limit",u)}else if(r&&(h>r.limits.maxTextureDimension2D||c>r.limits.maxTextureDimension2D))return i("texture-limit",u);return{layout:{sampleRate:s,frameCount:c,clips:l},estimatedByteLength:u}}function lu(t,e){return 4+t*4+e}function Bh(t,e,n){const r=Math.min(Math.max(e,0)*n,t.frameCount-1),i=Math.floor(r),s=Math.min(i+1,t.frameCount-1);return[t.frameOffset+i,t.frameOffset+s,r-i]}const ic={};function la(t="id"){ic[t]=ic[t]||1;const e=ic[t]++;return`${t}-${e}`}function sc(t,e){if(!t)throw new Error(e)}class il{id;matrix=new ie;display=!0;selectable=!0;hoverable=!0;position=new _e;rotation=new _e;scale=new _e(1,1,1);metadata={};userData={};props={};constructor(e={}){const{id:n}=e;this.id=n||la(this.constructor.name),this._setScenegraphNodeProps(e)}getBounds(){return null}destroy(){}delete(){this.destroy()}setProps(e){return this._setScenegraphNodeProps(e),this}toString(){return`{type: ScenegraphNode, id: ${this.id})}`}setPosition(e){return sc(e.length===3,"setPosition requires vector argument"),this.position=e,this}setRotation(e){return sc(e.length===3||e.length===4,"setRotation requires vector argument"),this.rotation=e,this}setScale(e){return sc(e.length===3,"setScale requires vector argument"),this.scale=e,this}setMatrix(e,n=!0){n?this.matrix.copy(e):this.matrix=e}setMatrixComponents(e){const{position:n,rotation:r,scale:i,update:s=!0}=e;return n&&this.setPosition(n),r&&this.setRotation(r),i&&this.setScale(i),s&&this.updateMatrix(),this}updateMatrix(){if(this.matrix.identity(),this.matrix.translate(this.position),this.rotation.length===4){const e=new ie().fromQuaternion(this.rotation);this.matrix.multiplyRight(e)}else this.matrix.rotateXYZ(this.rotation);return this.matrix.scale(this.scale),this}update({position:e,rotation:n,scale:r}={}){return e&&this.setPosition(e),n&&this.setRotation(n),r&&this.setScale(r),this.updateMatrix(),this}getCoordinateUniforms(e,n){n=n||this.matrix;const r=new ie(e).multiplyRight(n),i=r.invert(),s=i.transpose();return{viewMatrix:e,modelMatrix:n,objectMatrix:n,worldMatrix:r,worldInverseMatrix:i,worldInverseTransposeMatrix:s}}_setScenegraphNodeProps(e){e.selectable!==void 0&&(this.selectable=e.selectable),e.hoverable!==void 0&&(this.hoverable=e.hoverable),e.display!==void 0&&(this.display=e.display),e?.position&&this.setPosition(e.position),e?.rotation&&this.setRotation(e.rotation),e?.scale&&this.setScale(e.scale),this.updateMatrix(),e?.matrix&&this.setMatrix(e.matrix),Object.assign(this.props,e)}}function ng(){return[[1/0,1/0,1/0],[-1/0,-1/0,-1/0]]}function rg(t,e,n){const r=new ie(n);for(let i=0;i<8;i++){const s=new _e(e[i&1?1:0][0],e[i&2?1:0][1],e[i&4?1:0][2]);r.transformAsPoint(s,s);for(let o=0;o<3;o++)t[0][o]=Math.min(t[0][o],s[o]),t[1][o]=Math.max(t[1][o],s[o])}}function ig(t){return Number.isFinite(t[0][0])}class Ne extends il{children;transformSource;constructor(e={}){e=Array.isArray(e)?{children:e}:e;const{children:n=[]}=e;B.assert(n.every(r=>r instanceof il),"every child must an instance of ScenegraphNode"),super(e),this.children=n,this.transformSource=e.transformSource??null}getBounds(){const e=ng();return this.traverse((n,{worldMatrix:r})=>{const i=n.getBounds();if(!i)return;const s=new ie(r).multiplyRight(n.matrix);rg(e,i,s)}),ig(e)?e:null}destroy(){this.children.forEach(e=>e.destroy()),this.removeAll(),super.destroy()}add(...e){for(const n of e)Array.isArray(n)?this.add(...n):this.children.push(n);return this}remove(e){const n=this.children,r=n.indexOf(e);return r>-1&&n.splice(r,1),this}removeAll(){return this.children=[],this}findNode(e){const n=this.findNodes(e);if(n.length>1)throw new Error(`Ambiguous scenegraph path: ${e} (${n.length} matches)`);return n[0]}findNodes(e){const n=e.startsWith("/"),r=e==="/"?[]:(n?e.slice(1):e).split("/").map(c=>{if(!c||/~(?![01])/.test(c))throw new Error(`Invalid scenegraph path: ${e}`);return c.replace(/~1/g,"/").replace(/~0/g,"~")}),i=[],s=[],o=new Set,a=[{node:this,depth:0}];for(;a.length;){const{node:c,depth:l}=a.pop();j(!o.has(c)),o.add(c),s.length=l,s.push(c.id);const u=s.length-r.length;if((n?u===1:u>=0)&&r.every((f,h)=>f===s[u+h])&&i.push(c),c instanceof Ne)for(let f=c.children.length-1;f>=0;f--)a.push({node:c.children[f],depth:l+1})}return i}traverse(e,{worldMatrix:n=new ie}={}){if(!this.display)return;const r=new ie(n).multiplyRight(this.matrix);for(const i of this.children)i.display&&(i instanceof Ne?i.traverse(e,{worldMatrix:r}):e(i,{worldMatrix:r}))}traverseDepthSorted(e,{viewMatrix:n,worldMatrix:r=new ie,order:i="back-to-front"}){const s=new ie(n),o=[];this.traverse((c,l)=>{const u=c.getBounds(),f=u?new _e(u[0]).add(u[1]).divide([2,2,2]):new _e,h=new ie(l.worldMatrix).multiplyRight(c.matrix);h.transformAsPoint(f,f),s.transformAsPoint(f,f),o.push({node:c,context:{worldMatrix:h,bounds:u,depth:-f[2]},index:o.length})},{worldMatrix:new ie(r)});const a=i==="back-to-front"?-1:1;o.sort((c,l)=>a*(c.context.depth-l.context.depth)||c.index-l.index);for(const{node:c,context:l}of o)e(c,l)}preorderTraversal(e,{worldMatrix:n=new ie}={}){const r=new ie(n).multiplyRight(this.matrix);e(this,{worldMatrix:r});for(const i of this.children)i instanceof Ne?i.preorderTraversal(e,{worldMatrix:r}):e(i,{worldMatrix:r})}}class mn extends il{model;gpuAnimation;instanceMatrices;bounds=null;managedResources;constructor(e){super(e),this.model=e.model,this.gpuAnimation=e.gpuAnimation,this.managedResources=e.managedResources||[],this.instanceMatrices=e.instanceMatrices||null,this.bounds=e.bounds?this.instanceMatrices?Qw(e.bounds,this.instanceMatrices):e.bounds:null,this.setProps(e)}destroy(){this.model&&(this.model.destroy(),this.model=null),this.managedResources.forEach(e=>e.destroy()),this.managedResources=[]}getBounds(){return this.bounds}draw(e){return this.model.draw(e)}}function Qw(t,e){const n=ng();for(const r of e)rg(n,t,r);return ig(n)?n:null}const eS=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype),Symbol.toStringTag).get;function tS(t){return ArrayBuffer.isView(t)?eS.call(t):void 0}function Oh(t){const e=tS(t);return e!==void 0&&e!=="BigInt64Array"&&e!=="BigUint64Array"}let nS=0,rS=class{constructor(e){this.userData={},this.id=e.id||`geometry-${++nS}`,this.topology=e.topology,this.attributes={};let n=e.indices?Fh(e.indices):void 0;for(const[r,i]of Object.entries(e.attributes||{})){const s=Fh(i);if((r==="POSITION"||r==="positions")&&(s.size||(s.size=3)),r==="indices"){if(n)throw new Error("Geometry has multiple index attributes");n=s}else this.attributes[r]=s}if(n){if(!(n.value instanceof Uint16Array||n.value instanceof Uint32Array))throw new Error("Geometry indices must be a Uint16Array or Uint32Array");n.size=1,this.indices=n,iS(n,this.attributes)}if(this.vertexCount=e.vertexCount??sS(this.attributes,this.indices),!Number.isInteger(this.vertexCount)||this.vertexCount<0)throw new Error("Geometry vertexCount must be a non-negative integer")}getVertexCount(){return this.vertexCount}getAttributes(){return this.indices?{indices:this.indices,...this.attributes}:this.attributes}};function Fh(t){const e=Oh(t)?{value:t}:{...t};if(!Oh(e.value))throw new Error("Geometry attributes must contain a typed-array value");if(e.size!==void 0&&(!Number.isInteger(e.size)||e.size<1))throw new Error("Geometry attribute size must be a positive integer");if(e.size&&e.value.length%e.size!==0)throw new Error("Geometry attribute length must be divisible by its size");return e}function iS(t,e){let n=-1;for(const r of t.value)n=Math.max(n,Number(r));for(const[r,i]of Object.entries(e))if(!i.constant&&i.size){const s=i.value.length/i.size;if(n>=s)throw new Error(`Geometry index ${n} exceeds ${r} vertex count ${s}`)}}function sS(t,e){if(e)return e.value.length;let n=1/0;for(const r of Object.values(t))!r.constant&&r.size&&(n=Math.min(n,r.value.length/r.size));if(!Number.isFinite(n))throw new Error("Geometry has no countable attributes");return n}class uu extends rS{bufferLayout;constructor(e){const n={},r=new Map;for(const[o,a]of Object.entries(e.attributes)){const c=as(o),l=r.get(c);l&&delete n[l],r.set(c,o),n[o]=a}const i=e.indices,s=i instanceof Uint8Array?new Uint16Array(i):i&&!ArrayBuffer.isView(i)&&i.value instanceof Uint8Array?{...i,value:new Uint16Array(i.value)}:i;super({...e,attributes:n,indices:s});for(const[o,a]of Object.entries(n))!ArrayBuffer.isView(a)&&Object.isExtensible(a)&&o!=="indices"&&(Object.assign(a,this.attributes[o]),this.attributes[o]=a);this.bufferLayout=e.bufferLayout||sg(this.attributes)}}function as(t){switch(t){case"POSITION":return"positions";case"NORMAL":return"normals";case"TEXCOORD_0":return"texCoords";case"TEXCOORD_1":return"texCoords1";case"COLOR_0":return"colors";default:return t}}function sg(t){const e=[];for(const[n,r]of Object.entries(t)){if(!r)continue;const{value:i,size:s,normalized:o}=r;if(s===void 0)throw new Error(`Attribute ${n} is missing a size`);e.push({name:as(n),format:Ft.getVertexFormatFromAttribute(i,s,o)})}return e}function og(t,e={}){const n=e.bufferName||"geometry";if(oS(t,n))return t;const r=e.minAttributeAlignment||4,i=aS(t,e.attributes),s=[];let o=0,a=1/0;for(const[u,f]of i){if(!f)continue;if(f.constant)throw new Error(`Attribute ${u} is constant`);const{value:h,size:d,normalized:p}=f;if(!ArrayBuffer.isView(h))throw new Error(`Attribute ${u} is missing typed array data`);if(d===void 0)throw new Error(`Attribute ${u} is missing a size`);const m=Ft.getVertexFormatFromAttribute(h,d,p),g=Ft.getVertexFormatInfo(m);o=Dh(o,r),s.push({sourceName:u,attributeName:as(u),value:h,size:d,format:m,byteOffset:o,byteLength:g.byteLength}),o+=g.byteLength;const v=h.length/d;if(!Number.isInteger(v))throw new Error(`Attribute ${u} length is not divisible by size`);a=Math.min(a,v)}if(s.length===0||!Number.isFinite(a))throw new Error(`Geometry ${t.id} has no interleavable attributes`);const c=Dh(o,r),l=new ArrayBuffer(a*c);for(const u of s)cS(l,a,c,u);return new uu({id:t.id,topology:t.topology||"triangle-list",vertexCount:t.vertexCount,indices:t.indices,attributes:{[n]:{value:new Uint8Array(l),size:c,byteStride:c}},bufferLayout:[{name:n,stepMode:"vertex",byteStride:c,attributes:s.map(u=>({attribute:u.attributeName,format:u.format,byteOffset:u.byteOffset}))}]})}function oS(t,e){if(t.bufferLayout?.length!==1)return!1;const n=t.bufferLayout[0];return n.name===e&&!!n.attributes?.length&&!!t.attributes[e]}function aS(t,e){const n=new Map,r=e||Object.keys(t.attributes);for(const i of r){const s=t.attributes[i];s&&n.set(as(i),[i,s])}return Array.from(n.values())}function cS(t,e,n,r){const i=r.value.constructor,s=i.BYTES_PER_ELEMENT;if(r.byteOffset%s!==0||n%s!==0)throw new Error(`Attribute ${r.sourceName} is not aligned to its component type`);const o=new i(t),a=r.value,c=r.byteOffset/s,l=n/s;for(let u=0;u<e;u++){const f=u*r.size,h=u*l+c;for(let d=0;d<r.size;d++)o[h+d]=a[f+d]}}function Dh(t,e){return Math.ceil(t/e)*e}function fu(t){const e=t.value;if(e instanceof Float32Array)return e;const n=new Float32Array(e.length),r=ag(e),i=e instanceof Int8Array||e instanceof Int16Array||e instanceof Int32Array;for(let s=0;s<e.length;s++){const o=Number(e[s]);n[s]=t.normalized&&r?i?Math.max(o/r,-1):o/r:o}return n}function lS(t,e,n){const r={};for(const i of["POSITION","NORMAL","TANGENT"]){const s=t[i];if(!s)continue;const o=new Float32Array(s),a=i==="TANGENT"?4:3,c=Math.floor(s.length/a);for(let l=0;l<Math.min(e.length,n.length);l++){const u=n[l],f=e[l][i];if(!u||!f)continue;const h=i==="TANGENT"&&f.length===c*4?4:3;for(let d=0;d<c;d++){const p=d*a,m=d*h;for(let g=0;g<3;g++)o[p+g]+=(f[m+g]||0)*u}}i!=="POSITION"&&hS(o,a),r[i]=o}return r}function uS(t,e,n,r){const i={};for(const f of["POSITION","NORMAL","TANGENT"]){const h=e.attributes[f];h&&(i[f]=fu(h))}const s=lS(i,n,r),o={};for(const[f,h]of Object.entries(e.attributes))h&&(o[f]=h);for(const f of["POSITION","NORMAL","TANGENT"]){const h=s[f],d=o[f];h&&d&&(o[f]={...d,value:fS(d,h)})}const a=new uu({id:e.id,topology:e.topology||"triangle-list",vertexCount:e.vertexCount,indices:e.indices,attributes:o,bufferLayout:e.bufferLayout}),l=og(a).attributes.geometry?.value,u=t._gpuGeometry?.attributes.geometry||t.bufferAttributes.geometry;if(l&&u){u.write(l);return}for(const f of["POSITION","NORMAL","TANGENT"]){const h=s[f];if(h){const d=f==="POSITION"?"positions":f==="NORMAL"?"normals":"TANGENT";t.bufferAttributes[d]?.write(h)}}}function fS(t,e){if(t.value instanceof Float32Array)return e;const n=t.value.slice(),r=ag(n),i=n instanceof Int8Array||n instanceof Int16Array||n instanceof Int32Array;for(let s=0;s<e.length;s++){const o=e[s];n[s]=t.normalized&&r?Math.round(Math.max(i?-1:0,Math.min(1,o))*r):o}return n}function ag(t){return t instanceof Int8Array?127:t instanceof Uint8Array||t instanceof Uint8ClampedArray?255:t instanceof Int16Array?32767:t instanceof Uint16Array?65535:t instanceof Int32Array?2147483647:t instanceof Uint32Array?4294967295:0}function hS(t,e){for(let n=0;n<t.length;n+=e){const r=Math.hypot(t[n],t[n+1],t[n+2]);r>0&&(t[n]/=r,t[n+1]/=r,t[n+2]/=r)}}function cg(t,e){t.userData.morphWeights=[...e];const n=t.userData.morphMeshes||[];for(const r of n)r.preorderTraversal(i=>{if(!(i instanceof mn))return;const s=i.userData.morphTargets;if(!s)return;const o=i.userData.morphWeightTransport;if(o){dS(o,e),i.userData.morphWeights=[...e];return}uS(i.model,s.geometry,s.targets,e),i.userData.morphWeights=[...e]})}function dS(t,e){t.values.fill(0),t.values.set(e.slice(0,t.values.length)),t.data instanceof se?t.data.write(t.values):t.data.writeData(t.values,{width:t.packedTargetCount,height:1})}function lg(t,e,n={}){return{id:n.id,...e==="translation"||e==="rotation"||e==="scale"||e==="weights"?{poseTarget:{node:t,property:e}}:{},getValue:()=>{switch(e){case"translation":return Array.from(t.position);case"rotation":return Array.from(t.rotation);case"scale":return Array.from(t.scale);case"weights":return Array.from(t.userData.morphWeights??[]);case"visibility":return[t.display?1:0];case"selectable":return[t.selectable?1:0];case"hoverable":return[t.hoverable?1:0]}},setValue:r=>{switch(e){case"translation":t.setPosition(r).updateMatrix();break;case"rotation":t.setRotation(r).updateMatrix();break;case"scale":t.setScale(r).updateMatrix();break;case"weights":cg(t,r);break;case"selectable":t.setProps({selectable:r[0]!==0});break;case"hoverable":t.setProps({hoverable:r[0]!==0});break;case"visibility":t.setProps({display:r[0]!==0}),n.onVisibilityChange?.();break}}}}function ug(t){const{joints:e,meshNode:n,worldMatrices:r,inverseBindMatrices:i,target:s}=t,o=e.length,a=s&&s.length===o*16?s:new Float32Array(o*16),c=n?r.get(n)||n.matrix:void 0,l=c?new ie(c).invert():null;for(let u=0;u<o;u++){const f=e[u],h=r.get(f)||f.matrix,d=l?new ie(l).multiplyRight(h):new ie(h),p=u*16;if(i&&i.length>=p+16){const m=new ie;for(let g=0;g<16;g++)m[g]=i[p+g];d.multiplyRight(m)}a.set(d,p)}return a}class pS{layout;animationJointCount;morphTargetCount;animationFrames;animationFrameValues;animationFrameStride;animationParameters;animationParameterBuffer;animationBlend;animationBlendBuffer;constructor(e,n,r,i,s=1,o="scenegraph-animation"){this.layout=n,this.animationJointCount=r,this.morphTargetCount=i,this.animationFrameStride=lu(r,i),this.animationFrameValues=new Float32Array(n.frameCount*this.animationFrameStride*4),this.animationParameters=new Float32Array(s*4),this.animationBlend=new Float32Array(s*4),this.animationFrames=sl(e,`${o}-frames`,this.animationFrameValues,this.animationFrameStride,n.frameCount);try{this.animationParameterBuffer=e.createBuffer({id:`${o}-instanceAnimationFrames`,data:this.animationParameters,usage:se.VERTEX|se.COPY_DST});try{this.animationBlendBuffer=e.createBuffer({id:`${o}-instanceAnimationBlend`,data:this.animationBlend,usage:se.VERTEX|se.COPY_DST})}catch(a){throw this.animationParameterBuffer.destroy(),a}}catch(a){throw this.animationFrames.destroy(),a}}get defines(){return{HAS_GPU_CROWD_ANIMATION:!0,CROWD_ANIMATION_FRAME_STRIDE:this.animationFrameStride}}get bindings(){return{gpuAnimationFrames:this.animationFrames}}get attributes(){return{instanceAnimationFrames:this.animationParameterBuffer,instanceAnimationBlend:this.animationBlendBuffer}}get bufferLayout(){return[{name:"instanceAnimationFrames",format:"float32x4",stepMode:"instance"},{name:"instanceAnimationBlend",format:"float32x4",stepMode:"instance"}]}upload(){this.animationFrames instanceof se?this.animationFrames.write(this.animationFrameValues):this.animationFrames.writeData(this.animationFrameValues,{width:this.animationFrameStride,height:this.layout.frameCount})}destroy(){this.animationParameterBuffer.destroy(),this.animationBlendBuffer.destroy(),this.animationFrames.destroy()}}function sl(t,e,n,r,i){if(t.type==="webgpu")return t.createBuffer({id:e,data:n,usage:se.STORAGE|se.COPY_DST});const s=t.createTexture({id:e,format:"rgba32float",width:r,height:i,usage:he.SAMPLE|he.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}});try{return s.writeData(n,{width:r,height:i}),s}catch(o){throw s.destroy(),o}}function mS(t){return new au({name:t.name,duration:t.duration,tracks:t.tracks.filter(e=>!e.binding.poseTarget)})}function gS({scenes:t,clips:e,layout:n,targets:r,skins:i=[]}){const s=new Map,o=h=>{const d=s.get(h);if(d)return d;const p=new Ne({id:h.id});s.set(h,p),Uh(h,p);for(const m of h.children)m instanceof Ne&&p.add(o(m));return p},a=t.map(o),c=kh(a),l=r.map(({node:h,resources:d,relativeToBindPose:p})=>{const m=s.get(h);j(m&&d.layout===n);const g=i.find(y=>y.node===h);j(!g||!d.animationJointCount||g.joints.length<=d.animationJointCount);const v=g?.joints.map(o);return{pose:m,resources:d,inverseBind:p?new ie(c.get(m)).invert():null,joints:v,inverseBindMatrices:g?.inverseBindMatrices}});try{const h=new cu,d=new Map;for(const p of n.clips){h.stopAllAction();for(const[y,b]of s)Uh(y,b);const m=e.find(y=>y.name===p.name);j(m);const g=m.tracks.flatMap(y=>{const b=y.binding.poseTarget,_=b&&s.get(b.node);if(!_||!b)return[];let x=d.get(y.binding);return x||(x=lg(_,b.property,{id:y.binding.id}),d.set(y.binding,x)),[new Mi({...y,binding:x})]}),v=h.clipAction(new au({name:p.name,duration:p.duration,tracks:g})).setLoop("once",1).play();for(let y=0;y<p.frameCount;y++){v.setTime(Math.min(y/n.sampleRate,p.duration)),h.update(0);const b=kh(a);for(const{pose:_,resources:x,inverseBind:S,joints:I,inverseBindMatrices:L}of l){const N=(p.frameOffset+y)*x.animationFrameStride*4,P=x.animationFrameValues,U=b.get(_);P.set(S?new ie(S).multiplyRight(U):U,N),I&&x.animationJointCount&&ug({joints:I,meshNode:_,worldMatrices:b,inverseBindMatrices:L,target:P.subarray(N+16,N+16+I.length*16)});const F=_.userData.morphWeights,G=N+16+x.animationJointCount*16;for(let k=0;k<x.morphTargetCount;k++)P[G+k*4]=F?.[k]??0}}}for(const{resources:p}of r)p.upload()}finally{for(const h of s.values())h.destroy()}const u=r.map(h=>h.resources),f=new Map(n.clips.map(h=>[h.name,h]));return h=>bS(h,n,f,u)}function bS(t,e,n,r){const i=t.getAnimations().filter(h=>h.action.shouldApply&&h.action.weight>0);j(i.length<=2);const s=i.find(h=>h.name===t.activeClip)||i[0],o=s&&n.get(s.name)||e.clips[0],a=i.find(h=>h!==s),c=a&&n.get(a.name),l=Bh(o,s?.action.time||0,e.sampleRate),u=c&&a?Bh(c,a.action.time,e.sampleRate):[0,0,0],f=(s?.action.weight||0)+(a?.action.weight||0);for(const h of r)h.animationParameters.set([...l,s?.action.weight||1]),h.animationBlend.set([...u,c&&a&&f>0?a.action.weight/f:0]),h.animationParameterBuffer.write(h.animationParameters),h.animationBlendBuffer.write(h.animationBlend)}function Uh(t,e){e.setProps({position:Array.from(t.position),rotation:Array.from(t.rotation),scale:Array.from(t.scale),matrix:Array.from(t.matrix)}),e.userData.morphWeights=t.userData.morphWeights}function kh(t){const e=new Map;for(const n of t)n.preorderTraversal((r,{worldMatrix:i})=>{r instanceof Ne&&e.set(r,i)});return e}const Lt="(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)",Rt="\\s*",$i=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${Rt}@group\\(\\s*(\\d+)\\s*\\)${Rt}${Lt}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Rt}@binding\\(\\s*(auto|\\d+)\\s*\\)${Rt}${Lt}`,"g")],ol=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${Rt}@group\\(\\s*(\\d+)\\s*\\)${Rt}${Lt}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Rt}@binding\\(\\s*(auto|\\d+)\\s*\\)${Rt}${Lt}`,"g")],yS=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)${Rt}@group\\(\\s*(\\d+)\\s*\\)${Rt}${Lt}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Rt}@binding\\(\\s*(\\d+)\\s*\\)${Rt}${Lt}`,"g")],vS=[new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${Lt}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)\\s*${Lt}`,"g"),new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${Lt}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${Lt}`,"g")];function Dn(t){const e=t.split("");let n=0,r=0,i=!1,s=!1,o=!1;for(;n<t.length;){const a=t[n],c=t[n+1];if(s){o?o=!1:a==="\\"?o=!0:a==='"'&&(s=!1),n++;continue}if(i){a===`
`||a==="\r"?i=!1:e[n]=" ",n++;continue}if(r>0){if(a==="/"&&c==="*"){e[n]=" ",e[n+1]=" ",r++,n+=2;continue}if(a==="*"&&c==="/"){e[n]=" ",e[n+1]=" ",r--,n+=2;continue}a!==`
`&&a!=="\r"&&(e[n]=" "),n++;continue}if(a==='"'){s=!0,n++;continue}if(a==="/"&&c==="/"){e[n]=" ",e[n+1]=" ",i=!0,n+=2;continue}if(a==="/"&&c==="*"){e[n]=" ",e[n+1]=" ",r=1,n+=2;continue}n++}return e.join("")}function Xr(t,e){const n=Dn(t),r=[];for(const i of e){i.lastIndex=0;let s;for(s=i.exec(n);s;){const o=i===e[0],a=s.index,c=s[0].length;r.push({match:t.slice(a,a+c),index:a,length:c,bindingToken:s[o?1:2],groupToken:s[o?2:1],accessDeclaration:s[3]?.trim(),name:s[4]}),s=i.exec(n)}}return r.sort((i,s)=>i.index-s.index)}function fg(t,e,n){const r=Xr(t,e);if(!r.length)return t;let i="",s=0;for(const o of r)i+=t.slice(s,o.index),i+=n(o),s=o.index+o.length;return i+=t.slice(s),i}function hg(t){return/@binding\(\s*auto\s*\)/.test(Dn(t))}function _S(t,e){return Xr(t,e===$i||e===ol?vS:e).find(r=>r.bindingToken==="auto")}function xS(t,e={}){const n=dg(t),r=wS(n);if(!r)return null;const i=SS(n,r);if(!i)return null;const s=TS(n,r,i);if(!s)return null;if(e.scanVertexAttributes===!1)return{attributes:[],bindings:s};const o=AS(n,r);if(!o)return null;const a=LS(n,r,i,o,e.vertexEntryPoint);return a?{attributes:a,bindings:s}:null}function dg(t){const e=Dn(t),n=/[A-Za-z_][A-Za-z0-9_]*|(?:0[xX][0-9A-Fa-f]+|\d+)|[@(){}<>\[\]:,;=]/g,r=[];let i=n.exec(e);for(;i;)r.push({value:i[0],index:i.index}),i=n.exec(e);return r}function wS(t){const e=[];let n=0;for(const r of t){if(r.value==="}"&&n===0)return null;e.push(n),r.value==="{"?n++:r.value==="}"&&n--}return n===0?e:null}function SS(t,e){const n=new Map;for(let r=0;r<t.length;r++){if(e[r]!==0||t[r].value!=="alias")continue;const i=t[r+1]?.value;if(!cs(i)||t[r+2]?.value!=="="||n.has(i))return null;const s=gg(t,e,r+3,";");if(s<0||s===r+3)return null;n.set(i,Lo(t.slice(r+3,s))),r=s}return n}function AS(t,e){const n=new Map;for(let r=0;r<t.length;r++){if(e[r]!==0||t[r].value!=="struct")continue;const i=t[r+1]?.value,s=r+2;if(!cs(i)||n.has(i)||t[s]?.value!=="{")return null;const o=du(t,s,"{","}");if(o<0)return null;n.set(i,t.slice(s+1,o)),r=o}return n}function TS(t,e,n){const r=[],i=new Set,s=new Set;for(let o=0;o<t.length;o++){if(e[o]!==0||t[o].value!=="var")continue;const a=bg(t,e,o),c=t.slice(a,o),l=al(c,"group"),u=al(c,"binding");if(l===null||u===null||l===void 0!=(u===void 0))return null;if(l===void 0||u===void 0)continue;let f=o+1,h=[];if(t[f]?.value==="<"){const y=du(t,f,"<",">");if(y<0)return null;const b=ua(t.slice(f+1,y),",");if(!b)return null;h=b.map(Lo),f=y+1}const d=t[f]?.value;if(!cs(d)||t[f+1]?.value!==":")return null;const p=gg(t,e,f+2,";");if(p<0||p===f+2)return null;const m=hu(Lo(t.slice(f+2,p)),n);if(!m)return null;const g=MS({name:d,group:l,location:u,addressSpace:h,resourceType:m}),v=`${l}:${u}`;if(!g||i.has(v)||s.has(d))return null;r.push(g),i.add(v),s.add(d),o=p}return CS(r),r.sort((o,a)=>o.group-a.group||o.location-a.location||o.name.localeCompare(a.name))}function MS(t){const{name:e,group:n,location:r,addressSpace:i,resourceType:s}=t,o={name:e,group:n,location:r};if(i[0]==="uniform"&&i.length===1)return{...o,type:"uniform"};if(i[0]==="storage"&&i.length<=2){const a=i[1]||"read";return a==="read"?{...o,type:"read-only-storage"}:a==="read_write"?{...o,type:"storage"}:null}return i.length>0?null:s==="sampler"||s==="sampler_comparison"?{...o,type:"sampler",...s==="sampler_comparison"?{samplerType:"comparison"}:{}}:s==="texture_external"?{...o,type:"external-texture"}:ES(o,s)||IS(o,s)}function ES(t,e){const n=/^texture_storage_(1d|2d|2d_array|3d)<([A-Za-z0-9_]+),(read|write|read_write)>$/.exec(e);if(!n)return null;const r={read:"read-only",write:"write-only",read_write:"read-write"}[n[3]];return{...t,type:"storage",format:n[2],access:r,viewDimension:cl(n[1])}}function IS(t,e){const n=/^texture_(multisampled_)?(1d|2d|2d_array|cube|cube_array|3d)<(f32|i32|u32)>$/.exec(e);if(n){if(n[1]&&n[2]!=="2d")return null;const i={f32:"float",i32:"sint",u32:"uint"}[n[3]];return{...t,type:"texture",viewDimension:cl(n[2]),sampleType:i,multisampled:!!n[1]}}const r=/^texture_depth_(multisampled_)?(2d|2d_array|cube|cube_array)$/.exec(e);return!r||r[1]&&r[2]!=="2d"?null:{...t,type:"texture",viewDimension:cl(r[2]),sampleType:"depth",multisampled:!!r[1]}}function CS(t){for(const e of t){if(e.type!=="sampler"||e.samplerType||!e.name.endsWith("Sampler"))continue;const n=e.name.slice(0,-7);t.find(i=>i.type==="texture"&&i.name===n&&i.group===e.group)?.sampleType==="depth"&&(e.samplerType="non-filtering")}}function LS(t,e,n,r,i){const s=RS(t,e);if(!s)return null;const o=s.filter(d=>d.vertex),a=i?o.find(d=>d.name===i):o.length===1?o[0]:void 0;if(!a)return o.length===0&&!i?[]:null;const c=ua(a.parameters,",");if(!c)return null;const l=[],u=new Set,f=new Set,h=new Set;for(const d of c)if(d.length>0&&!pg({declaration:d,aliases:n,structures:r,attributes:l,attributeLocations:u,attributeNames:f,visitedStructures:h}))return null;return l.sort((d,p)=>d.location-p.location||d.name.localeCompare(p.name))}function RS(t,e){const n=[],r=new Set;for(let i=0;i<t.length;i++){if(e[i]!==0||t[i].value!=="fn")continue;const s=t[i+1]?.value,o=i+2;if(!cs(s)||r.has(s)||t[o]?.value!=="(")return null;const a=du(t,o,"(",")");if(a<0)return null;const c=bg(t,e,i);n.push({name:s,vertex:mg(t.slice(c,i),"vertex"),parameters:t.slice(o+1,a)}),r.add(s),i=a}return n}function pg(t){const{declaration:e,aliases:n,structures:r,attributes:i,attributeLocations:s,attributeNames:o,visitedStructures:a}=t,c=BS(e,":");if(c<1||c===e.length-1)return!1;const l=OS(e.slice(0,c)),u=al(e.slice(0,c),"location"),f=mg(e.slice(0,c),"builtin"),h=hu(Lo(e.slice(c+1)),n);if(!l||u===null||!h||u!==void 0&&f)return!1;if(u!==void 0){const m=PS(h);return!m||s.has(u)||o.has(l)?!1:(i.push({name:l,location:u,type:m}),s.add(u),o.add(l),!0)}if(f)return!0;const d=r.get(h);if(!d||a.has(h))return!1;const p=ua(d,",");if(!p)return!1;a.add(h);for(const m of p)if(m.length>0&&!pg({...t,declaration:m}))return!1;return a.delete(h),!0}function hu(t,e,n=new Set){const r=dg(t);let i="";for(const s of r){const o=e.get(s.value);if(!o){i+=NS(s.value);continue}if(n.has(s.value))return null;const a=new Set(n);a.add(s.value);const c=hu(o,e,a);if(!c)return null;i+=c}return i}function NS(t){const e=/^(vec[234]|mat[234]x[234])([fiuh])$/.exec(t);if(!e)return t;const n={f:"f32",i:"i32",u:"u32",h:"f16"}[e[2]];return`${e[1]}<${n}>`}function PS(t){return/^(?:i32|u32|f32|f16|vec[234]<(?:i32|u32|f32|f16)>)$/.test(t)?t:null}function al(t,e){let n;for(let r=0;r<t.length;r++)if(!(t[r].value!=="@"||t[r+1]?.value!==e)){if(n!==void 0||t[r+2]?.value!=="("||!/^\d+$/.test(t[r+3]?.value||"")||t[r+4]?.value!==")")return null;n=Number(t[r+3].value)}return n}function mg(t,e){return t.some((n,r)=>n.value==="@"&&t[r+1]?.value===e)}function cl(t){return t.replace("_","-")}function du(t,e,n,r){let i=0;for(let s=e;s<t.length;s++)if(t[s].value===n)i++;else if(t[s].value===r&&--i===0)return s;return-1}function ua(t,e){const n=[];let r=0;const i={"(":0,"<":0,"[":0,"{":0},s=Object.keys(i),o={")":"(",">":"<","]":"[","}":"{"};for(let a=0;a<t.length;a++){const c=t[a].value;if(c===e&&s.every(l=>i[l]===0)){n.push(t.slice(r,a)),r=a+1;continue}if(c in i)i[c]++;else if(c in o){const l=o[c];if(i[l]--,i[l]<0)return null}}return s.every(a=>i[a]===0)?(n.push(t.slice(r)),n):null}function BS(t,e){const n=ua(t,e);return n&&n.length===2?n[0].length:-1}function gg(t,e,n,r){for(let i=n;i<t.length;i++)if(e[i]===0&&t[i].value===r)return i;return-1}function bg(t,e,n){for(let r=n-1;r>=0;r--)if(t[r].value===";"&&e[r]===0||t[r].value==="}"&&e[r]===1)return r+1;return 0}function OS(t){for(let e=t.length-1;e>=0;e--)if(cs(t[e].value))return t[e].value;return null}function Lo(t){return t.map(e=>e.value).join("")}function cs(t){return!!(t&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(t))}function Qt(t,e){if(!t){const n=new Error(e||"shaders: assertion failed.");throw Error.captureStackTrace?.(n,Qt),n}}const oc={number:{type:"number",validate(t,e){return Number.isFinite(t)&&typeof e=="object"&&(e.max===void 0||t<=e.max)&&(e.min===void 0||t>=e.min)}},array:{type:"array",validate(t,e){return Array.isArray(t)||ArrayBuffer.isView(t)}}};function FS(t){const e={};for(const[n,r]of Object.entries(t))e[n]=DS(r);return e}function DS(t){let e=Vh(t);if(e!=="object")return{value:t,...oc[e],type:e};if(typeof t=="object")return t?t.type!==void 0?{...t,...oc[t.type],type:t.type}:t.value===void 0?{type:"object",value:t}:(e=Vh(t.value),{...t,...oc[e],type:e}):{type:"object",value:null};throw new Error("props")}function Vh(t){return Array.isArray(t)||ArrayBuffer.isView(t)?"array":typeof t}function pu(t){t.map(e=>US(e))}function US(t){if(t.instance)return;pu(t.dependencies||[]);const{propTypes:e={},deprecations:n=[]}=t,r={parsedDeprecations:kS(n),normalizedInjections:{vertex:{},fragment:{}}};e&&(r.propValidators=FS(e)),t.instance=r;let i={};e&&(i=Object.entries(e).reduce((s,[o,a])=>{const c=a?.value;return c&&(s[o]=c),s},{})),t.defaultUniforms={...t.defaultUniforms,...i}}function yg(t,e,n){t.deprecations?.forEach(r=>{r.regex?.test(e)&&(r.deprecated?n.deprecated(r.old,r.new)():n.removed(r.old,r.new)())})}function kS(t){return t.forEach(e=>{e.type==="function"?e.regex=new RegExp(`\\b${e.old}\\(`):e.regex=new RegExp(`${e.type} ${e.old};`)}),t}function kr(t){const e=new Set,n=new Set,r=[],i=new Map;function s(c){const l=i.get(c.name);if(l&&l!==c)throw new Error(`Shader module name collision: Multiple different module objects share the name "${c.name}". Each module object must have a unique name.`);i.set(c.name,c)}function o(c,l){if(n.has(c)){const f=[...l,c.name].join(" -> ");throw new Error(`Shader module dependency cycle detected: ${f}`)}if(e.has(c))return;s(c),n.add(c);const u=[...l,c.name];if(c.dependencies)for(const f of c.dependencies)o(f,u);n.delete(c),e.add(c),r.push(c)}for(const c of t)o(c,[]);const a=new Set;for(const c of r)c.implements!==void 0&&(Qt(!a.has(c.implements)),a.add(c.implements));return pu(r),r}const VS=`#ifdef MODULE_LOGDEPTH
  logdepth_adjustPosition(gl_Position);
#endif
`,jS=`#ifdef MODULE_MATERIAL
  fragColor = material_filterColor(fragColor);
#endif

#ifdef MODULE_LIGHTING
  fragColor = lighting_filterColor(fragColor);
#endif

#ifdef MODULE_FOG
  fragColor = fog_filterColor(fragColor);
#endif

#ifdef MODULE_PICKING
  fragColor = picking_filterHighlightColor(fragColor);
  fragColor = picking_filterPickingColor(fragColor);
#endif

#ifdef MODULE_LOGDEPTH
  logdepth_setFragDepth();
#endif
`,GS={vertex:VS,fragment:jS},jh=/void\s+main\s*\([^)]*\)\s*\{\n?/,Gh=/}\n?[^{}]*$/,ac=[],go="__LUMA_INJECT_DECLARATIONS__";function mu(t,e,n){const r={};for(const i of t){const s=i[e];if(s===void 0)continue;if(i.stage!=="vertex"&&i.stage!=="fragment"||i.target.includes(":"))throw new Error("Shader injection targets require an explicit stage and unqualified target");const o=`${i.stage==="vertex"?"vs":"fs"}:${i.target}`;if(!/^(vs|fs):(?:#(?:decl|main-start|main-end)|[A-Za-z_][A-Za-z0-9_]*)$/.test(o))throw new Error(`Shader injection target "${o}" must be a named shader injection target`);r[o]||=[],r[o].push({injection:s,order:i.order??0,...n?{pluginName:n}:{}})}return r}function Ro(t,e,n,r=!1,i="glsl",s={}){const o=e==="vertex";for(const a in n){const c=n[a];c.sort((u,f)=>u.order-f.order),ac.length=c.length;for(let u=0,f=c.length;u<f;++u)ac[u]=c[u].injection;const l=`${ac.join(`
`)}
`;switch(a){case"vs:#decl":(i==="wgsl"||o)&&(t=t.replace(go,l));break;case"vs:#main-start":(i==="wgsl"||o)&&(t=i==="wgsl"?js(t,"vertex",l,"start",s.vertex):t.replace(jh,u=>u+l));break;case"vs:#main-end":(i==="wgsl"||o)&&(t=i==="wgsl"?js(t,"vertex",l,"end",s.vertex):t.replace(Gh,u=>l+u));break;case"fs:#decl":(i==="wgsl"||!o)&&(t=t.replace(go,l));break;case"fs:#main-start":(i==="wgsl"||!o)&&(t=i==="wgsl"?js(t,"fragment",l,"start",s.fragment):t.replace(jh,u=>u+l));break;case"fs:#main-end":(i==="wgsl"||!o)&&(t=i==="wgsl"?js(t,"fragment",l,"end",s.fragment):t.replace(Gh,u=>l+u));break;default:t=t.replace(a,u=>u+l)}}return t=t.replace(go,""),r&&(t=t.replace(/\}\s*$/,a=>a+GS[e])),t}function js(t,e,n,r,i){const s=$S(t,e,i);if(!s)return t;if(r==="start"){const o=s.openBraceIndex+1;return`${t.slice(0,o)}
${n}${t.slice(o)}`}return`${t.slice(0,s.closeBraceIndex)}${n}${t.slice(s.closeBraceIndex)}`}function $S(t,e,n){const r=e==="vertex"?"@vertex":"@fragment",i=t.indexOf(r);if(i<0)return null;const s=n?t.search(new RegExp(`\\bfn\\s+${zS(n)}\\s*\\(`)):t.indexOf("fn",i);if(s<0)return null;const o=t.indexOf("{",s);if(o<0)return null;let a=0;for(let c=o;c<t.length;c++){const l=t[c];if(l==="{")a++;else if(l==="}"&&(a--,a===0))return{openBraceIndex:o,closeBraceIndex:c}}return null}function zS(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function HS(t=[],e){const n={modules:[],injectionTargets:[],defines:{},injections:{},vertexInputs:{},interStageVariables:{}};for(const s of t)KS(n,s,e);const{vertexInputs:r,interStageVariables:i}=n;for(const s of Object.keys(i))if(r[s])throw new Error(`ShaderPlugin name "${s}" cannot be both a vertex input and a varying`);return n}function WS(t=[],e=[],n={}){const r=[...t],i=new Map;for(const s of r){const o=i.get(s.name);o&&o!==s&&n.onConflict?.(s.name,o,s),o||i.set(s.name,s)}for(const s of e){const o=i.get(s.name);o&&o!==s&&n.onConflict?.(s.name,o,s),o||(r.push(s),i.set(s.name,s))}return r}function KS(t,e,n){e.module&&t.modules.push(e.module),e.defines&&Object.assign(t.defines,e.defines);for(const[s,o]of Object.entries(e.vertexInputs||{})){$h(s,"vertex input");const a=t.vertexInputs[s];if(a&&a!==o)throw new Error(`ShaderPlugin vertex input "${s}" has conflicting types "${a}" and "${o}"`);t.vertexInputs[s]=o}for(const[s,o]of Object.entries(e.interStageVariables||{})){$h(s,"varying");const a=qS(s,o),c=t.interStageVariables[s];if(c&&(c.type!==a.type||c.interpolation!==a.interpolation))throw new Error(`ShaderPlugin varying "${s}" has conflicting declarations "${c.type}/${c.interpolation}" and "${a.type}/${a.interpolation}"`);t.interStageVariables[s]=a}for(const s of e.injectionTargets||[]){const o=s[n];if(!o)continue;const a=`${s.stage==="vertex"?"vs":"fs"}:${s.name}`;if(!/^(vs|fs):[A-Za-z_][A-Za-z0-9_]*$/.test(a))throw new Error(`Invalid ShaderPlugin injection target ${a}`);const c=t.injectionTargets.find(u=>u.stage===s.stage&&u.name===s.name),l=c?.[n];if(l&&(l.parameters!==o.parameters||(l.returnType||"void")!==(o.returnType||"void")||l.header!==o.header||l.footer!==o.footer))throw new Error(`Conflicting ShaderPlugin injection target ${a}`);c||t.injectionTargets.push({name:s.name,stage:s.stage,[n]:o})}const r=Array.isArray(e.injections)?e.injections:Object.entries(e.injections||{}).flatMap(([s,o])=>{const a=XS(s,n);if(a===void 0)return[];const[c,...l]=a.split(":");if(c!=="vs"&&c!=="fs")throw new Error(`Invalid ShaderPlugin injection ${s}`);return[{stage:c==="vs"?"vertex":"fragment",target:l.join(":"),[n]:o}]}),i=mu(r,n,e.name);for(const[s,o]of Object.entries(i))t.injections[s]||=[],t.injections[s].push(...o)}function $h(t,e){if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(t)||t.startsWith("_luma_"))throw new Error(`ShaderPlugin ${e} "${t}" must be a valid non-reserved identifier`)}function qS(t,e){const{primitiveType:n}=Kr.getAttributeShaderTypeInfo(e.type),r=n==="i32"||n==="u32",i=e.interpolation||(r?"flat":"smooth");if(r&&i==="smooth")throw new Error(`ShaderPlugin integer varying "${t}" must use flat interpolation`);return{type:e.type,interpolation:i}}function XS(t,e){const n=/^(glsl|wgsl):([\s\S]+)$/.exec(t);return n?n[1]===e?n[2]:void 0:t}const YS=/^(?:uniform\s+)?(?:(?:lowp|mediump|highp)\s+)?[A-Za-z0-9_]+(?:<[^>]+>)?\s+([A-Za-z0-9_]+)(?:\s*\[[^\]]+\])?\s*;/,JS=/((?:layout\s*\([^)]*\)\s*)*)uniform\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([\s\S]*?)\}\s*([A-Za-z_][A-Za-z0-9_]*)?\s*;/g;function gu(t){return`${t.name}Uniforms`}function ZS(t,e){const n=e==="wgsl"?t.source:e==="vertex"?t.vs:t.fs;if(!n)return null;const r=gu(t);return nA(n,e==="wgsl"?"wgsl":"glsl",r)}function QS(t,e){const n=Object.keys(t.uniformTypes||{});if(!n.length)return null;const r=ZS(t,e);return r?{moduleName:t.name,uniformBlockName:gu(t),stage:e,expectedUniformNames:n,actualUniformNames:r,matches:sA(n,r)}:null}function eA(t,e,n={}){const r=QS(t,e);if(!r||r.matches)return r;const i=oA(r);return n.log?.error?.(i,r)(),n.throwOnError!==!1&&Qt(!1,i),r}function bu(t){const e=[],n=vg(t);for(const r of n.matchAll(JS)){const i=r[1]?.trim()||null;e.push({blockName:r[2],body:r[3],instanceName:r[4]||null,layoutQualifier:i,hasLayoutQualifier:!!i,isStd140:!!(i&&/\blayout\s*\([^)]*\bstd140\b[^)]*\)/.exec(i))})}return e}function tA(t,e,n,r){const i=bu(t).filter(o=>!o.isStd140),s=new Set;for(const o of i){if(s.has(o.blockName))continue;s.add(o.blockName);const a="",c=o.hasLayoutQualifier?`declares ${aA(o.layoutQualifier)} instead of layout(std140)`:"does not declare layout(std140)",l=`${a}${e} shader uniform block ${o.blockName} ${c}. luma.gl host-side shader block packing assumes explicit layout(std140) for GLSL uniform blocks. Add \`layout(std140)\` to the block declaration.`;n?.warn?.(l,o)()}return i}function nA(t,e,n){const r=vg(t),i=e==="wgsl"?rA(r,n):iA(r,n);if(!i)return null;const s=[],o=e==="wgsl"?i.split(/;|,(?=\s*[A-Za-z0-9_]+\s*:)/):i.replace(/^\s*#.*$/gm,"").split(";");for(const a of o){const c=a.replace(/\s+/g," ").trim(),l=e==="wgsl"?c.match(/^([A-Za-z0-9_]+)\s*:/):`${c};`.match(YS);l&&s.push(l[1])}return s}function rA(t,e){const n=new RegExp(`\\bstruct\\s+${e}\\b`,"m").exec(t);if(!n)return null;const r=t.indexOf("{",n.index);if(r<0)return null;let i=0;for(let s=r;s<t.length;s++){const o=t[s];if(o==="{"){i++;continue}if(o==="}"&&(i--,i===0))return t.slice(r+1,s)}return null}function iA(t,e){return bu(t).find(r=>r.blockName===e)?.body||null}function sA(t,e){if(t.length!==e.length)return!1;for(let n=0;n<t.length;n++)if(t[n]!==e[n])return!1;return!0}function oA(t){const{expectedUniformNames:e,actualUniformNames:n}=t,r=e.filter(a=>!n.includes(a)),i=n.filter(a=>!e.includes(a)),s=[`Expected ${e.length} fields, found ${n.length}.`],o=cA(e,n);return o&&s.push(o),r.length&&s.push(`Missing from shader block (${r.length}): ${zh(r)}.`),i.length&&s.push(`Unexpected in shader block (${i.length}): ${zh(i)}.`),e.length<=12&&n.length<=12&&(r.length||i.length)&&(s.push(`Expected: ${e.join(", ")}.`),s.push(`Actual: ${n.join(", ")}.`)),`${t.moduleName}: ${t.stage} shader uniform block ${t.uniformBlockName} does not match module.uniformTypes. ${s.join(" ")}`}function vg(t){return t.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"")}function aA(t){return t.replace(/\s+/g," ").trim()}function cA(t,e){const n=Math.min(t.length,e.length);for(let r=0;r<n;r++)if(t[r]!==e[r])return`First mismatch at field ${r+1}: expected ${t[r]}, found ${e[r]}.`;return t.length>e.length?`Shader block ends after field ${e.length}; expected next field ${t[e.length]}.`:e.length>t.length?`Shader block has extra field ${e.length}: ${e[t.length]}.`:null}function zh(t,e=8){if(t.length<=e)return t.join(", ");const n=t.length-e;return`${t.slice(0,e).join(", ")}, ... (${n} more)`}const Hh=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${Lt}\\s*:\\s*([^;]+);`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*${Lt}\\s*:\\s*([^;]+);`,"g")];function lA(t,e=[]){const n=Dn(t),r=new Map;for(const s of e)r.set(Wh(s.name,s.group,s.location),s.moduleName);const i=[];for(const s of Hh){s.lastIndex=0;let o;for(o=s.exec(n);o;){const a=s===Hh[0],c=Number(o[a?1:2]),l=Number(o[a?2:1]),u=o[3]?.trim(),f=o[4],h=o[5].trim(),d=r.get(Wh(f,l,c));i.push(uA({name:f,group:l,binding:c,owner:d?"module":"application",moduleName:d,accessDeclaration:u,resourceType:h})),o=s.exec(n)}}return i.sort((s,o)=>s.group!==o.group?s.group-o.group:s.binding!==o.binding?s.binding-o.binding:s.name.localeCompare(o.name))}function uA(t){const e={name:t.name,group:t.group,binding:t.binding,owner:t.owner,kind:"unknown",moduleName:t.moduleName,resourceType:t.resourceType};if(t.accessDeclaration){const n=t.accessDeclaration.split(",").map(r=>r.trim());if(n[0]==="uniform")return{...e,kind:"uniform",access:"uniform"};if(n[0]==="storage"){const r=n[1]||"read_write";return{...e,kind:r==="read"?"read-only-storage":"storage",access:r}}}return t.resourceType==="sampler"||t.resourceType==="sampler_comparison"?{...e,kind:"sampler",samplerKind:t.resourceType==="sampler_comparison"?"comparison":"filtering"}:t.resourceType.startsWith("texture_storage_")?{...e,kind:"storage-texture",access:hA(t.resourceType),viewDimension:Kh(t.resourceType)}:t.resourceType.startsWith("texture_")?{...e,kind:"texture",viewDimension:Kh(t.resourceType),sampleType:fA(t.resourceType),multisampled:t.resourceType.startsWith("texture_multisampled_")}:e}function Wh(t,e,n){return`${e}:${n}:${t}`}function Kh(t){if(t.includes("cube_array"))return"cube-array";if(t.includes("2d_array"))return"2d-array";if(t.includes("cube"))return"cube";if(t.includes("3d"))return"3d";if(t.includes("2d"))return"2d";if(t.includes("1d"))return"1d"}function fA(t){if(t.startsWith("texture_depth_"))return"depth";if(t.includes("<i32>"))return"sint";if(t.includes("<u32>"))return"uint";if(t.includes("<f32>"))return"float"}function hA(t){return/,\s*([A-Za-z_][A-Za-z0-9_]*)\s*>$/.exec(t)?.[1]}function yu(t,e=""){const n=new Map,r=Object.values(t).flatMap(s=>Object.entries(s).map(([o,a])=>`${o.slice(3)}
${a.signature}
${a.header||""}
${a.footer||""}`)),i=new Set(Dn(`${e}
${r.join(`
`)}`).match(/[_\p{XID_Start}][\p{XID_Continue}]*/gu));for(const s of Object.keys(t.vertex)){const o=s.slice(3);t.fragment[`fs:${o}`]&&n.set(o,{vertex:No(`_luma_vertex_target_${o}`,i),fragment:No(`_luma_fragment_target_${o}`,i)})}return n}function dA(t,e,n=yu(e)){if(!n.size)return t;const r=Dn(t),i=new Map,s=/((?:@\w+(?:\([^)]*\))?\s*)*)\bfn\s+([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu;for(let h=s.exec(r);h;h=s.exec(r)){const d=r.indexOf("{",s.lastIndex);let p=d+1,m=1;for(;p<r.length&&m;p++)r[p]==="{"&&m++,r[p]==="}"&&m--;Qt(d>=0&&m===0);const g=h[2],v=h.index+h[0].lastIndexOf(g),y=Array.from(r.slice(d+1,p-1).matchAll(/([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu),b=>b[1]);i.set(g,{name:g,start:h.index,end:p,nameStart:v,bodyStart:d,calls:y,stages:new Set,entryStage:/@vertex\b/.test(h[1])?"vertex":/@fragment\b/.test(h[1])?"fragment":void 0}),s.lastIndex=p}function o(h,d){const p=i.get(h);if(!(!p||p.stages.has(d))){p.stages.add(d);for(const m of p.calls)o(n.get(m)?.[d]||m,d)}}for(const h of i.values())h.entryStage&&o(h.name,h.entryStage);for(const h of["vertex","fragment"])for(const d of Object.keys(e[h])){const p=d.slice(3);o(n.get(p)?.[h]||p,h)}const a=new Set;let c=!0;for(;c;){c=!1;for(const h of i.values())!a.has(h.name)&&h.calls.some(d=>n.has(d)||a.has(d))&&(a.add(h.name),c=!0)}const l=new Map,u=new Set(r.match(/[_\p{XID_Start}][\p{XID_Continue}]*/gu));for(const h of a)i.get(h)?.stages.size===2&&l.set(h,{vertex:No(`_luma_vertex_helper_${h}`,u),fragment:No(`_luma_fragment_helper_${h}`,u)});function f(h,d){const p=n.get(h)?.[d];return p||l.get(h)?.[d]||h}for(const h of[...i.values()].reverse()){if(!a.has(h.name))continue;if(!h.stages.size)throw new Error(`Cannot infer WGSL target stage in ${h.name}`);const d=[],p=h.start;for(const m of h.stages){let g=t.slice(p,h.end);const y=[...r.slice(h.bodyStart+1,h.end-1).matchAll(/([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu)];for(const _ of y.reverse()){const x=h.bodyStart+1+_.index-p,S=f(_[1],m);g=g.slice(0,x)+S+g.slice(x+_[1].length)}const b=h.nameStart-p;g=g.slice(0,b)+f(h.name,m)+g.slice(b+h.name.length),d.push(g)}t=t.slice(0,p)+d.join(`
`)+t.slice(h.end)}return t}function No(t,e){let n=t,r=0;for(;e.has(n);)n=`${t}_${++r}`;return e.add(n),n}const vu=`

${go}
`;function _g(t){return function(n){const r={};for(const i of t){const s=i.getUniforms?.(n,r);Object.assign(r,s)}return r}}function Po(t,e,n,r){for(const i in t){const s=/^(v|f)s:(#)?([\w-]+)$/.exec(i);if(s){const o=s[2],a=s[3],c=o?a==="decl"?n:r:e;c[i]=c[i]||[],c[i].push(...t[i])}else r[i]=r[i]||[],r[i].push(...t[i])}}function xg(t,e,n){let r;switch(e){case"vertex":r=t.vs||"";break;case"fragment":r=t.fs||"";break;case"wgsl":r=t.source||"";break;default:Qt(!1)}if(!t.name)throw new Error("Shader module must have a name");eA(t,e,{log:n});const i=t.name.toUpperCase().replace(/[^0-9a-z]/gi,"_");let s=`// ----- MODULE ${t.name} ---------------

`;return e!=="wgsl"&&(s+=`#define MODULE_${i}
`),s+=`${r}
`,s}const Jn="([a-zA-Z_][a-zA-Z0-9_]*)",pA=/^\s*\#\s*if\s+(.+?)\s*(?:\/\/.*)?$/,mA=new RegExp(`^\\s*\\#\\s*ifdef\\s*${Jn}\\s*$`),gA=new RegExp(`^\\s*\\#\\s*ifndef\\s*${Jn}\\s*(?:\\/\\/.*)?$`),bA=/^\s*\#\s*else\s*(?:\/\/.*)?$/,yA=/^\s*\#\s*endif\s*$/,vA=new RegExp(`^\\s*\\#\\s*ifdef\\s*${Jn}\\s*(?:\\/\\/.*)?$`),_A=/^\s*\#\s*endif\s*(?:\/\/.*)?$/;function Bo(t,e){const n=t.split(`
`),r=[],i=[];let s=!0;for(const o of n){const a=o.match(pA),c=o.match(vA)||o.match(mA),l=o.match(gA),u=o.match(bA),f=o.match(_A)||o.match(yA);if(a){const h=xA(a[1],e?.defines||{}),d=s&&h;i.push({parentActive:s,branchTaken:h,active:d}),s=d}else if(c||l){const h=(c||l)?.[1],d=!!e?.defines?.[h],p=c?d:!d,m=s&&p;i.push({parentActive:s,branchTaken:p,active:m}),s=m}else if(u){const h=i[i.length-1];if(!h)throw new Error("Encountered #else without matching #if, #ifdef or #ifndef");h.active=h.parentActive&&!h.branchTaken,h.branchTaken=!0,s=h.active}else f?(i.pop(),s=i.length?i[i.length-1].active:!0):s&&r.push(o)}if(i.length>0)throw new Error("Unterminated conditional block in shader source");return r.join(`
`)}function xA(t,e){const n=t.trim();if(/^[+-]?\d+(?:\.\d+)?$/.test(n))return Number(n)!==0;if(n==="true")return!0;if(n==="false")return!1;const r="(?:[A-Za-z_][A-Za-z0-9_]*|[+-]?\\d+(?:\\.\\d+)?)",i=n.match(new RegExp(`^(${r})\\s*(==|!=|<=|>=|<|>)\\s*(${r})$`));if(i){const l=h=>/^[A-Za-z_]/.test(h)?Number(e[h]??0):Number(h),u=l(i[1]),f=l(i[3]);switch(i[2]){case"==":return u===f;case"!=":return u!==f;case"<=":return u<=f;case">=":return u>=f;case"<":return u<f;case">":return u>f}}const s=n.match(new RegExp(`^!\\s*${Jn}$`));if(s)return!e[s[1]];const o=n.match(new RegExp(`^${Jn}$`));if(o)return!!e[o[1]];const a=n.match(new RegExp(`^defined\\s*\\(\\s*${Jn}\\s*\\)$`));if(a)return e[a[1]]!==void 0;const c=n.match(new RegExp(`^!\\s*defined\\s*\\(\\s*${Jn}\\s*\\)$`));if(c)return e[c[1]]===void 0;throw new Error(`Unsupported #if expression "${t}"`)}function wA(t,e){const n=[];for(const[r,i]of Object.entries(e))AA(t,r),n.push(`in ${_u(i)} ${r};`);return n.join(`
`)}function SA(t,e,n){const r=Object.entries(n);if(r.length===0)return{source:t,declarations:"",initialization:""};const i=TA(t,e),s=t.slice(i.openParenthesis+1,i.closeParenthesis),o=MA(t,s),a=new Set(o.locations),c=[],l=[],u=[];for(const[m,g]of r){if(o.names.has(m)||CA(t,m))throw new Error(`ShaderPlugin vertex input "${m}" conflicts with an existing WGSL shader input or variable`);const v=LA(a);a.add(v);const y=`_luma_${m}`;c.push(`@location(${v}) ${y}: ${g}`),l.push(`var<private> ${m}: ${g};`),u.push(`${m} = ${y};`)}const f=s.trim()?`,
  `:`
  `,h=s.trim()?"":`
`,d=`${s}${f}${c.join(`,
  `)}${h}`;return{source:t.slice(0,i.openParenthesis+1)+d+t.slice(i.closeParenthesis),declarations:l.join(`
`),initialization:u.join(`
`)}}function _u(t){const{primitiveType:e,components:n}=Kr.getAttributeShaderTypeInfo(t),r=e==="i32"?"int":e==="u32"?"uint":"float";return n===1?r:`${r==="int"?"i":r==="uint"?"u":""}vec${n}`}function AA(t,e){const n=fa(e);if(new RegExp(`\\b(?:in|attribute)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${n}\\s*(?:\\[|;)`).test(t))throw new Error(`ShaderPlugin vertex input "${e}" conflicts with an existing GLSL input`)}function TA(t,e){const r=new RegExp(`\\bfn\\s+${fa(e)}\\s*\\(`,"g").exec(t);if(!r)throw new Error(`ShaderPlugin vertex inputs require WGSL vertex entry point "${e}"`);const i=t.indexOf("(",r.index),s=wg(t,i,"(",")");if(s<0)throw new Error(`Unable to parse WGSL vertex entry point "${e}" parameters`);return{openParenthesis:i,closeParenthesis:s}}function MA(t,e){const n=qh(e),r=new Set(Xh(e)),i=EA(e);for(const s of i){const o=IA(t,s);if(o!==null){n.push(...qh(o));for(const a of Xh(o))r.add(a)}}return{locations:n,names:r}}function qh(t){const e=[],n=/@location\s*\(\s*(\d+)\s*\)/g;let r=n.exec(t);for(;r;)e.push(Number(r[1])),r=n.exec(t);return e}function Xh(t){const e=[],n=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm;let r=n.exec(t);for(;r;)e.push(r[1]),r=n.exec(t);return e}function EA(t){const e=[],n=/:\s*([A-Za-z_][\w]*)\b/g;let r=n.exec(t);for(;r;)e.push(r[1]),r=n.exec(t);return e}function IA(t,e){const r=new RegExp(`\\bstruct\\s+${fa(e)}\\s*\\{`,"g").exec(t);if(!r)return null;const i=t.indexOf("{",r.index),s=wg(t,i,"{","}");return s<0?null:t.slice(i+1,s)}function CA(t,e){const n=fa(e),r=new RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${n}\\b`,"g");let i=r.exec(t);for(;i;){if(RA(t,i.index)===0)return!0;i=r.exec(t)}return!1}function LA(t){let e=0;for(;t.has(e);)e++;return e}function wg(t,e,n,r){let i=0,s=0,o=!1;for(let a=e;a<t.length;a++){const c=t[a],l=t[a+1];if(o){c===`
`&&(o=!1);continue}if(s>0){c==="/"&&l==="*"?(s++,a++):c==="*"&&l==="/"&&(s--,a++);continue}if(c==="/"&&l==="/"){o=!0,a++;continue}if(c==="/"&&l==="*"){s=1,a++;continue}if(c===n&&i++,c===r&&--i===0)return a}return-1}function RA(t,e){let n=0,r=0,i=!1;for(let s=0;s<e;s++){const o=t[s],a=t[s+1];if(i){o===`
`&&(i=!1);continue}if(r>0){o==="/"&&a==="*"?(r++,s++):o==="*"&&a==="/"&&(r--,s++);continue}o==="/"&&a==="/"?(i=!0,s++):o==="/"&&a==="*"?(r=1,s++):o==="{"?n++:o==="}"&&n--}return n}function fa(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function NA(t,e,n){const r=[],i=[];for(const[s,o]of Object.entries(n)){WA(t,s);const a=o.interpolation==="flat"?"flat ":"",c=e==="vertex"?"out":"in";r.push(`${a}${c} ${_u(o.type)} ${s};`),e==="vertex"&&i.push(`${s} = ${zA(o.type)};`)}return{declarations:r.join(`
`),initialization:i.join(`
`)}}function PA(t,e,n,r){const i=Object.entries(r);if(i.length===0)return{source:t,declarations:"",vertexInitialization:"",fragmentInitialization:""};let s=t,o=Gs(s,e,"vertex");const a=BA(s,o);let c=Gs(s,n,"fragment");const l=OA(s,c),u=cc(s,a),f=l?cc(s,l.type):null,h=new Set([...$s(o.parameters),...$s(u.body),...$s(c.parameters),...$s(f?.body||"")]),d=new Set([...lc(u.body),...lc(f?.body||""),...lc(c.parameters)]),p=[],m=[],g=[],v=[],y=[];for(const[x,S]of i){if(h.has(x)||GA(s,x))throw new Error(`ShaderPlugin varying "${x}" conflicts with existing WGSL stage I/O or a module variable`);const I=$A(d);d.add(I);const L=S.interpolation==="flat"?" @interpolate(flat)":"";if(p.push(`  @location(${I})${L} ${x}: ${S.type},`),g.push(`var<private> ${x}: ${S.type};`),v.push(`${x} = ${HA(S.type)};`),l)y.push(`${x} = ${l.name}.${x};`);else{const N=`_luma_${x}`;if(h.has(N))throw new Error(`ShaderPlugin varying "${x}" conflicts with a generated fragment parameter`);m.push(`@location(${I})${L} ${N}: ${S.type}`),y.push(`${x} = ${N};`)}}FA(s,a,o.openBrace,o.closeBrace),s=DA(s,a,o,i.map(([x])=>x)),o=Gs(s,e,"vertex"),s=UA(s,o,i.map(([x])=>x));const _=(!l||a===l.type?[a]:[a,l.type]).map(x=>cc(s,x).closeBrace).sort((x,S)=>S-x);for(const x of _)s=s.slice(0,x)+`${p.join(`
`)}
`+s.slice(x);if(c=Gs(s,n,"fragment"),m.length){let x=c.parameters;const S=Dn(x).trimEnd();if(S.trim()&&!S.endsWith(",")){const I=S.length;x=`${x.slice(0,I)},${x.slice(I)}`}s=s.slice(0,c.openParenthesis+1)+x+`
  `+m.join(`,
  `)+`
`+s.slice(c.closeParenthesis)}return{source:s,declarations:g.join(`
`),vertexInitialization:v.join(`
`),fragmentInitialization:y.join(`
`)}}function Gs(t,e,n){const i=new RegExp(`\\bfn\\s+${Yr(e)}\\s*\\(`,"g").exec(t);if(!i)throw new Error(`ShaderPlugin interStageVariables require WGSL ${n} entry point "${e}"`);const s=t.indexOf("(",i.index),o=Oo(t,s,"(",")"),a=t.indexOf("{",o),c=Oo(t,a,"{","}");if(o<0||a<0||c<0)throw new Error(`Unable to parse WGSL ${n} entry point "${e}"`);return{openParenthesis:s,closeParenthesis:o,openBrace:a,closeBrace:c,parameters:t.slice(s+1,o)}}function BA(t,e){const n=t.slice(e.closeParenthesis+1,e.openBrace),r=/->\s*([A-Za-z_][\w]*)\s*$/.exec(n.trim());if(!r||xu(t,r[1])===null)throw new Error("ShaderPlugin interStageVariables require the WGSL vertex entry point to return a named struct");return r[1]}function OA(t,e){const n=[];for(const r of jA(Dn(e.parameters),",")){const i=/(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:\s*([A-Za-z_][\w]*)\s*$/.exec(r.trim());i&&xu(t,i[2])&&n.push({name:i[1],type:i[2]})}if(n.length>1)throw new Error(`ShaderPlugin interStageVariables require exactly one named WGSL fragment input struct; found ${n.length}`);return n[0]||null}function cc(t,e){const n=xu(t,e);if(!n)throw new Error(`Unable to find WGSL stage I/O struct "${e}"`);return n}function xu(t,e){const r=new RegExp(`\\bstruct\\s+${Yr(e)}\\s*\\{`,"g").exec(t);if(!r)return null;const i=t.indexOf("{",r.index),s=Oo(t,i,"{","}");return s<0?null:{openBrace:i,closeBrace:s,body:t.slice(i+1,s)}}function FA(t,e,n,r){const i=new RegExp(`\\b${Yr(e)}\\s*\\(`,"g");let s=i.exec(t);for(;s;){if(s.index<n||s.index>r)throw new Error(`ShaderPlugin varying output struct "${e}" is constructed outside the selected vertex entry point`);s=i.exec(t)}}function DA(t,e,n,r){const i=new RegExp(`\\b${Yr(e)}\\s*\\(`,"g"),s=[];let o=i.exec(t);for(;o;){if(o.index>n.openBrace&&o.index<n.closeBrace){const a=t.indexOf("(",o.index),c=Oo(t,a,"(",")");if(c<0||c>n.closeBrace)throw new Error(`Unable to parse WGSL output constructor "${e}"`);s.push({openParenthesis:a,closeParenthesis:c})}o=i.exec(t)}for(const a of s.sort((c,l)=>l.closeParenthesis-c.closeParenthesis)){const l=t.slice(a.openParenthesis+1,a.closeParenthesis).trim()?", ":"";t=t.slice(0,a.closeParenthesis)+l+r.join(", ")+t.slice(a.closeParenthesis)}return t}function UA(t,e,n){const r=kA(t,e.openBrace+1,e.closeBrace);for(let i=r.length-1;i>=0;i--){const s=r[i],o=t.slice(s.expressionStart,s.semicolon).trim();if(!o)throw new Error("ShaderPlugin varying vertex entry point cannot use an empty return");const a=`_luma_vertexOutput${i}`,c=n.map(u=>`${a}.${u} = ${u};`).join(`
`),l=`{
var ${a} = ${o};
${c}
return ${a};
}`;t=t.slice(0,s.start)+l+t.slice(s.semicolon+1)}return t}function kA(t,e,n){const r=[];let i=e;for(;i<n;)if(i=wu(t,i,n),t.slice(i,i+6)==="return"&&!/[A-Za-z0-9_]/.test(t[i+6]||"")){const s=i+6,o=VA(t,s,n);if(o<0)throw new Error("Unable to parse WGSL return statement in selected vertex entry point");r.push({start:i,expressionStart:s,semicolon:o}),i=o+1}else i++;return r}function VA(t,e,n){let r=0,i=0;for(let s=e;s<n;s++){const o=wu(t,s,n);if(o!==s){s=o-1;continue}const a=t[s];if(a==="("&&r++,a===")"&&r--,a==="["&&i++,a==="]"&&i--,a===";"&&r===0&&i===0)return s}return-1}function wu(t,e,n){let r=e;if(t[r]==="/"&&t[r+1]==="/"){const i=t.indexOf(`
`,r+2);return i<0||i>n?n:i+1}if(t[r]==="/"&&t[r+1]==="*"){let i=1;for(r+=2;r<n&&i>0;)t[r]==="/"&&t[r+1]==="*"?(i++,r+=2):t[r]==="*"&&t[r+1]==="/"?(i--,r+=2):r++}return r}function jA(t,e){const n=[];let r=0,i=0,s=0;for(let o=0;o<t.length;o++){const a=t[o];a==="("&&i++,a===")"&&i--,a==="<"&&s++,a===">"&&s--,a===e&&i===0&&s===0&&(n.push(t.slice(r,o)),r=o+1)}return n.push(t.slice(r)),n}function lc(t){const e=[],n=/@location\s*\(\s*(\d+)\s*\)/g;let r=n.exec(t);for(;r;)e.push(Number(r[1])),r=n.exec(t);return e}function $s(t){const e=[],n=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm;let r=n.exec(t);for(;r;)e.push(r[1]),r=n.exec(t);return e}function GA(t,e){const n=new RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${Yr(e)}\\b`,"g");let r=n.exec(t);for(;r;){if(KA(t,r.index)===0)return!0;r=n.exec(t)}return!1}function $A(t){let e=0;for(;t.has(e);)e++;return e}function zA(t){const{primitiveType:e,components:n}=Kr.getAttributeShaderTypeInfo(t),r=e==="u32"?"0u":e==="i32"?"0":"0.0";return n===1?r:`${_u(t)}(${r})`}function HA(t){const{primitiveType:e,components:n}=Kr.getAttributeShaderTypeInfo(t),r=`${e}(0)`;return n===1?r:`${t}(${r})`}function WA(t,e){if(new RegExp(`\\b(?:flat\\s+|smooth\\s+)?(?:in|out|varying)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${Yr(e)}\\s*(?:\\[|;)`).test(t))throw new Error(`ShaderPlugin varying "${e}" conflicts with existing GLSL stage I/O`)}function Oo(t,e,n,r){let i=0,s=0,o=!1;for(let a=e;a<t.length;a++){const c=t[a],l=t[a+1];if(o){c===`
`&&(o=!1);continue}if(s>0){c==="/"&&l==="*"?(s++,a++):c==="*"&&l==="/"&&(s--,a++);continue}if(c==="/"&&l==="/"){o=!0,a++;continue}if(c==="/"&&l==="*"){s=1,a++;continue}if(c===n&&i++,c===r&&--i===0)return a}return-1}function KA(t,e){let n=0;for(let r=0;r<e;r++){const i=wu(t,r,e);if(i!==r){r=i-1;continue}t[r]==="{"&&n++,t[r]==="}"&&n--}return n}function Yr(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Sg(t,e,n="glsl"){let r="";for(const i in t){const s=t[i],o=s.returnType||"void",a=n==="wgsl"?"fn":o,c=n==="wgsl"&&o!=="void"?` -> ${o}`:"";if(r+=`${a} ${s.signature}${c} {
`,s.header&&(r+=`  ${s.header}`),e[i]){const l=e[i];l.sort((u,f)=>u.order-f.order);for(const u of l)r+=`  ${u.injection}
`}s.footer&&(r+=`  ${s.footer}`),r+=`}
`}return r}function Su(t,e=[],n="glsl"){const r={vertex:{},fragment:{}};for(const i of t){const s=i[n];if(s){const o=i.stage==="vertex"?"vs":"fs";r[i.stage][`${o}:${i.name}`]={...s,signature:`${i.name}(${s.parameters})`}}}for(const i of e){const s=Su([i],[],n);for(const o of["vertex","fragment"])for(const[a,c]of Object.entries(s[o])){const l=r[o][a];if(l&&(l.signature!==c.signature||(l.returnType||"void")!==(c.returnType||"void")))throw new Error(`Conflicting ShaderPlugin injection target ${a}`);r[o][a]=l||c}}return r}function qA(t,e){return!!(e.startsWith("vs:")?t.vertex:t.fragment)[e]}function Ag(t,e,n){const r=n==="vertex"?"vs:":n==="fragment"?"fs:":null;for(const i in e)if(!(r&&!i.startsWith(r))&&!qA(t,i)){const s=[...new Set(e[i].map(o=>o.pluginName).filter(Boolean))];throw new Error(`Unknown shader injection target ${i}${s.length?` (plugins: ${s.join(", ")})`:""}`)}}const zi=100;function XA(t){const e=kr(t.modules||[]),{source:n,bindingAssignments:r}=YA(t.platformInfo,{...t,source:t.source,stage:"vertex",modules:e});return{source:n,getUniforms:_g(e),bindingAssignments:r}}function YA(t,e){const{source:n,stage:r,modules:i,defines:s={},injectionTargets:o=[],inject:a={},pluginInjections:c={},pluginVertexInputs:l={},pluginInterStageVariables:u={},vertexEntryPoint:f="vertexMain",fragmentEntryPoint:h="fragmentMain",log:d}=e;Qt(typeof n=="string","shader source must be a string");const p=Bo(n,{defines:s}),m=SA(p,f,l),g=PA(m.source,f,h,u),v=g.source;let y="";const b=Su(o,e.pluginInjectionTargets,"wgsl"),_={},x={},S={};Po(c,_,x,S);const I=Array.isArray(a)?mu(a,"wgsl"):{};Po(I,_,x,S);const L=Array.isArray(a)?{}:a;for(const M in L){const C=typeof L[M]=="string"?{injection:L[M],order:0}:L[M],R=/^(v|f)s:(#)?([\w-]+)$/.exec(M);if(R){const E=R[2],A=R[3];E?A==="decl"?x[M]=[...x[M]||[],C]:S[M]=[...S[M]||[],C]:_[M]=[..._[M]||[],C]}else S[M]=[...S[M]||[],C]}JA(m.declarations,m.initialization,x,S),ZA(g,x,S),Ag(b,_);const N=i.map(M=>({module:M,source:Bo(xg(M,"wgsl",d),{defines:s})})),P=nT(v),U=tT(P.source),F=oT(N,e._bindingRegistry,U),G=[],k=N.map(({module:M,source:C})=>{const R=rT(C,M,{usedBindingsByGroup:U,bindingRegistry:e._bindingRegistry,reservedBindingKeysByGroup:F});return G.push(...R.bindingAssignments),{module:M,source:R.source}});for(const{module:M,source:C}of k)d&&yg(M,v,d),y+=C;y+=vu,y=Ro(y,r,QA(x),!1,"wgsl",{vertex:f,fragment:h});const T=yu(b,[y,P.source,...Object.values(_).flat().map(M=>M.injection),...Object.values(S).flat().map(M=>M.injection)].join(`
`));return y+=eT(b,_,T),y+=uT(G),y+=P.source,y=Ro(y,r,S,!1,"wgsl",{vertex:f,fragment:h}),y=dA(y,b,T),lT(y),{source:y,bindingAssignments:G}}function JA(t,e,n,r){t&&(n["vs:#decl"]=n["vs:#decl"]||[],n["vs:#decl"].push({injection:t,order:Number.MIN_SAFE_INTEGER})),e&&(r["vs:#main-start"]=r["vs:#main-start"]||[],r["vs:#main-start"].push({injection:e,order:Number.MIN_SAFE_INTEGER}))}function ZA(t,e,n){t.declarations&&(e["vs:#decl"]=e["vs:#decl"]||[],e["vs:#decl"].push({injection:t.declarations,order:Number.MIN_SAFE_INTEGER})),t.vertexInitialization&&(n["vs:#main-start"]=n["vs:#main-start"]||[],n["vs:#main-start"].push({injection:t.vertexInitialization,order:Number.MIN_SAFE_INTEGER})),t.fragmentInitialization&&(n["fs:#main-start"]=n["fs:#main-start"]||[],n["fs:#main-start"].push({injection:t.fragmentInitialization,order:Number.MIN_SAFE_INTEGER}))}function QA(t){const e=[...t["vs:#decl"]||[],...t["fs:#decl"]||[]];return e.length?{"vs:#decl":e}:{}}function eT(t,e,n=yu(t)){return["vertex","fragment"].map(r=>{const i=Object.fromEntries(Object.entries(t[r]).map(([s,o])=>{const a=s.slice(3),c=n.get(a)?.[r]||a;return[s,{...o,signature:c+o.signature.slice(a.length)}]}));return Sg(i,e,"wgsl")}).join("")}function tT(t){const e=new Map;for(const n of Xr(t,yS)){const r=Number(n.bindingToken),i=Number(n.groupToken);Au(i,r,n.name),Vr(e,i,r,`application binding "${n.name}"`)}return e}function nT(t){const e=Xr(t,ol),n=new Map;for(const s of e){if(s.bindingToken==="auto")continue;const o=Number(s.bindingToken),a=Number(s.groupToken);Au(a,o,s.name),Vr(n,a,o,`application binding "${s.name}"`)}const r={sawSupportedBindingDeclaration:e.length>0},i=fg(t,ol,s=>sT(s,n,r));if(hg(t)&&!r.sawSupportedBindingDeclaration)throw new Error('Unsupported @binding(auto) declaration form in application WGSL. Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.');return{source:i}}function rT(t,e,n){const r=[],s={sawSupportedBindingDeclaration:Xr(t,$i).length>0,nextHintedBindingLocation:typeof e.firstBindingSlot=="number"?e.firstBindingSlot:null},o=fg(t,$i,a=>iT(a,{module:e,context:n,bindingAssignments:r,relocationState:s}));if(hg(t)&&!s.sawSupportedBindingDeclaration)throw new Error(`Unsupported @binding(auto) declaration form in module "${e.name}". Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:o,bindingAssignments:r}}function iT(t,e){const{module:n,context:r,bindingAssignments:i,relocationState:s}=e,{match:o,bindingToken:a,groupToken:c,name:l}=t,u=Number(c);if(a==="auto"){const d=Fo(u,n.name,l),p=r.bindingRegistry?.get(d),m=p!==void 0?p:aT(u,r.usedBindingsByGroup,n.name,s.nextHintedBindingLocation??void 0,r.bindingRegistry);return ll(n.name,u,m,l),p!==void 0&&Yh(r.reservedBindingKeysByGroup,u,m,d)?(i.push({moduleName:n.name,name:l,group:u,location:m}),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${m})`)):(Vr(r.usedBindingsByGroup,u,m,`module "${n.name}" binding "${l}"`),r.bindingRegistry?.set(d,m),i.push({moduleName:n.name,name:l,group:u,location:m}),s.nextHintedBindingLocation!==null&&p===void 0&&(s.nextHintedBindingLocation=m+1),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${m})`))}const f=Number(a);ll(n.name,u,f,l);const h=Fo(u,n.name,l);return Yh(r.reservedBindingKeysByGroup,u,f,h)||Vr(r.usedBindingsByGroup,u,f,`module "${n.name}" binding "${l}"`),i.push({moduleName:n.name,name:l,group:u,location:f}),o}function sT(t,e,n){const{match:r,bindingToken:i,groupToken:s,name:o}=t,a=Number(s);if(i==="auto"){const c=cT(a,e);return Au(a,c,o),Vr(e,a,c,`application binding "${o}"`),r.replace(/@binding\(\s*auto\s*\)/,`@binding(${c})`)}return n.sawSupportedBindingDeclaration=!0,r}function oT(t,e,n){const r=new Map,i=[];function s(o,a,c,l){Vr(n,o,a,l);const u=r.get(o)||new Map;u.set(a,c),r.set(o,u)}for(const{module:o,source:a}of t)for(const c of Xr(a,$i)){const l=Number(c.groupToken);if(c.bindingToken==="auto"){i.push({module:o,name:c.name,group:l});continue}const u=Number(c.bindingToken);ll(o.name,l,u,c.name),s(l,u,Fo(l,o.name,c.name),`module "${o.name}" binding "${c.name}"`)}for(const{module:o,name:a,group:c}of i){const l=Fo(c,o.name,a),u=e?.get(l);u!==void 0&&s(c,u,l,`registered module binding "${l}"`)}return r}function Yh(t,e,n,r){const i=t.get(e);if(!i)return!1;const s=i.get(n);if(!s)return!1;if(s!==r)throw new Error(`Registered module binding "${r}" collided with "${s}": group ${e}, binding ${n}.`);return i.delete(n),!0}function Au(t,e,n){if(t===0&&e>=zi)throw new Error(`Application binding "${n}" in group 0 uses reserved binding ${e}. Application-owned explicit group-0 bindings must stay below ${zi}.`)}function ll(t,e,n,r){if(e===0&&n<zi)throw new Error(`Module "${t}" binding "${r}" in group 0 uses reserved application binding ${n}. Module-owned explicit group-0 bindings must be ${zi} or higher.`)}function Vr(t,e,n,r){const i=t.get(e)||new Set;if(i.has(n))throw new Error(`Duplicate WGSL binding assignment for ${r}: group ${e}, binding ${n}.`);i.add(n),t.set(e,i)}function aT(t,e,n,r,i){const s=e.get(t)||new Set,o=new Set,a=`${t}:`,c=`${a}${n}:`;for(const[u,f]of i||[])u.startsWith(c)&&o.add(f);let l=r??(t===0?zi:s.size>0?Math.max(...s)+1:0);for(;s.has(l)||o.has(l);)l++;for(const[u,f]of i||[])f===l&&u.startsWith(a)&&i?.delete(u);return l}function cT(t,e){const n=e.get(t)||new Set;let r=0;for(;n.has(r);)r++;return r}function lT(t){const e=_S(t,$i);if(!e)return;const n=fT(t,e.index);throw n?new Error(`Unresolved @binding(auto) for module "${n}" binding "${e.name}" remained in assembled WGSL source.`):hT(t,e.index)?new Error(`Unresolved @binding(auto) for application binding "${e.name}" remained in assembled WGSL source.`):new Error(`Unresolved @binding(auto) remained in assembled WGSL source near "${dT(e.match)}".`)}function uT(t){if(t.length===0)return"";let e=`// ----- MODULE WGSL BINDING ASSIGNMENTS ---------------
`;for(const n of t)e+=`// ${n.moduleName}.${n.name} -> @group(${n.group}) @binding(${n.location})
`;return e+=`
`,e}function Fo(t,e,n){return`${t}:${e}:${n}`}function fT(t,e){const n=/^\/\/ ----- MODULE ([^\n]+) ---------------$/gm;let r,i;for(i=n.exec(t);i&&i.index<=e;)r=i[1],i=n.exec(t);return r}function hT(t,e){const n=t.indexOf(vu);return n>=0?e>n:!0}function dT(t){return t.replace(/\s+/g," ").trim()}function pT(t,e){return{name:mT(t,e),language:"glsl",version:gT(t)}}function mT(t,e="unnamed"){const r=/#define[^\S\r\n]*SHADER_NAME[^\S\r\n]*([A-Za-z0-9_-]+)\s*/.exec(t);return r?r[1]:e}function gT(t){let e=100;const n=t.match(/[^\s]+/g);if(n&&n.length>=2&&n[0]==="#version"){const r=parseInt(n[1],10);Number.isFinite(r)&&(e=r)}if(e!==100&&e!==300)throw new Error(`Invalid GLSL version ${e}`);return e}function bT(t){switch(t?.gpu.toLowerCase()){case"apple":return`#define APPLE_GPU
// Apple optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case"nvidia":return`#define NVIDIA_GPU
// Nvidia optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
`;case"intel":return`#define INTEL_GPU
// Intel optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Intel's built-in 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case"amd":return`#define AMD_GPU
`;default:return`#define DEFAULT_GPU
// Prevent driver from optimizing away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Headless Chrome's software shader 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// If the GPU doesn't have full 32 bits precision, will causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`}}function yT(t,e){if(Number(t.match(/^#version[ \t]+(\d+)/m)?.[1]||100)!==300)throw new Error("luma.gl v9 only supports GLSL 3.00 shader sources");switch(e){case"vertex":return t=Jh(t,vT),t;case"fragment":return t=Jh(t,_T),t;default:throw new Error(e)}}const Tg=[[/^(#version[ \t]+(100|300[ \t]+es))?[ \t]*\n/,`#version 300 es
`],[/\btexture(2D|2DProj|Cube)Lod(EXT)?\(/g,"textureLod("],[/\btexture(2D|2DProj|Cube)(EXT)?\(/g,"texture("]],vT=[...Tg,[ul("attribute"),"in $1"],[ul("varying"),"out $1"]],_T=[...Tg,[ul("varying"),"in $1"]];function Jh(t,e){for(const[n,r]of e)t=t.replace(n,r);return t}function ul(t){return new RegExp(`\\b${t}[ \\t]+(\\w+[ \\t]+\\w+(\\[\\w+\\])?;)`,"g")}const xT=`precision highp float;
`;function wT(t){const{vs:e,fs:n}=t,r=kr(t.modules||[]);return{vs:Zh(t.platformInfo,{...t,source:e,stage:"vertex",modules:r}),fs:Zh(t.platformInfo,{...t,source:n,stage:"fragment",modules:r}),getUniforms:_g(r)}}function Zh(t,e){const{source:n,stage:r,language:i="glsl",modules:s,defines:o={},injectionTargets:a=[],inject:c={},pluginInjections:l={},pluginVertexInputs:u={},pluginInterStageVariables:f={},prologue:h=!0,log:d}=e;Qt(typeof n=="string","shader source must be a string");const p=i==="glsl"?pT(n).version:-1,m=t.shaderLanguageVersion,g=p===100?"#version 100":"#version 300 es",y=n.split(`
`).slice(1).join(`
`),b={};s.forEach(F=>{Object.assign(b,F.defines)}),Object.assign(b,o);let _="";switch(i){case"wgsl":break;case"glsl":_=h?`${g}

// ----- PROLOGUE -------------------------
${`#define SHADER_TYPE_${r.toUpperCase()}`}

${bT(t)}
${r==="fragment"?xT:""}

// ----- APPLICATION DEFINES -------------------------

${ST(b)}

`:`${g}
`;break}const x=Su(a,e.pluginInjectionTargets,"glsl"),S={},I={},L={};Po(l,S,I,L);const N=Array.isArray(c)?mu(c,"glsl"):{};Po(N,S,I,L);const P=Array.isArray(c)?{}:c;for(const F in P){const G=typeof P[F]=="string"?{injection:P[F],order:0}:P[F],k=/^(v|f)s:(#)?([\w-]+)$/.exec(F);if(k){const T=k[2],M=k[3];T?M==="decl"?I[F]=[...I[F]||[],G]:L[F]=[...L[F]||[],G]:S[F]=[...S[F]||[],G]}else L[F]=[...L[F]||[],G]}if(r==="vertex"){const F=wA(y,u);F&&(_+=`${F}
`)}const U=NA(y,r,f);U.declarations&&(_+=`${U.declarations}
`),U.initialization&&(L["vs:#main-start"]=L["vs:#main-start"]||[],L["vs:#main-start"].push({injection:U.initialization,order:Number.MIN_SAFE_INTEGER}));for(const F of s){d&&yg(F,y,d);const G=xg(F,r,d);_+=G}return Ag(x,S,r),_+="// ----- MAIN SHADER SOURCE -------------------------",_+=vu,_=Ro(_,r,I),_+=Sg(x[r],S),_+=y,_=Ro(_,r,L),i==="glsl"&&p!==m&&(_=yT(_,r)),i==="glsl"&&tA(_,r,d),_.trim()}function ST(t={}){let e="";for(const n in t){const r=t[n];(r||Number.isFinite(r))&&(e+=`#define ${n.toUpperCase()} ${t[n]}
`)}return e}class Mg{_shaderTranspilers=new Map;_injectionTargets=[];_defaultModules=[];addShaderTranspiler(e){this._shaderTranspilers.set(e.sourceLanguage,e)}removeShaderTranspiler(e){this._shaderTranspilers.delete(e)}_transpileShader(e,n,r,i){const s=e.sourceLanguage||this.shaderLanguage;if(s===this.shaderLanguage)return Qt(!kr(n).some(h=>h.sourceLanguage&&h.sourceLanguage!==this.shaderLanguage)),{code:r||"",modules:n};const o=this._shaderTranspilers.get(s);Qt(o);const a=kr(n);Qt(!a.some(h=>h.sourceLanguage&&h.sourceLanguage!==s&&h.sourceLanguage!==this.shaderLanguage));const c=a.filter(h=>h.sourceLanguage===s).map(h=>h.source||"").join(`
`),l={vertex:e.vertexEntryPoint,fragment:e.fragmentEntryPoint,compute:e.computeEntryPoint},u=r==null?{code:""}:o.transpile({source:[c,r].filter(Boolean).join(`
`),target:this.shaderLanguage,stage:i,entryPoints:l,platformInfo:e.platformInfo}),f=a.map(h=>({...h,dependencies:void 0,...h.sourceLanguage===s?{source:void 0,vs:void 0,fs:void 0}:{}}));return{...u,modules:f}}addDefaultModule(e){this._defaultModules.find(n=>n.name===(typeof e=="string"?e:e.name))||this._defaultModules.push(e)}removeDefaultModule(e){const n=typeof e=="string"?e:e.name;this._defaultModules=this._defaultModules.filter(r=>r.name!==n)}addShaderInjectionTarget(e){this._injectionTargets.push(e)}resetShaderInjectionTargets(){this._injectionTargets.length=0}_getModuleList(e=[]){const n=new Array(this._defaultModules.length+e.length),r={};let i=0;for(let s=0,o=this._defaultModules.length;s<o;++s){const a=this._defaultModules[s],c=a.name;n[i++]=a,r[c]=!0}for(let s=0,o=e.length;s<o;++s){const a=e[s],c=a.name;r[c]||(n[i++]=a,r[c]=!0)}return n.length=i,pu(n),n}}class AT extends Mg{shaderLanguage="glsl";assembleGLSLShaderPair(e){const n=this._getModuleList(e.modules),r=[...this._injectionTargets,...e.injectionTargets||[]],i=this._transpileShader(e,n,e.vs,"vertex"),s=this._transpileShader(e,n,e.fs,"fragment");return{...wT({...e,vs:i.code,fs:e.fs==null?void 0:s.code,modules:i.modules,injectionTargets:r}),modules:n}}}class Do extends Mg{shaderLanguage="wgsl";_wgslBindingRegistry=new Map;assembleWGSLShader(e){const n=this._getModuleList(e.modules),r=[...this._injectionTargets,...e.injectionTargets||[]],i=this._transpileShader(e,n,e.source,e.shaderStage??(e.computeEntryPoint?"compute":void 0)),s={vertex:i.entryPoints?.vertex??e.vertexEntryPoint,fragment:i.entryPoints?.fragment??e.fragmentEntryPoint,compute:i.entryPoints?.compute??e.computeEntryPoint},o=Do.getShaderPreprocessorDefines(e,n),a=e.platformInfo.shaderLanguage==="wgsl"&&i.code?Bo(i.code,{defines:o}):i.code,{source:c,getUniforms:l,bindingAssignments:u}=XA({...e,source:a,vertexEntryPoint:s.vertex,fragmentEntryPoint:s.fragment,defines:o,_bindingRegistry:this._wgslBindingRegistry,modules:i.modules,injectionTargets:r}),f=e.platformInfo.shaderLanguage==="wgsl"?Bo(c,{defines:o}):c;return{source:f,entryPoints:s,getUniforms:l,modules:n,bindingAssignments:u,bindingTable:lA(f,u),shaderLayout:xS(f,{vertexEntryPoint:s.vertex,scanVertexAttributes:e.scanVertexAttributes})}}static getShaderPreprocessorDefines(e,n){return{...Do.getPlatformPreprocessorDefines(e.platformInfo),...n.reduce((r,i)=>(Object.assign(r,i.defines),r),{}),...e.defines}}static getPlatformPreprocessorDefines(e){const n=e.limits||{};return{LUMA_SUPPORTS_VERTEX_STORAGE_BUFFERS:e.type==="webgpu"&&(n.maxStorageBuffersInVertexStage||0)>0,LUMA_FP32_TAN_PRECISION_WORKAROUND:e.type==="webgpu"&&e.gpu.toLowerCase()!=="nvidia"&&e.gpu.toLowerCase()!=="amd",LUMA_FP64_INTEGER_ARITHMETIC:e.type==="webgpu"&&e.gpu.toLowerCase()==="apple"}}}function Eg(t,e=!0){return t??e}function Tu(t=[0,0,0],e=!0){if(MT(t)&&t.length===3)return t;const n=TT(t,e)?255:1;return[t[0]/n,t[1]/n,t[2]/n]}function TT(t,e){return Array.isArray(t)?e:"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}function MT(t){const e=Object.prototype.toString.call(t);return ArrayBuffer.isView(t)&&(e==="[object Float16Array]"||e==="[object Float32Array]"||e==="[object Float64Array]")}const dn=64,ET=`
struct skinUniforms {
  jointMatrix: array<mat4x4<f32>, ${dn}>,
};

@group(0) @binding(auto) var<uniform> skin: skinUniforms;

#ifdef HAS_INSTANCED_SKIN
@group(0) @binding(auto) var<storage, read> skinJointMatrices: array<mat4x4<f32>>;

fn getInstancedSkinMatrix(
  weights: vec4f,
  joints: vec4u,
  instanceIndex: u32,
  jointsPerInstance: u32
) -> mat4x4<f32> {
  let firstJoint = instanceIndex * jointsPerInstance;
  return (weights.x * skinJointMatrices[firstJoint + joints.x])
       + (weights.y * skinJointMatrices[firstJoint + joints.y])
       + (weights.z * skinJointMatrices[firstJoint + joints.z])
       + (weights.w * skinJointMatrices[firstJoint + joints.w]);
}
#else
#ifdef HAS_LARGE_SKIN
@group(0) @binding(auto) var<storage, read> skinJointMatrices: array<mat4x4<f32>>;
#endif
#endif

fn getSkinMatrix(weights: vec4f, joints: vec4u) -> mat4x4<f32> {
#ifdef HAS_LARGE_SKIN
  return (weights.x * skinJointMatrices[joints.x])
       + (weights.y * skinJointMatrices[joints.y])
       + (weights.z * skinJointMatrices[joints.z])
       + (weights.w * skinJointMatrices[joints.w]);
#else
  return (weights.x * skin.jointMatrix[joints.x])
       + (weights.y * skin.jointMatrix[joints.y])
       + (weights.z * skin.jointMatrix[joints.z])
       + (weights.w * skin.jointMatrix[joints.w]);
#endif
}
`,IT=`
layout(std140) uniform skinUniforms {
  mat4 jointMatrix[SKIN_MAX_JOINTS];
} skin;

#ifdef HAS_INSTANCED_SKIN
uniform highp sampler2D skinJointMatrices;

mat4 getInstancedJointMatrix(uint jointIndex, uint instanceIndex) {
  int firstColumn = int(jointIndex * 4u);
  int row = int(instanceIndex);
  return mat4(
    texelFetch(skinJointMatrices, ivec2(firstColumn, row), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 1, row), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 2, row), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 3, row), 0)
  );
}

mat4 getInstancedSkinMatrix(
  vec4 weights,
  uvec4 joints,
  uint instanceIndex,
  uint jointsPerInstance
) {
  return (weights.x * getInstancedJointMatrix(joints.x, instanceIndex))
       + (weights.y * getInstancedJointMatrix(joints.y, instanceIndex))
       + (weights.z * getInstancedJointMatrix(joints.z, instanceIndex))
       + (weights.w * getInstancedJointMatrix(joints.w, instanceIndex));
}
#else
#ifdef HAS_LARGE_SKIN
uniform highp sampler2D skinJointMatrices;

mat4 getSkinJointMatrix(uint jointIndex) {
  int firstColumn = int(jointIndex * 4u);
  return mat4(
    texelFetch(skinJointMatrices, ivec2(firstColumn, 0), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 1, 0), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 2, 0), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 3, 0), 0)
  );
}
#endif
#endif

mat4 getSkinMatrix(vec4 weights, uvec4 joints) {
#ifdef HAS_LARGE_SKIN
  return (weights.x * getSkinJointMatrix(joints.x))
       + (weights.y * getSkinJointMatrix(joints.y))
       + (weights.z * getSkinJointMatrix(joints.z))
       + (weights.w * getSkinJointMatrix(joints.w));
#else
  return (weights.x * skin.jointMatrix[joints.x])
       + (weights.y * skin.jointMatrix[joints.y])
       + (weights.z * skin.jointMatrix[joints.z])
       + (weights.w * skin.jointMatrix[joints.w]);
#endif
}

`,CT="",LT={props:{},uniforms:{},bindings:{},name:"skin",bindingLayout:[{name:"skin",group:0},{name:"skinJointMatrices",group:0,visibility:1}],dependencies:[],source:ET,vs:IT,fs:CT,defines:{SKIN_MAX_JOINTS:dn},getUniforms:(t={},e)=>{const{jointMatrices:n,skinJointMatrices:r,scenegraphsFromGLTF:i,skinIndex:s=0,meshWorldMatrix:o}=t,a=r?{skinJointMatrices:r}:{};if(n)return{jointMatrix:RT(n),...a};const c=i?.gltf?.skins?.[s];if(!c)return{jointMatrix:[],...a};const{inverseBindMatrices:l,joints:u,skeleton:f}=c,h=i.gltfNodeIndexToNodeMap,d=new Map,p=f===void 0?void 0:h?.get(f),m=p?[p]:i.scenes||[];for(const b of m)b.preorderTraversal((_,{worldMatrix:x})=>{d.set(_.id,x)});const g=o?new ie(o).invert():null,v=new Float32Array(dn*16),y=l?.value;for(let b=0;b<Math.min(u.length,dn);b++){const _=h?.get(u[b]);if(!_)continue;const x=d.get(_.id)||_.matrix,S=g?new ie(g).multiplyRight(x):new ie(x);y&&y.length>=(b+1)*16&&S.multiplyRight(new ie(Array.from(y.slice(b*16,(b+1)*16)))),v.set(S,b*16)}return{jointMatrix:v,...a}},uniformTypes:{jointMatrix:["mat4x4<f32>",dn]}};function RT(t){const e=new Float32Array(dn*16);return e.set(t instanceof Float32Array?t.subarray(0,e.length):t.slice(0,e.length)),e}const NT=`
#ifdef HAS_GPU_CROWD_ANIMATION
@group(0) @binding(auto) var<storage, read> gpuAnimationFrames: array<vec4f>;

fn readGPUAnimationFrame(frame: u32, offset: u32, frameStride: u32) -> vec4f {
  return gpuAnimationFrames[frame * frameStride + offset];
}

fn sampleGPUAnimationFrame(
  frames: vec4f,
  blend: vec4f,
  offset: u32,
  frameStride: u32
) -> vec4f {
  let first = mix(
    readGPUAnimationFrame(u32(frames.x), offset, frameStride),
    readGPUAnimationFrame(u32(frames.y), offset, frameStride),
    frames.z
  );
  if (blend.w <= 0.0) {
    return first;
  }
  let second = mix(
    readGPUAnimationFrame(u32(blend.x), offset, frameStride),
    readGPUAnimationFrame(u32(blend.y), offset, frameStride),
    blend.z
  );
  return mix(first, second, blend.w);
}

fn sampleGPUAnimationMatrix(
  frames: vec4f,
  blend: vec4f,
  firstColumn: u32,
  frameStride: u32
) -> mat4x4f {
  return mat4x4f(
    sampleGPUAnimationFrame(frames, blend, firstColumn, frameStride),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 1u, frameStride),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 2u, frameStride),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 3u, frameStride)
  );
}

fn getGPUAnimatedSkinMatrix(
  weights: vec4f,
  joints: vec4u,
  frames: vec4f,
  blend: vec4f,
  frameStride: u32
) -> mat4x4f {
  return weights.x * sampleGPUAnimationMatrix(frames, blend, 4u + joints.x * 4u, frameStride)
       + weights.y * sampleGPUAnimationMatrix(frames, blend, 4u + joints.y * 4u, frameStride)
       + weights.z * sampleGPUAnimationMatrix(frames, blend, 4u + joints.z * 4u, frameStride)
       + weights.w * sampleGPUAnimationMatrix(frames, blend, 4u + joints.w * 4u, frameStride);
}
#endif

#ifdef HAS_INSTANCED_MORPH
@group(0) @binding(auto) var<storage, read> gpuMorphTargets: array<vec4f>;

#ifndef HAS_GPU_CROWD_ANIMATION
@group(0) @binding(auto) var<storage, read> gpuMorphWeights: array<vec4f>;
#endif

fn getGPUCrowdMorphWeight(
  instanceIndex: u32,
  targetIndex: u32,
  targetCount: u32,
  jointsPerInstance: u32,
  frames: vec4f,
  blend: vec4f,
  frameStride: u32
) -> f32 {
#ifdef HAS_GPU_CROWD_ANIMATION
  let offset = 4u + jointsPerInstance * 4u + targetIndex;
  return sampleGPUAnimationFrame(frames, blend, offset, frameStride).x;
#else
  let packedCount = (targetCount + 3u) / 4u;
  let packedWeights = gpuMorphWeights[instanceIndex * packedCount + targetIndex / 4u];
  return packedWeights[targetIndex % 4u];
#endif
}

fn getGPUCrowdMorphDelta(
  instanceIndex: u32,
  vertexIndex: u32,
  attributeIndex: u32,
  vertexCount: u32,
  targetCount: u32,
  jointsPerInstance: u32,
  frames: vec4f,
  blend: vec4f,
  frameStride: u32
) -> vec3f {
  var result = vec3f(0.0);
  for (var targetIndex = 0u; targetIndex < targetCount; targetIndex++) {
    let weight = getGPUCrowdMorphWeight(
      instanceIndex,
      targetIndex,
      targetCount,
      jointsPerInstance,
      frames,
      blend,
      frameStride
    );
    let offset = (targetIndex * 3u + attributeIndex) * vertexCount + vertexIndex;
    result += gpuMorphTargets[offset].xyz * weight;
  }
  return result;
}
#endif
`,PT=`
#ifdef HAS_GPU_CROWD_ANIMATION
uniform highp sampler2D gpuAnimationFrames;

vec4 sampleGPUAnimationFrame(vec4 frames, vec4 blend, int offset) {
  vec4 first = mix(
    texelFetch(gpuAnimationFrames, ivec2(offset, int(frames.x)), 0),
    texelFetch(gpuAnimationFrames, ivec2(offset, int(frames.y)), 0),
    frames.z
  );
  if (blend.w <= 0.0) {
    return first;
  }
  vec4 second = mix(
    texelFetch(gpuAnimationFrames, ivec2(offset, int(blend.x)), 0),
    texelFetch(gpuAnimationFrames, ivec2(offset, int(blend.y)), 0),
    blend.z
  );
  return mix(first, second, blend.w);
}

mat4 sampleGPUAnimationMatrix(vec4 frames, vec4 blend, int firstColumn) {
  return mat4(
    sampleGPUAnimationFrame(frames, blend, firstColumn),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 1),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 2),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 3)
  );
}

mat4 getGPUAnimatedSkinMatrix(vec4 weights, uvec4 joints, vec4 frames, vec4 blend) {
  return weights.x * sampleGPUAnimationMatrix(frames, blend, 4 + int(joints.x) * 4)
       + weights.y * sampleGPUAnimationMatrix(frames, blend, 4 + int(joints.y) * 4)
       + weights.z * sampleGPUAnimationMatrix(frames, blend, 4 + int(joints.z) * 4)
       + weights.w * sampleGPUAnimationMatrix(frames, blend, 4 + int(joints.w) * 4);
}
#endif

#ifdef HAS_INSTANCED_MORPH
uniform highp sampler2D gpuMorphTargets;

#ifndef HAS_GPU_CROWD_ANIMATION
uniform highp sampler2D gpuMorphWeights;
#endif

float getGPUCrowdMorphWeight(
  uint instanceIndex,
  uint targetIndex,
  uint jointsPerInstance,
  vec4 frames,
  vec4 blend
) {
#ifdef HAS_GPU_CROWD_ANIMATION
  int offset = 4 + int(jointsPerInstance) * 4 + int(targetIndex);
  return sampleGPUAnimationFrame(frames, blend, offset).x;
#else
  vec4 packedWeights = texelFetch(
    gpuMorphWeights,
    ivec2(int(targetIndex / 4u), int(instanceIndex)),
    0
  );
  return packedWeights[int(targetIndex % 4u)];
#endif
}

vec3 getGPUCrowdMorphDelta(
  uint instanceIndex,
  uint vertexIndex,
  uint attributeIndex,
  uint targetCount,
  uint jointsPerInstance,
  vec4 frames,
  vec4 blend
) {
  vec3 result = vec3(0.0);
  for (uint targetIndex = 0u; targetIndex < targetCount; targetIndex++) {
    float weight = getGPUCrowdMorphWeight(
      instanceIndex,
      targetIndex,
      jointsPerInstance,
      frames,
      blend
    );
    result += texelFetch(
      gpuMorphTargets,
      ivec2(int(vertexIndex), int(targetIndex * 3u + attributeIndex)),
      0
    ).xyz * weight;
  }
  return result;
}
#endif
`,BT={name:"gpuAnimation",props:{},uniforms:{},bindings:{},source:NT,vs:PT,fs:"",bindingLayout:[{name:"gpuAnimationFrames",group:0,visibility:1},{name:"gpuMorphTargets",group:0,visibility:1},{name:"gpuMorphWeights",group:0,visibility:1}],getUniforms(t={}){return t}},Nr=4;function Ig(){return{color:[0,0,0],position:[0,0,0],halfAxisX:[0,0,0],halfAxisY:[0,0,0],normal:[0,0,-1],disk:0}}const Cg={color:"vec3<f32>",position:"vec3<f32>",halfAxisX:"vec3<f32>",halfAxisY:"vec3<f32>",normal:"vec3<f32>",disk:"i32"};function Mu(t,e=!1){return Array.from({length:Nr},(n,r)=>{const i=t[r];if(!i)return Ig();const s=Tu(i.color||(e?[255,255,255]:[1,1,1]),e);return{position:i.position,halfAxisX:i.halfAxisX,halfAxisY:i.halfAxisY,normal:i.normal,disk:i.type==="disk"?1:0,color:s.map(o=>o*(i.intensity??1e3))}})}const Qh=`precision highp int;

// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
struct AmbientLight {
  vec3 color;
};

struct PointLight {
  vec3 color;
  vec3 position;
  vec3 attenuation; // 2nd order x:Constant-y:Linear-z:Exponential
};

struct SpotLight {
  vec3 color;
  vec3 position;
  vec3 direction;
  vec3 attenuation;
  vec2 coneCos;
};

struct DirectionalLight {
  vec3 color;
  vec3 direction;
};

struct UniformLight {
  vec3 color;
  vec3 position;
  vec3 direction;
  vec3 attenuation;
  vec2 coneCos;
};

struct AreaLightUniform {
  vec3 color; vec3 position; vec3 halfAxisX; vec3 halfAxisY; vec3 normal; int disk;
};

layout(std140) uniform lightingUniforms {
  int enabled;
  int directionalLightCount;
  int pointLightCount;
  int spotLightCount;
  vec3 ambientColor;
  UniformLight lights[5];
  int areaLightCount;
  AreaLightUniform areaLights[4];
} lighting;

PointLight lighting_getPointLight(int index) {
  UniformLight light = lighting.lights[index];
  return PointLight(light.color, light.position, light.attenuation);
}

SpotLight lighting_getSpotLight(int index) {
  UniformLight light = lighting.lights[lighting.pointLightCount + index];
  return SpotLight(light.color, light.position, light.direction, light.attenuation, light.coneCos);
}

DirectionalLight lighting_getDirectionalLight(int index) {
  UniformLight light =
    lighting.lights[lighting.pointLightCount + lighting.spotLightCount + index];
  return DirectionalLight(light.color, light.direction);
}

float getPointLightAttenuation(PointLight pointLight, float distance) {
  return pointLight.attenuation.x
       + pointLight.attenuation.y * distance
       + pointLight.attenuation.z * distance * distance;
}

float getSpotLightAttenuation(SpotLight spotLight, vec3 positionWorldspace) {
  vec3 light_direction = normalize(positionWorldspace - spotLight.position);
  float coneFactor = smoothstep(
    spotLight.coneCos.y,
    spotLight.coneCos.x,
    dot(normalize(spotLight.direction), light_direction)
  );
  float distanceAttenuation = getPointLightAttenuation(
    PointLight(spotLight.color, spotLight.position, spotLight.attenuation),
    distance(spotLight.position, positionWorldspace)
  );
  return distanceAttenuation / max(coneFactor, 0.0001);
}

// #endif
`,OT=`// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
const MAX_LIGHTS: i32 = 5;

struct AmbientLight {
  color: vec3<f32>,
};

struct PointLight {
  color: vec3<f32>,
  position: vec3<f32>,
  attenuation: vec3<f32>, // 2nd order x:Constant-y:Linear-z:Exponential
};

struct SpotLight {
  color: vec3<f32>,
  position: vec3<f32>,
  direction: vec3<f32>,
  attenuation: vec3<f32>,
  coneCos: vec2<f32>,
};

struct DirectionalLight {
  color: vec3<f32>,
  direction: vec3<f32>,
};

struct UniformLight {
  color: vec3<f32>,
  position: vec3<f32>,
  direction: vec3<f32>,
  attenuation: vec3<f32>,
  coneCos: vec2<f32>,
};

struct AreaLightUniform {
  color: vec3f, position: vec3f, halfAxisX: vec3f, halfAxisY: vec3f, normal: vec3f, disk: i32,
};

struct lightingUniforms {
  enabled: i32,
  directionalLightCount: i32,
  pointLightCount: i32,
  spotLightCount: i32,
  ambientColor: vec3<f32>,
  lights: array<UniformLight, 5>,
  areaLightCount: i32,
  areaLights: array<AreaLightUniform, 4>,
};

@group(2) @binding(auto) var<uniform> lighting : lightingUniforms;

fn lighting_getPointLight(index: i32) -> PointLight {
  let light = lighting.lights[index];
  return PointLight(light.color, light.position, light.attenuation);
}

fn lighting_getSpotLight(index: i32) -> SpotLight {
  let light = lighting.lights[lighting.pointLightCount + index];
  return SpotLight(light.color, light.position, light.direction, light.attenuation, light.coneCos);
}

fn lighting_getDirectionalLight(index: i32) -> DirectionalLight {
  let light = lighting.lights[lighting.pointLightCount + lighting.spotLightCount + index];
  return DirectionalLight(light.color, light.direction);
}

fn getPointLightAttenuation(pointLight: PointLight, distance: f32) -> f32 {
  return pointLight.attenuation.x
       + pointLight.attenuation.y * distance
       + pointLight.attenuation.z * distance * distance;
}

fn getSpotLightAttenuation(spotLight: SpotLight, positionWorldspace: vec3<f32>) -> f32 {
  let lightDirection = normalize(positionWorldspace - spotLight.position);
  let coneFactor = smoothstep(
    spotLight.coneCos.y,
    spotLight.coneCos.x,
    dot(normalize(spotLight.direction), lightDirection)
  );
  let distanceAttenuation = getPointLightAttenuation(
    PointLight(spotLight.color, spotLight.position, spotLight.attenuation),
    distance(spotLight.position, positionWorldspace)
  );
  return distanceAttenuation / max(coneFactor, 0.0001);
}
`,Xn=5,FT={color:"vec3<f32>",position:"vec3<f32>",direction:"vec3<f32>",attenuation:"vec3<f32>",coneCos:"vec2<f32>"},Lg={props:{},uniforms:{},name:"lighting",defines:{},uniformTypes:{enabled:"i32",directionalLightCount:"i32",pointLightCount:"i32",spotLightCount:"i32",ambientColor:"vec3<f32>",lights:[FT,Xn],areaLightCount:"i32",areaLights:[Cg,Nr]},defaultUniforms:bo(),bindingLayout:[{name:"lighting",group:2}],firstBindingSlot:0,source:OT,vs:Qh,fs:Qh,getUniforms:DT};function DT(t,e={}){t=t&&{...t};const n=(t?.lights||[]).filter(u=>u.type==="rect"||u.type==="disk");if(!t)return bo();t.lights&&(t={...t,...kT(t.lights),lights:void 0});const{useByteColors:r,ambientLight:i,pointLights:s,spotLights:o,directionalLights:a}=t||{};if(!(i||s&&s.length>0||o&&o.length>0||a&&a.length>0)&&n.length===0)return{...bo(),enabled:0};const l={...bo(),...UT({useByteColors:r,ambientLight:i,pointLights:s,spotLights:o,directionalLights:a})};return l.areaLightCount=Math.min(n.length,Nr),l.areaLights=Mu(n,Eg(t.useByteColors,!0)),t.enabled!==void 0&&(l.enabled=t.enabled?1:0),l}function UT({useByteColors:t,ambientLight:e,pointLights:n=[],spotLights:r=[],directionalLights:i=[]}){const s=Rg();let o=0,a=0,c=0,l=0;for(const u of n){if(o>=Xn)break;s[o]={...s[o],color:zs(u,t),position:u.position,attenuation:u.attenuation||[1,0,0]},o++,a++}for(const u of r){if(o>=Xn)break;s[o]={...s[o],color:zs(u,t),position:u.position,direction:u.direction,attenuation:u.attenuation||[1,0,0],coneCos:jT(u)},o++,c++}for(const u of i){if(o>=Xn)break;s[o]={...s[o],color:zs(u,t),direction:u.direction},o++,l++}return n.length+r.length+i.length>Xn&&console.warn(`MAX_LIGHTS exceeded, truncating to ${Xn}`),{ambientColor:zs(e,t),directionalLightCount:l,pointLightCount:a,spotLightCount:c,lights:s}}function kT(t){const e={pointLights:[],spotLights:[],directionalLights:[]};for(const n of t||[])switch(n.type){case"ambient":e.ambientLight=n;break;case"directional":e.directionalLights?.push(n);break;case"point":e.pointLights?.push(n);break;case"spot":e.spotLights?.push(n);break}return e}function zs(t={},e){const{color:n=[0,0,0],intensity:r=1}=t;return Tu(n,Eg(e,!0)).map(s=>s*r)}function bo(){return{enabled:1,directionalLightCount:0,pointLightCount:0,spotLightCount:0,ambientColor:[.1,.1,.1],lights:Rg(),areaLightCount:0,areaLights:Mu([])}}function Rg(){return Array.from({length:Xn},()=>VT())}function VT(){return{color:[1,1,1],position:[1,1,2],direction:[1,1,1],attenuation:[1,0,0],coneCos:[1,0]}}function jT(t){const e=t.innerConeAngle??0,n=t.outerConeAngle??Math.PI/4;return[Math.cos(e),Math.cos(n)]}const GT=`#ifdef USE_IBL
@group(2) @binding(auto) var pbr_diffuseEnvSampler: texture_cube<f32>;
@group(2) @binding(auto) var pbr_diffuseEnvSamplerSampler: sampler;
@group(2) @binding(auto) var pbr_specularEnvSampler: texture_cube<f32>;
@group(2) @binding(auto) var pbr_specularEnvSamplerSampler: sampler;
@group(2) @binding(auto) var pbr_brdfLUT: texture_2d<f32>;
@group(2) @binding(auto) var pbr_brdfLUTSampler: sampler;
#endif
`,ed=`#ifdef USE_IBL
uniform samplerCube pbr_diffuseEnvSampler;
uniform samplerCube pbr_specularEnvSampler;
uniform sampler2D pbr_brdfLUT;
#endif
`,$T={name:"ibl",firstBindingSlot:32,bindingLayout:[{name:"pbr_diffuseEnvSampler",group:2},{name:"pbr_specularEnvSampler",group:2},{name:"pbr_brdfLUT",group:2}],source:GT,vs:ed,fs:ed},td=`
#ifdef USE_AREA_LIGHT_LTC
uniform sampler2D areaLTCMatrix;
uniform sampler2D areaLTCAmplitude;
// GGX fit and Fresnel decomposition: Heitz, Dupuy, Hill and Neubelt, SIGGRAPH 2016.
// Explicit bilinear lookup avoids requiring filterable float32 textures on WebGPU.
vec4 areaLTC_lookup(sampler2D table, vec2 coordinate) {
  vec2 position = clamp(coordinate, 0.0, 1.0) * 63.0;
  ivec2 lower = ivec2(floor(position));
  ivec2 upper = min(lower + ivec2(1), ivec2(63));
  vec2 fraction = fract(position);
  return mix(mix(texelFetch(table, lower, 0), texelFetch(table, ivec2(upper.x, lower.y), 0), fraction.x),
             mix(texelFetch(table, ivec2(lower.x, upper.y), 0), texelFetch(table, upper, 0), fraction.x), fraction.y);
}

// Exact horizon clipping followed by the spherical polygon edge integral.
// Disk support uses an inscribed 32-gon; the area error is below 0.65 percent.
float areaLTC_integral(AreaLightUniform light, vec3 receiver, vec3 normal, vec3 view, mat3 inverseTransform) {
  if (dot(light.normal, receiver - light.position) <= 0.0) return 0.0;
  vec3 tangent = view - normal * dot(view, normal);
  if (dot(tangent, tangent) < 1e-8) {
    vec3 axis = abs(normal.z) < 0.9 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
    tangent = cross(axis, normal);
  }
  tangent = normalize(tangent);
  mat3 transform = inverseTransform * transpose(mat3(tangent, -cross(normal, tangent), normal));
  vec3 vertices[33];
  int count = light.disk != 0 ? 32 : 4;
  for (int index = 0; index < 32; index++) {
    if (index >= count) break;
    vec2 coordinate;
    if (light.disk != 0) {
      float angle = float(index) * 6.28318530718 / 32.0;
      coordinate = vec2(cos(angle), -sin(angle));
    } else {
      coordinate = index == 0 ? vec2(1.0, -1.0) : index == 1 ? vec2(-1.0, -1.0) : index == 2 ? vec2(-1.0, 1.0) : vec2(1.0, 1.0);
    }
    vertices[index] = transform * (light.position + coordinate.x * light.halfAxisX + coordinate.y * light.halfAxisY - receiver);
  }
  vec3 clipped[34];
  int clippedCount = 0;
  for (int index = 0; index < 32; index++) {
    if (index >= count) break;
    vec3 start = vertices[index];
    vec3 end = vertices[(index + 1) % count];
    if (start.z > 0.0) { clipped[clippedCount] = start; clippedCount++; }
    if ((start.z > 0.0) != (end.z > 0.0)) {
      clipped[clippedCount] = mix(start, end, start.z / (start.z - end.z));
      clippedCount++;
    }
  }
  if (clippedCount < 3) return 0.0;
  vec3 integral = vec3(0.0);
  for (int index = 0; index < 34; index++) {
    if (index >= clippedCount) break;
    vec3 start = normalize(clipped[index]);
    vec3 end = normalize(clipped[(index + 1) % clippedCount]);
    vec3 edge = cross(start, end);
    float sine = length(edge);
    if (sine > 1e-7) integral += edge * (acos(clamp(dot(start, end), -1.0, 1.0)) / sine);
  }
  return min(abs(integral.z) / 6.28318530718, 1.0);
}

vec3 areaLTC_specular(AreaLightUniform light, vec3 receiver, vec3 normal, vec3 view, float roughness, vec3 reflectance0, vec3 reflectance90) {
  vec2 coordinate = vec2(roughness, sqrt(1.0 - clamp(dot(normal, view), 0.0, 1.0)));
  vec4 coefficients = areaLTC_lookup(areaLTCMatrix, coordinate);
  vec4 amplitude = areaLTC_lookup(areaLTCAmplitude, coordinate);
  mat3 inverseTransform = mat3(vec3(coefficients.x, 0.0, coefficients.y), vec3(0.0, 1.0, 0.0), vec3(coefficients.z, 0.0, coefficients.w));
  vec3 fresnel = reflectance0 * amplitude.x + (reflectance90 - reflectance0) * amplitude.y;
  return light.color * fresnel * areaLTC_integral(light, receiver, normal, view, inverseTransform);
}

vec3 areaLTC_evaluate(int index, vec3 receiver, vec3 normal, vec3 view, float roughness, vec3 diffuseColor, vec3 reflectance0, vec3 reflectance90) {
  AreaLightUniform light = areaLighting_getLight(index);
  float diffuseIntegral = areaLTC_integral(light, receiver, normal, view, mat3(1.0));
  return light.color * diffuseColor * (vec3(1.0) - reflectance0) * diffuseIntegral +
    areaLTC_specular(light, receiver, normal, view, roughness, reflectance0, reflectance90);
}
#endif
`,zT=`
#ifdef USE_AREA_LIGHT_LTC
@group(2) @binding(auto) var areaLTCMatrix: texture_2d<f32>;
@group(2) @binding(auto) var areaLTCAmplitude: texture_2d<f32>;
fn areaLTC_lookup(table: texture_2d<f32>, coordinate: vec2f) -> vec4f {
  let position = clamp(coordinate, vec2f(0.0), vec2f(1.0)) * 63.0;
  let lower = vec2i(floor(position));
  let upper = min(lower + vec2i(1), vec2i(63));
  let fraction = fract(position);
  return mix(mix(textureLoad(table, lower, 0), textureLoad(table, vec2i(upper.x, lower.y), 0), fraction.x),
             mix(textureLoad(table, vec2i(lower.x, upper.y), 0), textureLoad(table, upper, 0), fraction.x), fraction.y);
}
fn areaLTC_integral(light: AreaLightUniform, receiver: vec3f, normal: vec3f, view: vec3f, inverseTransform: mat3x3f) -> f32 {
  if (dot(light.normal, receiver - light.position) <= 0.0) { return 0.0; }
  var tangent = view - normal * dot(view, normal);
  if (dot(tangent, tangent) < 1e-8) {
    let axis = select(vec3f(0.0, 1.0, 0.0), vec3f(0.0, 0.0, 1.0), abs(normal.z) < 0.9);
    tangent = cross(axis, normal);
  }
  tangent = normalize(tangent);
  let transform = inverseTransform * transpose(mat3x3f(tangent, -cross(normal, tangent), normal));
  var vertices: array<vec3f, 33>;
  let count = select(4, 32, light.disk != 0);
  for (var index = 0; index < 32; index++) {
    if (index >= count) { break; }
    var coordinate: vec2f;
    if (light.disk != 0) {
      let angle = f32(index) * 6.28318530718 / 32.0;
      coordinate = vec2f(cos(angle), -sin(angle));
    } else {
      coordinate = vec2f(1.0, 1.0);
      if (index == 0) { coordinate = vec2f(1.0, -1.0); }
      if (index == 1) { coordinate = vec2f(-1.0, -1.0); }
      if (index == 2) { coordinate = vec2f(-1.0, 1.0); }
    }
    vertices[index] = transform * (light.position + coordinate.x * light.halfAxisX + coordinate.y * light.halfAxisY - receiver);
  }
  var clipped: array<vec3f, 34>;
  var clippedCount = 0;
  for (var index = 0; index < 32; index++) {
    if (index >= count) { break; }
    let start = vertices[index];
    let end = vertices[(index + 1) % count];
    if (start.z > 0.0) { clipped[clippedCount] = start; clippedCount++; }
    if ((start.z > 0.0) != (end.z > 0.0)) {
      clipped[clippedCount] = mix(start, end, start.z / (start.z - end.z));
      clippedCount++;
    }
  }
  if (clippedCount < 3) { return 0.0; }
  var integral = vec3f(0.0);
  for (var index = 0; index < 34; index++) {
    if (index >= clippedCount) { break; }
    let start = normalize(clipped[index]);
    let end = normalize(clipped[(index + 1) % clippedCount]);
    let edge = cross(start, end);
    let sine = length(edge);
    if (sine > 1e-7) { integral += edge * (acos(clamp(dot(start, end), -1.0, 1.0)) / sine); }
  }
  return min(abs(integral.z) / 6.28318530718, 1.0);
}
fn areaLTC_specular(light: AreaLightUniform, receiver: vec3f, normal: vec3f, view: vec3f, roughness: f32, reflectance0: vec3f, reflectance90: vec3f) -> vec3f {
  let coordinate = vec2f(roughness, sqrt(1.0 - clamp(dot(normal, view), 0.0, 1.0)));
  let coefficients = areaLTC_lookup(areaLTCMatrix, coordinate);
  let amplitude = areaLTC_lookup(areaLTCAmplitude, coordinate);
  let inverseTransform = mat3x3f(vec3f(coefficients.x, 0.0, coefficients.y), vec3f(0.0, 1.0, 0.0), vec3f(coefficients.z, 0.0, coefficients.w));
  let fresnel = reflectance0 * amplitude.x + (reflectance90 - reflectance0) * amplitude.y;
  return light.color * fresnel * areaLTC_integral(light, receiver, normal, view, inverseTransform);
}
fn areaLTC_evaluate(index: i32, receiver: vec3f, normal: vec3f, view: vec3f, roughness: f32, diffuseColor: vec3f, reflectance0: vec3f, reflectance90: vec3f) -> vec3f {
  let light = areaLighting_getLight(index);
  let diffuseIntegral = areaLTC_integral(light, receiver, normal, view, mat3x3f(vec3f(1.0,0.0,0.0),vec3f(0.0,1.0,0.0),vec3f(0.0,0.0,1.0)));
  return light.color * diffuseColor * (vec3f(1.0) - reflectance0) * diffuseIntegral +
    areaLTC_specular(light, receiver, normal, view, roughness, reflectance0, reflectance90);
}
#endif
`,nd=`
layout(std140) uniform areaLightingUniforms {
  int lightCount;
  int sampleCount;
  AreaLightUniform lights[4];
} areaLighting;

int areaLighting_getLightCount() { return lighting.areaLightCount + areaLighting.lightCount; }
AreaLightUniform areaLighting_getLight(int index) {
  if (index < lighting.areaLightCount) return lighting.areaLights[index];
  return areaLighting.lights[index - lighting.areaLightCount];
}

PointLight areaLighting_getSample(int lightIndex, int sampleIndex, vec3 receiver) {
  AreaLightUniform light = areaLighting_getLight(lightIndex);
  int grid = int(sqrt(float(areaLighting.sampleCount)));
  vec2 coordinate = (vec2(float(sampleIndex % grid), float(sampleIndex / grid)) + 0.5) / float(grid);
  float area = 4.0 * length(light.halfAxisX) * length(light.halfAxisY);
  if (light.disk != 0) {
    float radius = sqrt(coordinate.y);
    float angle = coordinate.x * 6.28318530718;
    coordinate = radius * vec2(cos(angle), sin(angle));
    area *= 0.785398163397;
  } else {
    coordinate = coordinate * 2.0 - 1.0;
  }
  vec3 position = light.position + coordinate.x * light.halfAxisX + coordinate.y * light.halfAxisY;
  vec3 displacement = receiver - position;
  float distanceSquared = max(dot(displacement, displacement), 0.000001);
  float emissionCosine = max(dot(light.normal, displacement * inversesqrt(distanceSquared)), 0.0);
  return PointLight(light.color * (area * emissionCosine / (float(areaLighting.sampleCount) * distanceSquared)), position, vec3(1.0, 0.0, 0.0));
}
`,HT=`
struct AreaLightingUniforms {
  lightCount: i32,
  sampleCount: i32,
  lights: array<AreaLightUniform, 4>,
};
@group(2) @binding(auto) var<uniform> areaLighting: AreaLightingUniforms;

fn areaLighting_getLightCount() -> i32 { return lighting.areaLightCount + areaLighting.lightCount; }
fn areaLighting_getLight(index: i32) -> AreaLightUniform {
  if (index < lighting.areaLightCount) { return lighting.areaLights[index]; }
  return areaLighting.lights[index - lighting.areaLightCount];
}

fn areaLighting_getSample(lightIndex: i32, sampleIndex: i32, receiver: vec3f) -> PointLight {
  let light = areaLighting_getLight(lightIndex);
  let grid = i32(sqrt(f32(areaLighting.sampleCount)));
  var coordinate = (vec2f(f32(sampleIndex % grid), f32(sampleIndex / grid)) + 0.5) / f32(grid);
  var area = 4.0 * length(light.halfAxisX) * length(light.halfAxisY);
  if (light.disk != 0) {
    let radius = sqrt(coordinate.y);
    let angle = coordinate.x * 6.28318530718;
    coordinate = radius * vec2f(cos(angle), sin(angle));
    area *= 0.785398163397;
  } else {
    coordinate = coordinate * 2.0 - 1.0;
  }
  let position = light.position + coordinate.x * light.halfAxisX + coordinate.y * light.halfAxisY;
  let displacement = receiver - position;
  let distanceSquared = max(dot(displacement, displacement), 0.000001);
  let emissionCosine = max(dot(light.normal, displacement * inverseSqrt(distanceSquared)), 0.0);
  return PointLight(light.color * (area * emissionCosine / (f32(areaLighting.sampleCount) * distanceSquared)), position, vec3f(1.0, 0.0, 0.0));
}
`,WT={name:"areaLighting",props:{},uniforms:{},dependencies:[Lg],defaultUniforms:{lightCount:0,sampleCount:64,lights:Array.from({length:Nr},Ig)},uniformTypes:{lightCount:"i32",sampleCount:"i32",lights:[Cg,Nr]},bindingLayout:[{name:"areaLighting",group:2},{name:"areaLTCMatrix",group:2},{name:"areaLTCAmplitude",group:2}],source:HT+zT,vs:nd+td,fs:nd+td,getUniforms(t={}){const e=t.lights||[];return{lightCount:Math.min(e.length,Nr),sampleCount:t.sampleCount||64,lights:Mu(e,t.useByteColors)}}},KT=`out vec3 pbr_vPosition;
out vec2 pbr_vUV0;
out vec2 pbr_vUV1;

#ifdef HAS_NORMALS
# ifdef HAS_TANGENTS
out mat3 pbr_vTBN;
# else
out vec3 pbr_vNormal;
# endif
#endif

void pbr_setPositionNormalTangentUV(
  vec4 position,
  vec4 normal,
  vec4 tangent,
  vec2 uv0,
  vec2 uv1
)
{
  vec4 pos = pbrProjection.modelMatrix * position;
  pbr_vPosition = vec3(pos.xyz) / pos.w;

#ifdef HAS_NORMALS
#ifdef HAS_TANGENTS
  vec3 normalW = normalize(vec3(pbrProjection.normalMatrix * vec4(normal.xyz, 0.0)));
  vec3 tangentW = normalize(vec3(pbrProjection.modelMatrix * vec4(tangent.xyz, 0.0)));
  vec3 bitangentW = cross(normalW, tangentW) * tangent.w;
  pbr_vTBN = mat3(tangentW, bitangentW, normalW);
#else // HAS_TANGENTS != 1
  pbr_vNormal = normalize(vec3(pbrProjection.normalMatrix * vec4(normal.xyz, 0.0)));
#endif
#endif

#ifdef HAS_UV
  pbr_vUV0 = uv0;
#else
  pbr_vUV0 = vec2(0.,0.);
#endif

  pbr_vUV1 = uv1;
}
`,qT=`precision highp float;

layout(std140) uniform pbrMaterialUniforms {
  // Material is unlit
  bool unlit;

  // Base color map
  bool baseColorMapEnabled;
  vec4 baseColorFactor;

  bool normalMapEnabled;  
  float normalScale; // #ifdef HAS_NORMALMAP

  bool emissiveMapEnabled;
  vec3 emissiveFactor; // #ifdef HAS_EMISSIVEMAP

  vec2 metallicRoughnessValues;
  bool metallicRoughnessMapEnabled;

  bool occlusionMapEnabled;
  float occlusionStrength; // #ifdef HAS_OCCLUSIONMAP
  
  bool alphaCutoffEnabled;
  float alphaCutoff; // #ifdef ALPHA_CUTOFF

  vec3 specularColorFactor;
  float specularIntensityFactor;
  bool specularColorMapEnabled;
  bool specularIntensityMapEnabled;

  float ior;

  float transmissionFactor;
  bool transmissionMapEnabled;

  float thicknessFactor;
  float attenuationDistance;
  vec3 attenuationColor;

  float clearcoatFactor;
  float clearcoatRoughnessFactor;
  bool clearcoatMapEnabled;
  bool clearcoatRoughnessMapEnabled;

  vec3 sheenColorFactor;
  float sheenRoughnessFactor;
  bool sheenColorMapEnabled;
  bool sheenRoughnessMapEnabled;

  float iridescenceFactor;
  float iridescenceIor;
  vec2 iridescenceThicknessRange;
  bool iridescenceMapEnabled;

  float anisotropyStrength;
  float anisotropyRotation;
  vec2 anisotropyDirection;
  bool anisotropyMapEnabled;

  float emissiveStrength;
  float dispersion;
  
  // IBL
  bool IBLenabled;
  vec2 scaleIBLAmbient; // #ifdef USE_IBL
  
  // debugging flags used for shader output of intermediate PBR variables
  // #ifdef PBR_DEBUG
  vec4 scaleDiffBaseMR;
  vec4 scaleFGDSpec;
  // #endif

  int baseColorUVSet;
  mat3 baseColorUVTransform;
  int metallicRoughnessUVSet;
  mat3 metallicRoughnessUVTransform;
  int normalUVSet;
  mat3 normalUVTransform;
  int occlusionUVSet;
  mat3 occlusionUVTransform;
  int emissiveUVSet;
  mat3 emissiveUVTransform;
  int specularColorUVSet;
  mat3 specularColorUVTransform;
  int specularIntensityUVSet;
  mat3 specularIntensityUVTransform;
  int transmissionUVSet;
  mat3 transmissionUVTransform;
  int thicknessUVSet;
  mat3 thicknessUVTransform;
  int clearcoatUVSet;
  mat3 clearcoatUVTransform;
  int clearcoatRoughnessUVSet;
  mat3 clearcoatRoughnessUVTransform;
  int clearcoatNormalUVSet;
  mat3 clearcoatNormalUVTransform;
  int sheenColorUVSet;
  mat3 sheenColorUVTransform;
  int sheenRoughnessUVSet;
  mat3 sheenRoughnessUVTransform;
  int iridescenceUVSet;
  mat3 iridescenceUVTransform;
  int iridescenceThicknessUVSet;
  mat3 iridescenceThicknessUVTransform;
  int anisotropyUVSet;
  mat3 anisotropyUVTransform;

  float bumpFactor;
  bool bumpMapEnabled;
  float diffuseTransmissionFactor;
  bool diffuseTransmissionMapEnabled;
  vec3 diffuseTransmissionColorFactor;
  bool diffuseTransmissionColorMapEnabled;
  vec3 multiscatterColorFactor;
  bool multiscatterColorMapEnabled;
  float scatterAnisotropy;

  int bumpUVSet;
  mat3 bumpUVTransform;
  int diffuseTransmissionUVSet;
  mat3 diffuseTransmissionUVTransform;
  int diffuseTransmissionColorUVSet;
  mat3 diffuseTransmissionColorUVTransform;
  int multiscatterColorUVSet;
  mat3 multiscatterColorUVTransform;
  bool lightmapMapEnabled;
  float lightmapIntensity;
  int lightmapUVSet;
  mat3 lightmapUVTransform;
  float scatterStrengthFactor;
} pbrMaterial;

// Samplers
#ifdef HAS_BASECOLORMAP
uniform sampler2D pbr_baseColorSampler;
#endif
#ifdef HAS_NORMALMAP
uniform sampler2D pbr_normalSampler;
#endif
#ifdef HAS_EMISSIVEMAP
uniform sampler2D pbr_emissiveSampler;
#endif
#ifdef HAS_LIGHTMAP
uniform sampler2D pbr_lightmapSampler;
#endif
#ifdef HAS_METALROUGHNESSMAP
uniform sampler2D pbr_metallicRoughnessSampler;
#endif
#ifdef HAS_OCCLUSIONMAP
uniform sampler2D pbr_occlusionSampler;
#endif
#ifdef HAS_SPECULARCOLORMAP
uniform sampler2D pbr_specularColorSampler;
#endif
#ifdef HAS_SPECULARINTENSITYMAP
uniform sampler2D pbr_specularIntensitySampler;
#endif
#ifdef HAS_TRANSMISSIONMAP
uniform sampler2D pbr_transmissionSampler;
#endif
#ifdef HAS_THICKNESSMAP
uniform sampler2D pbr_thicknessSampler;
#endif
#ifdef HAS_CLEARCOATMAP
uniform sampler2D pbr_clearcoatSampler;
#endif
#ifdef HAS_CLEARCOATROUGHNESSMAP
uniform sampler2D pbr_clearcoatRoughnessSampler;
#endif
#ifdef HAS_CLEARCOATNORMALMAP
uniform sampler2D pbr_clearcoatNormalSampler;
#endif
#ifdef HAS_SHEENCOLORMAP
uniform sampler2D pbr_sheenColorSampler;
#endif
#ifdef HAS_SHEENROUGHNESSMAP
uniform sampler2D pbr_sheenRoughnessSampler;
#endif
#ifdef HAS_IRIDESCENCEMAP
uniform sampler2D pbr_iridescenceSampler;
#endif
#ifdef HAS_IRIDESCENCETHICKNESSMAP
uniform sampler2D pbr_iridescenceThicknessSampler;
#endif
#ifdef HAS_ANISOTROPYMAP
uniform sampler2D pbr_anisotropySampler;
#endif
#ifdef HAS_BUMPMAP
uniform sampler2D pbr_bumpSampler;
#endif
#ifdef HAS_DIFFUSETRANSMISSIONMAP
uniform sampler2D pbr_diffuseTransmissionSampler;
#endif
#ifdef HAS_DIFFUSETRANSMISSIONCOLORMAP
uniform sampler2D pbr_diffuseTransmissionColorSampler;
#endif
#ifdef HAS_MULTISCATTERCOLORMAP
uniform sampler2D pbr_multiscatterColorSampler;
#endif
// Inputs from vertex shader

in vec3 pbr_vPosition;
in vec2 pbr_vUV0;
in vec2 pbr_vUV1;

#ifdef HAS_NORMALS
#ifdef HAS_TANGENTS
in mat3 pbr_vTBN;
#else
in vec3 pbr_vNormal;
#endif
#endif

// Encapsulate the various inputs used by the various functions in the shading equation
// We store values in this struct to simplify the integration of alternative implementations
// of the shading terms, outlined in the Readme.MD Appendix.
struct PBRInfo {
  float NdotL;                  // cos angle between normal and light direction
  float NdotV;                  // cos angle between normal and view direction
  float NdotH;                  // cos angle between normal and half vector
  float LdotH;                  // cos angle between light direction and half vector
  float VdotH;                  // cos angle between view direction and half vector
  float perceptualRoughness;    // roughness value, as authored by the model creator (input to shader)
  float metalness;              // metallic value at the surface
  vec3 reflectance0;            // full reflectance color (normal incidence angle)
  vec3 reflectance90;           // reflectance color at grazing angle
  float alphaRoughness;         // roughness mapped to a more linear change in the roughness (proposed by [2])
  vec3 diffuseColor;            // color contribution from diffuse lighting
  vec3 specularColor;           // color contribution from specular lighting
  vec3 n;                       // normal at surface point
  vec3 v;                       // vector from surface point to camera
  vec3 l;                       // direction from the surface toward the current light
  vec3 h;                       // half vector between the current light and camera
};

const float M_PI = 3.141592653589793;
const float c_MinRoughness = 0.04;

// Widen sub-pixel specular lobes using the screen-space normal footprint.
// This is geometric specular antialiasing: the normal variance is converted
// into an additional squared perceptual roughness before evaluating BRDFs.
float widenSpecularRoughness(float perceptualRoughness, vec3 normal)
{
  vec3 normalDerivativeX = dFdx(normal);
  vec3 normalDerivativeY = dFdy(normal);
  float normalVariance =
    dot(normalDerivativeX, normalDerivativeX) +
    dot(normalDerivativeY, normalDerivativeY);
  float kernelRoughnessSquared = min(2.0 * normalVariance, 1.0);
  return clamp(
    sqrt(perceptualRoughness * perceptualRoughness + kernelRoughnessSquared),
    c_MinRoughness,
    1.0
  );
}

vec3 calculateFinalColor(PBRInfo pbrInfo, vec3 lightColor);

vec4 SRGBtoLINEAR(vec4 srgbIn)
{
#ifdef MANUAL_SRGB
#ifdef SRGB_FAST_APPROXIMATION
  vec3 linOut = pow(srgbIn.xyz,vec3(2.2));
#else // SRGB_FAST_APPROXIMATION
  vec3 bLess = step(vec3(0.04045),srgbIn.xyz);
  vec3 linOut = mix( srgbIn.xyz/vec3(12.92), pow((srgbIn.xyz+vec3(0.055))/vec3(1.055),vec3(2.4)), bLess );
#endif //SRGB_FAST_APPROXIMATION
  return vec4(linOut,srgbIn.w);;
#else //MANUAL_SRGB
  return srgbIn;
#endif //MANUAL_SRGB
}

vec2 getMaterialUV(int uvSet, mat3 uvTransform)
{
  vec2 baseUV = uvSet == 1 ? pbr_vUV1 : pbr_vUV0;
  return (uvTransform * vec3(baseUV, 1.0)).xy;
}

// Build the tangent basis from interpolated attributes or screen-space derivatives.
mat3 getTBN(vec2 uv)
{
#ifndef HAS_TANGENTS
  vec3 pos_dx = dFdx(pbr_vPosition);
  vec3 pos_dy = dFdy(pbr_vPosition);
  vec3 tex_dx = dFdx(vec3(uv, 0.0));
  vec3 tex_dy = dFdy(vec3(uv, 0.0));
  vec3 t = (tex_dy.t * pos_dx - tex_dx.t * pos_dy) / (tex_dx.s * tex_dy.t - tex_dy.s * tex_dx.t);

#ifdef HAS_NORMALS
  vec3 ng = normalize(pbr_vNormal);
#else
  vec3 ng = cross(pos_dx, pos_dy);
#endif

  t = normalize(t - ng * dot(ng, t));
  vec3 b = normalize(cross(ng, t));
  mat3 tbn = mat3(t, b, ng);
#else // HAS_TANGENTS
  mat3 tbn = pbr_vTBN;
#endif

#ifdef DOUBLE_SIDED
#ifdef HAS_NORMALS
  // Derivative normals already face the viewer; only flip an authored basis.
  if (!gl_FrontFacing) tbn = mat3(-tbn[0], -tbn[1], -tbn[2]);
#endif
#endif
  return tbn;
}

// Find the normal for this fragment, pulling either from a predefined normal map
// or from the interpolated mesh normal and tangent attributes.
vec3 getMappedNormal(sampler2D normalSampler, mat3 tbn, float normalScale, vec2 uv)
{
  vec3 n = texture(normalSampler, uv).rgb;
  return normalize(tbn * ((2.0 * n - 1.0) * vec3(normalScale, normalScale, 1.0)));
}

vec3 getNormal(mat3 tbn, vec2 uv)
{
#ifdef HAS_NORMALMAP
  vec3 n = getMappedNormal(pbr_normalSampler, tbn, pbrMaterial.normalScale, uv);
#else
  // The tbn matrix is linearly interpolated, so we need to re-normalize
  vec3 n = normalize(tbn[2].xyz);
#endif

#ifdef HAS_BUMPMAP
  vec2 bumpUV = getMaterialUV(pbrMaterial.bumpUVSet, pbrMaterial.bumpUVTransform);
  vec2 bumpTexelSize = 1.0 / vec2(textureSize(pbr_bumpSampler, 0));
  float bumpHeight = texture(pbr_bumpSampler, bumpUV).r;
  vec2 bumpGradient = vec2(
    texture(pbr_bumpSampler, bumpUV + vec2(bumpTexelSize.x, 0.0)).r - bumpHeight,
    texture(pbr_bumpSampler, bumpUV + vec2(0.0, bumpTexelSize.y)).r - bumpHeight
  );
  n = normalize(n - pbrMaterial.bumpFactor *
    (tbn[0] * bumpGradient.x + tbn[1] * bumpGradient.y));
#endif

  return n;
}

vec3 getClearcoatNormal(mat3 tbn, vec3 baseNormal, vec2 uv)
{
#ifdef HAS_CLEARCOATNORMALMAP
  return getMappedNormal(pbr_clearcoatNormalSampler, tbn, 1.0, uv);
#else
  return baseNormal;
#endif
}

// Calculation of the lighting contribution from an optional Image Based Light source.
// Precomputed Environment Maps are required uniform inputs and are computed as outlined in [1].
// See our README.md on Environment Maps [3] for additional discussion.
#ifdef USE_IBL
vec3 getIBLContribution(PBRInfo pbrInfo, vec3 n, vec3 reflection)
{
#ifdef USE_SCENE_ENVIRONMENT
  float maximumMipLevel = max(pbrScene.environmentMipCount - 1.0, 0.0);
  float rotationSine = sin(pbrScene.environmentRotation);
  float rotationCosine = cos(pbrScene.environmentRotation);
  mat2 environmentRotation = mat2(rotationCosine, rotationSine, -rotationSine, rotationCosine);
  vec3 environmentNormal = vec3(environmentRotation * n.xz, n.y).xzy;
  vec3 environmentReflection = vec3(environmentRotation * reflection.xz, reflection.y).xzy;
#else
  float maximumMipLevel = 9.0;
  vec3 environmentNormal = n;
  vec3 environmentReflection = reflection;
#endif
  float lod = pbrInfo.perceptualRoughness * maximumMipLevel;
  // retrieve a scale and bias to F0. See [1], Figure 3
  vec4 brdfSample = texture(pbr_brdfLUT,
    vec2(pbrInfo.NdotV, 1.0 - pbrInfo.perceptualRoughness));
  vec4 diffuseSample = texture(pbr_diffuseEnvSampler, environmentNormal);

#ifdef USE_TEX_LOD
  vec4 specularSample = textureLod(pbr_specularEnvSampler, environmentReflection, lod);
#else
  vec4 specularSample = texture(pbr_specularEnvSampler, environmentReflection);
#endif

#ifdef USE_SCENE_ENVIRONMENT
  vec3 brdf = brdfSample.rgb;
  vec3 diffuseLight = diffuseSample.rgb;
  vec3 specularLight = specularSample.rgb;
#else
  vec3 brdf = SRGBtoLINEAR(brdfSample).rgb;
  vec3 diffuseLight = SRGBtoLINEAR(diffuseSample).rgb;
  vec3 specularLight = SRGBtoLINEAR(specularSample).rgb;
#endif

  vec3 diffuse = diffuseLight * pbrInfo.diffuseColor;
  vec3 specular = specularLight * (pbrInfo.specularColor * brdf.x + brdf.y);

  // For presentation, this allows us to disable IBL terms
  diffuse *= pbrMaterial.scaleIBLAmbient.x;
  specular *= pbrMaterial.scaleIBLAmbient.y;

#ifdef USE_SCENE_ENVIRONMENT
  return (diffuse + specular) * max(pbrScene.environmentIntensity, 0.0);
#else
  return diffuse + specular;
#endif
}
#endif

// Basic Lambertian diffuse
// Implementation from Lambert's Photometria https://archive.org/details/lambertsphotome00lambgoog
// See also [1], Equation 1
vec3 diffuse(PBRInfo pbrInfo)
{
  return pbrInfo.diffuseColor / M_PI;
}

// The following equation models the Fresnel reflectance term of the spec equation (aka F())
// Implementation of fresnel from [4], Equation 15
vec3 specularReflection(PBRInfo pbrInfo)
{
  return pbrInfo.reflectance0 +
    (pbrInfo.reflectance90 - pbrInfo.reflectance0) *
    pow(clamp(1.0 - pbrInfo.VdotH, 0.0, 1.0), 5.0);
}

// This calculates the specular geometric attenuation (aka G()),
// where rougher material will reflect less light back to the viewer.
// This implementation is based on [1] Equation 4, and we adopt their modifications to
// alphaRoughness as input as originally proposed in [2].
float geometricOcclusion(PBRInfo pbrInfo)
{
  float NdotL = pbrInfo.NdotL;
  float NdotV = pbrInfo.NdotV;
  float r = pbrInfo.alphaRoughness;

  float attenuationL = 2.0 * NdotL / (NdotL + sqrt(r * r + (1.0 - r * r) * (NdotL * NdotL)));
  float attenuationV = 2.0 * NdotV / (NdotV + sqrt(r * r + (1.0 - r * r) * (NdotV * NdotV)));
  return attenuationL * attenuationV;
}

// The following equation(s) model the distribution of microfacet normals across
// the area being drawn (aka D())
// Implementation from "Average Irregularity Representation of a Roughened Surface
// for Ray Reflection" by T. S. Trowbridge, and K. P. Reitz
// Follows the distribution function recommended in the SIGGRAPH 2013 course notes
// from EPIC Games [1], Equation 3.
float microfacetDistribution(PBRInfo pbrInfo)
{
  float roughnessSq = pbrInfo.alphaRoughness * pbrInfo.alphaRoughness;
  float f = (pbrInfo.NdotH * roughnessSq - pbrInfo.NdotH) * pbrInfo.NdotH + 1.0;
  return roughnessSq / (M_PI * f * f);
}

float maxComponent(vec3 value)
{
  return max(max(value.r, value.g), value.b);
}

float getDielectricF0(float ior)
{
  float clampedIor = max(ior, 1.0);
  float ratio = (clampedIor - 1.0) / (clampedIor + 1.0);
  return ratio * ratio;
}

vec2 normalizeDirection(vec2 direction)
{
  float directionLength = length(direction);
  return directionLength > 0.0001 ? direction / directionLength : vec2(1.0, 0.0);
}

vec2 rotateDirection(vec2 direction, float rotation)
{
  float s = sin(rotation);
  float c = cos(rotation);
  return vec2(direction.x * c - direction.y * s, direction.x * s + direction.y * c);
}

vec3 encodeLinearSRGB(vec3 linearColor)
{
  vec3 positiveColor = max(linearColor, vec3(0.0));
  return mix(
    positiveColor * 12.92,
    1.055 * pow(positiveColor, vec3(1.0 / 2.4)) - 0.055,
    greaterThan(positiveColor, vec3(0.0031308))
  );
}

vec3 toneMapKhronosPBRNeutral(vec3 color)
{
  const float startCompression = 0.76;
  float darkestChannel = min(color.r, min(color.g, color.b));
  float offset = darkestChannel < 0.08
    ? darkestChannel - 6.25 * darkestChannel * darkestChannel
    : 0.04;
  color -= vec3(offset);

  float peak = maxComponent(color);
  if (peak < startCompression) {
    return color;
  }

  float compressionRange = 1.0 - startCompression;
  float compressedPeak = 1.0 - compressionRange * compressionRange /
    (peak + compressionRange - startCompression);
  color *= compressedPeak / max(peak, 0.0001);
  float desaturation = 1.0 - 1.0 / (0.15 * (peak - compressedPeak) + 1.0);
  return mix(color, vec3(compressedPeak), desaturation);
}

vec3 applySceneColorManagement(vec3 sceneColor)
{
#ifdef USE_SCENE_COLOR_MANAGEMENT
  vec3 color = max(sceneColor, vec3(0.0)) * max(pbrScene.exposure, 0.0);
  if (pbrScene.toneMapMode == 1) {
    color /= vec3(1.0) + color;
  } else if (pbrScene.toneMapMode == 2) {
    color = toneMapKhronosPBRNeutral(color);
  } else if (pbrScene.toneMapMode == 3) {
    color = clamp(
      (color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14),
      vec3(0.0),
      vec3(1.0)
    );
  }
  return pbrScene.outputEncoding == 0 ? color : encodeLinearSRGB(color);
#else
  return pow(max(sceneColor, vec3(0.0)), vec3(1.0 / 2.2));
#endif
}

float dielectricSchlick(float reflectance, float cosine)
{
  return reflectance + (1.0 - reflectance) * pow(clamp(1.0 - cosine, 0.0, 1.0), 5.0);
}

vec3 evaluateIridescenceSensitivity(float opticalPathDifference, vec3 phaseShift)
{
  float phase = 2.0 * M_PI * opticalPathDifference * 1.0e-9;
  vec3 sensitivity = vec3(5.4856e-13, 4.4201e-13, 5.2481e-13);
  vec3 position = vec3(1.6810e6, 1.7953e6, 2.2084e6);
  vec3 variance = vec3(4.3278e9, 9.3046e9, 6.6121e9);
  vec3 xyz = sensitivity * sqrt(2.0 * M_PI * variance) *
    cos(position * phase + phaseShift) * exp(-phase * phase * variance);
  xyz.x += 9.7470e-14 * sqrt(2.0 * M_PI * 4.5282e9) *
    cos(2.2399e6 * phase + phaseShift.x) * exp(-4.5282e9 * phase * phase);
  xyz /= 1.0685e-7;
  return mat3(
    3.2404542, -0.9692660, 0.0556434,
    -1.5371385, 1.8760108, -0.2040259,
    -0.4985314, 0.0415560, 1.0572252
  ) * xyz;
}

vec3 getIridescenceTint(float iridescence, float thickness, float NdotV, vec3 baseReflectance)
{
  if (iridescence <= 0.0 || thickness <= 0.0) {
    return baseReflectance;
  }

  float filmIor = max(pbrMaterial.iridescenceIor, 1.0);
  float sineSquared = (1.0 - NdotV * NdotV) / (filmIor * filmIor);
  float cosineSquared = 1.0 - sineSquared;
  if (cosineSquared <= 0.0) {
    return mix(baseReflectance, vec3(1.0), iridescence);
  }
  float filmCosine = sqrt(cosineSquared);
  float firstInterfaceReflectance = dielectricSchlick(getDielectricF0(filmIor), NdotV);
  float transmittedEnergy = 1.0 - firstInterfaceReflectance;

  vec3 baseIor = (vec3(1.0) + sqrt(clamp(baseReflectance, vec3(0.0), vec3(0.9999)))) /
    (vec3(1.0) - sqrt(clamp(baseReflectance, vec3(0.0), vec3(0.9999))));
  vec3 secondInterfaceF0 = (baseIor - vec3(filmIor)) / (baseIor + vec3(filmIor));
  secondInterfaceF0 *= secondInterfaceF0;
  vec3 secondInterfaceReflectance = secondInterfaceF0 +
    (vec3(1.0) - secondInterfaceF0) * pow(1.0 - filmCosine, 5.0);
  vec3 phaseShift = vec3(M_PI);
  phaseShift += mix(vec3(0.0), vec3(M_PI), lessThan(baseIor, vec3(filmIor)));
  float opticalPathDifference = 2.0 * filmIor * thickness * filmCosine;
  vec3 combinedReflectance = clamp(
    firstInterfaceReflectance * secondInterfaceReflectance,
    vec3(0.00001),
    vec3(0.9999)
  );
  vec3 recurringAmplitude = sqrt(combinedReflectance);
  vec3 interfaceResponse = transmittedEnergy * transmittedEnergy * secondInterfaceReflectance /
    (vec3(1.0) - combinedReflectance);
  vec3 reflectedSpectrum = vec3(firstInterfaceReflectance) + interfaceResponse;
  vec3 harmonicAmplitude = interfaceResponse - vec3(transmittedEnergy);
  for (int harmonic = 1; harmonic <= 2; harmonic++) {
    harmonicAmplitude *= recurringAmplitude;
    reflectedSpectrum += harmonicAmplitude * 2.0 * evaluateIridescenceSensitivity(
      float(harmonic) * opticalPathDifference,
      float(harmonic) * phaseShift
    );
  }
  return mix(baseReflectance, clamp(reflectedSpectrum, vec3(0.0), vec3(1.0)), iridescence);
}

vec3 getVolumeAttenuation(float thickness)
{
  if (thickness <= 0.0) {
    return vec3(1.0);
  }

  vec3 attenuationCoefficient =
    -log(max(pbrMaterial.attenuationColor, vec3(0.0001))) /
    max(pbrMaterial.attenuationDistance, 0.0001);
  return exp(-attenuationCoefficient * thickness);
}

// KHR_materials_volume_scatter is an active draft. This evaluates a local,
// thickness-aware single-scattering approximation rather than random walk.
vec3 getDiffuseTransmissionAttenuation(
  PBRInfo pbrInfo,
  vec3 multiscatterColor,
  float thickness
)
{
  vec3 volumeAttenuation = getVolumeAttenuation(thickness);
  float scatteringStrength = maxComponent(multiscatterColor);
  if (thickness <= 0.0 || scatteringStrength <= 0.0001) {
    return volumeAttenuation;
  }

  float anisotropy = clamp(pbrMaterial.scatterAnisotropy, -0.95, 0.95);
  float scatteringCosine = clamp(dot(-pbrInfo.v, pbrInfo.l), -1.0, 1.0);
  float phaseDenominator = max(
    1.0 + anisotropy * anisotropy - 2.0 * anisotropy * scatteringCosine,
    0.0001
  );
  float phaseWeight = clamp(
    (1.0 - anisotropy * anisotropy) / pow(phaseDenominator, 1.5),
    0.0,
    4.0
  );
  float scatteringDepth = thickness / max(pbrMaterial.attenuationDistance, 0.0001);
  float scatteringProbability = 1.0 - exp(-scatteringDepth);
  vec3 scatteringColor = clamp(multiscatterColor, vec3(0.0), vec3(1.0));
  return mix(
    volumeAttenuation,
    volumeAttenuation * mix(vec3(1.0), scatteringColor * phaseWeight, scatteringColor),
    scatteringProbability
  );
}

vec3 calculateDiffuseTransmissionLight(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 diffuseTransmissionColor,
  float diffuseTransmission,
  vec3 multiscatterColor,
  float thickness
)
{
  float oppositeHemisphere = max(dot(-pbrInfo.n, pbrInfo.l), 0.0);
  if (oppositeHemisphere <= 0.0 || diffuseTransmission <= 0.0) {
    return vec3(0.0);
  }

  vec3 nonReflectedEnergy = vec3(1.0) - clamp(pbrInfo.reflectance0, vec3(0.0), vec3(1.0));
  vec3 attenuatedColor = getDiffuseTransmissionAttenuation(
    pbrInfo,
    multiscatterColor,
    thickness
  );
  return lightColor * diffuseTransmissionColor * nonReflectedEnergy *
    attenuatedColor * (diffuseTransmission * oppositeHemisphere / M_PI);
}

#ifdef USE_IBL
vec3 calculateDiffuseTransmissionIBL(
  PBRInfo pbrInfo,
  vec3 diffuseTransmissionColor,
  float diffuseTransmission,
  vec3 multiscatterColor,
  float thickness
)
{
  if (diffuseTransmission <= 0.0) {
    return vec3(0.0);
  }

#ifdef USE_SCENE_ENVIRONMENT
  float rotationSine = sin(pbrScene.environmentRotation);
  float rotationCosine = cos(pbrScene.environmentRotation);
  mat2 environmentRotation = mat2(rotationCosine, rotationSine, -rotationSine, rotationCosine);
  vec3 oppositeNormal = vec3(environmentRotation * -pbrInfo.n.xz, -pbrInfo.n.y).xzy;
  vec3 environmentColor = texture(pbr_diffuseEnvSampler, oppositeNormal).rgb *
    max(pbrScene.environmentIntensity, 0.0);
#else
  vec3 environmentColor = SRGBtoLINEAR(texture(pbr_diffuseEnvSampler, -pbrInfo.n)).rgb;
#endif
  vec3 nonReflectedEnergy = vec3(1.0) - clamp(pbrInfo.reflectance0, vec3(0.0), vec3(1.0));
  return environmentColor * diffuseTransmissionColor * nonReflectedEnergy *
    getDiffuseTransmissionAttenuation(pbrInfo, multiscatterColor, thickness) *
    diffuseTransmission * pbrMaterial.scaleIBLAmbient.x;
}
#endif

#ifdef USE_TRANSMISSION_FRAMEBUFFER
vec3 sampleTransmittedSceneColor(
  vec3 position,
  vec3 normal,
  vec3 viewDirection,
  float thickness,
  float perceptualRoughness,
  float indexOfRefraction
)
{
  vec3 refractionDirection = refract(
    -viewDirection,
    normal,
    1.0 / max(indexOfRefraction, 1.0)
  );
  vec3 refractedPosition = position + refractionDirection * thickness;
  vec4 clipPosition = pbrScene.projectionMatrix *
    pbrScene.viewMatrix * vec4(refractedPosition, 1.0);
  vec2 textureCoordinate = clipPosition.xy / max(clipPosition.w, 0.0001) * 0.5 + 0.5;
  textureCoordinate = clamp(textureCoordinate, vec2(0.001), vec2(0.999));

  vec2 blurRadius = perceptualRoughness * perceptualRoughness * 8.0 /
    max(pbrScene.framebufferSize, vec2(1.0));
  vec3 sceneColor = texture(pbr_transmissionFramebufferSampler, textureCoordinate).rgb * 0.4;
  sceneColor += texture(
    pbr_transmissionFramebufferSampler,
    textureCoordinate + vec2(blurRadius.x, 0.0)
  ).rgb * 0.15;
  sceneColor += texture(
    pbr_transmissionFramebufferSampler,
    textureCoordinate - vec2(blurRadius.x, 0.0)
  ).rgb * 0.15;
  sceneColor += texture(
    pbr_transmissionFramebufferSampler,
    textureCoordinate + vec2(0.0, blurRadius.y)
  ).rgb * 0.15;
  sceneColor += texture(
    pbr_transmissionFramebufferSampler,
    textureCoordinate - vec2(0.0, blurRadius.y)
  ).rgb * 0.15;
  return max(sceneColor, vec3(0.0));
}

vec3 getTransmittedSceneColor(
  vec3 position,
  vec3 normal,
  vec3 viewDirection,
  float thickness,
  float perceptualRoughness
)
{
  if (pbrMaterial.dispersion <= 0.0) {
    return sampleTransmittedSceneColor(
      position,
      normal,
      viewDirection,
      thickness,
      perceptualRoughness,
      pbrMaterial.ior
    );
  }

  float halfSpread = (max(pbrMaterial.ior, 1.0) - 1.0) * 0.025 * pbrMaterial.dispersion;
  vec3 indicesOfRefraction = max(
    vec3(pbrMaterial.ior - halfSpread, pbrMaterial.ior, pbrMaterial.ior + halfSpread),
    vec3(1.0)
  );
  return vec3(
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.r
    ).r,
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.g
    ).g,
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.b
    ).b
  );
}
#endif

PBRInfo createClearcoatPBRInfo(PBRInfo basePBRInfo, vec3 clearcoatNormal, float clearcoatRoughness)
{
  float perceptualRoughness = clamp(clearcoatRoughness, c_MinRoughness, 1.0);
  float alphaRoughness = perceptualRoughness * perceptualRoughness;
  float NdotV = clamp(abs(dot(clearcoatNormal, basePBRInfo.v)), 0.001, 1.0);

  return PBRInfo(
    basePBRInfo.NdotL,
    NdotV,
    basePBRInfo.NdotH,
    basePBRInfo.LdotH,
    basePBRInfo.VdotH,
    perceptualRoughness,
    0.0,
    vec3(0.04),
    vec3(1.0),
    alphaRoughness,
    vec3(0.0),
    vec3(0.04),
    clearcoatNormal,
    basePBRInfo.v,
    basePBRInfo.l,
    basePBRInfo.h
  );
}

vec3 calculateClearcoatContribution(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 clearcoatNormal,
  float clearcoatFactor,
  float clearcoatRoughness
) {
  if (clearcoatFactor <= 0.0) {
    return vec3(0.0);
  }

  PBRInfo clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return calculateFinalColor(clearcoatPBRInfo, lightColor) * clearcoatFactor;
}

#ifdef USE_IBL
vec3 calculateClearcoatIBLContribution(
  PBRInfo pbrInfo,
  vec3 clearcoatNormal,
  vec3 reflection,
  float clearcoatFactor,
  float clearcoatRoughness
) {
  if (clearcoatFactor <= 0.0) {
    return vec3(0.0);
  }

  PBRInfo clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return getIBLContribution(clearcoatPBRInfo, clearcoatNormal, reflection) * clearcoatFactor;
}
#endif

vec3 calculateSheenContribution(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 sheenColor,
  float sheenRoughness
) {
  if (maxComponent(sheenColor) <= 0.0) {
    return vec3(0.0);
  }

  float alpha = max(sheenRoughness * sheenRoughness, 0.0001);
  float inverseAlpha = 1.0 / alpha;
  float sineSquared = max(1.0 - pbrInfo.NdotH * pbrInfo.NdotH, 0.0);
  float distribution = (2.0 + inverseAlpha) * pow(sineSquared, inverseAlpha * 0.5) /
    (2.0 * M_PI);
  float visibility = 1.0 / max(
    4.0 * (pbrInfo.NdotL + pbrInfo.NdotV - pbrInfo.NdotL * pbrInfo.NdotV),
    0.0001
  );
  return pbrInfo.NdotL * lightColor * sheenColor * distribution * visibility *
    (1.0 - pbrInfo.metalness);
}

vec3 calculateAnisotropicLightColor(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 anisotropyTangent,
  float anisotropyStrength
) {
  if (anisotropyStrength <= 0.0) {
    return calculateFinalColor(pbrInfo, lightColor);
  }

  vec3 anisotropyBitangent = normalize(cross(pbrInfo.n, anisotropyTangent));
  float tangentRoughness = mix(
    pbrInfo.alphaRoughness,
    1.0,
    anisotropyStrength * anisotropyStrength
  );
  float bitangentRoughness = clamp(pbrInfo.alphaRoughness, 0.001, 1.0);
  float roughnessProduct = tangentRoughness * bitangentRoughness;
  vec3 distributionVector = vec3(
    bitangentRoughness * dot(anisotropyTangent, pbrInfo.h),
    tangentRoughness * dot(anisotropyBitangent, pbrInfo.h),
    roughnessProduct * pbrInfo.NdotH
  );
  float distributionFactor = roughnessProduct /
    max(dot(distributionVector, distributionVector), 0.000001);
  float distribution = roughnessProduct * distributionFactor * distributionFactor / M_PI;
  float viewMask = pbrInfo.NdotL * length(vec3(
    tangentRoughness * dot(anisotropyTangent, pbrInfo.v),
    bitangentRoughness * dot(anisotropyBitangent, pbrInfo.v),
    pbrInfo.NdotV
  ));
  float lightMask = pbrInfo.NdotV * length(vec3(
    tangentRoughness * dot(anisotropyTangent, pbrInfo.l),
    bitangentRoughness * dot(anisotropyBitangent, pbrInfo.l),
    pbrInfo.NdotL
  ));
  float visibility = clamp(0.5 / max(viewMask + lightMask, 0.000001), 0.0, 1.0);
  vec3 fresnel = specularReflection(pbrInfo);
  vec3 diffuseContribution = (vec3(1.0) - fresnel) * diffuse(pbrInfo);
  return pbrInfo.NdotL * lightColor *
    (diffuseContribution + fresnel * distribution * visibility);
}

vec3 getAnisotropicReflection(PBRInfo pbrInfo, vec3 anisotropyTangent, float anisotropyStrength)
{
  if (anisotropyStrength <= 0.0) {
    return -normalize(reflect(pbrInfo.v, pbrInfo.n));
  }
  vec3 anisotropyBitangent = normalize(cross(pbrInfo.n, anisotropyTangent));
  vec3 anisotropicNormal = normalize(cross(anisotropyBitangent, pbrInfo.v));
  anisotropicNormal = normalize(cross(anisotropicNormal, anisotropyBitangent));
  float bend = anisotropyStrength * (1.0 - pbrInfo.perceptualRoughness);
  return -normalize(reflect(pbrInfo.v, normalize(mix(pbrInfo.n, anisotropicNormal, bend))));
}

vec3 calculateMaterialLightColor(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 clearcoatNormal,
  float clearcoatFactor,
  float clearcoatRoughness,
  vec3 sheenColor,
  float sheenRoughness,
  vec3 anisotropyTangent,
  float anisotropyStrength
) {
  vec3 color = calculateAnisotropicLightColor(
    pbrInfo,
    lightColor,
    anisotropyTangent,
    anisotropyStrength
  );
  color += calculateClearcoatContribution(
    pbrInfo,
    lightColor,
    clearcoatNormal,
    clearcoatFactor,
    clearcoatRoughness
  );
  color += calculateSheenContribution(pbrInfo, lightColor, sheenColor, sheenRoughness);
  return color;
}

void PBRInfo_setAmbientLight(inout PBRInfo pbrInfo) {
  pbrInfo.NdotL = 1.0;
  pbrInfo.NdotH = 0.0;
  pbrInfo.LdotH = 0.0;
  pbrInfo.VdotH = 1.0;
  pbrInfo.l = pbrInfo.n;
  pbrInfo.h = pbrInfo.n;
}

void PBRInfo_setDirectionalLight(inout PBRInfo pbrInfo, vec3 lightDirection) {
  vec3 n = pbrInfo.n;
  vec3 v = pbrInfo.v;
  vec3 l = normalize(lightDirection);             // Vector from surface point to light
  vec3 h = normalize(l+v);                        // Half vector between both l and v

  pbrInfo.NdotL = clamp(dot(n, l), 0.001, 1.0);
  pbrInfo.NdotH = clamp(dot(n, h), 0.0, 1.0);
  pbrInfo.LdotH = clamp(dot(l, h), 0.0, 1.0);
  pbrInfo.VdotH = clamp(dot(v, h), 0.0, 1.0);
  pbrInfo.l = l;
  pbrInfo.h = h;
}

void PBRInfo_setPointLight(inout PBRInfo pbrInfo, PointLight pointLight) {
  vec3 light_direction = normalize(pointLight.position - pbr_vPosition);
  PBRInfo_setDirectionalLight(pbrInfo, light_direction);
}

void PBRInfo_setSpotLight(inout PBRInfo pbrInfo, SpotLight spotLight) {
  vec3 light_direction = normalize(spotLight.position - pbr_vPosition);
  PBRInfo_setDirectionalLight(pbrInfo, light_direction);
}

vec3 calculateFinalColor(PBRInfo pbrInfo, vec3 lightColor) {
  // Calculate the shading terms for the microfacet specular shading model
  vec3 F = specularReflection(pbrInfo);
  float G = geometricOcclusion(pbrInfo);
  float D = microfacetDistribution(pbrInfo);

  // Calculation of analytical lighting contribution
  vec3 diffuseContrib = (1.0 - F) * diffuse(pbrInfo);
  vec3 specContrib = F * G * D / (4.0 * pbrInfo.NdotL * pbrInfo.NdotV);
  // Obtain final intensity as reflectance (BRDF) scaled by the energy of the light (cosine law)
  return pbrInfo.NdotL * lightColor * (diffuseContrib + specContrib);
}

// Visibility for the first four spotlights; environment and other lights are unaffected.
float pbr_ambientVisibility = 1.0;

vec4 pbr_filterColorWithShadows(vec4 vertexColor, float directionalVisibility, vec4 pointVisibility, vec4 spotVisibility)
{
  vec2 baseColorUV = getMaterialUV(pbrMaterial.baseColorUVSet, pbrMaterial.baseColorUVTransform);
  vec2 metallicRoughnessUV = getMaterialUV(
    pbrMaterial.metallicRoughnessUVSet,
    pbrMaterial.metallicRoughnessUVTransform
  );
  vec2 normalUV = getMaterialUV(pbrMaterial.normalUVSet, pbrMaterial.normalUVTransform);
  vec2 occlusionUV = getMaterialUV(pbrMaterial.occlusionUVSet, pbrMaterial.occlusionUVTransform);
  vec2 emissiveUV = getMaterialUV(pbrMaterial.emissiveUVSet, pbrMaterial.emissiveUVTransform);
  vec2 lightmapUV = getMaterialUV(pbrMaterial.lightmapUVSet, pbrMaterial.lightmapUVTransform);
  vec2 specularColorUV = getMaterialUV(
    pbrMaterial.specularColorUVSet,
    pbrMaterial.specularColorUVTransform
  );
  vec2 specularIntensityUV = getMaterialUV(
    pbrMaterial.specularIntensityUVSet,
    pbrMaterial.specularIntensityUVTransform
  );
  vec2 transmissionUV = getMaterialUV(
    pbrMaterial.transmissionUVSet,
    pbrMaterial.transmissionUVTransform
  );
  vec2 thicknessUV = getMaterialUV(pbrMaterial.thicknessUVSet, pbrMaterial.thicknessUVTransform);
  vec2 clearcoatUV = getMaterialUV(pbrMaterial.clearcoatUVSet, pbrMaterial.clearcoatUVTransform);
  vec2 clearcoatRoughnessUV = getMaterialUV(
    pbrMaterial.clearcoatRoughnessUVSet,
    pbrMaterial.clearcoatRoughnessUVTransform
  );
  vec2 clearcoatNormalUV = getMaterialUV(
    pbrMaterial.clearcoatNormalUVSet,
    pbrMaterial.clearcoatNormalUVTransform
  );
  vec2 sheenColorUV = getMaterialUV(
    pbrMaterial.sheenColorUVSet,
    pbrMaterial.sheenColorUVTransform
  );
  vec2 sheenRoughnessUV = getMaterialUV(
    pbrMaterial.sheenRoughnessUVSet,
    pbrMaterial.sheenRoughnessUVTransform
  );
  vec2 iridescenceUV = getMaterialUV(
    pbrMaterial.iridescenceUVSet,
    pbrMaterial.iridescenceUVTransform
  );
  vec2 iridescenceThicknessUV = getMaterialUV(
    pbrMaterial.iridescenceThicknessUVSet,
    pbrMaterial.iridescenceThicknessUVTransform
  );
  vec2 anisotropyUV = getMaterialUV(
    pbrMaterial.anisotropyUVSet,
    pbrMaterial.anisotropyUVTransform
  );
  vec2 diffuseTransmissionUV = getMaterialUV(
    pbrMaterial.diffuseTransmissionUVSet,
    pbrMaterial.diffuseTransmissionUVTransform
  );
  vec2 diffuseTransmissionColorUV = getMaterialUV(
    pbrMaterial.diffuseTransmissionColorUVSet,
    pbrMaterial.diffuseTransmissionColorUVTransform
  );
  vec2 multiscatterColorUV = getMaterialUV(
    pbrMaterial.multiscatterColorUVSet,
    pbrMaterial.multiscatterColorUVTransform
  );

  // The albedo may be defined from a base texture or a flat color
#ifdef HAS_BASECOLORMAP
  vec4 baseColor =
    SRGBtoLINEAR(texture(pbr_baseColorSampler, baseColorUV)) *
    pbrMaterial.baseColorFactor * vertexColor;
#else
  vec4 baseColor = pbrMaterial.baseColorFactor * vertexColor;
#endif

#ifdef ALPHA_CUTOFF
  if (baseColor.a < pbrMaterial.alphaCutoff) {
    discard;
  }
#endif

  vec3 color = vec3(0, 0, 0);

  float transmission = 0.0;

  vec3 lightmapIrradiance = vec3(0.0);
#ifdef HAS_LIGHTMAP
  if (pbrMaterial.lightmapMapEnabled) {
    lightmapIrradiance = texture(pbr_lightmapSampler, lightmapUV).rgb * pbrMaterial.lightmapIntensity;
  }
#endif

  if(pbrMaterial.unlit){
    color.rgb = baseColor.rgb;
#ifdef HAS_LIGHTMAP
    if (pbrMaterial.lightmapMapEnabled) {
      color *= lightmapIrradiance / M_PI * pbr_ambientVisibility;
#ifdef HAS_OCCLUSIONMAP
      if (pbrMaterial.occlusionMapEnabled) {
        float ao = texture(pbr_occlusionSampler, occlusionUV).r;
        color = mix(color, color * ao, pbrMaterial.occlusionStrength);
      }
#endif
    }
#endif
  }
  else{
    // Metallic and Roughness material properties are packed together
    // In glTF, these factors can be specified by fixed scalar values
    // or from a metallic-roughness map
    float perceptualRoughness = pbrMaterial.metallicRoughnessValues.y;
    float metallic = pbrMaterial.metallicRoughnessValues.x;
#ifdef HAS_METALROUGHNESSMAP
    // Roughness is stored in the 'g' channel, metallic is stored in the 'b' channel.
    // This layout intentionally reserves the 'r' channel for (optional) occlusion map data
    vec4 mrSample = texture(pbr_metallicRoughnessSampler, metallicRoughnessUV);
    perceptualRoughness = mrSample.g * perceptualRoughness;
    metallic = mrSample.b * metallic;
#endif
    perceptualRoughness = clamp(perceptualRoughness, c_MinRoughness, 1.0);
    metallic = clamp(metallic, 0.0, 1.0);
    mat3 tbn = getTBN(normalUV);
    vec3 n = getNormal(tbn, normalUV);                          // normal at surface point
    perceptualRoughness = widenSpecularRoughness(perceptualRoughness, n);
    vec3 v = normalize(pbrProjection.camera - pbr_vPosition);  // Vector from surface point to camera
    float NdotV = clamp(abs(dot(n, v)), 0.001, 1.0);
#ifdef USE_MATERIAL_EXTENSIONS
    bool useExtendedPBR =
      pbrMaterial.specularColorMapEnabled ||
      pbrMaterial.specularIntensityMapEnabled ||
      abs(pbrMaterial.specularIntensityFactor - 1.0) > 0.0001 ||
      maxComponent(abs(pbrMaterial.specularColorFactor - vec3(1.0))) > 0.0001 ||
      abs(pbrMaterial.ior - 1.5) > 0.0001 ||
      pbrMaterial.dispersion > 0.0001 ||
      pbrMaterial.transmissionMapEnabled ||
      pbrMaterial.transmissionFactor > 0.0001 ||
      pbrMaterial.diffuseTransmissionMapEnabled ||
      pbrMaterial.diffuseTransmissionColorMapEnabled ||
      pbrMaterial.diffuseTransmissionFactor > 0.0001 ||
      pbrMaterial.multiscatterColorMapEnabled ||
      maxComponent(pbrMaterial.multiscatterColorFactor) > 0.0001 ||
      pbrMaterial.clearcoatMapEnabled ||
      pbrMaterial.clearcoatRoughnessMapEnabled ||
      pbrMaterial.clearcoatFactor > 0.0001 ||
      pbrMaterial.clearcoatRoughnessFactor > 0.0001 ||
      pbrMaterial.sheenColorMapEnabled ||
      pbrMaterial.sheenRoughnessMapEnabled ||
      maxComponent(pbrMaterial.sheenColorFactor) > 0.0001 ||
      pbrMaterial.sheenRoughnessFactor > 0.0001 ||
      pbrMaterial.iridescenceMapEnabled ||
      pbrMaterial.iridescenceFactor > 0.0001 ||
      abs(pbrMaterial.iridescenceIor - 1.3) > 0.0001 ||
      abs(pbrMaterial.iridescenceThicknessRange.x - 100.0) > 0.0001 ||
      abs(pbrMaterial.iridescenceThicknessRange.y - 400.0) > 0.0001 ||
      pbrMaterial.anisotropyMapEnabled ||
      pbrMaterial.anisotropyStrength > 0.0001 ||
      abs(pbrMaterial.anisotropyRotation) > 0.0001 ||
      length(pbrMaterial.anisotropyDirection - vec2(1.0, 0.0)) > 0.0001;
#else
    bool useExtendedPBR = false;
#endif

    if (!useExtendedPBR) {
      // Keep the baseline metallic-roughness implementation byte-for-byte equivalent in behavior.
      float alphaRoughness = perceptualRoughness * perceptualRoughness;

      vec3 f0 = vec3(0.04);
      vec3 diffuseColor = baseColor.rgb * (vec3(1.0) - f0);
      diffuseColor *= 1.0 - metallic;
      vec3 specularColor = mix(f0, baseColor.rgb, metallic);

      float reflectance = max(max(specularColor.r, specularColor.g), specularColor.b);
      float reflectance90 = clamp(reflectance * 25.0, 0.0, 1.0);
      vec3 specularEnvironmentR0 = specularColor.rgb;
      vec3 specularEnvironmentR90 = vec3(1.0, 1.0, 1.0) * reflectance90;
      vec3 reflection = -normalize(reflect(v, n));

      PBRInfo pbrInfo = PBRInfo(
        0.0, // NdotL
        NdotV,
        0.0, // NdotH
        0.0, // LdotH
        0.0, // VdotH
        perceptualRoughness,
        metallic,
        specularEnvironmentR0,
        specularEnvironmentR90,
        alphaRoughness,
        diffuseColor,
        specularColor,
        n,
        v,
        n,
        n
      );

#ifdef USE_LIGHTS
      PBRInfo_setAmbientLight(pbrInfo);
      color += calculateFinalColor(pbrInfo, lighting.ambientColor * pbr_ambientVisibility);

      for(int i = 0; i < lighting.directionalLightCount; i++) {
        if (i < lighting.directionalLightCount) {
          PBRInfo_setDirectionalLight(pbrInfo, -lighting_getDirectionalLight(i).direction);
          color += calculateFinalColor(pbrInfo, lighting_getDirectionalLight(i).color * (i == 0 ? clamp(directionalVisibility, 0.0, 1.0) : 1.0));
        }
      }

      for(int i = 0; i < lighting.pointLightCount; i++) {
        if (i < lighting.pointLightCount) {
          PBRInfo_setPointLight(pbrInfo, lighting_getPointLight(i));
          float attenuation = getPointLightAttenuation(lighting_getPointLight(i), distance(lighting_getPointLight(i).position, pbr_vPosition));
          color += calculateFinalColor(pbrInfo, lighting_getPointLight(i).color * (i < 4 ? clamp(pointVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation);
        }
      }

      for(int i = 0; i < lighting.spotLightCount; i++) {
        if (i < lighting.spotLightCount) {
          PBRInfo_setSpotLight(pbrInfo, lighting_getSpotLight(i));
          float attenuation = getSpotLightAttenuation(lighting_getSpotLight(i), pbr_vPosition);
          color += calculateFinalColor(pbrInfo, lighting_getSpotLight(i).color * (i < 4 ? clamp(spotVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation);
        }
      }
      for (int areaIndex = 0; areaIndex < areaLighting_getLightCount(); areaIndex++) {
#ifdef USE_AREA_LIGHT_LTC
        color += areaLTC_evaluate(areaIndex, pbr_vPosition, pbrInfo.n, pbrInfo.v, pbrInfo.perceptualRoughness, pbrInfo.diffuseColor, pbrInfo.reflectance0, pbrInfo.reflectance90);
#else
        for (int sampleIndex = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          PointLight sampleLight = areaLighting_getSample(areaIndex, sampleIndex, pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(pbrInfo, sampleLight);
            color += calculateFinalColor(pbrInfo, sampleLight.color);
          }
        }
#endif
      }
#endif

vec3 indirectBaseColor = color;
#ifdef USE_IBL
      if (pbrMaterial.IBLenabled) {
        color += getIBLContribution(pbrInfo, n, reflection);
      }
#endif

      // The pinned KHR_lightmap draft explicitly defines c_diff = (1 - metallic) * baseColor.
      color += baseColor.rgb * (1.0 - metallic) * lightmapIrradiance / M_PI;
      color = indirectBaseColor + (color - indirectBaseColor) * pbr_ambientVisibility;

#ifdef HAS_OCCLUSIONMAP
      if (pbrMaterial.occlusionMapEnabled) {
        float ao = texture(pbr_occlusionSampler, occlusionUV).r;
        color = mix(color, color * ao, pbrMaterial.occlusionStrength);
      }
#endif

      vec3 emissive = pbrMaterial.emissiveFactor;
#ifdef HAS_EMISSIVEMAP
      if (pbrMaterial.emissiveMapEnabled) {
        emissive *= SRGBtoLINEAR(texture(pbr_emissiveSampler, emissiveUV)).rgb;
      }
#endif
      color += emissive * pbrMaterial.emissiveStrength;

#ifdef PBR_DEBUG
      color = mix(color, baseColor.rgb, pbrMaterial.scaleDiffBaseMR.y);
      color = mix(color, vec3(metallic), pbrMaterial.scaleDiffBaseMR.z);
      color = mix(color, vec3(perceptualRoughness), pbrMaterial.scaleDiffBaseMR.w);
#endif

      return vec4(applySceneColorManagement(color), baseColor.a);
    }

    float specularIntensity = pbrMaterial.specularIntensityFactor;
#ifdef HAS_SPECULARINTENSITYMAP
    if (pbrMaterial.specularIntensityMapEnabled) {
      specularIntensity *= texture(pbr_specularIntensitySampler, specularIntensityUV).a;
    }
#endif

    vec3 specularFactor = pbrMaterial.specularColorFactor;
#ifdef HAS_SPECULARCOLORMAP
    if (pbrMaterial.specularColorMapEnabled) {
      specularFactor *= SRGBtoLINEAR(texture(pbr_specularColorSampler, specularColorUV)).rgb;
    }
#endif

    transmission = pbrMaterial.transmissionFactor;
#ifdef HAS_TRANSMISSIONMAP
    if (pbrMaterial.transmissionMapEnabled) {
      transmission *= texture(pbr_transmissionSampler, transmissionUV).r;
    }
#endif
    transmission = clamp(transmission * (1.0 - metallic), 0.0, 1.0);
    float thickness = max(pbrMaterial.thicknessFactor, 0.0);
#ifdef HAS_THICKNESSMAP
    thickness *= texture(pbr_thicknessSampler, thicknessUV).g;
#endif

    float diffuseTransmission = clamp(pbrMaterial.diffuseTransmissionFactor, 0.0, 1.0);
#ifdef HAS_DIFFUSETRANSMISSIONMAP
    if (pbrMaterial.diffuseTransmissionMapEnabled) {
      diffuseTransmission *= texture(pbr_diffuseTransmissionSampler, diffuseTransmissionUV).a;
    }
#endif
    diffuseTransmission *= (1.0 - metallic) * (1.0 - transmission);
    vec3 diffuseTransmissionColor = pbrMaterial.diffuseTransmissionColorFactor;
#ifdef HAS_DIFFUSETRANSMISSIONCOLORMAP
    if (pbrMaterial.diffuseTransmissionColorMapEnabled) {
      diffuseTransmissionColor *= SRGBtoLINEAR(
        texture(pbr_diffuseTransmissionColorSampler, diffuseTransmissionColorUV)
      ).rgb;
    }
#endif
    vec3 multiscatterColor = pbrMaterial.multiscatterColorFactor;
#ifdef HAS_MULTISCATTERCOLORMAP
    if (pbrMaterial.multiscatterColorMapEnabled) {
      multiscatterColor *= SRGBtoLINEAR(
        texture(pbr_multiscatterColorSampler, multiscatterColorUV)
      ).rgb;
    }
#endif

    float originalTransmission = transmission;
    float scatterReflection = 0.0;
#ifdef HAS_MATERIAL_SCATTER
    if (thickness <= 0.0) {
      float strength = clamp(pbrMaterial.scatterStrengthFactor, 0.0, 1.0);
#ifdef HAS_DIFFUSETRANSMISSIONMAP
      if (pbrMaterial.diffuseTransmissionMapEnabled) {
        strength *= texture(pbr_diffuseTransmissionSampler, diffuseTransmissionUV).a;
      }
#endif
      float anisotropy = pbrMaterial.scatterAnisotropy;
      scatterReflection = originalTransmission * strength * (1.0 - anisotropy) * 0.5;
      diffuseTransmission = originalTransmission * strength * (1.0 + anisotropy) * 0.5;
      diffuseTransmissionColor = multiscatterColor;
      transmission *= 1.0 - strength;
    }
#endif

    float clearcoatFactor = pbrMaterial.clearcoatFactor;
    float clearcoatRoughness = pbrMaterial.clearcoatRoughnessFactor;
#ifdef HAS_CLEARCOATMAP
    if (pbrMaterial.clearcoatMapEnabled) {
      clearcoatFactor *= texture(pbr_clearcoatSampler, clearcoatUV).r;
    }
#endif
#ifdef HAS_CLEARCOATROUGHNESSMAP
    if (pbrMaterial.clearcoatRoughnessMapEnabled) {
      clearcoatRoughness *= texture(pbr_clearcoatRoughnessSampler, clearcoatRoughnessUV).g;
    }
#endif
    clearcoatFactor = clamp(clearcoatFactor, 0.0, 1.0);
    clearcoatRoughness = clamp(clearcoatRoughness, c_MinRoughness, 1.0);
    vec3 clearcoatNormal = getClearcoatNormal(getTBN(clearcoatNormalUV), n, clearcoatNormalUV);
    clearcoatRoughness = widenSpecularRoughness(clearcoatRoughness, clearcoatNormal);

    vec3 sheenColor = pbrMaterial.sheenColorFactor;
    float sheenRoughness = pbrMaterial.sheenRoughnessFactor;
#ifdef HAS_SHEENCOLORMAP
    if (pbrMaterial.sheenColorMapEnabled) {
      sheenColor *= SRGBtoLINEAR(texture(pbr_sheenColorSampler, sheenColorUV)).rgb;
    }
#endif
#ifdef HAS_SHEENROUGHNESSMAP
    if (pbrMaterial.sheenRoughnessMapEnabled) {
      sheenRoughness *= texture(pbr_sheenRoughnessSampler, sheenRoughnessUV).a;
    }
#endif
    sheenRoughness = clamp(sheenRoughness, c_MinRoughness, 1.0);

    float iridescence = pbrMaterial.iridescenceFactor;
#ifdef HAS_IRIDESCENCEMAP
    if (pbrMaterial.iridescenceMapEnabled) {
      iridescence *= texture(pbr_iridescenceSampler, iridescenceUV).r;
    }
#endif
    iridescence = clamp(iridescence, 0.0, 1.0);
    float iridescenceThickness = mix(
      pbrMaterial.iridescenceThicknessRange.x,
      pbrMaterial.iridescenceThicknessRange.y,
      0.5
    );
#ifdef HAS_IRIDESCENCETHICKNESSMAP
    iridescenceThickness = mix(
      pbrMaterial.iridescenceThicknessRange.x,
      pbrMaterial.iridescenceThicknessRange.y,
      texture(pbr_iridescenceThicknessSampler, iridescenceThicknessUV).g
    );
#endif

    float anisotropyStrength = clamp(pbrMaterial.anisotropyStrength, 0.0, 1.0);
    vec2 anisotropyDirection = normalizeDirection(pbrMaterial.anisotropyDirection);
#ifdef HAS_ANISOTROPYMAP
    if (pbrMaterial.anisotropyMapEnabled) {
      vec3 anisotropySample = texture(pbr_anisotropySampler, anisotropyUV).rgb;
      anisotropyStrength *= anisotropySample.b;
      vec2 mappedDirection = anisotropySample.rg * 2.0 - 1.0;
      if (length(mappedDirection) > 0.0001) {
        anisotropyDirection = normalize(mappedDirection);
      }
    }
#endif
    anisotropyDirection = rotateDirection(anisotropyDirection, pbrMaterial.anisotropyRotation);
    vec3 anisotropyTangent = normalize(tbn[0] * anisotropyDirection.x + tbn[1] * anisotropyDirection.y);
    if (length(anisotropyTangent) < 0.0001) {
      anisotropyTangent = normalize(tbn[0]);
    }
    // Roughness is authored as perceptual roughness; as is convention,
    // convert to material roughness by squaring the perceptual roughness [2].
    float alphaRoughness = perceptualRoughness * perceptualRoughness;

    float dielectricF0 = getDielectricF0(pbrMaterial.ior);
    vec3 dielectricSpecularF0 = min(
      vec3(dielectricF0) * specularFactor * specularIntensity,
      vec3(1.0)
    );
    dielectricSpecularF0 = getIridescenceTint(
      iridescence,
      iridescenceThickness,
      NdotV,
      dielectricSpecularF0
    );
    vec3 diffuseColor = baseColor.rgb * (vec3(1.0) - dielectricSpecularF0);
    diffuseColor *= (1.0 - metallic) * (1.0 - transmission) * (1.0 - diffuseTransmission);
#ifdef HAS_MATERIAL_SCATTER
    diffuseColor = (baseColor.rgb * (1.0 - metallic) * (1.0 - originalTransmission) +
      multiscatterColor * scatterReflection) * (vec3(1.0) - dielectricSpecularF0);
#endif
    vec3 specularColor = mix(dielectricSpecularF0, baseColor.rgb, metallic);

    float clearcoatViewFresnel = dielectricSchlick(
      0.04,
      clamp(abs(dot(clearcoatNormal, v)), 0.0, 1.0)
    );
    float sheenDirectionalAlbedo = maxComponent(sheenColor) *
      (0.157 + 0.343 * (1.0 - NdotV)) * (1.0 - sheenRoughness * 0.5);
    float baseLayerEnergy = (1.0 - clearcoatFactor * clearcoatViewFresnel) *
      (1.0 - clamp(sheenDirectionalAlbedo, 0.0, 1.0));
    diffuseColor *= baseLayerEnergy;
    specularColor *= baseLayerEnergy;

    // Compute reflectance.
    float reflectance = max(max(specularColor.r, specularColor.g), specularColor.b);

    // For typical incident reflectance range (between 4% to 100%) set the grazing
    // reflectance to 100% for typical fresnel effect.
    // For very low reflectance range on highly diffuse objects (below 4%),
    // incrementally reduce grazing reflecance to 0%.
    float reflectance90 = clamp(reflectance * 25.0, 0.0, 1.0);
    vec3 specularEnvironmentR0 = specularColor.rgb;
    vec3 specularEnvironmentR90 = vec3(1.0, 1.0, 1.0) * reflectance90;
    vec3 reflection = -normalize(reflect(v, n));

    PBRInfo pbrInfo = PBRInfo(
      0.0, // NdotL
      NdotV,
      0.0, // NdotH
      0.0, // LdotH
      0.0, // VdotH
      perceptualRoughness,
      metallic,
      specularEnvironmentR0,
      specularEnvironmentR90,
      alphaRoughness,
      diffuseColor,
      specularColor,
      n,
      v,
      n,
      n
    );


#ifdef USE_LIGHTS
    // Apply ambient light
    PBRInfo_setAmbientLight(pbrInfo);
    color += calculateMaterialLightColor(
      pbrInfo,
      lighting.ambientColor * pbr_ambientVisibility,
      clearcoatNormal,
      clearcoatFactor,
      clearcoatRoughness,
      sheenColor,
      sheenRoughness,
      anisotropyTangent,
      anisotropyStrength
    );

    // Apply directional light
    for(int i = 0; i < lighting.directionalLightCount; i++) {
      if (i < lighting.directionalLightCount) {
        PBRInfo_setDirectionalLight(pbrInfo, -lighting_getDirectionalLight(i).direction);
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getDirectionalLight(i).color * (i == 0 ? clamp(directionalVisibility, 0.0, 1.0) : 1.0),
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getDirectionalLight(i).color * (i == 0 ? clamp(directionalVisibility, 0.0, 1.0) : 1.0),
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }

    // Apply point light
    for(int i = 0; i < lighting.pointLightCount; i++) {
      if (i < lighting.pointLightCount) {
        PBRInfo_setPointLight(pbrInfo, lighting_getPointLight(i));
        float attenuation = getPointLightAttenuation(lighting_getPointLight(i), distance(lighting_getPointLight(i).position, pbr_vPosition));
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getPointLight(i).color * (i < 4 ? clamp(pointVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getPointLight(i).color * (i < 4 ? clamp(pointVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }

    for(int i = 0; i < lighting.spotLightCount; i++) {
      if (i < lighting.spotLightCount) {
        PBRInfo_setSpotLight(pbrInfo, lighting_getSpotLight(i));
        float attenuation = getSpotLightAttenuation(lighting_getSpotLight(i), pbr_vPosition);
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getSpotLight(i).color * (i < 4 ? clamp(spotVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getSpotLight(i).color * (i < 4 ? clamp(spotVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }
      for (int areaIndex = 0; areaIndex < areaLighting_getLightCount(); areaIndex++) {
#ifdef USE_AREA_LIGHT_LTC
        // Unsupported fits retain numerical integration rather than silently dropping material lobes.
        if (anisotropyStrength <= 0.0001 && dot(sheenColor, sheenColor) <= 0.000001 && diffuseTransmission <= 0.0001) {
        color += areaLTC_evaluate(areaIndex, pbr_vPosition, pbrInfo.n, pbrInfo.v, pbrInfo.perceptualRoughness, pbrInfo.diffuseColor, pbrInfo.reflectance0, pbrInfo.reflectance90);
        color += clearcoatFactor * areaLTC_specular(areaLighting_getLight(areaIndex), pbr_vPosition, clearcoatNormal, pbrInfo.v, clearcoatRoughness, vec3(0.04), vec3(1.0));
        } else {
        for (int sampleIndex = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          PointLight sampleLight = areaLighting_getSample(areaIndex, sampleIndex, pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(pbrInfo, sampleLight);
            color += calculateMaterialLightColor(pbrInfo, sampleLight.color, clearcoatNormal,
              clearcoatFactor, clearcoatRoughness, sheenColor, sheenRoughness, anisotropyTangent, anisotropyStrength);
            color += calculateDiffuseTransmissionLight(pbrInfo, sampleLight.color,
              diffuseTransmissionColor, diffuseTransmission, multiscatterColor, thickness);
          }
        }

        }
#else
        for (int sampleIndex = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          PointLight sampleLight = areaLighting_getSample(areaIndex, sampleIndex, pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(pbrInfo, sampleLight);
            color += calculateMaterialLightColor(pbrInfo, sampleLight.color, clearcoatNormal,
              clearcoatFactor, clearcoatRoughness, sheenColor, sheenRoughness, anisotropyTangent, anisotropyStrength);
            color += calculateDiffuseTransmissionLight(pbrInfo, sampleLight.color,
              diffuseTransmissionColor, diffuseTransmission, multiscatterColor, thickness);
          }
        }

#endif
      }
#endif

    vec3 indirectBaseColor = color;
    // Calculate lighting contribution from image based lighting source (IBL)
#ifdef USE_IBL
    if (pbrMaterial.IBLenabled) {
      color += getIBLContribution(
        pbrInfo,
        n,
        getAnisotropicReflection(pbrInfo, anisotropyTangent, anisotropyStrength)
      );
      color += calculateClearcoatIBLContribution(
        pbrInfo,
        clearcoatNormal,
        -normalize(reflect(v, clearcoatNormal)),
        clearcoatFactor,
        clearcoatRoughness
      );
      color += calculateDiffuseTransmissionIBL(
        pbrInfo,
        diffuseTransmissionColor,
        diffuseTransmission,
        multiscatterColor,
        thickness
      );
      color += sheenColor * pbrMaterial.scaleIBLAmbient.x * (1.0 - sheenRoughness) * 0.25;
    }
#endif

#ifdef HAS_MATERIAL_SCATTER
    color += (baseColor.rgb * (1.0 - metallic) * (1.0 - originalTransmission) +
      multiscatterColor * scatterReflection) * baseLayerEnergy * lightmapIrradiance / M_PI;
#else
    color += baseColor.rgb * (1.0 - metallic) * (1.0 - transmission) *
      (1.0 - diffuseTransmission) * baseLayerEnergy * lightmapIrradiance / M_PI;
#endif

    color = indirectBaseColor + (color - indirectBaseColor) * pbr_ambientVisibility;

 // Apply optional PBR terms for additional (optional) shading
#ifdef HAS_OCCLUSIONMAP
    if (pbrMaterial.occlusionMapEnabled) {
      float ao = texture(pbr_occlusionSampler, occlusionUV).r;
      color = mix(color, color * ao, pbrMaterial.occlusionStrength);
    }
#endif

    vec3 emissive = pbrMaterial.emissiveFactor;
#ifdef HAS_EMISSIVEMAP
    if (pbrMaterial.emissiveMapEnabled) {
      emissive *= SRGBtoLINEAR(texture(pbr_emissiveSampler, emissiveUV)).rgb;
    }
#endif
    color += emissive * pbrMaterial.emissiveStrength;

    if (transmission > 0.0) {
#ifdef USE_TRANSMISSION_FRAMEBUFFER
      float dielectricFresnel = getDielectricF0(pbrMaterial.ior);
      float transmissionFresnel = dielectricFresnel +
        (1.0 - dielectricFresnel) * pow(1.0 - NdotV, 5.0);
      vec3 transmittedColor = getTransmittedSceneColor(
        pbr_vPosition,
        n,
        v,
        thickness,
        perceptualRoughness
      );
      color += transmittedColor * getVolumeAttenuation(thickness) *
        transmission * (1.0 - transmissionFresnel);
#else
      color = mix(color, color * getVolumeAttenuation(thickness), transmission);
#endif
    }

    // This section uses mix to override final color for reference app visualization
    // of various parameters in the lighting equation.
#ifdef PBR_DEBUG
    // TODO: Figure out how to debug multiple lights

    // color = mix(color, F, pbr_scaleFGDSpec.x);
    // color = mix(color, vec3(G), pbr_scaleFGDSpec.y);
    // color = mix(color, vec3(D), pbr_scaleFGDSpec.z);
    // color = mix(color, specContrib, pbr_scaleFGDSpec.w);

    // color = mix(color, diffuseContrib, pbr_scaleDiffBaseMR.x);
    color = mix(color, baseColor.rgb, pbrMaterial.scaleDiffBaseMR.y);
    color = mix(color, vec3(metallic), pbrMaterial.scaleDiffBaseMR.z);
    color = mix(color, vec3(perceptualRoughness), pbrMaterial.scaleDiffBaseMR.w);
#endif

  }

#ifdef USE_TRANSMISSION_FRAMEBUFFER
  float alpha = clamp(baseColor.a, 0.0, 1.0);
#else
  float alpha = clamp(baseColor.a * (1.0 - transmission), 0.0, 1.0);
#endif
  return vec4(applySceneColorManagement(color), alpha);
}

// Depth-only passes use the same base-color alpha, vertex color and UV transform.
void pbr_discardMaskedFragment(vec4 vertexColor) {
#ifdef ALPHA_CUTOFF
  float alpha = pbrMaterial.baseColorFactor.a * vertexColor.a;
#ifdef HAS_BASECOLORMAP
  alpha *= texture(pbr_baseColorSampler, getMaterialUV(pbrMaterial.baseColorUVSet, pbrMaterial.baseColorUVTransform)).a;
#endif
  if (alpha < pbrMaterial.alphaCutoff) {discard;}
#endif
}

vec4 pbr_filterColorWithSpotShadows(vec4 vertexColor, vec4 spotVisibility) {
  return pbr_filterColorWithShadows(vertexColor, 1.0, vec4(1.0), spotVisibility);
}

vec4 pbr_filterColor(vec4 vertexColor) {
  return pbr_filterColorWithSpotShadows(vertexColor, vec4(1.0));
}
`,XT=`#ifdef DOUBLE_SIDED
var<private> pbr_frontFacing: bool = true;
#endif
struct PBRFragmentInputs {
  pbr_vPosition: vec3f,
  pbr_vUV0: vec2f,
  pbr_vUV1: vec2f,
  pbr_vTBN: mat3x3f,
  pbr_vNormal: vec3f
};

var<private> fragmentInputs: PBRFragmentInputs;

fn pbr_setPositionNormalTangentUV(
  position: vec4f,
  normal: vec4f,
  tangent: vec4f,
  uv0: vec2f,
  uv1: vec2f
)
{
  var pos: vec4f = pbrProjection.modelMatrix * position;
  fragmentInputs.pbr_vPosition = pos.xyz / pos.w;
  fragmentInputs.pbr_vNormal = vec3f(0.0, 0.0, 1.0);
  fragmentInputs.pbr_vTBN = mat3x3f(
    vec3f(1.0, 0.0, 0.0),
    vec3f(0.0, 1.0, 0.0),
    vec3f(0.0, 0.0, 1.0)
  );
  fragmentInputs.pbr_vUV0 = vec2f(0.0, 0.0);
  fragmentInputs.pbr_vUV1 = uv1;

#ifdef HAS_NORMALS
  let normalW: vec3f = normalize((pbrProjection.normalMatrix * vec4f(normal.xyz, 0.0)).xyz);
  fragmentInputs.pbr_vNormal = normalW;
#ifdef HAS_TANGENTS
  let tangentW: vec3f = normalize((pbrProjection.modelMatrix * vec4f(tangent.xyz, 0.0)).xyz);
  let bitangentW: vec3f = cross(normalW, tangentW) * tangent.w;
  fragmentInputs.pbr_vTBN = mat3x3f(tangentW, bitangentW, normalW);
#endif
#endif

#ifdef HAS_UV
  fragmentInputs.pbr_vUV0 = uv0;
#endif
}

struct pbrMaterialUniforms {
  // Material is unlit
  unlit: u32,

  // Base color map
  baseColorMapEnabled: u32,
  baseColorFactor: vec4f,

  normalMapEnabled : u32,
  normalScale: f32,  // #ifdef HAS_NORMALMAP

  emissiveMapEnabled: u32,
  emissiveFactor: vec3f, // #ifdef HAS_EMISSIVEMAP

  metallicRoughnessValues: vec2f,
  metallicRoughnessMapEnabled: u32,

  occlusionMapEnabled: i32,
  occlusionStrength: f32, // #ifdef HAS_OCCLUSIONMAP
  
  alphaCutoffEnabled: i32,
  alphaCutoff: f32, // #ifdef ALPHA_CUTOFF

  specularColorFactor: vec3f,
  specularIntensityFactor: f32,
  specularColorMapEnabled: i32,
  specularIntensityMapEnabled: i32,

  ior: f32,

  transmissionFactor: f32,
  transmissionMapEnabled: i32,

  thicknessFactor: f32,
  attenuationDistance: f32,
  attenuationColor: vec3f,

  clearcoatFactor: f32,
  clearcoatRoughnessFactor: f32,
  clearcoatMapEnabled: i32,
  clearcoatRoughnessMapEnabled: i32,

  sheenColorFactor: vec3f,
  sheenRoughnessFactor: f32,
  sheenColorMapEnabled: i32,
  sheenRoughnessMapEnabled: i32,

  iridescenceFactor: f32,
  iridescenceIor: f32,
  iridescenceThicknessRange: vec2f,
  iridescenceMapEnabled: i32,

  anisotropyStrength: f32,
  anisotropyRotation: f32,
  anisotropyDirection: vec2f,
  anisotropyMapEnabled: i32,

  emissiveStrength: f32,
  dispersion: f32,
  
  // IBL
  IBLenabled: i32,
  scaleIBLAmbient: vec2f, // #ifdef USE_IBL
  
  // debugging flags used for shader output of intermediate PBR variables
  // #ifdef PBR_DEBUG
  scaleDiffBaseMR: vec4f,
  scaleFGDSpec: vec4f,
  // #endif

  baseColorUVSet: i32,
  baseColorUVTransform: mat3x3f,
  metallicRoughnessUVSet: i32,
  metallicRoughnessUVTransform: mat3x3f,
  normalUVSet: i32,
  normalUVTransform: mat3x3f,
  occlusionUVSet: i32,
  occlusionUVTransform: mat3x3f,
  emissiveUVSet: i32,
  emissiveUVTransform: mat3x3f,
  specularColorUVSet: i32,
  specularColorUVTransform: mat3x3f,
  specularIntensityUVSet: i32,
  specularIntensityUVTransform: mat3x3f,
  transmissionUVSet: i32,
  transmissionUVTransform: mat3x3f,
  thicknessUVSet: i32,
  thicknessUVTransform: mat3x3f,
  clearcoatUVSet: i32,
  clearcoatUVTransform: mat3x3f,
  clearcoatRoughnessUVSet: i32,
  clearcoatRoughnessUVTransform: mat3x3f,
  clearcoatNormalUVSet: i32,
  clearcoatNormalUVTransform: mat3x3f,
  sheenColorUVSet: i32,
  sheenColorUVTransform: mat3x3f,
  sheenRoughnessUVSet: i32,
  sheenRoughnessUVTransform: mat3x3f,
  iridescenceUVSet: i32,
  iridescenceUVTransform: mat3x3f,
  iridescenceThicknessUVSet: i32,
  iridescenceThicknessUVTransform: mat3x3f,
  anisotropyUVSet: i32,
  anisotropyUVTransform: mat3x3f,

  bumpFactor: f32,
  bumpMapEnabled: i32,
  diffuseTransmissionFactor: f32,
  diffuseTransmissionMapEnabled: i32,
  diffuseTransmissionColorFactor: vec3f,
  diffuseTransmissionColorMapEnabled: i32,
  multiscatterColorFactor: vec3f,
  multiscatterColorMapEnabled: i32,
  scatterAnisotropy: f32,

  bumpUVSet: i32,
  bumpUVTransform: mat3x3f,
  diffuseTransmissionUVSet: i32,
  diffuseTransmissionUVTransform: mat3x3f,
  diffuseTransmissionColorUVSet: i32,
  diffuseTransmissionColorUVTransform: mat3x3f,
  multiscatterColorUVSet: i32,
  multiscatterColorUVTransform: mat3x3f,
  lightmapMapEnabled: u32,
  lightmapIntensity: f32,
  lightmapUVSet: i32,
  lightmapUVTransform: mat3x3f,
  scatterStrengthFactor: f32,
}

@group(3) @binding(auto) var<uniform> pbrMaterial : pbrMaterialUniforms;

// Samplers
#ifdef HAS_BASECOLORMAP
@group(3) @binding(auto) var pbr_baseColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_baseColorSamplerSampler: sampler;
#endif
#ifdef HAS_NORMALMAP
@group(3) @binding(auto) var pbr_normalSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_normalSamplerSampler: sampler;
#endif
#ifdef HAS_EMISSIVEMAP
@group(3) @binding(auto) var pbr_emissiveSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_emissiveSamplerSampler: sampler;
#endif
#ifdef HAS_LIGHTMAP
@group(3) @binding(auto) var pbr_lightmapSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_lightmapSamplerSampler: sampler;
#endif
#ifdef HAS_METALROUGHNESSMAP
@group(3) @binding(auto) var pbr_metallicRoughnessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_metallicRoughnessSamplerSampler: sampler;
#endif
#ifdef HAS_OCCLUSIONMAP
@group(3) @binding(auto) var pbr_occlusionSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_occlusionSamplerSampler: sampler;
#endif
#ifdef HAS_SPECULARCOLORMAP
@group(3) @binding(auto) var pbr_specularColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_specularColorSamplerSampler: sampler;
#endif
#ifdef HAS_SPECULARINTENSITYMAP
@group(3) @binding(auto) var pbr_specularIntensitySampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_specularIntensitySamplerSampler: sampler;
#endif
#ifdef HAS_TRANSMISSIONMAP
@group(3) @binding(auto) var pbr_transmissionSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_transmissionSamplerSampler: sampler;
#endif
#ifdef HAS_THICKNESSMAP
@group(3) @binding(auto) var pbr_thicknessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_thicknessSamplerSampler: sampler;
#endif
#ifdef HAS_CLEARCOATMAP
@group(3) @binding(auto) var pbr_clearcoatSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_clearcoatSamplerSampler: sampler;
#endif
#ifdef HAS_CLEARCOATROUGHNESSMAP
@group(3) @binding(auto) var pbr_clearcoatRoughnessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_clearcoatRoughnessSamplerSampler: sampler;
#endif
#ifdef HAS_CLEARCOATNORMALMAP
@group(3) @binding(auto) var pbr_clearcoatNormalSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_clearcoatNormalSamplerSampler: sampler;
#endif
#ifdef HAS_SHEENCOLORMAP
@group(3) @binding(auto) var pbr_sheenColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_sheenColorSamplerSampler: sampler;
#endif
#ifdef HAS_SHEENROUGHNESSMAP
@group(3) @binding(auto) var pbr_sheenRoughnessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_sheenRoughnessSamplerSampler: sampler;
#endif
#ifdef HAS_IRIDESCENCEMAP
@group(3) @binding(auto) var pbr_iridescenceSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_iridescenceSamplerSampler: sampler;
#endif
#ifdef HAS_IRIDESCENCETHICKNESSMAP
@group(3) @binding(auto) var pbr_iridescenceThicknessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_iridescenceThicknessSamplerSampler: sampler;
#endif
#ifdef HAS_ANISOTROPYMAP
@group(3) @binding(auto) var pbr_anisotropySampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_anisotropySamplerSampler: sampler;
#endif
#ifdef HAS_BUMPMAP
@group(3) @binding(auto) var pbr_bumpSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_bumpSamplerSampler: sampler;
#endif
#ifdef HAS_DIFFUSETRANSMISSIONMAP
@group(3) @binding(auto) var pbr_diffuseTransmissionSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_diffuseTransmissionSamplerSampler: sampler;
#endif
#ifdef HAS_DIFFUSETRANSMISSIONCOLORMAP
@group(3) @binding(auto) var pbr_diffuseTransmissionColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_diffuseTransmissionColorSamplerSampler: sampler;
#endif
#ifdef HAS_MULTISCATTERCOLORMAP
@group(3) @binding(auto) var pbr_multiscatterColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_multiscatterColorSamplerSampler: sampler;
#endif
// Encapsulate the various inputs used by the various functions in the shading equation
// We store values in this struct to simplify the integration of alternative implementations
// of the shading terms, outlined in the Readme.MD Appendix.
struct PBRInfo {
  NdotL: f32,                  // cos angle between normal and light direction
  NdotV: f32,                  // cos angle between normal and view direction
  NdotH: f32,                  // cos angle between normal and half vector
  LdotH: f32,                  // cos angle between light direction and half vector
  VdotH: f32,                  // cos angle between view direction and half vector
  perceptualRoughness: f32,    // roughness value, as authored by the model creator (input to shader)
  metalness: f32,              // metallic value at the surface
  reflectance0: vec3f,            // full reflectance color (normal incidence angle)
  reflectance90: vec3f,           // reflectance color at grazing angle
  alphaRoughness: f32,         // roughness mapped to a more linear change in the roughness (proposed by [2])
  diffuseColor: vec3f,            // color contribution from diffuse lighting
  specularColor: vec3f,           // color contribution from specular lighting
  n: vec3f,                       // normal at surface point
  v: vec3f,                       // vector from surface point to camera
  l: vec3f,                       // direction from the surface toward the current light
  h: vec3f                        // half vector between the current light and camera
};

const M_PI = 3.141592653589793;
const c_MinRoughness = 0.04;

// Widen sub-pixel specular lobes using the screen-space normal footprint.
// This is geometric specular antialiasing: the normal variance is converted
// into an additional squared perceptual roughness before evaluating BRDFs.
fn widenSpecularRoughness(perceptualRoughness: f32, normal: vec3f) -> f32 {
  let normalDerivativeX = dpdx(normal);
  let normalDerivativeY = dpdy(normal);
  let normalVariance =
    dot(normalDerivativeX, normalDerivativeX) +
    dot(normalDerivativeY, normalDerivativeY);
  let kernelRoughnessSquared = min(2.0 * normalVariance, 1.0);
  return clamp(
    sqrt(perceptualRoughness * perceptualRoughness + kernelRoughnessSquared),
    c_MinRoughness,
    1.0
  );
}

fn SRGBtoLINEAR(srgbIn: vec4f ) -> vec4f
{
  var linOut: vec3f = srgbIn.xyz;
#ifdef MANUAL_SRGB
  let bLess: vec3f = step(vec3f(0.04045), srgbIn.xyz);
  linOut = mix(
    srgbIn.xyz / vec3f(12.92),
    pow((srgbIn.xyz + vec3f(0.055)) / vec3f(1.055), vec3f(2.4)),
    bLess
  );
#ifdef SRGB_FAST_APPROXIMATION
  linOut = pow(srgbIn.xyz, vec3f(2.2));
#endif
#endif
  return vec4f(linOut, srgbIn.w);
}

fn getMaterialUV(uvSet: i32, uvTransform: mat3x3f) -> vec2f
{
  var baseUV = fragmentInputs.pbr_vUV0;
  if (uvSet == 1) {
    baseUV = fragmentInputs.pbr_vUV1;
  }
  return (uvTransform * vec3f(baseUV, 1.0)).xy;
}

// Build the tangent basis from interpolated attributes or screen-space derivatives.
fn getTBN(uv: vec2f) -> mat3x3f
{
  let pos_dx: vec3f = dpdx(fragmentInputs.pbr_vPosition);
  let pos_dy: vec3f = dpdy(fragmentInputs.pbr_vPosition);
  let tex_dx: vec3f = dpdx(vec3f(uv, 0.0));
  let tex_dy: vec3f = dpdy(vec3f(uv, 0.0));
  var t: vec3f = (tex_dy.y * pos_dx - tex_dx.y * pos_dy) / (tex_dx.x * tex_dy.y - tex_dy.x * tex_dx.y);

  var ng: vec3f = cross(pos_dy, pos_dx);
#ifdef HAS_NORMALS
  ng = normalize(fragmentInputs.pbr_vNormal);
#endif
  t = normalize(t - ng * dot(ng, t));
  var b: vec3f = normalize(cross(ng, t));
  var tbn: mat3x3f = mat3x3f(t, b, ng);
#ifdef HAS_TANGENTS
  tbn = fragmentInputs.pbr_vTBN;
#endif

#ifdef DOUBLE_SIDED
#ifdef HAS_NORMALS
  // Derivative normals already face the viewer; only flip an authored basis.
  if (!pbr_frontFacing) { tbn = mat3x3f(-tbn[0], -tbn[1], -tbn[2]); }
#endif
#endif
  return tbn;
}

// Find the normal for this fragment, pulling either from a predefined normal map
// or from the interpolated mesh normal and tangent attributes.
fn getMappedNormal(
  normalSampler: texture_2d<f32>,
  normalSamplerBinding: sampler,
  tbn: mat3x3f,
  normalScale: f32,
  uv: vec2f
) -> vec3f
{
  let n = textureSample(normalSampler, normalSamplerBinding, uv).rgb;
  return normalize(tbn * ((2.0 * n - 1.0) * vec3f(normalScale, normalScale, 1.0)));
}

fn getNormal(tbn: mat3x3f, uv: vec2f) -> vec3f
{
  // The tbn matrix is linearly interpolated, so we need to re-normalize
  var n: vec3f = normalize(tbn[2].xyz);
#ifdef HAS_NORMALMAP
  n = getMappedNormal(
    pbr_normalSampler,
    pbr_normalSamplerSampler,
    tbn,
    pbrMaterial.normalScale,
    uv
  );
#endif

#ifdef HAS_BUMPMAP
  let bumpUV = getMaterialUV(pbrMaterial.bumpUVSet, pbrMaterial.bumpUVTransform);
  let bumpTexelSize = 1.0 / vec2f(textureDimensions(pbr_bumpSampler, 0));
  let bumpHeight = textureSample(pbr_bumpSampler, pbr_bumpSamplerSampler, bumpUV).r;
  let bumpGradient = vec2f(
    textureSample(
      pbr_bumpSampler,
      pbr_bumpSamplerSampler,
      bumpUV + vec2f(bumpTexelSize.x, 0.0)
    ).r - bumpHeight,
    textureSample(
      pbr_bumpSampler,
      pbr_bumpSamplerSampler,
      bumpUV + vec2f(0.0, bumpTexelSize.y)
    ).r - bumpHeight
  );
  n = normalize(n - pbrMaterial.bumpFactor *
    (tbn[0] * bumpGradient.x + tbn[1] * bumpGradient.y));
#endif

  return n;
}

fn getClearcoatNormal(tbn: mat3x3f, baseNormal: vec3f, uv: vec2f) -> vec3f
{
#ifdef HAS_CLEARCOATNORMALMAP
  return getMappedNormal(
    pbr_clearcoatNormalSampler,
    pbr_clearcoatNormalSamplerSampler,
    tbn,
    1.0,
    uv
  );
#else
  return baseNormal;
#endif
}

// Calculation of the lighting contribution from an optional Image Based Light source.
// Precomputed Environment Maps are required uniform inputs and are computed as outlined in [1].
// See our README.md on Environment Maps [3] for additional discussion.
#ifdef USE_IBL
fn getIBLContribution(pbrInfo: PBRInfo, n: vec3f, reflection: vec3f) -> vec3f
{
#ifdef USE_SCENE_ENVIRONMENT
  let maximumMipLevel = max(pbrScene.environmentMipCount - 1.0, 0.0);
  let rotationSine = sin(pbrScene.environmentRotation);
  let rotationCosine = cos(pbrScene.environmentRotation);
  let environmentRotation = mat2x2f(
    vec2f(rotationCosine, rotationSine),
    vec2f(-rotationSine, rotationCosine)
  );
  let rotatedNormal = environmentRotation * n.xz;
  let rotatedReflection = environmentRotation * reflection.xz;
  let environmentNormal = vec3f(rotatedNormal.x, n.y, rotatedNormal.y);
  let environmentReflection = vec3f(rotatedReflection.x, reflection.y, rotatedReflection.y);
#else
  let maximumMipLevel = 9.0;
  let environmentNormal = n;
  let environmentReflection = reflection;
#endif
  let lod = pbrInfo.perceptualRoughness * maximumMipLevel;
  // retrieve a scale and bias to F0. See [1], Figure 3
  let brdfSample = textureSampleLevel(
    pbr_brdfLUT,
    pbr_brdfLUTSampler,
    vec2f(pbrInfo.NdotV, 1.0 - pbrInfo.perceptualRoughness),
    0.0
  );
  let diffuseSample = textureSampleLevel(
    pbr_diffuseEnvSampler,
    pbr_diffuseEnvSamplerSampler,
    environmentNormal,
    0.0
  );
  var specularSample = textureSampleLevel(
    pbr_specularEnvSampler,
    pbr_specularEnvSamplerSampler,
    environmentReflection,
    0.0
  );
#ifdef USE_TEX_LOD
  specularSample = textureSampleLevel(
    pbr_specularEnvSampler,
    pbr_specularEnvSamplerSampler,
    environmentReflection,
    lod
  );
#endif

#ifdef USE_SCENE_ENVIRONMENT
  let brdf = brdfSample.rgb;
  let diffuseLight = diffuseSample.rgb;
  let specularLight = specularSample.rgb;
#else
  let brdf = SRGBtoLINEAR(brdfSample).rgb;
  let diffuseLight = SRGBtoLINEAR(diffuseSample).rgb;
  let specularLight = SRGBtoLINEAR(specularSample).rgb;
#endif

  let diffuse = diffuseLight * pbrInfo.diffuseColor * pbrMaterial.scaleIBLAmbient.x;
  let specular =
    specularLight * (pbrInfo.specularColor * brdf.x + brdf.y) * pbrMaterial.scaleIBLAmbient.y;

#ifdef USE_SCENE_ENVIRONMENT
  return (diffuse + specular) * max(pbrScene.environmentIntensity, 0.0);
#else
  return diffuse + specular;
#endif
}
#endif

// Basic Lambertian diffuse
// Implementation from Lambert's Photometria https://archive.org/details/lambertsphotome00lambgoog
// See also [1], Equation 1
fn diffuse(pbrInfo: PBRInfo) -> vec3<f32> {
  return pbrInfo.diffuseColor / M_PI;
}

// The following equation models the Fresnel reflectance term of the spec equation (aka F())
// Implementation of fresnel from [4], Equation 15
fn specularReflection(pbrInfo: PBRInfo) -> vec3<f32> {
  return pbrInfo.reflectance0 +
    (pbrInfo.reflectance90 - pbrInfo.reflectance0) *
    pow(clamp(1.0 - pbrInfo.VdotH, 0.0, 1.0), 5.0);
}

// This calculates the specular geometric attenuation (aka G()),
// where rougher material will reflect less light back to the viewer.
// This implementation is based on [1] Equation 4, and we adopt their modifications to
// alphaRoughness as input as originally proposed in [2].
fn geometricOcclusion(pbrInfo: PBRInfo) -> f32 {
  let NdotL: f32 = pbrInfo.NdotL;
  let NdotV: f32 = pbrInfo.NdotV;
  let r: f32 = pbrInfo.alphaRoughness;

  let attenuationL = 2.0 * NdotL / (NdotL + sqrt(r * r + (1.0 - r * r) * (NdotL * NdotL)));
  let attenuationV = 2.0 * NdotV / (NdotV + sqrt(r * r + (1.0 - r * r) * (NdotV * NdotV)));
  return attenuationL * attenuationV;
}

// The following equation(s) model the distribution of microfacet normals across
// the area being drawn (aka D())
// Implementation from "Average Irregularity Representation of a Roughened Surface
// for Ray Reflection" by T. S. Trowbridge, and K. P. Reitz
// Follows the distribution function recommended in the SIGGRAPH 2013 course notes
// from EPIC Games [1], Equation 3.
fn microfacetDistribution(pbrInfo: PBRInfo) -> f32 {
  let roughnessSq = pbrInfo.alphaRoughness * pbrInfo.alphaRoughness;
  let f = (pbrInfo.NdotH * roughnessSq - pbrInfo.NdotH) * pbrInfo.NdotH + 1.0;
  return roughnessSq / (M_PI * f * f);
}

fn maxComponent(value: vec3f) -> f32 {
  return max(max(value.r, value.g), value.b);
}

fn getDielectricF0(ior: f32) -> f32 {
  let clampedIor = max(ior, 1.0);
  let ratio = (clampedIor - 1.0) / (clampedIor + 1.0);
  return ratio * ratio;
}

fn normalizeDirection(direction: vec2f) -> vec2f {
  let directionLength = length(direction);
  if (directionLength > 0.0001) {
    return direction / directionLength;
  }

  return vec2f(1.0, 0.0);
}

fn rotateDirection(direction: vec2f, rotation: f32) -> vec2f {
  let s = sin(rotation);
  let c = cos(rotation);
  return vec2f(direction.x * c - direction.y * s, direction.x * s + direction.y * c);
}

fn encodeLinearSRGB(linearColor: vec3f) -> vec3f {
  let positiveColor = max(linearColor, vec3f(0.0));
  return select(
    positiveColor * 12.92,
    1.055 * pow(positiveColor, vec3f(1.0 / 2.4)) - 0.055,
    positiveColor > vec3f(0.0031308)
  );
}

fn toneMapKhronosPBRNeutral(inputColor: vec3f) -> vec3f {
  let startCompression = 0.76;
  let darkestChannel = min(inputColor.r, min(inputColor.g, inputColor.b));
  let offset = select(
    0.04,
    darkestChannel - 6.25 * darkestChannel * darkestChannel,
    darkestChannel < 0.08
  );
  var color = inputColor - vec3f(offset);
  let peak = maxComponent(color);
  if (peak < startCompression) {
    return color;
  }

  let compressionRange = 1.0 - startCompression;
  let compressedPeak = 1.0 - compressionRange * compressionRange /
    (peak + compressionRange - startCompression);
  color *= compressedPeak / max(peak, 0.0001);
  let desaturation = 1.0 - 1.0 / (0.15 * (peak - compressedPeak) + 1.0);
  return mix(color, vec3f(compressedPeak), desaturation);
}

fn applySceneColorManagement(sceneColor: vec3f) -> vec3f {
#ifdef USE_SCENE_COLOR_MANAGEMENT
  var color = max(sceneColor, vec3f(0.0)) * max(pbrScene.exposure, 0.0);
  if (pbrScene.toneMapMode == 1) {
    color /= vec3f(1.0) + color;
  } else if (pbrScene.toneMapMode == 2) {
    color = toneMapKhronosPBRNeutral(color);
  } else if (pbrScene.toneMapMode == 3) {
    color = clamp(
      (color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14),
      vec3f(0.0),
      vec3f(1.0)
    );
  }
  if (pbrScene.outputEncoding == 0) {
    return color;
  }
  return encodeLinearSRGB(color);
#else
  return pow(max(sceneColor, vec3f(0.0)), vec3f(1.0 / 2.2));
#endif
}

fn dielectricSchlick(reflectance: f32, cosine: f32) -> f32 {
  return reflectance + (1.0 - reflectance) * pow(clamp(1.0 - cosine, 0.0, 1.0), 5.0);
}

fn evaluateIridescenceSensitivity(opticalPathDifference: f32, phaseShift: vec3f) -> vec3f {
  let phase = 2.0 * M_PI * opticalPathDifference * 1.0e-9;
  let sensitivity = vec3f(5.4856e-13, 4.4201e-13, 5.2481e-13);
  let position = vec3f(1.6810e6, 1.7953e6, 2.2084e6);
  let variance = vec3f(4.3278e9, 9.3046e9, 6.6121e9);
  var xyz = sensitivity * sqrt(2.0 * M_PI * variance) *
    cos(position * phase + phaseShift) * exp(-phase * phase * variance);
  xyz.x += 9.7470e-14 * sqrt(2.0 * M_PI * 4.5282e9) *
    cos(2.2399e6 * phase + phaseShift.x) * exp(-4.5282e9 * phase * phase);
  xyz /= 1.0685e-7;
  return mat3x3f(
    vec3f(3.2404542, -0.9692660, 0.0556434),
    vec3f(-1.5371385, 1.8760108, -0.2040259),
    vec3f(-0.4985314, 0.0415560, 1.0572252)
  ) * xyz;
}

fn getIridescenceTint(
  iridescence: f32,
  thickness: f32,
  NdotV: f32,
  baseReflectance: vec3f
) -> vec3f {
  if (iridescence <= 0.0 || thickness <= 0.0) {
    return baseReflectance;
  }

  let filmIor = max(pbrMaterial.iridescenceIor, 1.0);
  let sineSquared = (1.0 - NdotV * NdotV) / (filmIor * filmIor);
  let cosineSquared = 1.0 - sineSquared;
  if (cosineSquared <= 0.0) {
    return mix(baseReflectance, vec3f(1.0), iridescence);
  }
  let filmCosine = sqrt(cosineSquared);
  let firstInterfaceReflectance = dielectricSchlick(getDielectricF0(filmIor), NdotV);
  let transmittedEnergy = 1.0 - firstInterfaceReflectance;
  let squareRootReflectance = sqrt(clamp(baseReflectance, vec3f(0.0), vec3f(0.9999)));
  let baseIor = (vec3f(1.0) + squareRootReflectance) /
    (vec3f(1.0) - squareRootReflectance);
  var secondInterfaceF0 = (baseIor - vec3f(filmIor)) / (baseIor + vec3f(filmIor));
  secondInterfaceF0 *= secondInterfaceF0;
  let secondInterfaceReflectance = secondInterfaceF0 +
    (vec3f(1.0) - secondInterfaceF0) * pow(1.0 - filmCosine, 5.0);
  let phaseShift = vec3f(M_PI) + select(
    vec3f(0.0),
    vec3f(M_PI),
    baseIor < vec3f(filmIor)
  );
  let opticalPathDifference = 2.0 * filmIor * thickness * filmCosine;
  let combinedReflectance = clamp(
    firstInterfaceReflectance * secondInterfaceReflectance,
    vec3f(0.00001),
    vec3f(0.9999)
  );
  let recurringAmplitude = sqrt(combinedReflectance);
  let interfaceResponse = transmittedEnergy * transmittedEnergy * secondInterfaceReflectance /
    (vec3f(1.0) - combinedReflectance);
  var reflectedSpectrum = vec3f(firstInterfaceReflectance) + interfaceResponse;
  var harmonicAmplitude = interfaceResponse - vec3f(transmittedEnergy);
  for (var harmonic = 1; harmonic <= 2; harmonic++) {
    harmonicAmplitude *= recurringAmplitude;
    reflectedSpectrum += harmonicAmplitude * 2.0 * evaluateIridescenceSensitivity(
      f32(harmonic) * opticalPathDifference,
      f32(harmonic) * phaseShift
    );
  }
  return mix(baseReflectance, clamp(reflectedSpectrum, vec3f(0.0), vec3f(1.0)), iridescence);
}

fn getVolumeAttenuation(thickness: f32) -> vec3f {
  if (thickness <= 0.0) {
    return vec3f(1.0);
  }

  let attenuationCoefficient =
    -log(max(pbrMaterial.attenuationColor, vec3f(0.0001))) /
    max(pbrMaterial.attenuationDistance, 0.0001);
  return exp(-attenuationCoefficient * thickness);
}

// KHR_materials_volume_scatter is an active draft. This evaluates a local,
// thickness-aware single-scattering approximation rather than random walk.
fn getDiffuseTransmissionAttenuation(
  pbrInfo: PBRInfo,
  multiscatterColor: vec3f,
  thickness: f32
) -> vec3f {
  let volumeAttenuation = getVolumeAttenuation(thickness);
  let scatteringStrength = maxComponent(multiscatterColor);
  if (thickness <= 0.0 || scatteringStrength <= 0.0001) {
    return volumeAttenuation;
  }

  let anisotropy = clamp(pbrMaterial.scatterAnisotropy, -0.95, 0.95);
  let scatteringCosine = clamp(dot(-pbrInfo.v, pbrInfo.l), -1.0, 1.0);
  let phaseDenominator = max(
    1.0 + anisotropy * anisotropy - 2.0 * anisotropy * scatteringCosine,
    0.0001
  );
  let phaseWeight = clamp(
    (1.0 - anisotropy * anisotropy) / pow(phaseDenominator, 1.5),
    0.0,
    4.0
  );
  let scatteringDepth = thickness / max(pbrMaterial.attenuationDistance, 0.0001);
  let scatteringProbability = 1.0 - exp(-scatteringDepth);
  let scatteringColor = clamp(multiscatterColor, vec3f(0.0), vec3f(1.0));
  return mix(
    volumeAttenuation,
    volumeAttenuation * mix(vec3f(1.0), scatteringColor * phaseWeight, scatteringColor),
    scatteringProbability
  );
}

fn calculateDiffuseTransmissionLight(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  diffuseTransmissionColor: vec3f,
  diffuseTransmission: f32,
  multiscatterColor: vec3f,
  thickness: f32
) -> vec3f {
  let oppositeHemisphere = max(dot(-pbrInfo.n, pbrInfo.l), 0.0);
  if (oppositeHemisphere <= 0.0 || diffuseTransmission <= 0.0) {
    return vec3f(0.0);
  }

  let nonReflectedEnergy = vec3f(1.0) - clamp(pbrInfo.reflectance0, vec3f(0.0), vec3f(1.0));
  let attenuatedColor = getDiffuseTransmissionAttenuation(
    pbrInfo,
    multiscatterColor,
    thickness
  );
  return lightColor * diffuseTransmissionColor * nonReflectedEnergy *
    attenuatedColor * (diffuseTransmission * oppositeHemisphere / M_PI);
}

#ifdef USE_IBL
fn calculateDiffuseTransmissionIBL(
  pbrInfo: PBRInfo,
  diffuseTransmissionColor: vec3f,
  diffuseTransmission: f32,
  multiscatterColor: vec3f,
  thickness: f32
) -> vec3f {
  if (diffuseTransmission <= 0.0) {
    return vec3f(0.0);
  }

#ifdef USE_SCENE_ENVIRONMENT
  let rotationSine = sin(pbrScene.environmentRotation);
  let rotationCosine = cos(pbrScene.environmentRotation);
  let environmentRotation = mat2x2f(
    vec2f(rotationCosine, rotationSine),
    vec2f(-rotationSine, rotationCosine)
  );
  let rotatedNormal = environmentRotation * -pbrInfo.n.xz;
  let oppositeNormal = vec3f(rotatedNormal.x, -pbrInfo.n.y, rotatedNormal.y);
  let environmentColor = textureSampleLevel(
    pbr_diffuseEnvSampler,
    pbr_diffuseEnvSamplerSampler,
    oppositeNormal,
    0.0
  ).rgb * max(pbrScene.environmentIntensity, 0.0);
#else
  let environmentColor = SRGBtoLINEAR(
    textureSampleLevel(pbr_diffuseEnvSampler, pbr_diffuseEnvSamplerSampler, -pbrInfo.n, 0.0)
  ).rgb;
#endif
  let nonReflectedEnergy = vec3f(1.0) - clamp(pbrInfo.reflectance0, vec3f(0.0), vec3f(1.0));
  return environmentColor * diffuseTransmissionColor * nonReflectedEnergy *
    getDiffuseTransmissionAttenuation(pbrInfo, multiscatterColor, thickness) *
    diffuseTransmission * pbrMaterial.scaleIBLAmbient.x;
}
#endif

#ifdef USE_TRANSMISSION_FRAMEBUFFER
fn sampleTransmittedSceneColor(
  position: vec3f,
  normal: vec3f,
  viewDirection: vec3f,
  thickness: f32,
  perceptualRoughness: f32,
  indexOfRefraction: f32
) -> vec3f {
  let refractionDirection = refract(
    -viewDirection,
    normal,
    1.0 / max(indexOfRefraction, 1.0)
  );
  let refractedPosition = position + refractionDirection * thickness;
  let clipPosition = pbrScene.projectionMatrix *
    pbrScene.viewMatrix * vec4f(refractedPosition, 1.0);
  var textureCoordinate = clipPosition.xy / max(clipPosition.w, 0.0001) * 0.5 + 0.5;
  textureCoordinate.y = 1.0 - textureCoordinate.y;
  textureCoordinate = clamp(textureCoordinate, vec2f(0.001), vec2f(0.999));

  let blurRadius = perceptualRoughness * perceptualRoughness * 8.0 /
    max(pbrScene.framebufferSize, vec2f(1.0));
  var sceneColor = textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate,
    0.0
  ).rgb * 0.4;
  sceneColor += textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate + vec2f(blurRadius.x, 0.0),
    0.0
  ).rgb * 0.15;
  sceneColor += textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate - vec2f(blurRadius.x, 0.0),
    0.0
  ).rgb * 0.15;
  sceneColor += textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate + vec2f(0.0, blurRadius.y),
    0.0
  ).rgb * 0.15;
  sceneColor += textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate - vec2f(0.0, blurRadius.y),
    0.0
  ).rgb * 0.15;
  return max(sceneColor, vec3f(0.0));
}

fn getTransmittedSceneColor(
  position: vec3f,
  normal: vec3f,
  viewDirection: vec3f,
  thickness: f32,
  perceptualRoughness: f32
) -> vec3f {
  if (pbrMaterial.dispersion <= 0.0) {
    return sampleTransmittedSceneColor(
      position,
      normal,
      viewDirection,
      thickness,
      perceptualRoughness,
      pbrMaterial.ior
    );
  }

  let halfSpread = (max(pbrMaterial.ior, 1.0) - 1.0) * 0.025 * pbrMaterial.dispersion;
  let indicesOfRefraction = max(
    vec3f(pbrMaterial.ior - halfSpread, pbrMaterial.ior, pbrMaterial.ior + halfSpread),
    vec3f(1.0)
  );
  return vec3f(
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.r
    ).r,
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.g
    ).g,
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.b
    ).b
  );
}
#endif

fn createClearcoatPBRInfo(
  basePBRInfo: PBRInfo,
  clearcoatNormal: vec3f,
  clearcoatRoughness: f32
) -> PBRInfo {
  let perceptualRoughness = clamp(clearcoatRoughness, c_MinRoughness, 1.0);
  let alphaRoughness = perceptualRoughness * perceptualRoughness;
  let NdotV = clamp(abs(dot(clearcoatNormal, basePBRInfo.v)), 0.001, 1.0);

  return PBRInfo(
    basePBRInfo.NdotL,
    NdotV,
    basePBRInfo.NdotH,
    basePBRInfo.LdotH,
    basePBRInfo.VdotH,
    perceptualRoughness,
    0.0,
    vec3f(0.04),
    vec3f(1.0),
    alphaRoughness,
    vec3f(0.0),
    vec3f(0.04),
    clearcoatNormal,
    basePBRInfo.v,
    basePBRInfo.l,
    basePBRInfo.h
  );
}

fn calculateClearcoatContribution(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  clearcoatNormal: vec3f,
  clearcoatFactor: f32,
  clearcoatRoughness: f32
) -> vec3f {
  if (clearcoatFactor <= 0.0) {
    return vec3f(0.0);
  }

  let clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return calculateFinalColor(clearcoatPBRInfo, lightColor) * clearcoatFactor;
}

#ifdef USE_IBL
fn calculateClearcoatIBLContribution(
  pbrInfo: PBRInfo,
  clearcoatNormal: vec3f,
  reflection: vec3f,
  clearcoatFactor: f32,
  clearcoatRoughness: f32
) -> vec3f {
  if (clearcoatFactor <= 0.0) {
    return vec3f(0.0);
  }

  let clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return getIBLContribution(clearcoatPBRInfo, clearcoatNormal, reflection) * clearcoatFactor;
}
#endif

fn calculateSheenContribution(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  sheenColor: vec3f,
  sheenRoughness: f32
) -> vec3f {
  if (maxComponent(sheenColor) <= 0.0) {
    return vec3f(0.0);
  }

  let alpha = max(sheenRoughness * sheenRoughness, 0.0001);
  let inverseAlpha = 1.0 / alpha;
  let sineSquared = max(1.0 - pbrInfo.NdotH * pbrInfo.NdotH, 0.0);
  let distribution = (2.0 + inverseAlpha) * pow(sineSquared, inverseAlpha * 0.5) /
    (2.0 * M_PI);
  let visibility = 1.0 / max(
    4.0 * (pbrInfo.NdotL + pbrInfo.NdotV - pbrInfo.NdotL * pbrInfo.NdotV),
    0.0001
  );
  return pbrInfo.NdotL * lightColor * sheenColor * distribution * visibility *
    (1.0 - pbrInfo.metalness);
}

fn calculateAnisotropicLightColor(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  anisotropyTangent: vec3f,
  anisotropyStrength: f32
) -> vec3f {
  if (anisotropyStrength <= 0.0) {
    return calculateFinalColor(pbrInfo, lightColor);
  }

  let anisotropyBitangent = normalize(cross(pbrInfo.n, anisotropyTangent));
  let tangentRoughness = mix(
    pbrInfo.alphaRoughness,
    1.0,
    anisotropyStrength * anisotropyStrength
  );
  let bitangentRoughness = clamp(pbrInfo.alphaRoughness, 0.001, 1.0);
  let roughnessProduct = tangentRoughness * bitangentRoughness;
  let distributionVector = vec3f(
    bitangentRoughness * dot(anisotropyTangent, pbrInfo.h),
    tangentRoughness * dot(anisotropyBitangent, pbrInfo.h),
    roughnessProduct * pbrInfo.NdotH
  );
  let distributionFactor = roughnessProduct /
    max(dot(distributionVector, distributionVector), 0.000001);
  let distribution = roughnessProduct * distributionFactor * distributionFactor / M_PI;
  let viewMask = pbrInfo.NdotL * length(vec3f(
    tangentRoughness * dot(anisotropyTangent, pbrInfo.v),
    bitangentRoughness * dot(anisotropyBitangent, pbrInfo.v),
    pbrInfo.NdotV
  ));
  let lightMask = pbrInfo.NdotV * length(vec3f(
    tangentRoughness * dot(anisotropyTangent, pbrInfo.l),
    bitangentRoughness * dot(anisotropyBitangent, pbrInfo.l),
    pbrInfo.NdotL
  ));
  let visibility = clamp(0.5 / max(viewMask + lightMask, 0.000001), 0.0, 1.0);
  let fresnel = specularReflection(pbrInfo);
  let diffuseContribution = (vec3f(1.0) - fresnel) * diffuse(pbrInfo);
  return pbrInfo.NdotL * lightColor *
    (diffuseContribution + fresnel * distribution * visibility);
}

fn getAnisotropicReflection(
  pbrInfo: PBRInfo,
  anisotropyTangent: vec3f,
  anisotropyStrength: f32
) -> vec3f {
  if (anisotropyStrength <= 0.0) {
    return -normalize(reflect(pbrInfo.v, pbrInfo.n));
  }
  let anisotropyBitangent = normalize(cross(pbrInfo.n, anisotropyTangent));
  var anisotropicNormal = normalize(cross(anisotropyBitangent, pbrInfo.v));
  anisotropicNormal = normalize(cross(anisotropicNormal, anisotropyBitangent));
  let bend = anisotropyStrength * (1.0 - pbrInfo.perceptualRoughness);
  return -normalize(reflect(pbrInfo.v, normalize(mix(pbrInfo.n, anisotropicNormal, bend))));
}

fn calculateMaterialLightColor(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  clearcoatNormal: vec3f,
  clearcoatFactor: f32,
  clearcoatRoughness: f32,
  sheenColor: vec3f,
  sheenRoughness: f32,
  anisotropyTangent: vec3f,
  anisotropyStrength: f32
) -> vec3f {
  var color = calculateAnisotropicLightColor(
    pbrInfo,
    lightColor,
    anisotropyTangent,
    anisotropyStrength
  );
  color += calculateClearcoatContribution(
    pbrInfo,
    lightColor,
    clearcoatNormal,
    clearcoatFactor,
    clearcoatRoughness
  );
  color += calculateSheenContribution(pbrInfo, lightColor, sheenColor, sheenRoughness);
  return color;
}

fn PBRInfo_setAmbientLight(pbrInfo: ptr<function, PBRInfo>) {
  (*pbrInfo).NdotL = 1.0;
  (*pbrInfo).NdotH = 0.0;
  (*pbrInfo).LdotH = 0.0;
  (*pbrInfo).VdotH = 1.0;
  (*pbrInfo).l = (*pbrInfo).n;
  (*pbrInfo).h = (*pbrInfo).n;
}

fn PBRInfo_setDirectionalLight(pbrInfo: ptr<function, PBRInfo>, lightDirection: vec3<f32>) {
  let n = (*pbrInfo).n;
  let v = (*pbrInfo).v;
  let l = normalize(lightDirection);             // Vector from surface point to light
  let h = normalize(l + v);                      // Half vector between both l and v

  (*pbrInfo).NdotL = clamp(dot(n, l), 0.001, 1.0);
  (*pbrInfo).NdotH = clamp(dot(n, h), 0.0, 1.0);
  (*pbrInfo).LdotH = clamp(dot(l, h), 0.0, 1.0);
  (*pbrInfo).VdotH = clamp(dot(v, h), 0.0, 1.0);
  (*pbrInfo).l = l;
  (*pbrInfo).h = h;
}

fn PBRInfo_setPointLight(pbrInfo: ptr<function, PBRInfo>, pointLight: PointLight) {
  let light_direction = normalize(pointLight.position - fragmentInputs.pbr_vPosition);
  PBRInfo_setDirectionalLight(pbrInfo, light_direction);
}

fn PBRInfo_setSpotLight(pbrInfo: ptr<function, PBRInfo>, spotLight: SpotLight) {
  let light_direction = normalize(spotLight.position - fragmentInputs.pbr_vPosition);
  PBRInfo_setDirectionalLight(pbrInfo, light_direction);
}

fn calculateFinalColor(pbrInfo: PBRInfo, lightColor: vec3<f32>) -> vec3<f32> {
  // Calculate the shading terms for the microfacet specular shading model
  let F = specularReflection(pbrInfo);
  let G = geometricOcclusion(pbrInfo);
  let D = microfacetDistribution(pbrInfo);

  // Calculation of analytical lighting contribution
  let diffuseContrib = (1.0 - F) * diffuse(pbrInfo);
  let specContrib = F * G * D / (4.0 * pbrInfo.NdotL * pbrInfo.NdotV);
  // Obtain final intensity as reflectance (BRDF) scaled by the energy of the light (cosine law)
  return pbrInfo.NdotL * lightColor * (diffuseContrib + specContrib);
}

// Visibility for the first four spotlights; environment and other lights are unaffected.
var<private> pbr_ambientVisibility: f32 = 1.0;

fn pbr_filterColorWithShadows(vertexColor: vec4<f32>, directionalVisibility: f32, pointVisibility: vec4f, spotVisibility: vec4f) -> vec4<f32> {
  let baseColorUV = getMaterialUV(pbrMaterial.baseColorUVSet, pbrMaterial.baseColorUVTransform);
  let metallicRoughnessUV = getMaterialUV(
    pbrMaterial.metallicRoughnessUVSet,
    pbrMaterial.metallicRoughnessUVTransform
  );
  let normalUV = getMaterialUV(pbrMaterial.normalUVSet, pbrMaterial.normalUVTransform);
  let occlusionUV = getMaterialUV(pbrMaterial.occlusionUVSet, pbrMaterial.occlusionUVTransform);
  let emissiveUV = getMaterialUV(pbrMaterial.emissiveUVSet, pbrMaterial.emissiveUVTransform);
  let lightmapUV = getMaterialUV(pbrMaterial.lightmapUVSet, pbrMaterial.lightmapUVTransform);
  let specularColorUV = getMaterialUV(
    pbrMaterial.specularColorUVSet,
    pbrMaterial.specularColorUVTransform
  );
  let specularIntensityUV = getMaterialUV(
    pbrMaterial.specularIntensityUVSet,
    pbrMaterial.specularIntensityUVTransform
  );
  let transmissionUV = getMaterialUV(
    pbrMaterial.transmissionUVSet,
    pbrMaterial.transmissionUVTransform
  );
  let thicknessUV = getMaterialUV(pbrMaterial.thicknessUVSet, pbrMaterial.thicknessUVTransform);
  let clearcoatUV = getMaterialUV(pbrMaterial.clearcoatUVSet, pbrMaterial.clearcoatUVTransform);
  let clearcoatRoughnessUV = getMaterialUV(
    pbrMaterial.clearcoatRoughnessUVSet,
    pbrMaterial.clearcoatRoughnessUVTransform
  );
  let clearcoatNormalUV = getMaterialUV(
    pbrMaterial.clearcoatNormalUVSet,
    pbrMaterial.clearcoatNormalUVTransform
  );
  let sheenColorUV = getMaterialUV(
    pbrMaterial.sheenColorUVSet,
    pbrMaterial.sheenColorUVTransform
  );
  let sheenRoughnessUV = getMaterialUV(
    pbrMaterial.sheenRoughnessUVSet,
    pbrMaterial.sheenRoughnessUVTransform
  );
  let iridescenceUV = getMaterialUV(
    pbrMaterial.iridescenceUVSet,
    pbrMaterial.iridescenceUVTransform
  );
  let iridescenceThicknessUV = getMaterialUV(
    pbrMaterial.iridescenceThicknessUVSet,
    pbrMaterial.iridescenceThicknessUVTransform
  );
  let anisotropyUV = getMaterialUV(
    pbrMaterial.anisotropyUVSet,
    pbrMaterial.anisotropyUVTransform
  );
  let diffuseTransmissionUV = getMaterialUV(
    pbrMaterial.diffuseTransmissionUVSet,
    pbrMaterial.diffuseTransmissionUVTransform
  );
  let diffuseTransmissionColorUV = getMaterialUV(
    pbrMaterial.diffuseTransmissionColorUVSet,
    pbrMaterial.diffuseTransmissionColorUVTransform
  );
  let multiscatterColorUV = getMaterialUV(
    pbrMaterial.multiscatterColorUVSet,
    pbrMaterial.multiscatterColorUVTransform
  );

  // The albedo may be defined from a base texture or a flat color
  var baseColor: vec4<f32> = pbrMaterial.baseColorFactor * vertexColor;
  #ifdef HAS_BASECOLORMAP
  baseColor = SRGBtoLINEAR(
    textureSample(pbr_baseColorSampler, pbr_baseColorSamplerSampler, baseColorUV)
  ) * pbrMaterial.baseColorFactor * vertexColor;
  #endif

  #ifdef ALPHA_CUTOFF
  if (baseColor.a < pbrMaterial.alphaCutoff) {
    discard;
  }
  #endif

  var color = vec3<f32>(0.0, 0.0, 0.0);
  var transmission = 0.0;

  var lightmapIrradiance = vec3<f32>(0.0);
  #ifdef HAS_LIGHTMAP
  if (pbrMaterial.lightmapMapEnabled != 0u) {
    lightmapIrradiance = textureSample(pbr_lightmapSampler, pbr_lightmapSamplerSampler, lightmapUV).rgb * pbrMaterial.lightmapIntensity;
  }
  #endif

  if (pbrMaterial.unlit != 0u) {
    color = baseColor.rgb;
    #ifdef HAS_LIGHTMAP
    if (pbrMaterial.lightmapMapEnabled != 0u) {
      color *= lightmapIrradiance / M_PI * pbr_ambientVisibility;
      #ifdef HAS_OCCLUSIONMAP
      if (pbrMaterial.occlusionMapEnabled != 0) {
        let ao = textureSample(pbr_occlusionSampler, pbr_occlusionSamplerSampler, occlusionUV).r;
        color = mix(color, color * ao, pbrMaterial.occlusionStrength);
      }
      #endif
    }
    #endif
  } else {
    // Metallic and Roughness material properties are packed together
    // In glTF, these factors can be specified by fixed scalar values
    // or from a metallic-roughness map
    var perceptualRoughness = pbrMaterial.metallicRoughnessValues.y;
    var metallic = pbrMaterial.metallicRoughnessValues.x;
    #ifdef HAS_METALROUGHNESSMAP
    // Roughness is stored in the 'g' channel, metallic is stored in the 'b' channel.
    // This layout intentionally reserves the 'r' channel for (optional) occlusion map data
    let mrSample = textureSample(
      pbr_metallicRoughnessSampler,
      pbr_metallicRoughnessSamplerSampler,
      metallicRoughnessUV
    );
    perceptualRoughness = mrSample.g * perceptualRoughness;
    metallic = mrSample.b * metallic;
    #endif
    perceptualRoughness = clamp(perceptualRoughness, c_MinRoughness, 1.0);
    metallic = clamp(metallic, 0.0, 1.0);
    let tbn = getTBN(normalUV);
    let n = getNormal(tbn, normalUV);                          // normal at surface point
    perceptualRoughness = widenSpecularRoughness(perceptualRoughness, n);
#ifdef USE_SCENE_PROBE_CAMERA
    let v = normalize(sceneProbeOrigin[0].xyz - fragmentInputs.pbr_vPosition);
#else
    let v = normalize(pbrProjection.camera - fragmentInputs.pbr_vPosition);
#endif  // Vector from surface point to camera
    let NdotV = clamp(abs(dot(n, v)), 0.001, 1.0);
    var useExtendedPBR = false;
    #ifdef USE_MATERIAL_EXTENSIONS
    useExtendedPBR =
      pbrMaterial.specularColorMapEnabled != 0 ||
      pbrMaterial.specularIntensityMapEnabled != 0 ||
      abs(pbrMaterial.specularIntensityFactor - 1.0) > 0.0001 ||
      maxComponent(abs(pbrMaterial.specularColorFactor - vec3f(1.0))) > 0.0001 ||
      abs(pbrMaterial.ior - 1.5) > 0.0001 ||
      pbrMaterial.dispersion > 0.0001 ||
      pbrMaterial.transmissionMapEnabled != 0 ||
      pbrMaterial.transmissionFactor > 0.0001 ||
      pbrMaterial.diffuseTransmissionMapEnabled != 0 ||
      pbrMaterial.diffuseTransmissionColorMapEnabled != 0 ||
      pbrMaterial.diffuseTransmissionFactor > 0.0001 ||
      pbrMaterial.multiscatterColorMapEnabled != 0 ||
      maxComponent(pbrMaterial.multiscatterColorFactor) > 0.0001 ||
      pbrMaterial.clearcoatMapEnabled != 0 ||
      pbrMaterial.clearcoatRoughnessMapEnabled != 0 ||
      pbrMaterial.clearcoatFactor > 0.0001 ||
      pbrMaterial.clearcoatRoughnessFactor > 0.0001 ||
      pbrMaterial.sheenColorMapEnabled != 0 ||
      pbrMaterial.sheenRoughnessMapEnabled != 0 ||
      maxComponent(pbrMaterial.sheenColorFactor) > 0.0001 ||
      pbrMaterial.sheenRoughnessFactor > 0.0001 ||
      pbrMaterial.iridescenceMapEnabled != 0 ||
      pbrMaterial.iridescenceFactor > 0.0001 ||
      abs(pbrMaterial.iridescenceIor - 1.3) > 0.0001 ||
      abs(pbrMaterial.iridescenceThicknessRange.x - 100.0) > 0.0001 ||
      abs(pbrMaterial.iridescenceThicknessRange.y - 400.0) > 0.0001 ||
      pbrMaterial.anisotropyMapEnabled != 0 ||
      pbrMaterial.anisotropyStrength > 0.0001 ||
      abs(pbrMaterial.anisotropyRotation) > 0.0001 ||
      length(pbrMaterial.anisotropyDirection - vec2f(1.0, 0.0)) > 0.0001;
    #endif

    if (!useExtendedPBR) {
      let alphaRoughness = perceptualRoughness * perceptualRoughness;

      let f0 = vec3<f32>(0.04);
      var diffuseColor = baseColor.rgb * (vec3<f32>(1.0) - f0);
      diffuseColor *= 1.0 - metallic;
      let specularColor = mix(f0, baseColor.rgb, metallic);

      let reflectance = max(max(specularColor.r, specularColor.g), specularColor.b);
      let reflectance90 = clamp(reflectance * 25.0, 0.0, 1.0);
      let specularEnvironmentR0 = specularColor;
      let specularEnvironmentR90 = vec3<f32>(1.0, 1.0, 1.0) * reflectance90;
      let reflection = -normalize(reflect(v, n));

      var pbrInfo = PBRInfo(
        0.0, // NdotL
        NdotV,
        0.0, // NdotH
        0.0, // LdotH
        0.0, // VdotH
        perceptualRoughness,
        metallic,
        specularEnvironmentR0,
        specularEnvironmentR90,
        alphaRoughness,
        diffuseColor,
        specularColor,
        n,
        v,
        n,
        n
      );

      #ifdef USE_LIGHTS
      PBRInfo_setAmbientLight(&pbrInfo);
      color += calculateFinalColor(pbrInfo, lighting.ambientColor * pbr_ambientVisibility);

      for (var i = 0; i < lighting.directionalLightCount; i++) {
        if (i < lighting.directionalLightCount) {
          PBRInfo_setDirectionalLight(&pbrInfo, -lighting_getDirectionalLight(i).direction);
          color += calculateFinalColor(pbrInfo, lighting_getDirectionalLight(i).color * select(1.0, clamp(directionalVisibility, 0.0, 1.0), i == 0));
        }
      }

      for (var i = 0; i < lighting.pointLightCount; i++) {
        if (i < lighting.pointLightCount) {
          PBRInfo_setPointLight(&pbrInfo, lighting_getPointLight(i));
          let attenuation = getPointLightAttenuation(
            lighting_getPointLight(i),
            distance(lighting_getPointLight(i).position, fragmentInputs.pbr_vPosition)
          );
          color += calculateFinalColor(pbrInfo, lighting_getPointLight(i).color * select(1.0, clamp(pointVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation);
        }
      }

      for (var i = 0; i < lighting.spotLightCount; i++) {
        if (i < lighting.spotLightCount) {
          PBRInfo_setSpotLight(&pbrInfo, lighting_getSpotLight(i));
          let attenuation = getSpotLightAttenuation(
            lighting_getSpotLight(i),
            fragmentInputs.pbr_vPosition
          );
          color += calculateFinalColor(pbrInfo, lighting_getSpotLight(i).color * select(1.0, clamp(spotVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation);
        }
      }
      for (var areaIndex: i32 = 0; areaIndex < areaLighting_getLightCount(); areaIndex++) {
#ifdef USE_AREA_LIGHT_LTC
        color += areaLTC_evaluate(areaIndex, fragmentInputs.pbr_vPosition, pbrInfo.n, pbrInfo.v, pbrInfo.perceptualRoughness, pbrInfo.diffuseColor, pbrInfo.reflectance0, pbrInfo.reflectance90);
#else
        for (var sampleIndex: i32 = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          let sampleLight = areaLighting_getSample(areaIndex, sampleIndex, fragmentInputs.pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(&pbrInfo, sampleLight);
            color += calculateFinalColor(pbrInfo, sampleLight.color);
          }
        }
#endif
      }
      #endif

      let indirectBaseColor = color;
#ifdef USE_IBL
      if (pbrMaterial.IBLenabled != 0) {
        color += getIBLContribution(pbrInfo, n, reflection);
      }
      #endif

      // The pinned KHR_lightmap draft explicitly defines c_diff = (1 - metallic) * baseColor.
      color += baseColor.rgb * (1.0 - metallic) * lightmapIrradiance / M_PI;
      color = indirectBaseColor + (color - indirectBaseColor) * pbr_ambientVisibility;

      #ifdef HAS_OCCLUSIONMAP
      if (pbrMaterial.occlusionMapEnabled != 0) {
        let ao = textureSample(pbr_occlusionSampler, pbr_occlusionSamplerSampler, occlusionUV).r;
        color = mix(color, color * ao, pbrMaterial.occlusionStrength);
      }
      #endif

      var emissive = pbrMaterial.emissiveFactor;
      #ifdef HAS_EMISSIVEMAP
      if (pbrMaterial.emissiveMapEnabled != 0u) {
        emissive *= SRGBtoLINEAR(
          textureSample(pbr_emissiveSampler, pbr_emissiveSamplerSampler, emissiveUV)
        ).rgb;
      }
      #endif
      color += emissive * pbrMaterial.emissiveStrength;

      #ifdef PBR_DEBUG
      color = mix(color, baseColor.rgb, pbrMaterial.scaleDiffBaseMR.y);
      color = mix(color, vec3<f32>(metallic), pbrMaterial.scaleDiffBaseMR.z);
      color = mix(color, vec3<f32>(perceptualRoughness), pbrMaterial.scaleDiffBaseMR.w);
      #endif

      return vec4<f32>(applySceneColorManagement(color), baseColor.a);
    }

    var specularIntensity = pbrMaterial.specularIntensityFactor;
    #ifdef HAS_SPECULARINTENSITYMAP
    if (pbrMaterial.specularIntensityMapEnabled != 0) {
      specularIntensity *= textureSample(
        pbr_specularIntensitySampler,
        pbr_specularIntensitySamplerSampler,
        specularIntensityUV
      ).a;
    }
    #endif

    var specularFactor = pbrMaterial.specularColorFactor;
    #ifdef HAS_SPECULARCOLORMAP
    if (pbrMaterial.specularColorMapEnabled != 0) {
      specularFactor *= SRGBtoLINEAR(
        textureSample(
          pbr_specularColorSampler,
          pbr_specularColorSamplerSampler,
          specularColorUV
        )
      ).rgb;
    }
    #endif

    transmission = pbrMaterial.transmissionFactor;
    #ifdef HAS_TRANSMISSIONMAP
    if (pbrMaterial.transmissionMapEnabled != 0) {
      transmission *= textureSample(
        pbr_transmissionSampler,
        pbr_transmissionSamplerSampler,
        transmissionUV
      ).r;
    }
    #endif
    transmission = clamp(transmission * (1.0 - metallic), 0.0, 1.0);
    var thickness = max(pbrMaterial.thicknessFactor, 0.0);
    #ifdef HAS_THICKNESSMAP
    thickness *= textureSample(
      pbr_thicknessSampler,
      pbr_thicknessSamplerSampler,
      thicknessUV
    ).g;
    #endif

    var diffuseTransmission = clamp(pbrMaterial.diffuseTransmissionFactor, 0.0, 1.0);
    #ifdef HAS_DIFFUSETRANSMISSIONMAP
    if (pbrMaterial.diffuseTransmissionMapEnabled != 0) {
      diffuseTransmission *= textureSample(
        pbr_diffuseTransmissionSampler,
        pbr_diffuseTransmissionSamplerSampler,
        diffuseTransmissionUV
      ).a;
    }
    #endif
    diffuseTransmission *= (1.0 - metallic) * (1.0 - transmission);
    var diffuseTransmissionColor = pbrMaterial.diffuseTransmissionColorFactor;
    #ifdef HAS_DIFFUSETRANSMISSIONCOLORMAP
    if (pbrMaterial.diffuseTransmissionColorMapEnabled != 0) {
      diffuseTransmissionColor *= SRGBtoLINEAR(
        textureSample(
          pbr_diffuseTransmissionColorSampler,
          pbr_diffuseTransmissionColorSamplerSampler,
          diffuseTransmissionColorUV
        )
      ).rgb;
    }
    #endif
    var multiscatterColor = pbrMaterial.multiscatterColorFactor;
    #ifdef HAS_MULTISCATTERCOLORMAP
    if (pbrMaterial.multiscatterColorMapEnabled != 0) {
      multiscatterColor *= SRGBtoLINEAR(
        textureSample(
          pbr_multiscatterColorSampler,
          pbr_multiscatterColorSamplerSampler,
          multiscatterColorUV
        )
      ).rgb;
    }
    #endif

    let originalTransmission = transmission;
    var scatterReflection = 0.0;
#ifdef HAS_MATERIAL_SCATTER
    if (thickness <= 0.0) {
      var strength = clamp(pbrMaterial.scatterStrengthFactor, 0.0, 1.0);
#ifdef HAS_DIFFUSETRANSMISSIONMAP
      if (pbrMaterial.diffuseTransmissionMapEnabled != 0) {
        strength *= textureSample(
        pbr_diffuseTransmissionSampler,
        pbr_diffuseTransmissionSamplerSampler,
        diffuseTransmissionUV
      ).a;
      }
#endif
      let anisotropy = pbrMaterial.scatterAnisotropy;
      scatterReflection = originalTransmission * strength * (1.0 - anisotropy) * 0.5;
      diffuseTransmission = originalTransmission * strength * (1.0 + anisotropy) * 0.5;
      diffuseTransmissionColor = multiscatterColor;
      transmission *= 1.0 - strength;
    }
#endif

    var clearcoatFactor = pbrMaterial.clearcoatFactor;
    var clearcoatRoughness = pbrMaterial.clearcoatRoughnessFactor;
    #ifdef HAS_CLEARCOATMAP
    if (pbrMaterial.clearcoatMapEnabled != 0) {
      clearcoatFactor *= textureSample(
        pbr_clearcoatSampler,
        pbr_clearcoatSamplerSampler,
        clearcoatUV
      ).r;
    }
    #endif
    #ifdef HAS_CLEARCOATROUGHNESSMAP
    if (pbrMaterial.clearcoatRoughnessMapEnabled != 0) {
      clearcoatRoughness *= textureSample(
        pbr_clearcoatRoughnessSampler,
        pbr_clearcoatRoughnessSamplerSampler,
        clearcoatRoughnessUV
      ).g;
    }
    #endif
    clearcoatFactor = clamp(clearcoatFactor, 0.0, 1.0);
    clearcoatRoughness = clamp(clearcoatRoughness, c_MinRoughness, 1.0);
    let clearcoatNormal = getClearcoatNormal(getTBN(clearcoatNormalUV), n, clearcoatNormalUV);
    clearcoatRoughness = widenSpecularRoughness(clearcoatRoughness, clearcoatNormal);

    var sheenColor = pbrMaterial.sheenColorFactor;
    var sheenRoughness = pbrMaterial.sheenRoughnessFactor;
    #ifdef HAS_SHEENCOLORMAP
    if (pbrMaterial.sheenColorMapEnabled != 0) {
      sheenColor *= SRGBtoLINEAR(
        textureSample(
          pbr_sheenColorSampler,
          pbr_sheenColorSamplerSampler,
          sheenColorUV
        )
      ).rgb;
    }
    #endif
    #ifdef HAS_SHEENROUGHNESSMAP
    if (pbrMaterial.sheenRoughnessMapEnabled != 0) {
      sheenRoughness *= textureSample(
        pbr_sheenRoughnessSampler,
        pbr_sheenRoughnessSamplerSampler,
        sheenRoughnessUV
      ).a;
    }
    #endif
    sheenRoughness = clamp(sheenRoughness, c_MinRoughness, 1.0);

    var iridescence = pbrMaterial.iridescenceFactor;
    #ifdef HAS_IRIDESCENCEMAP
    if (pbrMaterial.iridescenceMapEnabled != 0) {
      iridescence *= textureSample(
        pbr_iridescenceSampler,
        pbr_iridescenceSamplerSampler,
        iridescenceUV
      ).r;
    }
    #endif
    iridescence = clamp(iridescence, 0.0, 1.0);
    var iridescenceThickness = mix(
      pbrMaterial.iridescenceThicknessRange.x,
      pbrMaterial.iridescenceThicknessRange.y,
      0.5
    );
    #ifdef HAS_IRIDESCENCETHICKNESSMAP
    iridescenceThickness = mix(
      pbrMaterial.iridescenceThicknessRange.x,
      pbrMaterial.iridescenceThicknessRange.y,
      textureSample(
        pbr_iridescenceThicknessSampler,
        pbr_iridescenceThicknessSamplerSampler,
        iridescenceThicknessUV
      ).g
    );
    #endif

    var anisotropyStrength = clamp(pbrMaterial.anisotropyStrength, 0.0, 1.0);
    var anisotropyDirection = normalizeDirection(pbrMaterial.anisotropyDirection);
    #ifdef HAS_ANISOTROPYMAP
    if (pbrMaterial.anisotropyMapEnabled != 0) {
      let anisotropySample = textureSample(
        pbr_anisotropySampler,
        pbr_anisotropySamplerSampler,
        anisotropyUV
      ).rgb;
      anisotropyStrength *= anisotropySample.b;
      let mappedDirection = anisotropySample.rg * 2.0 - 1.0;
      if (length(mappedDirection) > 0.0001) {
        anisotropyDirection = normalize(mappedDirection);
      }
    }
    #endif
    anisotropyDirection = rotateDirection(anisotropyDirection, pbrMaterial.anisotropyRotation);
    var anisotropyTangent =
      normalize(tbn[0] * anisotropyDirection.x + tbn[1] * anisotropyDirection.y);
    if (length(anisotropyTangent) < 0.0001) {
      anisotropyTangent = normalize(tbn[0]);
    }
    // Roughness is authored as perceptual roughness; as is convention,
    // convert to material roughness by squaring the perceptual roughness [2].
    let alphaRoughness = perceptualRoughness * perceptualRoughness;

    let dielectricF0 = getDielectricF0(pbrMaterial.ior);
    var dielectricSpecularF0 = min(
      vec3f(dielectricF0) * specularFactor * specularIntensity,
      vec3f(1.0)
    );
    dielectricSpecularF0 = getIridescenceTint(
      iridescence,
      iridescenceThickness,
      NdotV,
      dielectricSpecularF0
    );
    var diffuseColor = baseColor.rgb * (vec3f(1.0) - dielectricSpecularF0);
    diffuseColor *= (1.0 - metallic) * (1.0 - transmission) * (1.0 - diffuseTransmission);
#ifdef HAS_MATERIAL_SCATTER
    diffuseColor = (baseColor.rgb * (1.0 - metallic) * (1.0 - originalTransmission) +
      multiscatterColor * scatterReflection) * (vec3f(1.0) - dielectricSpecularF0);
#endif
    var specularColor = mix(dielectricSpecularF0, baseColor.rgb, metallic);

    let clearcoatViewFresnel = dielectricSchlick(
      0.04,
      clamp(abs(dot(clearcoatNormal, v)), 0.0, 1.0)
    );
    let sheenDirectionalAlbedo = maxComponent(sheenColor) *
      (0.157 + 0.343 * (1.0 - NdotV)) * (1.0 - sheenRoughness * 0.5);
    let baseLayerEnergy = (1.0 - clearcoatFactor * clearcoatViewFresnel) *
      (1.0 - clamp(sheenDirectionalAlbedo, 0.0, 1.0));
    diffuseColor *= baseLayerEnergy;
    specularColor *= baseLayerEnergy;

    // Compute reflectance.
    let reflectance = max(max(specularColor.r, specularColor.g), specularColor.b);

    // For typical incident reflectance range (between 4% to 100%) set the grazing
    // reflectance to 100% for typical fresnel effect.
    // For very low reflectance range on highly diffuse objects (below 4%),
    // incrementally reduce grazing reflectance to 0%.
    let reflectance90 = clamp(reflectance * 25.0, 0.0, 1.0);
    let specularEnvironmentR0 = specularColor;
    let specularEnvironmentR90 = vec3<f32>(1.0, 1.0, 1.0) * reflectance90;
    let reflection = -normalize(reflect(v, n));

    var pbrInfo = PBRInfo(
      0.0, // NdotL
      NdotV,
      0.0, // NdotH
      0.0, // LdotH
      0.0, // VdotH
      perceptualRoughness,
      metallic,
      specularEnvironmentR0,
      specularEnvironmentR90,
      alphaRoughness,
      diffuseColor,
      specularColor,
      n,
      v,
      n,
      n
    );

    #ifdef USE_LIGHTS
    // Apply ambient light
    PBRInfo_setAmbientLight(&pbrInfo);
    color += calculateMaterialLightColor(
      pbrInfo,
      lighting.ambientColor * pbr_ambientVisibility,
      clearcoatNormal,
      clearcoatFactor,
      clearcoatRoughness,
      sheenColor,
      sheenRoughness,
      anisotropyTangent,
      anisotropyStrength
    );

    // Apply directional light
    for (var i = 0; i < lighting.directionalLightCount; i++) {
      if (i < lighting.directionalLightCount) {
        PBRInfo_setDirectionalLight(&pbrInfo, -lighting_getDirectionalLight(i).direction);
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getDirectionalLight(i).color * select(1.0, clamp(directionalVisibility, 0.0, 1.0), i == 0),
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getDirectionalLight(i).color * select(1.0, clamp(directionalVisibility, 0.0, 1.0), i == 0),
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }

    // Apply point light
    for (var i = 0; i < lighting.pointLightCount; i++) {
      if (i < lighting.pointLightCount) {
        PBRInfo_setPointLight(&pbrInfo, lighting_getPointLight(i));
        let attenuation = getPointLightAttenuation(
          lighting_getPointLight(i),
          distance(lighting_getPointLight(i).position, fragmentInputs.pbr_vPosition)
        );
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getPointLight(i).color * select(1.0, clamp(pointVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getPointLight(i).color * select(1.0, clamp(pointVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }

    for (var i = 0; i < lighting.spotLightCount; i++) {
      if (i < lighting.spotLightCount) {
        PBRInfo_setSpotLight(&pbrInfo, lighting_getSpotLight(i));
        let attenuation = getSpotLightAttenuation(lighting_getSpotLight(i), fragmentInputs.pbr_vPosition);
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getSpotLight(i).color * select(1.0, clamp(spotVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getSpotLight(i).color * select(1.0, clamp(spotVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }
      for (var areaIndex: i32 = 0; areaIndex < areaLighting_getLightCount(); areaIndex++) {
#ifdef USE_AREA_LIGHT_LTC
        // Unsupported fits retain numerical integration rather than silently dropping material lobes.
        if (anisotropyStrength <= 0.0001 && dot(sheenColor, sheenColor) <= 0.000001 && diffuseTransmission <= 0.0001) {
        color += areaLTC_evaluate(areaIndex, fragmentInputs.pbr_vPosition, pbrInfo.n, pbrInfo.v, pbrInfo.perceptualRoughness, pbrInfo.diffuseColor, pbrInfo.reflectance0, pbrInfo.reflectance90);
        color += clearcoatFactor * areaLTC_specular(areaLighting_getLight(areaIndex), fragmentInputs.pbr_vPosition, clearcoatNormal, pbrInfo.v, clearcoatRoughness, vec3f(0.04), vec3f(1.0));
        } else {
        for (var sampleIndex: i32 = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          let sampleLight = areaLighting_getSample(areaIndex, sampleIndex, fragmentInputs.pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(&pbrInfo, sampleLight);
            color += calculateMaterialLightColor(pbrInfo, sampleLight.color, clearcoatNormal,
              clearcoatFactor, clearcoatRoughness, sheenColor, sheenRoughness, anisotropyTangent, anisotropyStrength);
            color += calculateDiffuseTransmissionLight(pbrInfo, sampleLight.color,
              diffuseTransmissionColor, diffuseTransmission, multiscatterColor, thickness);
          }
        }

        }
#else
        for (var sampleIndex: i32 = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          let sampleLight = areaLighting_getSample(areaIndex, sampleIndex, fragmentInputs.pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(&pbrInfo, sampleLight);
            color += calculateMaterialLightColor(pbrInfo, sampleLight.color, clearcoatNormal,
              clearcoatFactor, clearcoatRoughness, sheenColor, sheenRoughness, anisotropyTangent, anisotropyStrength);
            color += calculateDiffuseTransmissionLight(pbrInfo, sampleLight.color,
              diffuseTransmissionColor, diffuseTransmission, multiscatterColor, thickness);
          }
        }

#endif
      }
    #endif

    let indirectBaseColor = color;
    // Calculate lighting contribution from image based lighting source (IBL)
    #ifdef USE_IBL
    if (pbrMaterial.IBLenabled != 0) {
      color += getIBLContribution(
        pbrInfo,
        n,
        getAnisotropicReflection(pbrInfo, anisotropyTangent, anisotropyStrength)
      );
      color += calculateClearcoatIBLContribution(
        pbrInfo,
        clearcoatNormal,
        -normalize(reflect(v, clearcoatNormal)),
        clearcoatFactor,
        clearcoatRoughness
      );
      color += calculateDiffuseTransmissionIBL(
        pbrInfo,
        diffuseTransmissionColor,
        diffuseTransmission,
        multiscatterColor,
        thickness
      );
      color += sheenColor * pbrMaterial.scaleIBLAmbient.x * (1.0 - sheenRoughness) * 0.25;
    }
    #endif

#ifdef HAS_MATERIAL_SCATTER
    color += (baseColor.rgb * (1.0 - metallic) * (1.0 - originalTransmission) +
      multiscatterColor * scatterReflection) * baseLayerEnergy * lightmapIrradiance / M_PI;
#else
    color += baseColor.rgb * (1.0 - metallic) * (1.0 - transmission) *
      (1.0 - diffuseTransmission) * baseLayerEnergy * lightmapIrradiance / M_PI;
#endif

    color = indirectBaseColor + (color - indirectBaseColor) * pbr_ambientVisibility;

    // Apply optional PBR terms for additional (optional) shading
    #ifdef HAS_OCCLUSIONMAP
    if (pbrMaterial.occlusionMapEnabled != 0) {
      let ao = textureSample(pbr_occlusionSampler, pbr_occlusionSamplerSampler, occlusionUV).r;
      color = mix(color, color * ao, pbrMaterial.occlusionStrength);
    }
    #endif

    var emissive = pbrMaterial.emissiveFactor;
    #ifdef HAS_EMISSIVEMAP
    if (pbrMaterial.emissiveMapEnabled != 0u) {
      emissive *= SRGBtoLINEAR(
        textureSample(pbr_emissiveSampler, pbr_emissiveSamplerSampler, emissiveUV)
      ).rgb;
    }
    #endif
    color += emissive * pbrMaterial.emissiveStrength;

    if (transmission > 0.0) {
      #ifdef USE_TRANSMISSION_FRAMEBUFFER
      let dielectricFresnel = getDielectricF0(pbrMaterial.ior);
      let transmissionFresnel = dielectricFresnel +
        (1.0 - dielectricFresnel) * pow(1.0 - NdotV, 5.0);
      let transmittedColor = getTransmittedSceneColor(
        fragmentInputs.pbr_vPosition,
        n,
        v,
        thickness,
        perceptualRoughness
      );
      color += transmittedColor * getVolumeAttenuation(thickness) *
        transmission * (1.0 - transmissionFresnel);
      #else
      color = mix(color, color * getVolumeAttenuation(thickness), transmission);
      #endif
    }

    // This section uses mix to override final color for reference app visualization
    // of various parameters in the lighting equation.
    #ifdef PBR_DEBUG
    // TODO: Figure out how to debug multiple lights

    // color = mix(color, F, pbr_scaleFGDSpec.x);
    // color = mix(color, vec3(G), pbr_scaleFGDSpec.y);
    // color = mix(color, vec3(D), pbr_scaleFGDSpec.z);
    // color = mix(color, specContrib, pbr_scaleFGDSpec.w);

    // color = mix(color, diffuseContrib, pbr_scaleDiffBaseMR.x);
    color = mix(color, baseColor.rgb, pbrMaterial.scaleDiffBaseMR.y);
    color = mix(color, vec3<f32>(metallic), pbrMaterial.scaleDiffBaseMR.z);
    color = mix(color, vec3<f32>(perceptualRoughness), pbrMaterial.scaleDiffBaseMR.w);
    #endif
  }

  #ifdef USE_TRANSMISSION_FRAMEBUFFER
  let alpha = clamp(baseColor.a, 0.0, 1.0);
  #else
  let alpha = clamp(baseColor.a * (1.0 - transmission), 0.0, 1.0);
  #endif
  return vec4<f32>(applySceneColorManagement(color), alpha);
}

// Depth-only passes use the same base-color alpha, vertex color and UV transform.
fn pbr_discardMaskedFragment(vertexColor: vec4f) {
#ifdef ALPHA_CUTOFF
  var alpha = pbrMaterial.baseColorFactor.a * vertexColor.a;
#ifdef HAS_BASECOLORMAP
  alpha *= textureSample(pbr_baseColorSampler, pbr_baseColorSamplerSampler, getMaterialUV(pbrMaterial.baseColorUVSet, pbrMaterial.baseColorUVTransform)).a;
#endif
  if (alpha < pbrMaterial.alphaCutoff) {discard;}
#endif
}

fn pbr_filterColorWithSpotShadows(vertexColor: vec4f, spotVisibility: vec4f) -> vec4f {
  return pbr_filterColorWithShadows(vertexColor, 1.0, vec4f(1.0), spotVisibility);
}

fn pbr_filterColor(vertexColor: vec4<f32>) -> vec4<f32> {
  return pbr_filterColorWithSpotShadows(vertexColor, vec4f(1.0));
}
`,rd=`layout(std140) uniform pbrProjectionUniforms {
  mat4 modelViewProjectionMatrix;
  mat4 modelMatrix;
  mat4 normalMatrix;
  vec3 camera;
} pbrProjection;
`,YT=`struct pbrProjectionUniforms {
  modelViewProjectionMatrix: mat4x4<f32>,
  modelMatrix: mat4x4<f32>,
  normalMatrix: mat4x4<f32>,
  camera: vec3<f32>
};

@group(0) @binding(auto) var<uniform> pbrProjection: pbrProjectionUniforms;
`,JT={name:"pbrProjection",bindingLayout:[{name:"pbrProjection",group:0}],source:YT,vs:rd,fs:rd,getUniforms:t=>t,uniformTypes:{modelViewProjectionMatrix:"mat4x4<f32>",modelMatrix:"mat4x4<f32>",normalMatrix:"mat4x4<f32>",camera:"vec3<f32>"}},ZT={KHRONOS_PBR_NEUTRAL:2},id=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],sd=`layout(std140) uniform pbrSceneUniforms {
  float exposure;
  highp int toneMapMode;
  float environmentIntensity;
  float environmentRotation;
  float environmentMipCount;
  highp int outputEncoding;
  vec2 framebufferSize;
  mat4 viewMatrix;
  mat4 projectionMatrix;
} pbrScene;

#ifdef USE_TRANSMISSION_FRAMEBUFFER
uniform sampler2D pbr_transmissionFramebufferSampler;
#endif
`,QT=`struct pbrSceneUniforms {
  exposure: f32,
  toneMapMode: i32,
  environmentIntensity: f32,
  environmentRotation: f32,
  environmentMipCount: f32,
  outputEncoding: i32,
  framebufferSize: vec2<f32>,
  viewMatrix: mat4x4<f32>,
  projectionMatrix: mat4x4<f32>
};

@group(1) @binding(auto) var<uniform> pbrScene: pbrSceneUniforms;

#ifdef USE_TRANSMISSION_FRAMEBUFFER
@group(1) @binding(auto) var pbr_transmissionFramebufferSampler: texture_2d<f32>;
@group(1) @binding(auto) var pbr_transmissionFramebufferSamplerSampler: sampler;
#endif
`,eM={name:"pbrScene",bindingLayout:[{name:"pbrScene",group:1},{name:"pbr_transmissionFramebufferSampler",group:1}],source:QT,vs:sd,fs:sd,getUniforms:t=>t,uniformTypes:{exposure:"f32",toneMapMode:"i32",environmentIntensity:"f32",environmentRotation:"f32",environmentMipCount:"f32",outputEncoding:"i32",framebufferSize:"vec2<f32>",viewMatrix:"mat4x4<f32>",projectionMatrix:"mat4x4<f32>"},defaultUniforms:{exposure:1,toneMapMode:ZT.KHRONOS_PBR_NEUTRAL,environmentIntensity:1,environmentRotation:Math.PI*.5,environmentMipCount:1,outputEncoding:1,framebufferSize:[1,1],viewMatrix:id,projectionMatrix:id}},Eu={props:{},uniforms:{},defaultUniforms:{unlit:!1,baseColorMapEnabled:!1,baseColorFactor:[1,1,1,1],normalMapEnabled:!1,normalScale:1,emissiveMapEnabled:!1,lightmapMapEnabled:!1,emissiveFactor:[0,0,0],metallicRoughnessValues:[1,1],metallicRoughnessMapEnabled:!1,occlusionMapEnabled:!1,occlusionStrength:1,alphaCutoffEnabled:!1,alphaCutoff:.5,IBLenabled:!1,scaleIBLAmbient:[1,1],scaleDiffBaseMR:[0,0,0,0],scaleFGDSpec:[0,0,0,0],specularColorFactor:[1,1,1],specularIntensityFactor:1,specularColorMapEnabled:!1,specularIntensityMapEnabled:!1,ior:1.5,transmissionFactor:0,transmissionMapEnabled:!1,thicknessFactor:0,attenuationDistance:1e9,attenuationColor:[1,1,1],clearcoatFactor:0,clearcoatRoughnessFactor:0,clearcoatMapEnabled:!1,clearcoatRoughnessMapEnabled:!1,sheenColorFactor:[0,0,0],sheenRoughnessFactor:0,sheenColorMapEnabled:!1,sheenRoughnessMapEnabled:!1,iridescenceFactor:0,iridescenceIor:1.3,iridescenceThicknessRange:[100,400],iridescenceMapEnabled:!1,anisotropyStrength:0,anisotropyRotation:0,anisotropyDirection:[1,0],anisotropyMapEnabled:!1,emissiveStrength:1,lightmapIntensity:1,scatterStrengthFactor:0,dispersion:0,baseColorUVSet:0,baseColorUVTransform:[1,0,0,0,1,0,0,0,1],metallicRoughnessUVSet:0,metallicRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],normalUVSet:0,normalUVTransform:[1,0,0,0,1,0,0,0,1],occlusionUVSet:0,occlusionUVTransform:[1,0,0,0,1,0,0,0,1],emissiveUVSet:0,lightmapUVSet:0,emissiveUVTransform:[1,0,0,0,1,0,0,0,1],lightmapUVTransform:[1,0,0,0,1,0,0,0,1],specularColorUVSet:0,specularColorUVTransform:[1,0,0,0,1,0,0,0,1],specularIntensityUVSet:0,specularIntensityUVTransform:[1,0,0,0,1,0,0,0,1],transmissionUVSet:0,transmissionUVTransform:[1,0,0,0,1,0,0,0,1],thicknessUVSet:0,thicknessUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatUVSet:0,clearcoatUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatRoughnessUVSet:0,clearcoatRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatNormalUVSet:0,clearcoatNormalUVTransform:[1,0,0,0,1,0,0,0,1],sheenColorUVSet:0,sheenColorUVTransform:[1,0,0,0,1,0,0,0,1],sheenRoughnessUVSet:0,sheenRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],iridescenceUVSet:0,iridescenceUVTransform:[1,0,0,0,1,0,0,0,1],iridescenceThicknessUVSet:0,iridescenceThicknessUVTransform:[1,0,0,0,1,0,0,0,1],anisotropyUVSet:0,anisotropyUVTransform:[1,0,0,0,1,0,0,0,1],bumpFactor:1,bumpMapEnabled:!1,diffuseTransmissionFactor:0,diffuseTransmissionMapEnabled:!1,diffuseTransmissionColorFactor:[1,1,1],diffuseTransmissionColorMapEnabled:!1,multiscatterColorFactor:[0,0,0],multiscatterColorMapEnabled:!1,scatterAnisotropy:0,bumpUVSet:0,bumpUVTransform:[1,0,0,0,1,0,0,0,1],diffuseTransmissionUVSet:0,diffuseTransmissionUVTransform:[1,0,0,0,1,0,0,0,1],diffuseTransmissionColorUVSet:0,diffuseTransmissionColorUVTransform:[1,0,0,0,1,0,0,0,1],multiscatterColorUVSet:0,multiscatterColorUVTransform:[1,0,0,0,1,0,0,0,1]},name:"pbrMaterial",firstBindingSlot:0,bindingLayout:[{name:"pbrMaterial",group:3},{name:"pbr_baseColorSampler",group:3},{name:"pbr_normalSampler",group:3},{name:"pbr_emissiveSampler",group:3},{name:"pbr_lightmapSampler",group:3},{name:"pbr_metallicRoughnessSampler",group:3},{name:"pbr_occlusionSampler",group:3},{name:"pbr_specularColorSampler",group:3},{name:"pbr_specularIntensitySampler",group:3},{name:"pbr_transmissionSampler",group:3},{name:"pbr_thicknessSampler",group:3},{name:"pbr_clearcoatSampler",group:3},{name:"pbr_clearcoatRoughnessSampler",group:3},{name:"pbr_clearcoatNormalSampler",group:3},{name:"pbr_sheenColorSampler",group:3},{name:"pbr_sheenRoughnessSampler",group:3},{name:"pbr_iridescenceSampler",group:3},{name:"pbr_iridescenceThicknessSampler",group:3},{name:"pbr_anisotropySampler",group:3},{name:"pbr_bumpSampler",group:3},{name:"pbr_diffuseTransmissionSampler",group:3},{name:"pbr_diffuseTransmissionColorSampler",group:3},{name:"pbr_multiscatterColorSampler",group:3}],dependencies:[Lg,WT,$T,JT,eM],source:XT,vs:KT,fs:qT,defines:{LIGHTING_FRAGMENT:!0,HAS_NORMALMAP:!1,HAS_EMISSIVEMAP:!1,HAS_LIGHTMAP:!1,HAS_OCCLUSIONMAP:!1,HAS_BASECOLORMAP:!1,HAS_METALROUGHNESSMAP:!1,HAS_SPECULARCOLORMAP:!1,HAS_SPECULARINTENSITYMAP:!1,HAS_TRANSMISSIONMAP:!1,HAS_THICKNESSMAP:!1,HAS_CLEARCOATMAP:!1,HAS_CLEARCOATROUGHNESSMAP:!1,HAS_CLEARCOATNORMALMAP:!1,HAS_SHEENCOLORMAP:!1,HAS_SHEENROUGHNESSMAP:!1,HAS_IRIDESCENCEMAP:!1,HAS_IRIDESCENCETHICKNESSMAP:!1,HAS_ANISOTROPYMAP:!1,HAS_BUMPMAP:!1,HAS_DIFFUSETRANSMISSIONMAP:!1,HAS_DIFFUSETRANSMISSIONCOLORMAP:!1,HAS_MULTISCATTERCOLORMAP:!1,USE_MATERIAL_EXTENSIONS:!1,ALPHA_CUTOFF:!1,USE_IBL:!1,PBR_DEBUG:!1},getUniforms:t=>t,uniformTypes:{unlit:"i32",baseColorMapEnabled:"i32",baseColorFactor:"vec4<f32>",normalMapEnabled:"i32",normalScale:"f32",emissiveMapEnabled:"i32",emissiveFactor:"vec3<f32>",metallicRoughnessValues:"vec2<f32>",metallicRoughnessMapEnabled:"i32",occlusionMapEnabled:"i32",occlusionStrength:"f32",alphaCutoffEnabled:"i32",alphaCutoff:"f32",specularColorFactor:"vec3<f32>",specularIntensityFactor:"f32",specularColorMapEnabled:"i32",specularIntensityMapEnabled:"i32",ior:"f32",transmissionFactor:"f32",transmissionMapEnabled:"i32",thicknessFactor:"f32",attenuationDistance:"f32",attenuationColor:"vec3<f32>",clearcoatFactor:"f32",clearcoatRoughnessFactor:"f32",clearcoatMapEnabled:"i32",clearcoatRoughnessMapEnabled:"i32",sheenColorFactor:"vec3<f32>",sheenRoughnessFactor:"f32",sheenColorMapEnabled:"i32",sheenRoughnessMapEnabled:"i32",iridescenceFactor:"f32",iridescenceIor:"f32",iridescenceThicknessRange:"vec2<f32>",iridescenceMapEnabled:"i32",anisotropyStrength:"f32",anisotropyRotation:"f32",anisotropyDirection:"vec2<f32>",anisotropyMapEnabled:"i32",emissiveStrength:"f32",dispersion:"f32",IBLenabled:"i32",scaleIBLAmbient:"vec2<f32>",scaleDiffBaseMR:"vec4<f32>",scaleFGDSpec:"vec4<f32>",baseColorUVSet:"i32",baseColorUVTransform:"mat3x3<f32>",metallicRoughnessUVSet:"i32",metallicRoughnessUVTransform:"mat3x3<f32>",normalUVSet:"i32",normalUVTransform:"mat3x3<f32>",occlusionUVSet:"i32",occlusionUVTransform:"mat3x3<f32>",emissiveUVSet:"i32",emissiveUVTransform:"mat3x3<f32>",specularColorUVSet:"i32",specularColorUVTransform:"mat3x3<f32>",specularIntensityUVSet:"i32",specularIntensityUVTransform:"mat3x3<f32>",transmissionUVSet:"i32",transmissionUVTransform:"mat3x3<f32>",thicknessUVSet:"i32",thicknessUVTransform:"mat3x3<f32>",clearcoatUVSet:"i32",clearcoatUVTransform:"mat3x3<f32>",clearcoatRoughnessUVSet:"i32",clearcoatRoughnessUVTransform:"mat3x3<f32>",clearcoatNormalUVSet:"i32",clearcoatNormalUVTransform:"mat3x3<f32>",sheenColorUVSet:"i32",sheenColorUVTransform:"mat3x3<f32>",sheenRoughnessUVSet:"i32",sheenRoughnessUVTransform:"mat3x3<f32>",iridescenceUVSet:"i32",iridescenceUVTransform:"mat3x3<f32>",iridescenceThicknessUVSet:"i32",iridescenceThicknessUVTransform:"mat3x3<f32>",anisotropyUVSet:"i32",anisotropyUVTransform:"mat3x3<f32>",bumpFactor:"f32",bumpMapEnabled:"i32",diffuseTransmissionFactor:"f32",diffuseTransmissionMapEnabled:"i32",diffuseTransmissionColorFactor:"vec3<f32>",diffuseTransmissionColorMapEnabled:"i32",multiscatterColorFactor:"vec3<f32>",multiscatterColorMapEnabled:"i32",scatterAnisotropy:"f32",bumpUVSet:"i32",bumpUVTransform:"mat3x3<f32>",diffuseTransmissionUVSet:"i32",diffuseTransmissionUVTransform:"mat3x3<f32>",diffuseTransmissionColorUVSet:"i32",diffuseTransmissionColorUVTransform:"mat3x3<f32>",multiscatterColorUVSet:"i32",multiscatterColorUVTransform:"mat3x3<f32>",lightmapMapEnabled:"i32",lightmapIntensity:"f32",lightmapUVSet:"i32",lightmapUVTransform:"mat3x3<f32>",scatterStrengthFactor:"f32"}};class tM{device;buffer;byteOffset=0;constructor(e){this.device=e}prepare(e){if(!this.buffer||this.buffer.byteLength<e){const n=Math.max(1024,(this.buffer?.byteLength??0)*2,e),r=this.device.createBuffer({id:"batch-uniforms",byteLength:n,usage:se.UNIFORM|se.COPY_DST});this.buffer?.destroy(),this.buffer=r}this.byteOffset=0}getAlignedByteLength(e){const n=this.device.limits.minUniformBufferOffsetAlignment||1;return Math.ceil(e/n)*n}write(e){j(this.buffer&&this.byteOffset+e.byteLength<=this.buffer.byteLength);const n={buffer:this.buffer,offset:this.byteOffset,size:e.byteLength};return this.buffer.write(e,n.offset),this.byteOffset+=this.getAlignedByteLength(e.byteLength),n}destroy(){this.buffer?.destroy(),this.buffer=void 0,this.byteOffset=0}}function nM(t,e){const n={},r="Values";if(t.attributes.length===0&&!t.varyings?.length)return{"No attributes or varyings":{[r]:"N/A"}};for(const i of t.attributes)if(i){const s=`${i.location} ${i.name}: ${i.type}`;n[`in ${s}`]={[r]:i.stepMode||"vertex"}}for(const i of t.varyings||[]){const s=`${i.location} ${i.name}`;n[`out ${s}`]={[r]:JSON.stringify(i)}}return n}const od="__debugFramebufferState",uc=8;function rM(t,e,n){if(t.device.type!=="webgl")return;const r=oM(t.device);if(!r.flushing){if(cM(t)){iM(t,n,r);return}e&&aM(e)&&e.handle!==null&&(r.queuedFramebuffers.includes(e)||r.queuedFramebuffers.push(e))}}function iM(t,e,n){if(n.queuedFramebuffers.length===0)return;const r=t.device,{gl:i}=r,s=i.getParameter(36010),o=i.getParameter(36006),[a,c]=t.device.getDefaultCanvasContext().getDrawingBufferSize();let l=ad(e.top,uc);const u=ad(e.left,uc);n.flushing=!0;try{for(const f of n.queuedFramebuffers){const[h,d,p,m,g]=sM({framebuffer:f,targetWidth:a,targetHeight:c,topPx:l,leftPx:u,minimap:e.minimap});i.bindFramebuffer(36008,f.handle),i.bindFramebuffer(36009,null),i.blitFramebuffer(0,0,f.width,f.height,h,d,p,m,16384,9728),l+=g+uc}}finally{i.bindFramebuffer(36008,s),i.bindFramebuffer(36009,o),n.flushing=!1}}function sM(t){const{framebuffer:e,targetWidth:n,targetHeight:r,topPx:i,leftPx:s}=t,o=Math.max(Math.floor(n/4),1),a=Math.max(Math.floor(r/4),1),c=Math.min(o/e.width,a/e.height),l=Math.max(Math.floor(e.width*c),1),u=Math.max(Math.floor(e.height*c),1),f=s,h=Math.max(r-i-u,0),d=f+l,p=h+u;return[f,h,d,p,u]}function oM(t){return t.userData[od]||={flushing:!1,queuedFramebuffers:[]},t.userData[od]}function aM(t){return"colorAttachments"in t}function cM(t){const e=t.props.framebuffer;return!e||e.handle===null}function ad(t,e){if(!t)return e;const n=Number.parseInt(t,10);return Number.isFinite(n)?n:e}function Ni(t,e,n){if(t===e)return!0;if(!n||!t||!e)return!1;if(Array.isArray(t)){if(!Array.isArray(e)||t.length!==e.length)return!1;for(let r=0;r<t.length;r++)if(!Ni(t[r],e[r],n-1))return!1;return!0}if(Array.isArray(e))return!1;if(typeof t=="object"&&typeof e=="object"){const r=t,i=e,s=Object.keys(t),o=Object.keys(e);if(s.length!==o.length)return!1;for(const a of s)if(!e.hasOwnProperty(a)||!Ni(r[a],i[a],n-1))return!1;return!0}return!1}class lM{bufferLayouts;constructor(e){this.bufferLayouts=e}getBufferLayout(e){return this.bufferLayouts.find(n=>n.name===e)||null}getAttributeNamesForBuffer(e){return nl(e)}mergeBufferLayouts(e,n){const r=[...e];for(const i of n){const s=r.findIndex(o=>o.name===i.name);s<0?r.push(i):r[s]=i}return r}}function cd(t,e){const n=Vw(t),r=e.slice();return r.sort((i,s)=>{const o=Nh(nl(i).map(c=>n[c])),a=Nh(nl(s).map(c=>n[c]));return o-a}),r}function ld(t,e){if(!t||!e.some(r=>r.bindingLayout?.length))return t;const n={...t,bindings:t.bindings.map(r=>({...r}))};"attributes"in(t||{})&&(n.attributes=t?.attributes||[]);for(const r of e)for(const i of r.bindingLayout||[])for(const s of dM(i.name)){const o=n.bindings.find(a=>a.name===s);o?.group===0&&(o.group=i.group),o&&i.visibility!==void 0&&(o.visibility=i.visibility),o?.type==="texture"&&i.sampleType!==void 0&&(o.sampleType=i.sampleType)}return n}function uM(t,e,n=[]){return t?e?{...t,attributes:t.attributes.length?gM(t.attributes,e.attributes.filter(r=>n.includes(r.name))):e.attributes,bindings:mM(t.bindings,e.bindings)}:t:e}function Iu(t){return!!(t.uniformTypes&&!pM(t.uniformTypes))}function fM(t){const e=[];for(const n of t){const r=gu(n),i=new Set([n.vs,n.fs].flatMap(o=>o?bu(o).filter(a=>a.isStd140).map(a=>a.blockName):[])),s=i.has(r)?r:i.size===1?i.values().next().value:void 0;Iu(n)&&s&&e.push({name:s,uniformTypes:n.uniformTypes})}return e}function hM(t,e){const n=[],r=new Set;for(const i of[...t||[],...e||[]])r.has(i.name)||(r.add(i.name),n.push(i));return n}function dM(t){const e=new Set([t,`${t}Uniforms`]);return t.endsWith("Uniforms")||e.add(`${t}Sampler`),[...e]}function pM(t){for(const e in t)return!1;return!0}function mM(t,e){const n=t.map(s=>({...s})),r=new Set(t.map(s=>s.name)),i=new Set(t.map(s=>`${s.group}:${s.location}`));for(const s of e){const o=`${s.group}:${s.location}`;!r.has(s.name)&&!i.has(o)&&n.push({...s})}return n}function gM(t,e){const n=t.map(s=>({...s})),r=new Map(t.map(s=>[s.name,s])),i=new Map(t.map(s=>[s.location,s]));for(const s of e){const o=r.get(s.name);if(o){if(o.type!==s.type||o.location!==s.location)throw new Error(`Shader attribute "${s.name}" conflicts with its inferred type or location`);continue}const a=i.get(s.location);if(a)throw new Error(`Shader attributes "${a.name}" and "${s.name}" both use location ${s.location}`);n.push({...s})}return n}function bM(t){return{type:t.type,shaderLanguage:t.info.shadingLanguage,shaderLanguageVersion:t.info.shadingLanguageVersion,gpu:t.info.gpu,limits:t.limits,features:t.features}}function ud(t,e,n){for(const[r,i]of Object.entries(e)){if(!i)continue;if(!i.format)throw new Error(`${t} GPUVector "${r}" requires a format`);const s=n.find(f=>f.name===r);if(!s)throw new Error(`${t} GPUVector "${r}" requires a Model buffer layout`);const o=s.attributes??[];if(o.length>1)throw new Error(`${t} GPUVector "${r}" does not support interleaved layouts`);const a=o[0],c=s.format??a?.format,l=Ng(t,r,i.format),u=s.byteStride??l.byteLength;if(c!==i.format||u!==i.byteStride||i.rowByteLength!==l.byteLength)throw new Error(`${t} GPUVector "${r}" must match its Model buffer layout`)}}function fd(t,e){const n=Object.entries(e).filter(o=>o[1]!==void 0);if(n.length===0)return[];const[r,i]=n[0];for(const[o,a]of n){if(!a.format)throw new Error(`${t} GPUVector "${o}" requires a format`);if(Ng(t,o,a.format),a.length!==i.length)throw new Error(`${t} GPUVector "${o}" rows must match "${r}" rows`);if(a.data.length!==i.data.length)throw new Error(`${t} GPUVector chunk counts must align`)}let s=0;return i.data.map((o,a)=>{const c={};for(const[u,f]of n){const h=f.data[a];if(!h||h.length!==o.length)throw new Error(`${t} GPUVector chunk ${a} row counts must align`);if(h.format!==f.format||h.byteStride!==f.byteStride||h.rowByteLength!==f.rowByteLength)throw new Error(`${t} GPUVector "${u}" chunk layout must be stable`);c[u]=h}const l={batchIndex:a,rowIndexOffset:s,rowCount:o.length,data:c};return s+=o.length,l})}function Ng(t,e,n){if(n.includes("<"))throw new Error(`${t} GPUVector "${e}" requires a fixed-width scalar format`);return Ft.getVertexFormatInfo(n)}function Ei(t){let e;for(const n of Object.values(t)){if(!n||"isConstant"in n)continue;let r=0;for(const i of n.data)r+=i.length;if(j(r===n.length),e){j(n.length===e.length&&n.data.length===e.data.length);for(let i=0;i<n.data.length;i++)j(n.data[i].length===e.data[i].length)}else e=n}}function yM(t,e,n,r,i,s){const o=e.inputs,a=n.inputs,c=e.sourceLayouts,l=n.sourceLayouts,u=e.layouts,f=n.layouts,h=n.stepMode,d=e.batchCount,p=n.batchCount,m=Array.from({length:d},(S,I)=>e.getBatch(I)),g=Array.from({length:p},(S,I)=>n.getBatch(I)),v=hd(m),y=hd(g),b=t.vertexCount,_=t.instanceCount;let x=!0;try{const S=t.isInstanced&&n.vertexCount===void 0,I=S?d*p:Math.max(d,p);if(d===0||p===0)return!0;for(let L=0;L<I;L++){const N=S?Math.floor(L/p):Math.min(L,d-1),P=S?L%p:Math.min(L,p-1);e.setInputs(m[N],u,"vertex"),n.setInputs(g[P],f,h),r();const U=e.rowCount!==void 0?v[N]:n.vertexCount!==void 0?y[P]:0;s==="vertex"&&t.setVertexCount(Math.max(0,Math.min(e.rowCount??n.vertexCount??b,b-U))),s==="instance"&&n.instanceCount!==void 0&&t.setInstanceCount(Math.max(0,Math.min(n.instanceCount,_-y[P]))),!(!t.indexBuffer&&t.vertexCount===0||t.isInstanced&&t.instanceCount===0)&&(x=i()&&x)}}finally{e.setInputs(o,c,"vertex"),n.setInputs(a,l,h),r(),t.setVertexCount(b),t.setInstanceCount(_)}return x}function hd(t){let e=0;return t.map(n=>{const r=e;for(const i of Object.values(n))if(i&&"data"in i){e+=i.length;break}return r})}class dd{device;id;inputs={};sourceLayouts;stepMode="vertex";claimedNames=new Set;layouts=[];buffers={};byteOffsets={};constants={};rowCount;vertexCount;instanceCount;constantBuffers={};constructor(e,n){this.device=e,this.id=n}setInputs(e,n,r,i=!0){if(i)Ei(e);else for(const l of Object.values(e))l&&!Xe(l)&&j(l.data.length===1);this.claimedNames.clear(),this.inputs=e,this.sourceLayouts=n,this.stepMode=r,this.rowCount=void 0,this.vertexCount=void 0,this.instanceCount=void 0;const s=n??Object.entries(e).flatMap(([l,u])=>u&&!Xe(u)&&u.bufferLayout?[{...u.bufferLayout,name:l}]:[]),o=Object.entries(e).flatMap(([l,u])=>{if(!u||s.some(d=>d.name===l||d.attributes?.some(p=>p.attribute===l)))return[];j(u.format);const f=u.format,h=Xe(u)?0:u.byteStride;return[{name:l,stepMode:r,byteStride:h,attributes:[{attribute:l,format:f,byteOffset:0}]}]}),a=[...s,..._M(e,o)];for(const[l,u]of Object.entries(e))if(u){if(!Xe(u)&&!Array.isArray(u.data))throw new TypeError(`Expected a GPU vector or constant for ${l}`);!Xe(u)&&i&&((a.find(d=>d.name===l||d.attributes?.some(p=>p.attribute===l))?.stepMode??r)==="instance"?(j(this.instanceCount===void 0||this.instanceCount===u.length),this.instanceCount=u.length):(j(this.vertexCount===void 0||this.vertexCount===u.length),this.vertexCount=u.length),this.rowCount=r==="instance"?this.instanceCount:this.vertexCount),this.claimedNames.add(l)}this.layouts=a.flatMap(l=>{const u=e[l.name],f=l.attributes??(l.format?[{attribute:l.name,format:l.format,byteOffset:0}]:[]),h=f.filter(p=>Xe(e[p.attribute])),d={...l,stepMode:l.stepMode??r};return this.device.type!=="webgpu"||u&&!Xe(u)&&u.bufferLayout||!h.length||h.length===f.length?[{...d,byteStride:h.length===f.length&&h.length?0:d.byteStride}]:[{...d,attributes:f.filter(p=>!Xe(e[p.attribute]))},{...d,name:`${l.name}-constants`,byteStride:0,attributes:h}]}),this.buffers={},this.byteOffsets={},this.constants={};const c=new Set;for(const l of this.layouts){this.claimedNames.add(l.name);const u=l.attributes??(l.format?[{attribute:l.name,format:l.format,byteOffset:0}]:[]);for(const d of u)this.claimedNames.add(d.attribute);const f=e[l.name];if(f&&!Xe(f)){const d=f.bufferLayout||!f.format?0:(u.find(p=>p.attribute===l.name)??u[0])?.byteOffset??0;this.bindVector(l.name,f,d)}let h=0;for(const d of u){const p=e[d.attribute]??(d.attribute===l.name?e[l.name]:void 0);p&&(j(p.format===void 0||p.format===d.format),Xe(p)?(this.constants[d.attribute]=vM(p),h=Math.max(h,(d.byteOffset??0)+p.byteLength)):this.buffers[l.name]||this.bindVector(l.name,p,d.byteOffset??0))}if(this.device.type==="webgpu"&&h&&!this.buffers[l.name]){const d=new Uint8Array(Math.ceil(h/4)*4);for(const m of u){const g=e[m.attribute];Xe(g)&&d.set(new Uint8Array(g.value.buffer,g.value.byteOffset,g.byteLength),m.byteOffset??0)}let p=this.constantBuffers[l.name];(!p||p.byteLength<d.byteLength)&&(p?.destroy(),p=this.device.createBuffer({id:`${this.id}-${l.name}-constant`,byteLength:d.byteLength,usage:se.VERTEX|se.COPY_DST|se.COPY_SRC}),this.constantBuffers[l.name]=p),p.write(d),this.buffers[l.name]=p,c.add(l.name)}}for(const[l,u]of Object.entries(this.constantBuffers))c.has(l)||(u.destroy(),delete this.constantBuffers[l])}get batchCount(){const e=Object.values(this.inputs).find(n=>n&&!Xe(n));return e&&!Xe(e)?e.data.length:1}getBatch(e){return Object.fromEntries(Object.entries(this.inputs).map(([n,r])=>{if(!r||Xe(r))return[n,r];const i=r.data[e];return[n,{...r,length:i?.length??0,data:i?[i]:[]}]}))}destroy(){for(const e of Object.values(this.constantBuffers))e.destroy();this.constantBuffers={}}bindVector(e,n,r){const i=n.data[0];if(!i)return;const s=i.byteOffset-r;j(s>=0),this.buffers[e]=i.buffer,this.byteOffsets[e]=s}}function Xe(t){return!!(t&&"isConstant"in t&&t.isConstant)}function vM(t){const e=Ft.getVertexFormatInfo(t.format);if(t.format==="unorm10-10-10-2"){const r=t.value[0];return new Float32Array([(r&1023)/1023,(r>>>10&1023)/1023,(r>>>20&1023)/1023,(r>>>30)/3])}const n=Array.from(t.value);if(t.format==="unorm8x4-bgra"&&([n[0],n[2]]=[n[2],n[0]]),e.normalized){const r=t.value.BYTES_PER_ELEMENT*8,i=2**r-1;return new Float32Array(n.map(s=>e.signed?(s+2**(r-1))/i*2-1:s/i))}return e.integer?e.signed?new Int32Array(n):new Uint32Array(n):new Float32Array(n)}function _M(t,e){const n=[];let r,i=0;const s=[...e].sort((o,a)=>{const c=t[o.name],l=t[a.name];return(c&&!Xe(c)?c.data[0]?.byteOffset??0:0)-(l&&!Xe(l)?l.data[0]?.byteOffset??0:0)});for(const o of s){const a=t[o.name],c=o.attributes[0];if(Xe(a)){r||(r={...o,attributes:[]},n.push(r));const u=Math.min(4,a.byteLength);i=Math.ceil(i/u)*u,r.attributes.push({...c,byteOffset:i}),i+=a.byteLength;continue}const l=n.find(u=>{const f=t[u.name];if(!f||Xe(f)||!f.data.length||!a.data.length)return!1;const h=a.data[0].byteOffset-f.data[0].byteOffset;return u.stepMode===o.stepMode&&u.byteStride===o.byteStride&&h>=0&&h+a.rowByteLength<=a.byteStride&&a.data.every((d,p)=>{const m=f.data[p];return d.buffer===m.buffer&&d.byteStride===m.byteStride&&d.byteOffset-m.byteOffset===h})});if(l){const u=t[l.name];l.attributes.push({...c,byteOffset:a.data[0].byteOffset-u.data[0].byteOffset})}else n.push({...o,attributes:[...o.attributes]})}return n}function xM(t){return(Array.isArray(t)?t.length===0||typeof t[0]=="number":ArrayBuffer.isView(t)&&!(t instanceof DataView))||typeof t=="number"||typeof t=="boolean"}function wM(t,e={}){const n={bindings:{},uniforms:{}};return Object.keys(t).forEach(r=>{const i=t[r];Object.prototype.hasOwnProperty.call(e,r)||xM(i)?n.uniforms[r]=i:n.bindings[r]=i}),n}class Cu{options={disableWarnings:!1};modules;moduleUniforms;moduleBindings;directBindings={};constructor(e,n){Object.assign(this.options,n);const r=kr(Object.values(e).filter(SM));for(const i of r)e[i.name]=i;B.log(1,"Creating ShaderInputs with modules",Object.keys(e))(),this.modules=e,this.moduleUniforms={},this.moduleBindings={};for(const[i,s]of Object.entries(e))s&&(this._addModule(s),s.name&&i!==s.name&&!this.options.disableWarnings&&B.warn(`Module name: ${i} vs ${s.name}`)())}destroy(){}setProps(e){e.bindings&&Object.assign(this.directBindings,e.bindings);for(const n of Object.keys(e)){if(n==="bindings")continue;const r=n,i=e[r]||{},s=this.modules[r];if(!s)this.options.disableWarnings||B.warn(`Module ${n} not found`)();else{const o=this.moduleUniforms[r],a=this.moduleBindings[r],c=s.getUniforms?.(i,o)||i,{uniforms:l,bindings:u}=wM(c,s.uniformTypes);this.moduleUniforms[r]=pd(o,l,s.uniformTypes),this.moduleBindings[r]={...a,...u}}}}getModules(){return Object.values(this.modules)}addModules(e){const n=kr(e);for(const r of n){const i=r.name;this.modules[i]||(this.modules[i]=r,this._addModule(r))}}getUniformValues(){return this.moduleUniforms}getBindingValues(){const e={};for(const n of Object.values(this.moduleBindings))Object.assign(e,n);return Object.assign(e,this.directBindings),e}getModuleBindingValues(e){const n=this.moduleBindings[e];return n?{...n}:{}}getDebugTable(){const e={};for(const[n,r]of Object.entries(this.moduleUniforms))for(const[i,s]of Object.entries(r))e[`${n}.${i}`]={type:this.modules[n].uniformTypes?.[i],value:String(s)};return e}_addModule(e){const n=e.name;this.moduleUniforms[n]=pd({},e.defaultUniforms||{},e.uniformTypes),this.moduleBindings[n]={}}}function pd(t={},e={},n={}){const r={...t};for(const[i,s]of Object.entries(e))s!==void 0&&(r[i]=fl(t[i],s,n[i]));return r}function fl(t,e,n){if(!n||typeof n=="string")return Pi(e);if(Array.isArray(n)){if(hl(e)||!Array.isArray(e))return Pi(e);const o=Array.isArray(t)&&!hl(t)?[...t]:[],a=o.slice();for(let c=0;c<e.length;c++){const l=e[c];l!==void 0&&(a[c]=fl(o[c],l,n[0]))}return a}if(!dl(e))return Pi(e);const r=n,i=dl(t)?t:{},s={...i};for(const[o,a]of Object.entries(e))a!==void 0&&(s[o]=fl(i[o],a,r[o]));return s}function Pi(t){return ArrayBuffer.isView(t)?Array.prototype.slice.call(t):Array.isArray(t)?hl(t)?t.slice():t.map(n=>n===void 0?void 0:Pi(n)):dl(t)?Object.fromEntries(Object.entries(t).map(([e,n])=>[e,n===void 0?void 0:Pi(n)])):t}function hl(t){return ArrayBuffer.isView(t)||Array.isArray(t)&&(t.length===0||typeof t[0]=="number")}function dl(t){return!!t&&typeof t=="object"&&!Array.isArray(t)&&!ArrayBuffer.isView(t)}function SM(t){return!!t?.dependencies}const AM=se.DEBUG_DATA_MAX_LENGTH;class bt{device;id;ready;usage;props;isReady=!0;destroyed=!1;generation=0;updateTimestamp;debugData=new ArrayBuffer(0);_debugDataEnabled;_maxDebugDataByteLength;_ownsBuffer;_buffer;get buffer(){return this._buffer}get byteLength(){return this._buffer.byteLength}get[Symbol.toStringTag](){return"DynamicBuffer"}toString(){return`DynamicBuffer:"${this.id}":${this.byteLength}B`}toJSON(){return this.toString()}constructor(e,n){const{debugData:r=!1,buffer:i,ownsBuffer:s=!0,...o}=n;if(i&&i.device!==e)throw new Error("DynamicBuffer adopted buffers must belong to the supplied device");if(i&&(o.byteLength!==void 0||o.data!==void 0))throw new Error("DynamicBuffer cannot combine an adopted buffer with byteLength or data");const a=n.id||i?.id||er("dynamic-buffer"),c={...o,id:a,usage:o.usage??i?.usage,indexType:o.indexType??i?.indexType};(c.usage||0)&se.INDEX&&!c.indexType&&(o.data instanceof Uint32Array?c.indexType="uint32":o.data instanceof Uint16Array?c.indexType="uint16":o.data instanceof Uint8Array&&(c.indexType="uint8")),delete c.data,delete c.byteOffset,this.device=e,this.id=a,this.props=c,this.usage=c.usage||0,this._debugDataEnabled=!!r,this._maxDebugDataByteLength=typeof r=="object"&&r.maxByteLength!==void 0?r.maxByteLength:AM,this._ownsBuffer=s,this._buffer=i??this.device.createBuffer({...o,id:a}),this.ready=Promise.resolve(this._buffer),this.updateTimestamp=this._buffer.updateTimestamp,this._resetDebugData(this._buffer.byteLength),o.data&&this._writeDebugData(o.data,o.byteOffset||0)}write(e,n=0){this._buffer.write(e,n),this._touch(),this._writeDebugData(e,n)}async mapAndWriteAsync(e,n=0,r=this.byteLength-n){let i=null;await this._buffer.mapAndWriteAsync(async(s,o)=>{await e(s,o),i=new Uint8Array(s.slice(0,r))},n,r),this._touch(),i&&this._writeDebugData(i,n)}async readAsync(e=0,n=this.byteLength-e){const r=await this._buffer.readAsync(e,n);return this._writeDebugData(r,e)&&this._touch(),r}async mapAndReadAsync(e,n=0,r=this.byteLength-n){let i=null;const s=await this._buffer.mapAndReadAsync(async(o,a)=>(i=new Uint8Array(o.slice(0)),await e(o,a)),n,r);return i&&this._writeDebugData(i,n)&&this._touch(),s}resize(e){const{byteLength:n,preserveData:r=!1}=e;if(n===this.byteLength)return!1;const i=Math.min(e.copyByteLength??Math.min(this.byteLength,n),this.byteLength,n),s=this._buffer,o=this.debugData.slice(0),{data:a,byteOffset:c,...l}=this.props,u=this.device.createBuffer({...l,byteLength:n});return r&&i>0&&this._copyBufferContents(s,u,i),this._buffer=u,this._resetDebugData(n),r&&o.byteLength>0&&this._writeDebugData(o,0),this._ownsBuffer&&s.destroy(),this._ownsBuffer=!0,this.generation++,this._touch(),!0}ensureSize(e,n){return e<=this.byteLength?!1:this.resize({byteLength:e,preserveData:n?.preserveData})}getBinding(e){return e?.offset===void 0&&e?.size===void 0?this._buffer:{buffer:this._buffer,offset:e?.offset,size:e?.size}}destroy(){this.destroyed||(this._ownsBuffer&&this._buffer.destroy(),this.destroyed=!0,this.debugData=new ArrayBuffer(0))}_copyBufferContents(e,n,r){const i=this.device.type==="webgpu"?Math.ceil(r/4)*4:r,s=this.device.createCommandEncoder();s.copyBufferToBuffer({sourceBuffer:e,destinationBuffer:n,size:i}),this.device.submit(s.finish())}_touch(){this.updateTimestamp=this.device.incrementTimestamp()}_resetDebugData(e){if(!this._debugDataEnabled){this.debugData=new ArrayBuffer(0);return}this.debugData=new ArrayBuffer(Math.min(e,this._maxDebugDataByteLength))}_writeDebugData(e,n){if(!this._debugDataEnabled||this.debugData.byteLength===0||n>=this.debugData.byteLength)return!1;const r=ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e),i=new Uint8Array(this.debugData),s=Math.min(r.byteLength,i.byteLength-n);return i.set(r.subarray(0,s),n),s>0}}function Hi(t){return t!==null&&typeof t=="object"&&"buffer"in t}function TM(t){return t instanceof bt?t:Hi(t)&&t.buffer instanceof bt?t.buffer:null}function MM(t){return t instanceof bt?t.buffer:t}function Pg(t){return{buffer:MM(t.buffer),offset:t.offset,size:t.size}}const Bg={"+X":0,"-X":1,"+Y":2,"-Y":3,"+Z":4,"-Z":5};function pi(t){return t?Array.isArray(t)?t[0]??null:t:null}function EM(t){const{dimension:e,data:n}=t;if(!n)return null;switch(e){case"1d":{const r=pi(n);if(!r)return null;const{width:i}=mi(r);return{width:i,height:1}}case"2d":{if(ArrayBuffer.isView(n))return null;const r=pi(n);return r?mi(r):null}case"3d":case"2d-array":{if(!Array.isArray(n)||n.length===0)return null;const r=pi(n[0]);return r?mi(r):null}case"cube":{const r=Object.keys(n)[0]??null;if(!r)return null;const i=n[r],s=pi(i);return s?mi(s):null}case"cube-array":{if(!Array.isArray(n)||n.length===0)return null;const r=n[0],i=Object.keys(r)[0]??null;if(!i)return null;const s=pi(r[i]);return s?mi(s):null}default:return null}}function mi(t){if(iu(t))return Jm(t);if(typeof t=="object"&&"width"in t&&"height"in t)return{width:t.width,height:t.height};throw new Error("Unsupported mip-level data")}function IM(t){return typeof t=="object"&&t!==null&&"data"in t&&"width"in t&&"height"in t}function CM(t){return ArrayBuffer.isView(t)}function Og(t){const{textureFormat:e,format:n}=t;if(e&&n&&e!==n)throw new Error(`Conflicting texture formats "${e}" and "${n}" provided for the same mip level`);return e??n}function Fg(t){const e=Bg[t];if(e===void 0)throw new Error(`Invalid cube face: ${t}`);return e}function LM(t,e){return 6*t+Fg(e)}function Dg(t){throw new Error("setTexture1DData not supported in WebGL.")}function RM(t){return Array.isArray(t)?t:[t]}function Jr(t,e,n,r){const i=RM(e),s=t,o=[];for(let a=0;a<i.length;a++){const c=i[a];if(iu(c))o.push({type:"external-image",image:c,z:s,mipLevel:a});else if(IM(c))o.push({type:"texture-data",data:c,textureFormat:Og(c),z:s,mipLevel:a});else if(CM(c)&&n)o.push({type:"texture-data",data:{data:c,width:Math.max(1,n.width>>a),height:Math.max(1,n.height>>a),...r?{format:r}:{}},textureFormat:r,z:s,mipLevel:a});else throw new Error("Unsupported 2D mip-level payload")}return o}function Ug(t){const e=[];for(let n=0;n<t.length;n++)e.push(...Jr(n,t[n]));return e}function kg(t){const e=[];for(let n=0;n<t.length;n++)e.push(...Jr(n,t[n]));return e}function Vg(t){const e=[];for(const[n,r]of Object.entries(t)){const i=Fg(n);e.push(...Jr(i,r))}return e}function jg(t){const e=[];return t.forEach((n,r)=>{for(const[i,s]of Object.entries(n)){const o=LM(r,i);e.push(...Jr(o,s))}}),e}class Lu{device;id;props;_texture=null;_sampler=null;_view=null;ready;isReady=!1;destroyed=!1;generation=0;updateTimestamp;resolveReady=()=>{};rejectReady=()=>{};get texture(){if(!this._texture)throw new Error("Texture not initialized yet");return this._texture}get sampler(){if(!this._sampler)throw new Error("Sampler not initialized yet");return this._sampler}get view(){if(!this._view)throw new Error("View not initialized yet");return this._view}get[Symbol.toStringTag](){return"DynamicTexture"}toString(){const e=this._texture?.width??this.props.width??"?",n=this._texture?.height??this.props.height??"?";return`DynamicTexture:"${this.id}":${e}x${n}px:(${this.isReady?"ready":"loading..."})`}resolveTextureBinding(e){return this.isReady?this.texture:null}constructor(e,n){this.device=e;const r=er("dynamic-texture"),i=n;this.props={...Lu.defaultProps,id:r,...n,data:null},this.id=this.props.id,this.ready=new Promise((s,o)=>{this.resolveReady=s,this.rejectReady=o}),this.updateTimestamp=this.device.incrementTimestamp(),this.initAsync(i)}async initAsync(e){try{const n=await this._loadAllData(e);this._checkNotDestroyed();const r=n.data?NM({...n,width:e.width,height:e.height,format:e.format}):[],i="format"in e&&e.format!==void 0,s="usage"in e&&e.usage!==void 0,a=(()=>{if(this.props.width&&this.props.height)return{width:this.props.width,height:this.props.height};const m=EM(n);return m||{width:this.props.width||1,height:this.props.height||1}})();if(!a||a.width<=0||a.height<=0)throw new Error(`${this} size could not be determined or was zero`);const c=PM(this.device,r,a,{format:i?e.format:void 0}),l=c.format??this.props.format,u={...this.props,...a,format:l,mipLevels:1,data:void 0};this.device.isTextureFormatCompressed(l)&&!s&&(u.usage=he.SAMPLE|he.COPY_DST);const f=this.props.mipmaps&&!c.hasExplicitMipChain&&!this.device.isTextureFormatCompressed(l);if(this.device.type==="webgpu"&&f){const m=this.props.dimension==="3d"?he.SAMPLE|he.STORAGE|he.COPY_DST|he.COPY_SRC:he.SAMPLE|he.RENDER|he.COPY_DST|he.COPY_SRC;u.usage|=m}const h=this.device.getMipLevelCount(u.width,u.height),d=c.hasExplicitMipChain?c.mipLevels:this.props.mipLevels==="auto"?h:Math.max(1,Math.min(h,this.props.mipLevels??1)),p={...u,mipLevels:d};this._texture=this.device.createTexture(p),this._sampler=this.texture.sampler,this._view=this.texture.view,this._touchGeneration(),c.subresources.length&&this._setTextureSubresources(c.subresources),this.props.mipmaps&&!c.hasExplicitMipChain&&!f&&B.warn(`${this} skipping auto-generated mipmaps for compressed texture format`)(),f&&this.generateMipmaps(),this.isReady=!0,this.resolveReady(this.texture),B.info(1,`${this} created`)()}catch(n){const r=n instanceof Error?n:new Error(String(n));this.rejectReady(r)}}destroy(){this._texture&&(this._texture.destroy(),this._texture=null,this._sampler=null,this._view=null),this.isReady=!1,this.destroyed=!0}generateMipmaps(){this.device.type==="webgl"?(this.texture.generateMipmapsWebGL(),this._touch()):this.device.type==="webgpu"?(this.device.generateMipmapsWebGPU(this.texture),this._touch()):B.warn(`${this} mipmaps not supported on ${this.device.type}`)}setSampler(e={}){this._checkReady();const n=e instanceof tr?e:this.device.createSampler(e);this.texture.setSampler(n),this._sampler=n,this._touchGeneration()}async readBuffer(e={}){this.isReady||await this.ready;const n=e.width??this.texture.width,r=e.height??this.texture.height,i=e.depthOrArrayLayers??this.texture.depth,s=this.texture.computeMemoryLayout({width:n,height:r,depthOrArrayLayers:i}),o=this.device.createBuffer({byteLength:s.byteLength,usage:se.COPY_DST|se.MAP_READ});this.texture.readBuffer({...e,width:n,height:r,depthOrArrayLayers:i},o);const a=this.device.createFence();return await a.signaled,a.destroy(),o}async readAsync(e={}){this.isReady||await this.ready;const n=e.width??this.texture.width,r=e.height??this.texture.height,i=e.depthOrArrayLayers??this.texture.depth,s=this.texture.computeMemoryLayout({width:n,height:r,depthOrArrayLayers:i}),o=await this.readBuffer(e),a=await o.readAsync(0,s.byteLength);return o.destroy(),a.buffer instanceof ArrayBuffer?a.buffer:a.slice().buffer}resize(e){if(this._checkReady(),e.width===this.texture.width&&e.height===this.texture.height)return!1;const n=this.texture;return this._texture=n.clone(e),this._sampler=this.texture.sampler,this._view=this.texture.view,n.destroy(),this._touchGeneration(),B.info(`${this} resized`),!0}getCubeFaceIndex(e){const n=Bg[e];if(n===void 0)throw new Error(`Invalid cube face: ${e}`);return n}getCubeArrayFaceIndex(e,n){return 6*e+this.getCubeFaceIndex(n)}setTexture1DData(e){if(this._checkReady(),this.texture.props.dimension!=="1d")throw new Error(`${this} is not 1d`);const n=Dg();this._setTextureSubresources(n)}setTexture2DData(e,n=0){if(this._checkReady(),this.texture.props.dimension!=="2d")throw new Error(`${this} is not 2d`);const r=Jr(n,e);this._setTextureSubresources(r)}setTexture3DData(e){if(this.texture.props.dimension!=="3d")throw new Error(`${this} is not 3d`);const n=Ug(e);this._setTextureSubresources(n)}setTextureArrayData(e){if(this.texture.props.dimension!=="2d-array")throw new Error(`${this} is not 2d-array`);const n=kg(e);this._setTextureSubresources(n)}setTextureCubeData(e){if(this.texture.props.dimension!=="cube")throw new Error(`${this} is not cube`);const n=Vg(e);this._setTextureSubresources(n)}setTextureCubeArrayData(e){if(this.texture.props.dimension!=="cube-array")throw new Error(`${this} is not cube-array`);const n=jg(e);this._setTextureSubresources(n)}_setTextureSubresources(e){for(const n of e){const{z:r,mipLevel:i}=n;switch(n.type){case"external-image":const{image:s,flipY:o}=n;this.texture.copyExternalImage({image:s,z:r,mipLevel:i,flipY:o});break;case"texture-data":const{data:a,textureFormat:c}=n;if(c&&c!==this.texture.format)throw new Error(`${this} mip level ${i} uses format "${c}" but texture format is "${this.texture.format}"`);this.texture.writeData(a.data,{x:0,y:0,z:r,width:a.width,height:a.height,depthOrArrayLayers:1,mipLevel:i});break;default:throw new Error("Unsupported 2D mip-level payload")}}e.length>0&&this._touch()}async _loadAllData(e){const n=await pl(e.data);return{dimension:e.dimension??"2d",data:n??null}}_checkNotDestroyed(){this.destroyed&&B.warn(`${this} already destroyed`)}_checkReady(){this.isReady||B.warn(`${this} Cannot perform this operation before ready`)}_touch(){this.updateTimestamp=this.device.incrementTimestamp()}_touchGeneration(){this.generation++,this._touch()}static defaultProps={...he.defaultProps,dimension:"2d",data:null,mipmaps:!1}}function NM(t){if(!t.data)return[];const e=t.width&&t.height?{width:t.width,height:t.height}:void 0,n="format"in t?t.format:void 0;switch(t.dimension){case"1d":return Dg();case"2d":return Jr(0,t.data,e,n);case"3d":return Ug(t.data);case"2d-array":return kg(t.data);case"cube":return Vg(t.data);case"cube-array":return jg(t.data);default:throw new Error(`Unhandled dimension ${t.dimension}`)}}function PM(t,e,n,r){if(e.length===0)return{subresources:e,mipLevels:1,format:r.format,hasExplicitMipChain:!1};const i=new Map;for(const u of e){const f=i.get(u.z)??[];f.push(u),i.set(u.z,f)}const s=e.some(u=>u.mipLevel>0);let o=r.format,a=Number.POSITIVE_INFINITY;const c=[];for(const[u,f]of i){const h=[...f].sort((y,b)=>y.mipLevel-b.mipLevel),d=h[0];if(!d||d.mipLevel!==0)throw new Error(`DynamicTexture: slice ${u} is missing mip level 0`);const p=gd(t,d);if(p.width!==n.width||p.height!==n.height)throw new Error(`DynamicTexture: slice ${u} base level dimensions ${p.width}x${p.height} do not match expected ${n.width}x${n.height}`);const m=md(d);if(m){if(o&&o!==m)throw new Error(`DynamicTexture: slice ${u} base level format "${m}" does not match texture format "${o}"`);o=m}const g=o&&t.isTextureFormatCompressed(o)?BM(t,p.width,p.height,o):t.getMipLevelCount(p.width,p.height);let v=0;for(let y=0;y<h.length;y++){const b=h[y];if(!b||b.mipLevel!==y||y>=g)break;const _=gd(t,b),x=Math.max(1,p.width>>y),S=Math.max(1,p.height>>y);if(_.width!==x||_.height!==S)break;const I=md(b);if(I&&(o||(o=I),I!==o))break;v++,c.push(b)}a=Math.min(a,v)}const l=Number.isFinite(a)?Math.max(1,a):1;return{subresources:c.filter(u=>u.mipLevel<l),mipLevels:l,format:o,hasExplicitMipChain:s}}function md(t){if(t.type==="texture-data")return t.textureFormat??Og(t.data)}function gd(t,e){switch(e.type){case"external-image":return t.getExternalImageSize(e.image);case"texture-data":return{width:e.data.width,height:e.data.height};default:throw new Error("Unsupported texture subresource")}}function BM(t,e,n,r){const{blockWidth:i=1,blockHeight:s=1}=t.getTextureFormatInfo(r);let o=1;for(let a=1;;a++){const c=Math.max(1,e>>a),l=Math.max(1,n>>a);if(c<i||l<s)break;o++}return o}async function pl(t){if(t=await t,Array.isArray(t))return await Promise.all(t.map(pl));if(t&&typeof t=="object"&&t.constructor===Object){const e=t,n=await Promise.all(Object.values(e).map(pl)),r=Object.keys(e),i={};for(let s=0;s<r.length;s++)i[r[s]]=n[s];return i}return t}function nr(t){return t!==null&&typeof t=="object"&&"resolveTextureBinding"in t&&typeof t.resolveTextureBinding=="function"}function OM(t){return t?.type==="texture"||t?.type==="external-texture"}function Gg(t,e,n){const r=eg(t,e,{ignoreWarnings:!0});return OM(r)?r:t.bindings.length===0&&n?.fallbackGroup!==void 0?{type:"texture",name:e,group:n.fallbackGroup,location:0}:null}const Wt=2,FM=1e4,fc="render pipeline initialization failed",DM=["stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8"];class Pr{static async createAsync(e,n){const r=!Ln.getAsyncCompilation(e),i=r?Ln.beginAsyncCompilation(e):Ln.getAsyncCompilation(e);let s;try{s=new this(e,n)}finally{r&&Ln.endAsyncCompilation(e,i)}try{return r?await Promise.all(i):await s._pipelineInitialization,s}catch(o){throw s.destroy(),o}}static defaultProps={...fn.defaultProps,inferDrawCount:"no",enforceMatchingVectorLengths:!0,geometry:null,attributeVectors:void 0,source:void 0,sourceLanguage:void 0,vs:null,fs:null,id:"unnamed",handle:void 0,userData:{},defines:{},modules:[],plugins:[],indexBuffer:null,indexCount:void 0,firstVertex:0,firstIndex:0,attributes:{},constantAttributes:{},bindings:{},uniforms:{},varyings:[],isInstanced:void 0,instanceCount:0,vertexCount:0,shaderInputs:void 0,pipelineFactory:void 0,shaderFactory:void 0,transformFeedback:void 0,shaderAssembler:void 0,debugShaders:void 0,disableWarnings:void 0};device;id;source;vs;fs;pipelineFactory;shaderFactory;userData={};parameters;topology;bufferLayout;isInstanced=void 0;instanceCount=0;vertexCount;indexCount;firstVertex;firstIndex;indexBuffer=null;bufferAttributes={};constantAttributes={};bindings={};vertexArray;transformFeedback=null;pipeline;shaderInputs;_uniformStore;_attributeInfos={};props;batchUniformBuffer;geometryVectorBindings;attributeVectorBindings;explicitBufferLayout=[];constructorDrawCounts;constructorDrawOffsets;drawingVectorBatches=!1;indexVector=null;currentAttributes={};currentAttributeByteOffsets={};_dynamicIndexBufferSource=null;_dynamicAttributeBufferSources={};_colorAttachmentFormats;_depthStencilAttachmentFormat;_pipelineNeedsUpdate="newly created";_needsRedraw="initializing";_drawBlockedReason=!1;_destroyed=!1;_vertexCountSet=!1;_lastDrawTimestamp=-1;_bindingTable=[];_pipelineInitialization;get[Symbol.toStringTag](){return"Model"}toString(){return`Model(${this.id})`}constructor(e,n){this.constructorDrawOffsets={firstVertex:n.firstVertex,firstIndex:n.firstIndex};const r=this.constructor.defaultProps;this.constructorDrawCounts={vertexCount:n.vertexCount??(r.vertexCount||void 0),instanceCount:n.instanceCount??(r.instanceCount||void 0)};const i=r.shaderAssembler,s=Object.hasOwn(n,"vertexCount");this.props={...r,...n,shaderAssembler:n.shaderAssembler??(i&&hc(i,e.info.shadingLanguage)?i:e.info.shadingLanguage==="wgsl"?new Do:new AT)},this._vertexCountSet=s,n=this.props,this.id=n.id||la("model"),this.device=e,Object.assign(this.userData,n.userData),this.vertexCount=this.props.vertexCount,this.indexCount=this.props.indexCount,this.firstVertex=this.props.firstVertex,this.firstIndex=this.props.firstIndex,this.instanceCount=this.props.instanceCount,this.topology=this.props.topology,this.bufferLayout=this.props.bufferLayout,this.parameters=this.props.parameters,this._colorAttachmentFormats=this.props.colorAttachmentFormats,this._depthStencilAttachmentFormat=this.props.depthStencilAttachmentFormat,this.isInstanced=n.isInstanced??(n.instanceCount?!0:void 0),this.explicitBufferLayout=this.bufferLayout,this.geometryVectorBindings=new dd(e,`${this.id}-geometry`),this.attributeVectorBindings=new dd(e,`${this.id}-attributes`);try{this._initializeProps(n);const o=bM(e),a=HS(this.props.plugins,o.shaderLanguage),c=WS(this.props.modules,a.modules),l=Object.fromEntries(c.map(m=>[m.name,m])),u=n.shaderInputs||new Cu(l,{disableWarnings:this.props.disableWarnings});n.shaderInputs&&a.modules.length>0&&u.addModules(a.modules),this.setShaderInputs(u);const f=hM(this.props.modules,u.getModules()),h={...a.defines,...this.props.defines};if(this.device.type==="webgl"&&(this.props._uniformBlockLayouts=fM(f)),this.props.shaderLayout=ld(this.props.shaderLayout,f)||null,this.device.type==="webgpu"&&this.props.source){const m=this.props.shaderAssembler;j(hc(m,"wgsl"));const{source:g,getUniforms:v,bindingTable:y,entryPoints:b={},shaderLayout:_}=m.assembleWGSLShader({platformInfo:o,...this.props,modules:f,defines:h,pluginInjectionTargets:a.injectionTargets,pluginInjections:a.injections,pluginVertexInputs:a.vertexInputs,pluginInterStageVariables:a.interStageVariables});this.source=g,this.props.vertexEntryPoint=b.vertex||this.props.vertexEntryPoint,this.props.fragmentEntryPoint=b.fragment||this.props.fragmentEntryPoint,this._getModuleUniforms=v,this._bindingTable=y;const x=_??e.getShaderLayout?.(this.source),S=UM(x,a.vertexInputs),I=uM(this.props.shaderLayout,S,Object.keys(a.vertexInputs));this.props.shaderLayout=ld(I||null,f)||null}else{const m=this.props.shaderAssembler;j(hc(m,"glsl"));const{vs:g,fs:v,getUniforms:y}=m.assembleGLSLShaderPair({platformInfo:o,...this.props,modules:f,defines:h,pluginInjectionTargets:a.injectionTargets,pluginInjections:a.injections,pluginVertexInputs:a.vertexInputs,pluginInterStageVariables:a.interStageVariables});this.vs=g,this.fs=v,this._getModuleUniforms=y,this._bindingTable=[]}this.pipelineFactory=n.pipelineFactory||Ln.getDefaultPipelineFactory(this.device),this.shaderFactory=n.shaderFactory||ou.getDefaultShaderFactory(this.device);const p=Ln.getAsyncCompilation(this.device);p?(this._pipelineInitialization=this._initializePipelineAsync(n),p.push(this._pipelineInitialization)):(this.pipeline=this._updatePipeline(),this._initializePipelineResources(n))}catch(o){try{Pr.prototype.destroy.call(this)}finally{throw o}}}_initializeProps(e){e.geometry&&this.setGeometry(e.geometry),e.attributeVectors&&this.setAttributeVectors(e.attributeVectors)}_usesManagedUniformBuffer(e){return!0}async _initializePipelineAsync(e){await this._updatePipelineAsync(),this._initializePipelineResources(e)}_initializeAttributes(){this.applyVectorAttributes(),this.indexVector&&this.bindIndexVector()}_initializePipelineResources(e){this.vertexArray=this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout}),this._initializeAttributes(),e.indexBuffer&&this.setIndexBuffer(e.indexBuffer),e.indexCount!==void 0&&this.setIndexCount(e.indexCount),this.constructorDrawOffsets.firstVertex!==void 0&&(this.firstVertex=this.constructorDrawOffsets.firstVertex),this.constructorDrawOffsets.firstIndex!==void 0&&(this.firstIndex=this.constructorDrawOffsets.firstIndex),e.isInstanced!==void 0&&(this.isInstanced=e.isInstanced),this.constructorDrawCounts.instanceCount!==void 0&&this.setInstanceCount(this.constructorDrawCounts.instanceCount),this.constructorDrawCounts.vertexCount!==void 0&&this.setVertexCount(this.constructorDrawCounts.vertexCount),e.attributes&&this.setAttributes(e.attributes),e.constantAttributes&&this.setConstantAttributes(e.constantAttributes),e.bindings&&this.setBindings(e.bindings),e.transformFeedback&&(this.transformFeedback=e.transformFeedback)}destroy(){this._destroyed||(this.pipeline&&(this.pipelineFactory.release(this.pipeline),this.shaderFactory.release(this.pipeline.vs),this.pipeline.fs&&this.pipeline.fs!==this.pipeline.vs&&this.shaderFactory.release(this.pipeline.fs)),this.vertexArray?.destroy(),this.geometryVectorBindings.destroy(),this.attributeVectorBindings.destroy(),this._uniformStore?.destroy(),this.batchUniformBuffer?.destroy(),this._destroyed=!0)}needsRedraw(){this._getBindingsUpdateTimestamp()>this._lastDrawTimestamp&&this.setNeedsRedraw("contents of bound textures or buffers updated");const e=this._needsRedraw;return this._needsRedraw=!1,e}setNeedsRedraw(e){this._needsRedraw||=e}getBindingDebugTable(){return this._bindingTable}predraw(e){this._syncDynamicBuffers(),this.updateShaderInputs(e),this.pipeline=this._updatePipeline()}draw(e,n){return n?.parameters?this._withDrawParameters(e,n.parameters,()=>this._draw(e)):this._draw(e)}_withDrawParameters(e,n,r){const i=e.getParameters();try{return e.setParameters(n),r()}finally{e.setParameters(i)}}drawIndirect(e,n,r=0){return j(this.device.type==="webgpu"&&(n.usage&se.INDIRECT)!==0),this._draw(e,n,r)}_draw(e,n,r=0){if(this.indexVector?.length===0)return this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1,!0;if(!this.drawingVectorBatches&&(this.geometryVectorBindings.batchCount!==1||this.attributeVectorBindings.batchCount!==1))return n&&j(this.geometryVectorBindings.batchCount<=1&&this.attributeVectorBindings.batchCount<=1),this.drawVectorGroups(e);if(this._drawBlockedReason&&!this._pipelineNeedsUpdate)return B.info(Wt,`>>> DRAWING ABORTED ${this.id}: ${this._drawBlockedReason}`)(),!1;const i=this._areBindingsLoading();if(i)return B.info(Wt,`>>> DRAWING ABORTED ${this.id}: ${i} not loaded`)(),!1;this._syncAttachmentFormats(e);try{e.pushDebugGroup(`${this}.predraw(${e})`),this.device.type==="webgpu"?(this.updateShaderInputs(),this._syncDynamicBuffers(),this.pipeline=this._updatePipeline()):this.predraw(this.device.commandEncoder)}finally{e.popDebugGroup()}let s,o=this.pipeline.isErrored;try{if(e.pushDebugGroup(`${this}.draw(${e})`),this._logDrawCallStart(),this.pipeline=this._updatePipeline(),o=this.pipeline.isErrored,o)B.info(Wt,`>>> DRAWING ABORTED ${this.id}: ${fc}`)(),s=!1;else{const a=this.vertexArray.getDrawValidationError();if(a)B.info(Wt,`>>> DRAWING ABORTED ${this.id}: ${a}`)(),this._drawBlockedReason=a,s=!1;else{const c=this._getCurrentShaderLayout(),l=this._getBindings(c),u=this._getBindGroups(c,l),{indexBuffer:f}=this.vertexArray,h=f?this.indexCount??(this._vertexCountSet?this.vertexCount:f.byteLength/(f.indexType==="uint32"?4:2)):void 0;e.setPipeline(this.pipeline),e.setBindings(u,{_bindGroupCacheKeys:this._getBindGroupCacheKeys()}),e.setVertexArray(this.vertexArray),n?(f?e.drawIndexedIndirect(n,r):e.drawIndirect(n,r),s=!0):s=this.isInstanced===!0&&this.instanceCount===0?!0:e.draw({isInstanced:this.isInstanced,vertexCount:this.vertexCount,instanceCount:this.isInstanced?this.instanceCount:void 0,indexCount:h,firstVertex:this.firstVertex,firstIndex:this.firstIndex,transformFeedback:this.transformFeedback||void 0,uniforms:this.props.uniforms,parameters:this.parameters,topology:this.topology})}}}finally{e.popDebugGroup(),this._logDrawCallEnd()}return this._logFramebuffer(e),s?(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1):o?(this._needsRedraw=fc,this._drawBlockedReason=fc):this._drawBlockedReason?this._needsRedraw=this._drawBlockedReason:this._needsRedraw="waiting for resource initialization",s}setGeometry(e){e&&this.setTopology(e.topology),this.setGeometryVectors(e?.attributes??{},e?.bufferLayout),this.setIndexVector(e?.indices??null),e?.vertexCount!==void 0&&this.setVertexCount(e.vertexCount)}setGeometryVectors(e,n){n??=this.getExplicitVectorLayouts(e)??this.getExplicitVectorLayouts(e,this.geometryVectorBindings.sourceLayouts),this.validateVectorLengthPolicy(),this.props.enforceMatchingVectorLengths&&Ei(e),this.props.enforceMatchingVectorLengths&&(!this.isInstanced||this.attributeVectorBindings.vertexCount!==void 0)&&Ei([...Object.values(e),...Object.values(this.attributeVectorBindings.inputs)]),this.geometryVectorBindings.setInputs(e,n,"vertex",this.props.enforceMatchingVectorLengths),this.claimVectorLayouts(this.geometryVectorBindings),this.syncVectorBindings();const r=this.geometryVectorBindings.rowCount;j(r===void 0||this.attributeVectorBindings.vertexCount===void 0||r===this.attributeVectorBindings.vertexCount),this.props.inferDrawCount==="vertex"&&this.setVertexCount(r??this.attributeVectorBindings.vertexCount??0)}setAttributeVectors(e,n){n??=this.getExplicitVectorLayouts(e)??this.getExplicitVectorLayouts(e,this.attributeVectorBindings.sourceLayouts),this.isInstanced===void 0&&(n?.some(s=>s.stepMode==="instance")||Object.values(e).some(s=>s&&"data"in s&&s.bufferLayout?.stepMode==="instance"))&&(this.isInstanced=!0);const r=!this.isInstanced||Object.entries(e).some(([s,o])=>o&&"data"in o&&(n?.find(a=>a.name===s||a.attributes?.some(c=>c.attribute===s))?.stepMode??o.bufferLayout?.stepMode)==="vertex");this.validateVectorLengthPolicy(),r&&this.props.enforceMatchingVectorLengths&&Ei([...Object.values(this.geometryVectorBindings.inputs),...Object.values(e)]),this.attributeVectorBindings.setInputs(e,n,this.isInstanced?"instance":"vertex",this.props.enforceMatchingVectorLengths),this.claimVectorLayouts(this.attributeVectorBindings),this.syncVectorBindings(),this.props.inferDrawCount==="instance"&&this.attributeVectorBindings.instanceCount!==void 0&&this.setInstanceCount(this.attributeVectorBindings.instanceCount);const i=this.attributeVectorBindings.vertexCount;if(i!==void 0&&this.props.inferDrawCount==="vertex"){const s=this.geometryVectorBindings.rowCount;j(s===void 0||s===i),s===void 0&&this.setVertexCount(i)}}setGPUAttributes(e,n){this.setAttributeVectors(e,n)}setIndexVector(e){e&&(j(e.format==="uint8"||e.format==="uint16"||e.format==="uint32"),j(e.data.length<=1),j(e.byteStride===(e.format==="uint32"?4:e.format==="uint16"?2:1))),this.indexVector=e,this.vertexArray&&this.bindIndexVector()}bindIndexVector(){const e=this.indexVector,n=e?.data[0];if(n&&this.indexVector){const r=n.buffer instanceof bt?n.buffer.buffer:n.buffer;j(r.indexType===this.indexVector.format&&n.byteOffset%this.indexVector.byteStride===0)}this.indexVector=null,this.setIndexBuffer(n?.buffer??null),this.indexVector=e,this.indexCount=e?.length,this.setDrawOffsets({firstVertex:n?.byteOffset??0,firstIndex:n?n.byteOffset/this.indexVector.byteStride:0})}claimVectorLayouts(e){this.explicitBufferLayout=this.explicitBufferLayout.filter(n=>!e.claimedNames.has(n.name)&&!n.attributes?.some(r=>e.claimedNames.has(r.attribute)))}getExplicitVectorLayouts(e,n=this.explicitBufferLayout){const r=new Set(Object.keys(e)),i=n.filter(s=>r.has(s.name)||s.attributes?.some(o=>r.has(o.attribute)));return i.length?i:void 0}getVectorBufferLayout(){const e=[this.geometryVectorBindings,this.attributeVectorBindings];return[...this.explicitBufferLayout.filter(r=>!e.some(i=>i.claimedNames.has(r.name)||r.attributes?.some(s=>i.claimedNames.has(s.attribute)))),...this.geometryVectorBindings.layouts,...this.attributeVectorBindings.layouts]}syncVectorBindings(){const e=this.getVectorBufferLayout();this.vertexArray?(this.applyBufferLayout(e),this.applyVectorAttributes()):this.bufferLayout=e}applyVectorAttributes(){const e=new Set(this.bufferLayout.map(n=>n.name));for(const n of Object.keys(this.currentAttributes))e.has(n)||delete this.currentAttributes[n];this.setAttributes({...this.currentAttributes,...this.geometryVectorBindings.buffers,...this.attributeVectorBindings.buffers},{byteOffsets:{...this.currentAttributeByteOffsets,...this.geometryVectorBindings.byteOffsets,...this.attributeVectorBindings.byteOffsets},disableWarnings:!0}),this.device.type==="webgl"&&this.setConstantAttributes({...this.geometryVectorBindings.constants,...this.attributeVectorBindings.constants})}setGPUVectors(e,n){const r=fd(this.id,e);j(r.length<=1),ud(this.id,e,this.bufferLayout),r[0]&&this.setGPUData(r[0].data),this.setBatchDrawCount(r[0]?.rowCount??0,n?.count)}drawVectorGroups(e){const n=this.drawingVectorBatches,r=this._vertexCountSet;this.drawingVectorBatches=!0;try{const i=yM(this,this.geometryVectorBindings,this.attributeVectorBindings,()=>this.syncVectorBindings(),()=>Pr.prototype.draw.call(this,e),this.props.inferDrawCount);return i&&(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1),i}finally{this._vertexCountSet=r,this.drawingVectorBatches=n}}drawBatches(e,{vectors:n,onBatch:r}){const i=fd(this.id,n);ud(this.id,n,this.bufferLayout);for(const m of Object.keys(n))j(!n[m]||this.currentAttributes[m]);const s={...this.currentAttributes},o={...this.currentAttributeByteOffsets},a={...this.bindings},c=this.instanceCount,l=this.vertexCount,u=this.isInstanced,f=this._vertexCountSet,h=this.drawingVectorBatches,d=this.device.type==="webgpu"&&i.length?new tl(this.device,this.shaderInputs.modules):void 0;if(d&&this._uniformStore.uniformBuffers.size){this.batchUniformBuffer??=new tM(this.device);let m=0;for(const g of this._uniformStore.uniformBuffers.keys())m+=this.batchUniformBuffer.getAlignedByteLength(d.getUniformBufferData(g).byteLength);this.batchUniformBuffer.prepare(m*i.length)}this.drawingVectorBatches=!0;let p=!0;try{for(const m of i){this.setGPUData(m.data),this.setBatchDrawCount(m.rowCount),r?.(m);const g={};try{if(d){d.setUniforms(this.shaderInputs.getUniformValues());for(const[v,y]of this._uniformStore.uniformBuffers){const b=`${v}Uniforms`;this.bindings[b]===y&&(g[b]=y,this.setBindings({[b]:this.batchUniformBuffer.write(d.getUniformBufferData(v))}))}}p=Pr.prototype.draw.call(this,e)&&p}finally{this.setBindings(g)}}}finally{d?.destroy(),this.setAttributes(s,{byteOffsets:o});for(const m of Object.keys(this.bindings))m in a||delete this.bindings[m];this.setBindings(a),this.setInstanceCount(c),this.setVertexCount(l),this.isInstanced=u,this._vertexCountSet=f,this.drawingVectorBatches=h}return p}setGPUData(e){this.setAttributes(Object.fromEntries(Object.entries(e).map(([n,r])=>[n,r.buffer])),{byteOffsets:Object.fromEntries(Object.entries(e).map(([n,r])=>{const i=this.bufferLayout.find(o=>o.name===n),s=r.byteOffset-(i?.attributes?.[0]?.byteOffset??0);return j(s>=0),[n,s]}))})}validateVectorLengthPolicy(){j(this.props.enforceMatchingVectorLengths!==!1||this.props.inferDrawCount==="no")}setBatchDrawCount(e,n=this.props.inferDrawCount==="no"?"none":this.props.inferDrawCount){n==="instance"?this.setInstanceCount(e):n==="vertex"&&this.setVertexCount(e)}setTopology(e){e!==this.topology&&(this.topology=e,this._setPipelineNeedsUpdate("topology"))}setBufferLayout(e){this.explicitBufferLayout=e;const n=this.geometryVectorBindings,r=this.attributeVectorBindings,i=this.getExplicitVectorLayouts(n.inputs)??n.sourceLayouts,s=this.getExplicitVectorLayouts(r.inputs)??r.sourceLayouts;n.setInputs(n.inputs,i,"vertex",this.props.enforceMatchingVectorLengths),r.setInputs(r.inputs,s,this.isInstanced?"instance":"vertex",this.props.enforceMatchingVectorLengths),this.props.enforceMatchingVectorLengths&&(!this.isInstanced||r.vertexCount!==void 0)&&Ei([...Object.values(n.inputs),...Object.values(r.inputs)]),this.claimVectorLayouts(n),this.claimVectorLayouts(r),this.applyBufferLayout(this.getVectorBufferLayout())}applyBufferLayout(e){if(e=cd(this.pipeline.shaderLayout,e),Ni(e,this.bufferLayout,-1))return;this.bufferLayout=e,this._setPipelineNeedsUpdate("bufferLayout"),this.pipeline=this._updatePipeline();const n=this.vertexArray;this.vertexArray=this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout}),n.destroy(),this._dynamicAttributeBufferSources={},this.applyVectorAttributes(),this.indexBuffer&&this.vertexArray.setIndexBuffer(this.indexBuffer)}setParameters(e){Ni(e,this.parameters,2)||(this.parameters=e,this.device.type==="webgl"?this.setNeedsRedraw("parameters"):this._setPipelineNeedsUpdate("parameters"))}setInstanceCount(e){this.instanceCount=e,this.isInstanced===void 0&&e>0&&(this.isInstanced=!0),this.setNeedsRedraw("instanceCount")}setVertexCount(e){this.vertexCount=e,this._vertexCountSet=!0,this.setNeedsRedraw("vertexCount")}setIndexCount(e){this.indexCount=e,this.setNeedsRedraw("indexCount")}setDrawOffsets({firstVertex:e,firstIndex:n}){this.firstVertex=e,this.firstIndex=n,this.setNeedsRedraw("drawOffsets")}setShaderInputs(e){this.shaderInputs=e,this._uniformStore=new tl(this.device,this.shaderInputs.modules);for(const[n,r]of Object.entries(this.shaderInputs.modules))if(Iu(r)&&this._usesManagedUniformBuffer(n)){const i=this._uniformStore.getManagedUniformBuffer(n);this.bindings[`${n}Uniforms`]=i}this.setNeedsRedraw("shaderInputs")}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e),this.setBindings(this._getShaderInputBindings()),this.setNeedsRedraw("shaderInputs")}_getShaderInputBindings(){return this.shaderInputs.getBindingValues()}setBindings(e){Object.assign(this.bindings,e),this.setNeedsRedraw("bindings")}setTransformFeedback(e){this.transformFeedback=e,this.setNeedsRedraw("transformFeedback")}setIndexBuffer(e){this.indexVector&&(this.indexCount=void 0,this.firstVertex=0,this.firstIndex=0),this.indexVector=null;const n=e instanceof bt?e.buffer:e;this.indexBuffer=n,this._dynamicIndexBufferSource=e instanceof bt?{source:e,generation:e.generation}:null,this.vertexArray.setIndexBuffer(n),this.setNeedsRedraw("indexBuffer")}setAttributes(e,n){Object.assign(this.currentAttributes,e);for(const s of Object.keys(e))this.currentAttributeByteOffsets[s]=n?.byteOffsets?.[s]??0;this._drawBlockedReason=!1;const r=n?.disableWarnings??this.props.disableWarnings;e.indices&&B.warn(`Model:${this.id} setAttributes() - indexBuffer should be set using setIndexBuffer()`)(),this.bufferLayout=cd(this.pipeline.shaderLayout,this.bufferLayout);const i=new lM(this.bufferLayout);for(const[s,o]of Object.entries(e)){const a=o instanceof bt?o.buffer:o,c=i.getBufferLayout(s);if(!c){r||B.warn(`Model(${this.id}): Missing layout for buffer "${s}".`)();continue}const l=i.getAttributeNamesForBuffer(c);let u=!1;for(const f of l){const h=this._attributeInfos[f];if(h){const d=this.device.type==="webgpu"?this.vertexArray.getBufferSlot(h.bufferName):h.location;if(d===null){r||B.warn(`Model(${this.id}): Missing vertex array slot for buffer "${h.bufferName}".`)();continue}const p=n?.byteOffsets?.[s]??0;this.vertexArray.setBuffer(d,a,p),o instanceof bt?this._dynamicAttributeBufferSources[d]={source:o,generation:o.generation,byteOffset:p}:delete this._dynamicAttributeBufferSources[d],u=!0}}!u&&!r&&B.warn(`Model(${this.id}): Ignoring buffer "${a.id}" for unknown attribute "${s}"`)()}this.setNeedsRedraw("attributes")}setConstantAttributes(e,n){for(const[r,i]of Object.entries(e)){const s=this._attributeInfos[r];s?this.vertexArray.setConstantWebGL(s.location,i):(n?.disableWarnings??this.props.disableWarnings)||B.warn(`Model "${this.id}: Ignoring constant supplied for unknown attribute "${r}"`)()}this.setNeedsRedraw("constants")}_areBindingsLoading(){for(const e of Object.values(this.bindings))if(nr(e)&&!e.isReady)return e.id;return!1}_getBindings(e=this._getCurrentShaderLayout()){const n={};for(const[r,i]of Object.entries(this.bindings)){const s=kM(r,i,e);s&&(n[r]=s)}return n}_getBindGroups(e=this._getCurrentShaderLayout(),n=this._getBindings(e)){return e.bindings.length?Iw(e,n):{0:n}}_getBindGroupCacheKeys(){return{}}_getBindingsUpdateTimestamp(){let e=0;this._dynamicIndexBufferSource&&(e=Math.max(e,this._dynamicIndexBufferSource.source.updateTimestamp));for(const n of Object.values(this._dynamicAttributeBufferSources))e=Math.max(e,n.source.updateTimestamp);for(const n of Object.values(this.bindings))n instanceof os?e=Math.max(e,n.texture.updateTimestamp):n instanceof se||n instanceof he||n instanceof ca||n instanceof bt?e=Math.max(e,n.updateTimestamp):nr(n)?e=n.isReady?Math.max(e,n.updateTimestamp):1/0:Hi(n)&&(e=Math.max(e,(n.buffer instanceof bt,n.buffer.updateTimestamp)));return e}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate||=e,this._drawBlockedReason=!1,this.setNeedsRedraw(e)}_updatePipeline(){const e=this._preparePipelineUpdate();if(e){try{this.pipeline=this.pipelineFactory.createRenderPipeline(e.props)}catch(n){throw this._releasePipelineShaders(e.vertexShader,e.fragmentShader),this._pipelineNeedsUpdate="pipeline creation failed",n}this._finishPipelineUpdate(e)}return this.pipeline}async _updatePipelineAsync(){const e=this._preparePipelineUpdate();if(e){try{this.pipeline=await this.pipelineFactory.createRenderPipelineAsync(e.props)}catch(n){throw this._releasePipelineShaders(e.vertexShader,e.fragmentShader),this._pipelineNeedsUpdate="asynchronous pipeline creation failed",n}this._finishPipelineUpdate(e)}return this.pipeline}_preparePipelineUpdate(){if(!this._pipelineNeedsUpdate)return null;const e=this.pipeline?.vs??null,n=this.pipeline?.fs??null;this.pipeline&&B.log(1,`GPUVectorModel ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),this._pipelineNeedsUpdate=!1;let r=null,i=null;try{r=this.shaderFactory.createShader({id:`${this.id}-vertex`,stage:"vertex",source:this.source||this.vs,debugShaders:this.props.debugShaders}),this.source?i=r:this.fs&&(i=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:"fragment",source:this.fs,debugShaders:this.props.debugShaders}))}catch(s){throw this._releasePipelineShaders(r,i),this._pipelineNeedsUpdate="shader creation failed",s}return{props:{...this.props,bindings:void 0,bufferLayout:this.bufferLayout,colorAttachmentFormats:this._colorAttachmentFormats,depthStencilAttachmentFormat:this._depthStencilAttachmentFormat,topology:this.topology,parameters:this.parameters,bindGroups:void 0,vs:r,fs:i},vertexShader:r,fragmentShader:i,previousVertexShader:e,previousFragmentShader:n}}_finishPipelineUpdate(e){this._attributeInfos=zw(this.pipeline.shaderLayout,this.bufferLayout),this._releasePipelineShaders(e.previousVertexShader,e.previousFragmentShader)}_releasePipelineShaders(e,n){e&&this.shaderFactory.release(e),n&&n!==e&&this.shaderFactory.release(n)}_lastLogTime=0;_logOpen=!1;_logDrawCallStart(){const e=B.level>3?0:FM;B.level<2||Date.now()-this._lastLogTime<e||(this._lastLogTime=Date.now(),this._logOpen=!0,B.group(Wt,`>>> DRAWING MODEL ${this.id}`,{collapsed:B.level<=2})())}_logDrawCallEnd(){if(this._logOpen){const e=nM(this.pipeline.shaderLayout,this.id);B.table(Wt,e)();const n=this.shaderInputs.getDebugTable();B.table(Wt,n)();const r=this._getAttributeDebugTable();B.table(Wt,this._attributeInfos)(),B.table(Wt,r)(),B.groupEnd(Wt)(),this._logOpen=!1}}_drawCount=0;_logFramebuffer(e){const n=this.device.props.debugFramebuffers;if(this._drawCount++,!n)return;const r=e.props.framebuffer;rM(e,r,{id:r?.id||`${this.id}-framebuffer`,minimap:!0})}_getAttributeDebugTable(){const e={};for(const[n,r]of Object.entries(this._attributeInfos)){const i=this.vertexArray.attributes[r.location];e[r.location]={name:n,type:r.shaderType,values:i?this._getBufferOrConstantValues(i,r.bufferDataType):"null"}}if(this.vertexArray.indexBuffer){const{indexBuffer:n}=this.vertexArray,r=n.indexType==="uint32"?new Uint32Array(n.debugData):new Uint16Array(n.debugData);e.indices={name:"indices",type:n.indexType,values:r.toString()}}return e}_getBufferOrConstantValues(e,n){const r=Gi.getTypedArrayConstructor(n);return(e instanceof se?new r(e.debugData):e).toString()}_getCurrentShaderLayout(){return this.pipeline?.shaderLayout||this.props.shaderLayout||{bindings:[]}}_syncDynamicBuffers(){if(this._dynamicIndexBufferSource&&this._dynamicIndexBufferSource.generation!==this._dynamicIndexBufferSource.source.generation){const e=this._dynamicIndexBufferSource.source.buffer;this.indexBuffer=e,this.vertexArray.setIndexBuffer(e),this._dynamicIndexBufferSource.generation=this._dynamicIndexBufferSource.source.generation,this.setNeedsRedraw("dynamic index buffer")}for(const[e,n]of Object.entries(this._dynamicAttributeBufferSources))n.generation!==n.source.generation&&(this.vertexArray.setBuffer(Number(e),n.source.buffer,n.byteOffset),n.generation=n.source.generation,this.setNeedsRedraw("dynamic attribute buffer"))}_syncAttachmentFormats(e){if(this.device.type!=="webgpu")return;const n=e.framebuffer||e.props.framebuffer,r=e.props,i=r.colorAttachmentFormats??n?.colorAttachments?.map(o=>VM(o?.texture?.format)),s=r.depthStencilAttachmentFormat===!1?void 0:r.depthStencilAttachmentFormat??jM(n?.depthStencilAttachment?.props?.format??n?.depthStencilAttachment?.texture?.format);(!Ni(this._colorAttachmentFormats,i,1)||this._depthStencilAttachmentFormat!==s)&&(this._colorAttachmentFormats=i,this._depthStencilAttachmentFormat=s,this._setPipelineNeedsUpdate("attachment formats"))}}function hc(t,e){return t.shaderLanguage!==void 0&&t.shaderLanguage!==e?!1:e==="glsl"?"assembleGLSLShaderPair"in t&&typeof t.assembleGLSLShaderPair=="function":"assembleWGSLShader"in t&&typeof t.assembleWGSLShader=="function"}function UM(t,e){return!t||Object.keys(e).length===0?t:{...t,attributes:t.attributes.map(n=>{const r=n.name.startsWith("_luma_")?n.name.slice(6):null;return r&&e[r]?{...n,name:r}:n})}}function kM(t,e,n){if(nr(e)){const r=Gg(n,t,{fallbackGroup:0});return r?e.resolveTextureBinding(r):null}return e instanceof bt?e.buffer:Hi(e)?Pg(e):e}function VM(t){return t&&!$g(t)?t:null}function jM(t){return t&&$g(t)?t:void 0}function $g(t){return DM.includes(t)}class bd{id;userData={};topology;bufferLayout=[];vertexCount;indices;attributes;constructor(e){if(this.id=e.id||la("geometry"),this.topology=e.topology,this.indices=e.indices||null,this.attributes=e.attributes,this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout||[],this.indices&&!(this.indices.usage&se.INDEX))throw new Error("Index buffer must have INDEX usage")}destroy(){this.indices?.destroy();for(const e of Object.values(this.attributes))e.destroy()}getVertexCount(){return this.vertexCount}getAttributes(){return this.attributes}getIndexes(){return this.indices||null}_calculateVertexCount(e){return e.byteLength/12}}function yd(t,e){if(e instanceof bd)return e;const n=og(e),r=GM(t,n),{attributes:i,bufferLayout:s}=$M(t,n);return new bd({topology:n.topology||"triangle-list",bufferLayout:s,vertexCount:n.vertexCount,indices:r,attributes:i})}function GM(t,e){if(!e.indices)return;const n=e.indices.value;return t.createBuffer({usage:se.INDEX,data:n})}function $M(t,e){const n={};for(const[r,i]of Object.entries(e.attributes)){const s=e.bufferLayout?.find(o=>o.name===r)?.name||as(r);i&&(n[s]=t.createBuffer({data:i.value,id:`${r}-buffer`}))}return{attributes:n,bufferLayout:e.bufferLayout||sg(e.attributes),vertexCount:e.vertexCount}}class vr{attributes;indices;topology;vertexCount;bufferLayout;destroy(){}constructor(e){this.attributes=e.attributes,this.indices=e.indices??null,this.topology=e.topology??"triangle-list",this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout}}function vd(t){const e={};for(const[o,a]of Object.entries(t.attributes)){const c=t.bufferLayout.find(h=>h.name===o),l=c?.format,u=c?.byteStride??(l?Ft.getVertexFormatInfo(l).byteLength:0),f=t.indices&&u?Math.floor(a.byteLength/u):t.vertexCount;e[o]={name:o,format:l,length:f,byteStride:u,rowByteLength:u,bufferLayout:c,data:[{buffer:a,byteOffset:0,length:f,format:l,byteStride:u,rowByteLength:u}]}}if(t.indices){const o=Math.min(...Object.values(e).map(a=>a.length));for(const[a,c]of Object.entries(e))e[a]={...c,length:o,data:c.data.map(l=>({...l,length:o}))}}const n=t.indices,r=n?.indexType==="uint32"?4:n?.indexType==="uint8"?1:2,i=n?n.byteLength/r:0,s=n?{name:"indices",format:n.indexType,length:i,byteStride:r,rowByteLength:r,data:[{buffer:n,byteOffset:0,length:i,format:n.indexType,byteStride:r,rowByteLength:r}]}:null;return new vr({attributes:e,indices:s,topology:t.topology,vertexCount:t.vertexCount,bufferLayout:t.bufferLayout})}class Ge extends Pr{static defaultProps={...Pr.defaultProps,material:void 0};get sourceGeometry(){return this.sourceGeometryValue}constructor(e,n){const r=n.geometry===void 0?new.target.defaultProps.geometry:n.geometry,i=r&&!(r instanceof vr)?yd(e,r):null,s=i?vd(i):r,o={...n,geometry:s instanceof vr?s:null};try{super(e,o)}catch(a){throw i?.destroy(),a}this._gpuGeometry=i,this.sourceGeometryValue=r,i&&this.setIndexCount(this.props.indexCount)}_initializeProps(e){this.material=e.material||null,this._gpuGeometry=null,this.sourceGeometryValue=null,super._initializeProps(e)}_initializeAttributes(){super._initializeAttributes(),this._gpuGeometry&&super.setIndexCount(this.indexCountOverride)}destroy(){super.destroy(),this._gpuGeometry?.destroy(),this._gpuGeometry=null,this.sourceGeometryValue=null}setGeometry(e){this._gpuGeometry?.destroy(),this._gpuGeometry=e&&!(e instanceof vr)?yd(this.device,e):null;const n=this._gpuGeometry?vd(this._gpuGeometry):e;super.setGeometry(n instanceof vr?n:null),e instanceof vr||super.setIndexCount(this.indexCountOverride),this.sourceGeometryValue=e}setIndexCount(e){this.indexCountOverride=e,super.setIndexCount(e)}setMaterial(e){this.material=e,this.setNeedsRedraw("material")}_usesManagedUniformBuffer(e){return!this.material?.ownsModule(e)}updateShaderInputs(e){super.updateShaderInputs(e),this.material?.updateShaderInputs(e)}_getShaderInputBindings(){const e=super._getShaderInputBindings(),n=this.material;return n?Object.fromEntries(Object.entries(e).filter(([r])=>!n.ownsBinding(r))):e}_areBindingsLoading(){const e=super._areBindingsLoading();if(e)return e;for(const n of Object.values(this.material?.bindings||{}))if(nr(n)&&!n.isReady)return n.id;return!1}_getBindGroups(e=this._getCurrentShaderLayout(),n=this._getBindings(e)){const r=super._getBindGroups(e,n);for(const[i,s]of Object.entries(this.material?.getBindingsByGroup(e)||{})){const o=Number(i);r[o]={...r[o]||{},...s}}return r}_getBindGroupCacheKeys(){const e=this.material?.getBindGroupCacheKey(3);return e?{3:e}:{}}_getBindingsUpdateTimestamp(){return Math.max(super._getBindingsUpdateTimestamp(),this.material?.getBindingsUpdateTimestamp()||0)}}const Wi=3;class Ru{device;modules;_materialBindingNames;_materialModuleNames;constructor(e,n={}){this.device=e,this.modules=n.modules||[];const r=new Cu(Object.fromEntries(this.modules.map(i=>[i.name,i])));this._materialBindingNames=zM(r),this._materialModuleNames=HM(r)}createMaterial(e={}){return new WM(this.device,{...e,factory:this})}getBindingNames(){return Array.from(this._materialBindingNames)}ownsBinding(e){if(this._materialBindingNames.has(e))return!0;const n=zg(e);return n?this._materialModuleNames.has(n):!1}ownsModule(e){return this._materialModuleNames.has(e)}getBindingsByGroup(e){return Object.keys(e).length>0?{[Wi]:e}:{}}}function zg(t){return t.endsWith("Uniforms")?t.slice(0,-8):null}function zM(t){const e=new Set;for(const n of Object.values(t.modules))for(const r of n.bindingLayout||[])r.group===Wi&&e.add(r.name);return e}function HM(t){const e=new Set;for(const n of Object.values(t.modules))n.name&&n.bindingLayout?.some(r=>r.group===Wi&&r.name===n.name)&&e.add(n.name);return e}class WM{id;metadata={};device;factory;shaderInputs;bindings={};_uniformStore;_bindGroupCacheToken={};_dynamicResourceGenerations={};constructor(e,n={}){this.id=n.id||la("material"),this.device=e,this.factory=n.factory||new Ru(e,{modules:n.modules||n.shaderInputs?.getModules()||[]});const r=Object.fromEntries((n.shaderInputs?.getModules()||this.factory.modules).map(i=>[i.name,i]));this.shaderInputs=n.shaderInputs||new Cu(r),this._uniformStore=new tl(this.device,this.shaderInputs.modules);for(const[i,s]of Object.entries(this.shaderInputs.modules))if(this.ownsModule(i)&&Iu(s)){const o=this._uniformStore.getManagedUniformBuffer(i);this.bindings[`${i}Uniforms`]=o}this.updateShaderInputs(),n.bindings&&this._replaceOwnedBindings(n.bindings)}destroy(){this._uniformStore.destroy()}clone(e={}){const n=this.factory.createMaterial({id:e.id,shaderInputs:e.shaderInputs,bindings:{...this.getResourceBindings(),...e.bindings}});return e.shaderInputs||n.setProps(this.shaderInputs.getUniformValues()),e.moduleProps&&n.setProps(e.moduleProps),n.metadata={...this.metadata},n.updateShaderInputs(),n}ownsBinding(e){return this.factory.ownsBinding(e)}ownsModule(e){return this.factory.ownsModule(e)}setProps(e){this.shaderInputs.setProps(e)}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e),this._setOwnedBindings(this.shaderInputs.getBindingValues())&&(this._bindGroupCacheToken={})}getResourceBindings(){const e={};for(const[n,r]of Object.entries(this.bindings))zg(n)||(e[n]=r);return e}getBindings(e={bindings:[]}){this._syncDynamicResourceGenerations();const n={},r=n;for(const[i,s]of Object.entries(this.bindings))if(nr(s)){const o=Gg(e,i,{fallbackGroup:Wi}),a=o?s.resolveTextureBinding(o):null;a&&(r[i]=a)}else s instanceof bt?r[i]=s.buffer:Hi(s)?r[i]=Pg(s):r[i]=s;return this._syncDynamicResourceGenerations(),n}getBindingsByGroup(e={bindings:[]}){return this.factory.getBindingsByGroup(this.getBindings(e))}getBindGroupCacheKey(e){return this._syncDynamicResourceGenerations(),e===Wi?this._bindGroupCacheToken:null}getBindingsUpdateTimestamp(){let e=0;for(const n of Object.values(this.bindings))n instanceof os?e=Math.max(e,n.texture.updateTimestamp):n instanceof se||n instanceof he||n instanceof ca||n instanceof bt?e=Math.max(e,n.updateTimestamp):nr(n)?e=n.isReady?Math.max(e,n.updateTimestamp):1/0:Hi(n)&&(e=Math.max(e,(n.buffer instanceof bt,n.buffer.updateTimestamp)));return e}_replaceOwnedBindings(e){this._setOwnedBindings(e)&&(this._bindGroupCacheToken={})}_setOwnedBindings(e){let n=!1;for(const[r,i]of Object.entries(e))i!==void 0&&this.ownsBinding(r)&&this.bindings[r]!==i&&(this.bindings[r]=i,n=!0);return n}_syncDynamicResourceGenerations(){const e={};let n=!1;for(const[r,i]of Object.entries(this.bindings)){const s=KM(i);s!==null&&(e[r]=s,this._dynamicResourceGenerations[r]!==s&&(n=!0))}Object.keys(e).length!==Object.keys(this._dynamicResourceGenerations).length&&(n=!0),this._dynamicResourceGenerations=e,n&&(this._bindGroupCacheToken={})}}function KM(t){return nr(t)?t.generation:TM(t)?.generation??null}class qM{entries=new Map;set(e,n,r){let i=this.entries.get(e);i||(i=new Map,this.entries.set(e,i)),i.set(n,r)}get(e,n=0){return this.entries.get(e)?.get(n)}}class XM{bindings;gpuDriven=new Set;scenes;constructor(e){this.scenes=e.scenes,this.bindings=e.bindings,this.update()}update(){if(this.gpuDriven.size===this.bindings.length)return;const e=new Map;for(const n of this.scenes)n.preorderTraversal((r,{worldMatrix:i})=>{r instanceof Ne&&e.set(r,new ie(i))});for(const n of this.bindings)if(!this.gpuDriven.has(n)){ug({joints:n.joints,meshNode:n.node,worldMatrices:e,inverseBindMatrices:n.inverseBindMatrices,target:n.jointMatrices}),n.skinJointMatrices&&(n.skinJointMatrices instanceof se?n.skinJointMatrices.write(n.jointMatrices):n.skinJointMatrices.writeData(n.jointMatrices,{width:n.joints.length*4,height:1}));for(const r of n.models)r.model.shaderInputs.setProps({skin:n.skinJointMatrices?{jointMatrices:[],skinJointMatrices:n.skinJointMatrices}:{jointMatrices:n.jointMatrices}})}}claimGPUPalette(e){if(!this.bindings.includes(e)||!(e.skinJointMatrices instanceof se))throw new Error("GPU skinning requires an owned storage palette");if(this.gpuDriven.has(e))throw new Error("Skin palette already has a GPU producer");this.gpuDriven.add(e);let n=!1;return()=>{n||(n=!0,this.gpuDriven.delete(e))}}getBinding(e){return this.bindings.find(n=>n.node===e)}destroy(){for(const e of this.bindings)e.skinJointMatrices?.destroy()}}function YM(t,e,n){if(t.type==="webgpu")return t.createBuffer({id:`${e}-skin-joint-matrices`,byteLength:n.byteLength,usage:se.STORAGE|se.COPY_DST});const r=n.length/4;if(r>t.limits.maxTextureDimension2D)throw new Error("Skin palette exceeds the device texture width limit");return t.createTexture({id:`${e}-skin-joint-matrices`,format:"rgba32float",width:r,height:1,usage:he.SAMPLE|he.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}})}class JM{variants;names;activeVariant=null;bindings;constructor(e){this.variants=e.variants,this.names=this.variants.map(n=>n.name),this.bindings=e.bindings}selectVariant(e){const n=this.variants.find(r=>r.name===e);if(!n)throw new Error(`Unknown material variant: ${e}`);for(const{modelNode:r,...i}of this.bindings){const s=i.mappings.get(n.index);r.model.setMaterial(s?.material||i.defaultMaterial),r.model.setParameters(s?.parameters||i.defaultParameters)}this.activeVariant=e}resetVariant(){for(const{modelNode:e,...n}of this.bindings)e.model.setMaterial(n.defaultMaterial),e.model.setParameters(n.defaultParameters);this.activeVariant=null}}class _d{scenes;bindings=new Map;cameraDepths=new Map;constructor(e){this.scenes=e.scenes;for(const n of e.bindings){const{definition:r}=n,i=new _e(r.viewDirection||[0,0,1]),s=new _e(r.up||[0,1,0]);j(i.magnitude()>0&&s.magnitude()>0),j(new _e(i).normalize().cross(new _e(s).normalize()).magnitude()>1e-6),this.bindings.set(n.node,n)}}getDrawEntries(e){const{sceneIndex:n=0,cameraId:r="default"}=e,i=this.scenes[n];j(i);const s=new ie(e.viewMatrix),o=new ie(s).invert(),a=new _e(o.getTranslation()),c=new _e(1,0,0).transformAsVector(o).normalize(),l=new _e(0,1,0).transformAsVector(o).normalize();let u=this.cameraDepths.get(r);u||(u=new Map,this.cameraDepths.set(r,u));const f=new Set,h=[],d=(p,m,g,v=0)=>{if(!p.display)return;let y=new ie(m).multiplyRight(p.matrix);const b=this.bindings.get(p),_=g||!!b?.definition.overlay;if(b?.definition.overlay&&(v=new _e(y.getTranslation()).distance(a)),b){f.add(p);const x=new _e(y.getTranslation()),S=new _e(a).subtract(x);S.magnitude()<1e-8&&S.copy([o[8],o[9],o[10]]),b.definition.rotationAxis==="y"&&(S[1]=0,S.magnitude()<1e-8&&S.copy([0,0,1])),S.normalize();let I=b.definition.rotationAxis==="y"?new _e(0,1,0):new _e(S).cross(c);I.magnitude()<1e-8&&(I=new _e(l).subtract(new _e(S).scale(l.dot(S)))),I.normalize();const L=xd(S,I),N=b.matrixAuthored?new _e(p.matrix.getScale()):new _e(p.scale);b.matrixAuthored&&p.matrix.determinant()<0&&(N[0]=-N[0]);const P=new _e(b.definition.viewDirection||[0,0,1]).multiply(N),U=new _e(b.definition.up||[0,1,0]).multiply(N),F=P.magnitude()>1e-8&&U.magnitude()>1e-8&&new _e(P).normalize().cross(new _e(U).normalize()).magnitude()>1e-8,G=xd(F?P:new _e(b.definition.viewDirection||[0,0,1]),F?U:new _e(b.definition.up||[0,1,0]));if(b.definition.scaleWithDistance){const k=Math.abs(new _e(x).transformAsPoint(s)[2]);!u.has(p)&&k>1e-8&&u.set(p,k);const T=u.get(p);T!==void 0&&N.scale(k/T)}y=new ie().translate(x).multiplyRight(L).multiplyRight(G.transpose()).scale(N)}if(p instanceof Ne)for(const x of p.children)d(x,y,_,v);else h.push({node:p,modelMatrix:y,overlay:_,distance:v,depth:-new _e(y.getTranslation()).transformAsPoint(s)[2]})};d(i,new ie,!1);for(const p of u.keys())f.has(p)||u.delete(p);return h.sort((p,m)=>Number(p.overlay)-Number(m.overlay)||(p.overlay?m.distance-p.distance||m.depth-p.depth:0)),h}resetCamera(e="default"){this.cameraDepths.delete(e)}destroy(){this.bindings.clear(),this.cameraDepths.clear()}}function xd(t,e){t=new _e(t).normalize();const n=new _e(e).cross(t).normalize();return e=new _e(t).cross(n).normalize(),new ie([n[0],n[1],n[2],0,e[0],e[1],e[2],0,t[0],t[1],t[2],0,0,0,0,1])}class ZM{bindings;useByteColors;lights=[];constructor(e,n=!0){this.bindings=e,this.useByteColors=n,this.update()}update(){this.lights.length=0;for(const{path:e,definition:n}of this.bindings){if(!e.length||e.some(s=>!s.display))continue;const r=new ie;for(const s of e)r.multiplyRight(s.matrix);const i=QM(n,r,this.useByteColors);i&&this.lights.push(i)}}}function QM(t,e,n){const r=eE(t.color||[1,1,1],n),i=t.intensity??1;switch(t.type){case"directional":return nE(e,r,i);case"point":return tE(e,r,i,t.range);case"spot":return rE(e,r,i,t.range,t.spot);default:return}}function eE(t,e){return e?t.map(n=>n*255):Tu(t,!1)}function tE(t,e,n,r){const i=Hg(t);let s=[1,0,0];return r!==void 0&&r>0&&(s=[1,0,1/(r*r)]),{type:"point",position:i,color:e,intensity:n,attenuation:s}}function nE(t,e,n){return{type:"directional",direction:Wg(t),color:e,intensity:n}}function rE(t,e,n,r,i={}){const s=Hg(t),o=Wg(t);let a=[1,0,0];return r!==void 0&&r>0&&(a=[1,0,1/(r*r)]),{type:"spot",position:s,direction:o,color:e,intensity:n,attenuation:a,innerConeAngle:i.innerConeAngle??0,outerConeAngle:i.outerConeAngle??Math.PI/4}}function Hg(t){return t.transformAsPoint([0,0,0])}function Wg(t){return t.transformAsVector([0,0,-1])}function wd(t){if(!t.every(Number.isFinite)||Math.abs(t[3])+Math.abs(t[7])+Math.abs(t[11])>1e-7||Math.abs(t[15]-1)>1e-7)throw new Error("Expected an affine transform");const e=[Math.hypot(t[0],t[1],t[2]),Math.hypot(t[4],t[5],t[6]),Math.hypot(t[8],t[9],t[10])];if(e.every(i=>i===0))return{position:[t[12],t[13],t[14]],rotation:[0,0,0,1],scale:e};if(e.some(i=>i<1e-10))throw new Error("Singular collider transforms are unsupported");t.determinant()<0&&(e[0]=-e[0]);const n=[t[0]/e[0],t[1]/e[0],t[2]/e[0],t[4]/e[1],t[5]/e[1],t[6]/e[1],t[8]/e[2],t[9]/e[2],t[10]/e[2]];for(const[i,s]of[[0,1],[0,2],[1,2]]){const o=n[i*3]*n[s*3]+n[i*3+1]*n[s*3+1]+n[i*3+2]*n[s*3+2];if(Math.abs(o)>1e-5)throw new Error("Sheared collider transforms are unsupported")}const r=new Ix().fromMatrix3(n).normalize();return{position:[t[12],t[13],t[14]],rotation:[r[0],r[1],r[2],r[3]],scale:e}}class iE{joints;constructor(e){this.joints=e}resolve(e,n){const r=new Map,i=new Map,s=(a,c,l)=>{if(r.has(a))throw new Error("Joint scene must be a tree");const u=new ie(c).multiplyRight(a.matrix),f=n.has(a)?a:l;if(r.set(a,u),i.set(a,f),a instanceof Ne)for(const h of a.children)s(h,u,f)};for(const a of e)s(a,new ie,null);const o=a=>{const c=r.get(a);if(!c)throw new Error("Joint attachment is outside the scene");const l=i.get(a)??null;let u=new ie(c);if(l){const h=wd(r.get(l));u=new ie().translate(h.position).multiplyRight(new ie().fromQuaternion(h.rotation)).invert().multiplyRight(u)}const f=wd(u);return{body:l,position:f.position,orientation:f.rotation}};return this.joints.map(a=>({joint:a,first:o(a.first),second:o(a.second)}))}}const sE={name:"publishedTransforms",uniformTypes:{bodyIndex:"i32",viewProjection:"mat4x4<f32>"},defaultUniforms:{bodyIndex:-1},source:`
struct PublishedTransforms {bodyIndex:i32,viewProjection:mat4x4f}
@group(0) @binding(auto) var<uniform> publishedTransforms:PublishedTransforms;
@group(0) @binding(auto) var<storage,read> publishedBodyMatrices:array<mat4x4f>;
`,bindingLayout:[{name:"publishedBodyMatrices",group:0}]};class oE extends qw{mixer;activeClip;onUpdate;previousTimeSeconds;constructor(e,n,r={}){if(super(e),this.mixer=n,this.onUpdate=r.onUpdate,this.activeClip=e[0]?.name,r.autoplay===!1)for(const i of e)i.playing=!1,i.action.stop();else r.autoplay==="first"&&this.activeClip&&this.selectClip(this.activeClip)}setUpdateHandler(e){return this.onUpdate=e,this}setTime(e){const n=e/1e3,r=this.previousTimeSeconds===void 0?0:n-this.previousTimeSeconds;this.previousTimeSeconds=n;const i=r*this.mixer.timeScale;this.clips.forEach(s=>{if(!s.playing){s.action.stop();return}if(s.action.paused)return;s.action.resume();const o=Math.max(0,n-s.startTime)*s.speed;s.action.setTime(o-i*s.action.timeScale)}),this.mixer.update(r),this.onUpdate?.()}update(e){this.mixer.update(e),this.onUpdate?.()}selectClip(e,n={}){const r=this.clips.find(o=>o.name===e);if(!r)throw new Error(`Unknown animation clip: ${e}`);const i=this.clips.find(o=>o.name===this.activeClip),s=n.crossFadeDuration||0;for(const o of this.clips)o!==r&&!(s>0&&o===i)&&(o.playing=!1,o.action.stop());return r.playing=!0,s>0&&i&&i!==r?(i.playing=!0,i.action.crossFadeTo(r.action,s)):r.action.reset().setEffectiveWeight(1).play(),this.activeClip=e,r}}class aE extends Kw{clip;mixer;action;constructor(e,n=new cu){super({name:e.name}),this.clip=e,this.mixer=n,this.action=n.clipAction(e).play()}applyTime(e){this.action.setTime(e),this.mixer.update(0)}}function jr(t){const e=new Yt().set(1,0,0,0,1,0,t.offset[0],t.offset[1],1),n=new Yt().set(Math.cos(t.rotation),Math.sin(t.rotation),0,-Math.sin(t.rotation),Math.cos(t.rotation),0,0,0,1),r=new Yt().set(t.scale[0],0,0,0,t.scale[1],0,0,0,1);return Array.from(e.multiplyRight(n).multiplyRight(r))}function cE(t,e){const n=new Yt(jr(t)),r=new Yt(jr(e)),i=new Yt(n).invert();return Array.from(r.multiplyRight(i))}function lE(t,e,n){return{id:n,getValue:()=>hE(t[0],e),setValue:r=>{for(const i of t)dE(i,e,r)}}}function uE(t,e,n=new Map,r){return{id:r,setValue:i=>{for(const s of t)gE(s,e,i,n)}}}function fE(t,e,n={}){return{id:n.id,getValue:()=>{const r=t[e];return Array.isArray(r)?n.component===void 0?[...r]:[r[n.component]]:typeof r=="number"?[r]:[]},setValue:r=>{if(n.component!==void 0){const i=[...t[e]||[1,1,1]];i[n.component]=r[0],t[e]=i}else t[e]=r.length===1?r[0]:[...r];n.onChange?.()}}}function hE(t,e){const r=t.shaderInputs.getUniformValues().pbrMaterial?.[e.property];return Array.isArray(r)?e.component===void 0?[...r]:[r[e.component]]:typeof r=="number"?[r]:[]}function dE(t,e,n){const r=e.component!==void 0?{[e.property]:mE(pE(t,e.property),e.component,n[0])}:{[e.property]:n.length===1?n[0]:n};t.setProps({pbrMaterial:r})}function pE(t,e){const r=t.shaderInputs.getUniformValues().pbrMaterial?.[e];return Array.isArray(r)?[...r]:[]}function mE(t,e,n){const r=[...t];return r[e]=n,r}function gE(t,e,n,r){const i=bE(r,t,e);switch(e.path){case"offset":e.component!==void 0?i.offset[e.component]=n[0]:i.offset=[n[0],n[1]];break;case"rotation":i.rotation=n[0];break;case"scale":e.component!==void 0?i.scale[e.component]=n[0]:i.scale=[n[0],n[1]];break}t.setProps({pbrMaterial:{[e.uniform]:cE(e.baseTransform,i)}})}function bE(t,e,n){const r=t.get(e)||{};let i=r[n.textureSlot];return i||(i={offset:[...n.baseTransform.offset],rotation:n.baseTransform.rotation,scale:[...n.baseTransform.scale]},r[n.textureSlot]=i,t.set(e,r)),i}function yE(t,e){const n=()=>{const i=t.get(e);if(!i||!i.every(s=>typeof s=="number"||typeof s=="boolean"))throw new Error("Missing numeric animation property");return i},r=typeof n()[0]=="boolean";return{id:e,getValue:()=>n().map(Number),setValue:i=>{if(!t.set(e,r?[i[0]!==0]:[...i]))throw new Error("Animation property is not writable")}}}const vE=`#version 300 es
void main() {
  vec2 position = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(position * 2.0 - 1.0, 0.0, 1.0);
}`,_E=`#version 300 es
precision highp float;
uniform vec2 u_center;
uniform float u_radius;
out vec4 fragColor;
void main() {
  vec2 pos = (gl_FragCoord.xy - u_center) / u_radius;
  float r = length(pos);
  float edge = 1.0 - smoothstep(1.0 - 1.0 / u_radius, 1.0, r);
  float light = sqrt(max(0.0, 1.0 - r * r));
  fragColor = vec4(vec3(0.075, 0.16, 0.24) + light * vec3(0.08, 0.14, 0.20), edge);
}`;class xE{constructor(e){this.model=new Ge(e,{id:"l7-globe-surface",vs:vE,fs:_E,topology:"triangle-list",vertexCount:3,parameters:{depthWriteEnabled:!1}})}draw(e,n){const[r,i]=n.centerPixel;this.model.props.uniforms={u_center:[r,n.height-i],u_radius:n.radius},this.model.draw(e)}destroy(){this.model.destroy()}}const wE={WEBGL_depth_texture:{UNSIGNED_INT_24_8_WEBGL:34042},OES_element_index_uint:{},OES_texture_float:{},OES_texture_half_float:{HALF_FLOAT_OES:5131},EXT_color_buffer_float:{},OES_standard_derivatives:{FRAGMENT_SHADER_DERIVATIVE_HINT_OES:35723},EXT_frag_depth:{},EXT_blend_minmax:{MIN_EXT:32775,MAX_EXT:32776},EXT_shader_texture_lod:{}},SE=t=>({drawBuffersWEBGL(e){return t.drawBuffers(e)},COLOR_ATTACHMENT0_WEBGL:36064,COLOR_ATTACHMENT1_WEBGL:36065,COLOR_ATTACHMENT2_WEBGL:36066,COLOR_ATTACHMENT3_WEBGL:36067}),AE=t=>({VERTEX_ARRAY_BINDING_OES:34229,createVertexArrayOES(){return t.createVertexArray()},deleteVertexArrayOES(e){return t.deleteVertexArray(e)},isVertexArrayOES(e){return t.isVertexArray(e)},bindVertexArrayOES(e){return t.bindVertexArray(e)}}),TE=t=>({VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE:35070,drawArraysInstancedANGLE(...e){return t.drawArraysInstanced(...e)},drawElementsInstancedANGLE(...e){return t.drawElementsInstanced(...e)},vertexAttribDivisorANGLE(...e){return t.vertexAttribDivisor(...e)}});function ME(t=!0){const e=HTMLCanvasElement.prototype;if(!t&&e.originalGetContext){e.getContext=e.originalGetContext,e.originalGetContext=void 0;return}e.originalGetContext=e.getContext,e.getContext=function(n,r){if(n==="webgl"||n==="experimental-webgl"){const i=this.originalGetContext("webgl2",r);return i instanceof HTMLElement&&EE(i),i}return this.originalGetContext(n,r)}}function EE(t){t.getExtension("EXT_color_buffer_float");const e={...wE,WEBGL_disjoint_timer_query:t.getExtension("EXT_disjoint_timer_query_webgl2"),WEBGL_draw_buffers:SE(t),OES_vertex_array_object:AE(t),ANGLE_instanced_arrays:TE(t)},n=t.getExtension.bind(t);t.getExtension=function(i){const s=n(i);return s||(i in e?e[i]:null)};const r=t.getSupportedExtensions;t.getSupportedExtensions=function(){return(r.apply(t)||[])?.concat(Object.keys(e))}}let Sd=!1;async function IE(){{Nu();return}}function aV(t,e){return Nu(),t}async function CE(t){{Nu();return}}function cV(t){return null}function Nu(){Sd||(Sd=!0,B.warn("Import @luma.gl/core/webgl-debug before enabling WebGL debugging.")())}const gi=1;class LE extends i1{type="webgl";enforceWebGL2(e){ME(e)}isSupported(){return typeof WebGL2RenderingContext<"u"}isDeviceHandle(e){return typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext?!0:(typeof WebGLRenderingContext<"u"&&e instanceof WebGLRenderingContext&&B.warn("WebGL1 is not supported",e)(),!1)}async attach(e,n={}){const{WebGLDevice:r}=await Cr(async()=>{const{WebGLDevice:o}=await import("./webgl-device-DtNU-BVe.js");return{WebGLDevice:o}},__vite__mapDeps([0,1,2,3]));if(e instanceof r)return e;const i=r.getDeviceFromContext(e);if(i)return i;if(!RE(e))throw new Error("Invalid WebGL2RenderingContext");n=Ad(n),await Td(n);const s=n.createCanvasContext===!0?{}:n.createCanvasContext;return new r({...n,_handle:e,createCanvasContext:{canvas:e.canvas,autoResize:!1,...s}})}async create(e={}){const{WebGLDevice:n}=await Cr(async()=>{const{WebGLDevice:r}=await import("./webgl-device-DtNU-BVe.js");return{WebGLDevice:r}},__vite__mapDeps([0,1,2,3]));e=Ad(e),await Td(e);try{const r=new n(e);B.groupCollapsed(gi,`WebGLDevice ${r.id} created`)();const i=`${r._reused?"Reusing":"Created"} device with WebGL2 ${r.props.debug?"debug ":""}context: ${r.info.vendor}, ${r.info.renderer} for canvas: ${r.canvasContext.id}`;return B.probe(gi,i)(),B.table(gi,r.info)(),r}finally{B.groupEnd(gi)(),B.info(gi,"%cWebGL call tracing: luma.log.set('debug-webgl') ","color: white; background: blue; padding: 2px 6px; border-radius: 3px;")()}}}function RE(t){return typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext?!0:!!(t&&typeof t.createVertexArray=="function")}const NE=new LE;function Ad(t){return{...t,debug:t.debug??Mo.defaultProps.debug,debugWebGL:t.debugWebGL??Mo.defaultProps.debugWebGL,debugSpectorJS:t.debugSpectorJS??!!B.get("debug-spectorjs")}}async function Td(t){const e=[];(t.debugWebGL||t.debug)&&e.push(IE()),t.debugSpectorJS&&e.push(CE());const n=await Promise.allSettled(e);for(const r of n)r.status==="rejected"&&B.error(`Failed to initialize debug libraries ${r.reason}`)()}class Pu{constructor(e){this.device=e}static async create(e){const n=await m1.createDevice({type:"webgl",adapters:[NE],webgl:{stencil:!0},createCanvasContext:{canvas:e,useDevicePixels:!1,autoResize:!1}});return new Pu(n)}render(e){const n=this.device.beginRenderPass({clearColor:[0,0,0,0],clearStencil:0});e(n),n.end()}}class PE{constructor(e){this.map=e,this.listeners=new Set,this.onMove=()=>{const n=this.getCameraState();for(const r of this.listeners)r(n)},this.map.on("move",this.onMove)}getCameraState(){const e=this.map.getCenter();return{longitude:e.lng,latitude:e.lat,zoom:this.map.getZoom(),bearing:this.map.getBearing(),pitch:this.map.getPitch()}}getCanvas(){return this.map.redraw?.(),this.map.getCanvas?.()}createViewport(e,n,r){return new ra(this.getCameraState(),e,n,r,this.map.getRenderWorldCopies?.()??!0)}setCameraState(e){if(!this.map.jumpTo)throw new Error("[l7] 当前底图不支持设置相机");const{longitude:n,latitude:r,zoom:i,bearing:s,pitch:o}={...this.getCameraState(),...e};this.map.jumpTo({center:[n,r],zoom:i,bearing:s,pitch:o})}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){this.map.off("move",this.onMove),this.listeners.clear()}}const Md=512,BE=Math.PI*2;class OE extends ra{constructor(e,n,r,i,s){super(n,r,i,s),this.map=e,this.customViewProjection=n.pitch>0?this.buildViewProjection(n):null}get viewProjectionMatrix(){return this.customViewProjection??super.viewProjectionMatrix}project(e){const n=this.map.lngLatToContainer?.(e);if(!n)return super.project(e);const r=n.getX?.()??n.x,i=n.getY?.()??n.y;return typeof r=="number"&&typeof i=="number"?[r*this.dpr,i*this.dpr]:super.project(e)}unproject(e){const n=super.unproject(e),r=this.map.containerToLngLat?.([e[0]/this.dpr,e[1]/this.dpr]);if(!r)return n;const i=r.getLng?.()??r.lng,s=r.getLat?.()??r.lat;if(typeof i!="number"||typeof s!="number")return n;const o=Math.round((n[0]-i)/360);return[i+o*360,s]}buildViewProjection(e){const n=this.map.customCoords;if(!n)return null;try{const i=[e.longitude,e.latitude,0],s=[e.longitude+.01,e.latitude,0],o=[e.longitude,e.latitude+.01,0],[a,c,l]=n.lngLatsToCoords([i,s,o]),[u,f]=this.mercatorWorld(e.longitude,e.latitude),[h]=this.mercatorWorld(e.longitude+.01,e.latitude),[,d]=this.mercatorWorld(e.longitude,e.latitude+.01),p=[(c[0]-a[0])/(h-u),(c[1]-a[1])/(h-u),0],m=[(l[0]-a[0])/(d-f),(l[1]-a[1])/(d-f),0],g=[0,0,1/this.unitsPerMeter],v=[a[0]-p[0]*u-m[0]*f,a[1]-p[1]*u-m[1]*f,0],y=new ie([p[0],p[1],p[2],0,m[0],m[1],m[2],0,g[0],g[1],g[2],0,v[0],v[1],v[2],1]),b=n.getCameraParams();return Array.from(new ie().perspective({fovy:b.fov*Math.PI/180,aspect:this.width/this.height,near:b.near,far:b.far}).multiplyRight(new ie().lookAt({eye:b.position,center:b.lookAt,up:b.up})).multiplyRight(y).toArray())}catch{return null}}mercatorWorld(e,n){const r=Math.max(-85.05112878,Math.min(85.05112878,n));return[(e/360+.5)*Md,(.5+Math.asinh(Math.tan(r*Math.PI/180))/BE)*Md]}}const Ed=1;class FE{constructor(e){this.map=e,this.listeners=new Set,this.events=["mapmove","dragging","zoomchange","rotatechange","pitchchange"],this.onChange=()=>{const r=this.getCameraState();for(const i of this.listeners)i(r)};const n=this.map.customCoords;if(n){const r=this.map.getCenter();n.setCenter(n.lngLatsToCoords([[r.lng,r.lat]])[0])}for(const r of this.events)this.map.on(r,this.onChange)}createViewport(e,n,r){return new OE(this.map,this.getCameraState(),e,n,r)}getCameraState(){const e=this.map.getCenter();return{longitude:e.lng,latitude:e.lat,zoom:this.map.getZoom()-Ed,bearing:this.map.getRotation(),pitch:this.map.getPitch()}}getCanvas(){return this.map.getContainer().querySelector("canvas.amap-layer")??void 0}setCameraState(e){const{longitude:n,latitude:r,zoom:i}={...this.getCameraState(),...e},s=e.longitude!==void 0||e.latitude!==void 0||e.zoom!==void 0;if(s&&!this.map.setZoomAndCenter||e.bearing!==void 0&&!this.map.setRotation||e.pitch!==void 0&&!this.map.setPitch)throw new Error("[l7] 当前底图不支持设置相机");s&&this.map.setZoomAndCenter?.(i+Ed,[n,r],!0),e.bearing!==void 0&&this.map.setRotation?.(e.bearing,!0),e.pitch!==void 0&&this.map.setPitch?.(e.pitch,!0)}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){for(const e of this.events)this.map.off(e,this.onChange);this.listeners.clear()}}class Id{constructor(e,n,r=!0){this.state=e,this.mode=n,this.wrapLongitude=r,this.listeners=new Set,this.setCameraState(e)}getCameraState(){return{...this.state}}setCameraState(e){const n={...this.state,...e};if(this.mode!=="simple"){const r=this.mode==="globe"?90:85.05112878;n.latitude=Math.max(-r,Math.min(r,n.latitude))}this.mode==="none"&&!this.wrapLongitude&&(n.longitude=Math.max(-180,Math.min(180,n.longitude))),n.pitch=Math.max(0,Math.min(85,n.pitch)),this.state=n;for(const r of this.listeners)r(this.getCameraState())}createViewport(e,n,r){switch(this.mode){case"simple":return new Vx(this.state,e,n,r);case"globe":return new Jl(this.state,e,n,r);case"none":return new ra(this.state,e,n,r,this.wrapLongitude)}}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}}const Hs={longitude:0,latitude:0,zoom:3,bearing:0,pitch:0},DE=["getCenter","getZoom","getBearing","getPitch","getContainer","on","off"],UE=["getCenter","getZoom","getRotation","getPitch","getContainer","on","off"];function Kg(t,e){if(typeof t!="object"||t===null)return!1;const n=t;return e.every(r=>typeof n[r]=="function")}function qg(t){return Kg(t,DE)}function kE(t){return Kg(t,UE)}function ml(t){return qg(t)||kE(t)}function VE(t){const e=t;return typeof e?.getCameraState=="function"&&typeof e?.onCameraChange=="function"}function Cd(t){return qg(t)?{provider:new PE(t),instance:t,ownsProvider:!0}:{provider:new FE(t),instance:t,ownsProvider:!0}}async function jE(t,e){if(!e)return{provider:new Id(Hs,"none"),instance:null,ownsProvider:!0};if(VE(e))return{provider:e,instance:null,ownsProvider:!1};if(ml(e))return Cd(e);if(typeof e=="function"){const n=await e(t);if(!ml(n))throw new Error("[l7] 底图工厂返回值不是受支持的底图实例（maplibre 形状或高德形状）");return Cd(n)}if(e.type==="none"||e.type==="simple"||e.type==="globe")return{provider:new Id({longitude:e.center?.[0]??Hs.longitude,latitude:e.center?.[1]??Hs.latitude,zoom:e.zoom??(e.type==="none"?Hs.zoom:0),bearing:e.bearing??0,pitch:e.pitch??0},e.type,e.type==="none"?e.wrapLongitude:void 0),instance:null,ownsProvider:!0};throw new Error("[l7] 不支持的 map 输入：需为底图工厂、底图实例、CameraProvider 或 none / simple / globe 配置")}class Bu{constructor(e){this.host=document.createElement("div"),this.id=e.id,this.type=e.type,this.config={...e}}get options(){return this.config}update(e){const n=this.config;this.config={...n,...e,id:this.id,type:this.type},this.onUpdate(n)}destroy(){this.host.remove()}}const GE=`
.l7-ui { position: absolute; inset: 0; z-index: 3; overflow: hidden; pointer-events: none; }
.l7-control-host { position: absolute; width: max-content; pointer-events: auto; }
.l7-control-toolbar { display: flex; gap: 6px; }
.l7-control-group, .l7-popup { border: 1px solid #d5dce4; border-radius: 5px; background: #fff; }
.l7-control-group { display: flex; width: max-content; overflow: hidden; }
.l7-control-host[data-direction='vertical'] :is(.l7-control-toolbar, .l7-control-group) { flex-direction: column; }
.l7-control-button { display: grid; place-items: center; box-sizing: border-box; min-width: 30px; height: 30px;
  padding: 0 6px; border: 0; color: #344252; background: #fff; font: 13px/1 system-ui, sans-serif;
  white-space: nowrap; cursor: pointer; }
.l7-control-button + .l7-control-button { border-left: 1px solid #e7ebf0; }
.l7-control-host[data-direction='vertical'] .l7-control-button + .l7-control-button {
  border-left: 0; border-top: 1px solid #e7ebf0; }
.l7-control-button:hover { background: #f1f5f9; }
.l7-control-button:active { background: #e2e8f0; }
.l7-control-button:focus-visible { outline: 2px solid #1764d5; outline-offset: -2px; }
.l7-control-button:disabled { opacity: 0.5; cursor: default; }
.l7-control-reset-icon { box-sizing: border-box; width: 13px; height: 13px; border: 1px solid currentColor;
  border-radius: 50%; background: radial-gradient(circle, currentColor 1.5px, transparent 1.5px); }
.l7-scale { position: absolute; box-sizing: border-box; width: var(--l7-scale-length); border: 1px solid currentColor;
  --l7-scale-background: rgba(255, 255, 255, 0.88);
  background: var(--l7-scale-background); color: #344252; text-align: center;
  font: 11px/14px system-ui, sans-serif; white-space: nowrap; }
.l7-scale[data-side='top'] { border-bottom: 0; }
.l7-scale[data-side='bottom'] { border-top: 0; }
.l7-scale:is([data-side='left'], [data-side='right']):not([hidden]) { display: grid; align-items: center;
  width: max-content; height: var(--l7-scale-length); border: 0; background: transparent; }
.l7-scale:is([data-side='left'], [data-side='right'])::before { content: ''; position: absolute;
  inset-block: 0; box-sizing: border-box; width: 6px; border: 1px solid currentColor; }
.l7-scale[data-side='left'] { padding-left: 8px; }
.l7-scale[data-side='left']::before { left: 0; border-right: 0; }
.l7-scale[data-side='right'] { padding-right: 8px; }
.l7-scale[data-side='right']::before { right: 0; border-left: 0; }
.l7-scale:is([data-side='left'], [data-side='right']) .l7-scale-label {
  writing-mode: vertical-rl; text-orientation: sideways;
  padding: 3px 0; border-radius: 2px; background: var(--l7-scale-background); }
.l7-scale[data-side='left'] .l7-scale-label { transform: rotate(180deg); }
.l7-popup { position: absolute; transform: translate(-50%, calc(-100% - 5px)); pointer-events: auto;
  align-items: flex-start; gap: 6px; padding: 5px 7px; color: #344252;
  font: 13px/24px system-ui, sans-serif; }
.l7-popup:not([hidden]) { display: flex; }
.l7-popup::after { content: ''; position: absolute; bottom: -4px; left: 50%; box-sizing: border-box;
  width: 8px; height: 8px; transform: translateX(-50%) rotate(45deg); pointer-events: none;
  border: solid #d5dce4; border-width: 0 1px 1px 0; background: #fff; }
.l7-popup-close { flex: none; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 3px;
  background: transparent; color: #6b7280; font: 14px/1 system-ui, sans-serif; cursor: pointer; }
.l7-popup-close:hover { background: #f1f5f9; }
.l7-popup-close:focus-visible { outline: 2px solid #1764d5; }
`;function $E(t){const e=document.createElement("div");e.className="l7-ui";const n=document.createElement("style");n.textContent=GE,e.append(n);for(const r of["pointerdown","mousedown","click","dblclick","contextmenu","touchstart","wheel"])e.addEventListener(r,i=>i.stopPropagation());return t.append(e),e}const Xg={"top-left":[0,0],top:[50,0],"top-right":[100,0],"left-top":[0,0],left:[0,50],"left-bottom":[0,100],"right-top":[100,0],right:[100,50],"right-bottom":[100,100],"bottom-left":[0,100],bottom:[50,100],"bottom-right":[100,100]};function zE(t,e,n,r=!1){const{width:i,height:s,dpr:o,projection:a}=t,c=Math.min(e/10,(r?s:i)/o/4);if(!(c>0)||!Number.isFinite(c))return null;const l=[i/2,s/2],u=[...l];u[r?1:0]+=c*o;const f=t.unproject(l),h=t.unproject(u);if(![...f,...h].every(Number.isFinite))return null;let d;if(a==="simple")d=Math.hypot(h[0]-f[0],h[1]-f[1]);else{const x=Math.PI/180,S=f[1]*x,I=h[1]*x,L=Math.sin((I-S)/2),N=Math.sin((h[0]-f[0])*x/2),P=L**2+Math.cos(S)*Math.cos(I)*N**2;d=2*63710088e-1*Math.asin(Math.sqrt(Math.min(1,Math.max(0,P))))}const p=d*e/c;if(!(p>0)||!Number.isFinite(p))return null;const m=n==="imperial"?p>=1609.344?1609.344:.3048:p>=1e3?1e3:1,g=n==="imperial"?m===1609.344?"mi":"ft":m===1e3?"km":"m",v=p/m,y=10**Math.floor(Math.log10(v)),b=v/y,_=(b>=5?5:b>=2?2:1)*y;return{length:e*_/v,label:`${Number(_.toPrecision(10))} ${g}`}}const HE=["zoom-in","zoom-out"];class WE extends Bu{constructor(e,n,r,i){super(r),this.map=e,this.toolbar=document.createElement("div"),this.builtInButtons={"zoom-in":{id:"zoom-in",label:"放大地图",icon:"+",onClick:({map:s})=>s.setZoom(s.getZoom()+1)},"zoom-out":{id:"zoom-out",label:"缩小地图",icon:"−",onClick:({map:s})=>s.setZoom(s.getZoom()-1)},"reset-view":{id:"reset-view",label:"重置视角",icon:"",iconClass:"l7-control-reset-icon",onClick:({map:s})=>s.setCamera(i)}},this.host.className="l7-control-host",this.toolbar.className="l7-control-toolbar",this.toolbar.setAttribute("role","group"),this.toolbar.setAttribute("aria-label","地图控件"),this.setButtons(r.buttons),this.place(),this.host.append(this.toolbar),n.append(this.host)}refresh(){}destroy(){this.buttonEvents?.abort(),super.destroy()}onUpdate(e){this.config.buttons!==e.buttons&&this.setButtons(this.config.buttons),this.place()}place(){const{position:e="top-right",offsetX:n=0,offsetY:r=0,visible:i=!0}=this.config,[s,o]=Xg[e];this.host.dataset.direction=e.startsWith("left")||e.startsWith("right")?"vertical":"horizontal",this.host.style.left=`${s}%`,this.host.style.top=`${o}%`,this.host.style.transform=`translate(${-s}%, ${-o}%) translate(${n}px, ${r}px)`,this.host.hidden=!i||!this.toolbar.childElementCount}setButtons(e=HE){const n=e.every(s=>Array.isArray(s))?e:[e],r=new AbortController,i=n.filter(s=>s.length).map(s=>{const o=document.createElement("div");return o.className="l7-control-group",o.append(...s.map(a=>this.createButton(a,r.signal))),o});this.buttonEvents?.abort(),this.buttonEvents=r,this.toolbar.replaceChildren(...i)}createButton(e,n){const r=typeof e=="string"?this.builtInButtons[e]:void 0,i=r??e,{icon:s,label:o}=i,a=document.createElement("button");a.className="l7-control-button",a.type="button",a.title=o,a.setAttribute("aria-label",o),a.dataset.action=i.id;const c=document.createElement("span");return c.setAttribute("aria-hidden","true"),r?.iconClass&&(c.className=r.iconClass),c.append(s),a.append(c),r&&(a.disabled=!this.map.canSetCamera()),a.addEventListener("click",l=>{i.onClick({map:this.map,event:l})},{signal:n}),a}}class KE extends Bu{constructor(e,n,r){super(r),this.map=e,this.content=document.createElement("div"),this.close=document.createElement("button"),this.events=new AbortController,this.host.className="l7-popup",this.content.className="l7-popup-content",this.close.className="l7-popup-close",this.close.type="button",this.close.setAttribute("aria-label","关闭弹窗"),this.close.textContent="×",this.close.addEventListener("click",()=>this.update({visible:!1}),{signal:this.events.signal}),this.host.append(this.content,this.close),n.append(this.host),this.setContent(),this.place()}onUpdate(e){this.config.content!==e.content&&this.setContent(),this.place()}refresh(){this.place()}place(){const{coordinates:e,visible:n=!0,closeButton:r=!0,offsetX:i=0,offsetY:s=0}=this.config,o=this.map.project(e);this.host.hidden=!n||!o,this.close.hidden=!r,o&&(this.host.style.left=`${o[0]+i}px`,this.host.style.top=`${o[1]+s}px`)}destroy(){this.events.abort(),super.destroy()}setContent(){this.content.replaceChildren(this.config.content)}}class qE extends Bu{constructor(e,n,r){super(n),this.viewport=r,this.label=document.createElement("span"),this.host.className="l7-scale",this.label.className="l7-scale-label",this.host.append(this.label),e.append(this.host),this.refresh(r)}onUpdate(){this.refresh(this.viewport)}refresh(e){this.viewport=e;const{visible:n=!0,position:r="bottom-left",offsetX:i=0,offsetY:s=0,maxWidth:o=100,unit:a="metric"}=this.config,[c]=r.split("-"),l=c==="left"||c==="right",[u,f]=Xg[r];this.host.dataset.side=c,this.host.style.left=`${u}%`,this.host.style.top=`${f}%`,this.host.style.transform=`translate(${-u}%, ${-f}%) translate(${i}px, ${s}px)`;const h=zE(e,o,a,l);this.host.hidden=!n||!h,h&&(this.host.style.setProperty("--l7-scale-length",`${h.length}px`),this.label.textContent=h.label)}}function tn(t){if(Array.isArray(t)){if(t.length!==4||t.some(n=>!Number.isFinite(n)||n<0||n>1))throw new Error(`Unsupported color: ${JSON.stringify(t)}`);return[...t]}if(!t.startsWith("#"))throw new Error(`Unsupported color: ${t}`);let e=t.slice(1);if(e.length===3&&(e=e.split("").map(n=>n+n).join("")),e.length!==6&&e.length!==8||!/^[0-9a-f]+$/i.test(e))throw new Error(`Unsupported color: ${t}`);return[parseInt(e.slice(0,2),16)/255,parseInt(e.slice(2,4),16)/255,parseInt(e.slice(4,6),16)/255,e.length===8?parseInt(e.slice(6,8),16)/255:1]}function XE(t){const e=typeof t=="string"?document.getElementById(t)??document.querySelector(t):t;if(!(e instanceof HTMLElement))throw new Error("[l7] container 必填：除实例直传外，工厂/裸跑/Provider 形态都需提供容器");return e}function Ws(t,e,n){const r=e.getBoundingClientRect();return[(t.clientX-r.left)*(n.width/r.width),(t.clientY-r.top)*(n.height/r.height)]}const Ld=new TextDecoder("utf-8"),Yg=Ld.decode.bind(Ld),YE=new TextEncoder,Zr=t=>YE.encode(t),zn=t=>typeof t=="function",Jg=t=>t!=null&&Object(t)===t,JE=t=>Jg(t)&&"done"in t&&"value"in t,ZE=t=>Jg(t)&&zn(t.clear)&&zn(t.bytes)&&zn(t.position)&&zn(t.setPosition)&&zn(t.capacity)&&zn(t.getBufferIdentifier)&&zn(t.createLong),QE=typeof SharedArrayBuffer<"u"?SharedArrayBuffer:ArrayBuffer;function eI(t,e,n=0,r=e.byteLength){const i=t.byteLength,s=new Uint8Array(t.buffer,t.byteOffset,i),o=new Uint8Array(e.buffer,e.byteOffset,Math.min(r,i));return s.set(o,n),t}function Ve(t,e){let n=JE(e)?e.value:e;return n instanceof t?t===Uint8Array?new t(n.buffer,n.byteOffset,n.byteLength):n:n?(typeof n=="string"&&(n=Zr(n)),n instanceof ArrayBuffer?new t(n):n instanceof QE?new t(n):ZE(n)?Ve(t,n.bytes()):ArrayBuffer.isView(n)?n.byteLength<=0?new t(0):new t(n.buffer,n.byteOffset,n.byteLength/t.BYTES_PER_ELEMENT):t.from(n)):new t(0)}const bi=t=>Ve(Int32Array,t),dc=t=>Ve(BigInt64Array,t),Se=t=>Ve(Uint8Array,t);function tI(t,e){let n=0;const r=t.length;if(r!==e.length)return!1;if(r>0)do if(t[n]!==e[n])return!1;while(++n<r);return!0}var gl;(function(t){t[t.V1=0]="V1",t[t.V2=1]="V2",t[t.V3=2]="V3",t[t.V4=3]="V4",t[t.V5=4]="V5"})(gl||(gl={}));var nn;(function(t){t[t.Sparse=0]="Sparse",t[t.Dense=1]="Dense"})(nn||(nn={}));var st;(function(t){t[t.HALF=0]="HALF",t[t.SINGLE=1]="SINGLE",t[t.DOUBLE=2]="DOUBLE"})(st||(st={}));var rn;(function(t){t[t.DAY=0]="DAY",t[t.MILLISECOND=1]="MILLISECOND"})(rn||(rn={}));var re;(function(t){t[t.SECOND=0]="SECOND",t[t.MILLISECOND=1]="MILLISECOND",t[t.MICROSECOND=2]="MICROSECOND",t[t.NANOSECOND=3]="NANOSECOND"})(re||(re={}));var vt;(function(t){t[t.YEAR_MONTH=0]="YEAR_MONTH",t[t.DAY_TIME=1]="DAY_TIME",t[t.MONTH_DAY_NANO=2]="MONTH_DAY_NANO"})(vt||(vt={}));var w;(function(t){t[t.NONE=0]="NONE",t[t.Null=1]="Null",t[t.Int=2]="Int",t[t.Float=3]="Float",t[t.Binary=4]="Binary",t[t.Utf8=5]="Utf8",t[t.Bool=6]="Bool",t[t.Decimal=7]="Decimal",t[t.Date=8]="Date",t[t.Time=9]="Time",t[t.Timestamp=10]="Timestamp",t[t.Interval=11]="Interval",t[t.List=12]="List",t[t.Struct=13]="Struct",t[t.Union=14]="Union",t[t.FixedSizeBinary=15]="FixedSizeBinary",t[t.FixedSizeList=16]="FixedSizeList",t[t.Map=17]="Map",t[t.Duration=18]="Duration",t[t.LargeBinary=19]="LargeBinary",t[t.LargeUtf8=20]="LargeUtf8",t[t.LargeList=21]="LargeList",t[t.BinaryView=23]="BinaryView",t[t.Utf8View=24]="Utf8View",t[t.Dictionary=-1]="Dictionary",t[t.Int8=-2]="Int8",t[t.Int16=-3]="Int16",t[t.Int32=-4]="Int32",t[t.Int64=-5]="Int64",t[t.Uint8=-6]="Uint8",t[t.Uint16=-7]="Uint16",t[t.Uint32=-8]="Uint32",t[t.Uint64=-9]="Uint64",t[t.Float16=-10]="Float16",t[t.Float32=-11]="Float32",t[t.Float64=-12]="Float64",t[t.DateDay=-13]="DateDay",t[t.DateMillisecond=-14]="DateMillisecond",t[t.TimestampSecond=-15]="TimestampSecond",t[t.TimestampMillisecond=-16]="TimestampMillisecond",t[t.TimestampMicrosecond=-17]="TimestampMicrosecond",t[t.TimestampNanosecond=-18]="TimestampNanosecond",t[t.TimeSecond=-19]="TimeSecond",t[t.TimeMillisecond=-20]="TimeMillisecond",t[t.TimeMicrosecond=-21]="TimeMicrosecond",t[t.TimeNanosecond=-22]="TimeNanosecond",t[t.DenseUnion=-23]="DenseUnion",t[t.SparseUnion=-24]="SparseUnion",t[t.IntervalDayTime=-25]="IntervalDayTime",t[t.IntervalYearMonth=-26]="IntervalYearMonth",t[t.DurationSecond=-27]="DurationSecond",t[t.DurationMillisecond=-28]="DurationMillisecond",t[t.DurationMicrosecond=-29]="DurationMicrosecond",t[t.DurationNanosecond=-30]="DurationNanosecond",t[t.IntervalMonthDayNano=-31]="IntervalMonthDayNano"})(w||(w={}));var Ut;(function(t){t[t.OFFSET=0]="OFFSET",t[t.DATA=1]="DATA",t[t.VALIDITY=2]="VALIDITY",t[t.TYPE=3]="TYPE"})(Ut||(Ut={}));const nI=void 0;function rr(t){if(t===null)return"null";if(t===nI)return"undefined";switch(typeof t){case"number":return`${t}`;case"bigint":return`${t}`;case"string":return`"${t}"`}return typeof t[Symbol.toPrimitive]=="function"?t[Symbol.toPrimitive]("string"):ArrayBuffer.isView(t)?t instanceof BigInt64Array||t instanceof BigUint64Array?`[${[...t].map(e=>rr(e))}]`:`[${t}]`:ArrayBuffer.isView(t)?`[${t}]`:JSON.stringify(t,(e,n)=>typeof n=="bigint"?`${n}`:n)}function Je(t){if(typeof t=="bigint"&&(t<Number.MIN_SAFE_INTEGER||t>Number.MAX_SAFE_INTEGER))throw new TypeError(`${t} is not safe to convert to a number.`);return Number(t)}function Zg(t,e){return Je(t/e)+Je(t%e)/Je(e)}const rI=Symbol.for("isArrowBigNum");function Gt(t,...e){return e.length===0?Object.setPrototypeOf(Ve(this.TypedArray,t),this.constructor.prototype):Object.setPrototypeOf(new this.TypedArray(t,...e),this.constructor.prototype)}Gt.prototype[rI]=!0;Gt.prototype.toJSON=function(){return`"${qi(this)}"`};Gt.prototype.valueOf=function(t){return Qg(this,t)};Gt.prototype.toString=function(){return qi(this)};Gt.prototype[Symbol.toPrimitive]=function(t="default"){switch(t){case"number":return Qg(this);case"string":return qi(this);case"default":return oI(this)}return qi(this)};function Br(...t){return Gt.apply(this,t)}function Or(...t){return Gt.apply(this,t)}function Ki(...t){return Gt.apply(this,t)}Object.setPrototypeOf(Br.prototype,Object.create(Int32Array.prototype));Object.setPrototypeOf(Or.prototype,Object.create(Uint32Array.prototype));Object.setPrototypeOf(Ki.prototype,Object.create(Uint32Array.prototype));Object.assign(Br.prototype,Gt.prototype,{constructor:Br,signed:!0,TypedArray:Int32Array,BigIntArray:BigInt64Array});Object.assign(Or.prototype,Gt.prototype,{constructor:Or,signed:!1,TypedArray:Uint32Array,BigIntArray:BigUint64Array});Object.assign(Ki.prototype,Gt.prototype,{constructor:Ki,signed:!0,TypedArray:Uint32Array,BigIntArray:BigUint64Array});const iI=BigInt(4294967296)*BigInt(4294967296),sI=iI-BigInt(1);function Qg(t,e){const{buffer:n,byteOffset:r,byteLength:i,signed:s}=t,o=new BigUint64Array(n,r,i/8),a=s&&o.at(-1)&BigInt(1)<<BigInt(63);let c=BigInt(0),l=0;if(a){for(const u of o)c|=(u^sI)*(BigInt(1)<<BigInt(64*l++));c*=BigInt(-1),c-=BigInt(1)}else for(const u of o)c|=u*(BigInt(1)<<BigInt(64*l++));if(typeof e=="number"&&e>0){const u=BigInt("1".padEnd(e+1,"0")),f=c/u,h=a?-(c%u):c%u,d=Je(f),p=`${h}`.padStart(e,"0");return+`${a&&d===0?"-":""}${d}.${p}`}return Je(c)}function qi(t){if(t.byteLength===8)return`${new t.BigIntArray(t.buffer,t.byteOffset,1)[0]}`;if(!t.signed)return pc(t);let e=new Uint16Array(t.buffer,t.byteOffset,t.byteLength/2);if(new Int16Array([e.at(-1)])[0]>=0)return pc(t);e=e.slice();let r=1;for(let s=0;s<e.length;s++){const o=e[s],a=~o+r;e[s]=a,r&=o===0?1:0}return`-${pc(e)}`}function oI(t){return t.byteLength===8?new t.BigIntArray(t.buffer,t.byteOffset,1)[0]:qi(t)}function pc(t){let e="";const n=new Uint32Array(2);let r=new Uint16Array(t.buffer,t.byteOffset,t.byteLength/2);const i=new Uint32Array((r=new Uint16Array(r).reverse()).buffer);let s=-1;const o=r.length-1;do{for(n[0]=r[s=0];s<o;)r[s++]=n[1]=n[0]/10,n[0]=(n[0]-n[1]*10<<16)+r[s];r[s]=n[1]=n[0]/10,n[0]=n[0]-n[1]*10,e=`${n[0]}${e}`}while(i[0]||i[1]||i[2]||i[3]);return e??"0"}class Ou{static new(e,n){switch(n){case!0:return new Br(e);case!1:return new Or(e)}switch(e.constructor){case Int8Array:case Int16Array:case Int32Array:case BigInt64Array:return new Br(e)}return e.byteLength===16?new Ki(e):new Or(e)}static signed(e){return new Br(e)}static unsigned(e){return new Or(e)}static decimal(e){return new Ki(e)}constructor(e,n){return Ou.new(e,n)}}var eb,tb,nb,rb,ib,sb,ob,ab,cb,lb,ub,fb,hb,db,pb,mb,gb,bb,yb,vb,_b,xb,wb,Sb,Ab;const Tb=Symbol.for("apache-arrow/DataType");class te{static isDataType(e){return e?.[Tb]===!0}static isNull(e){return e?.typeId===w.Null}static isInt(e){return e?.typeId===w.Int}static isFloat(e){return e?.typeId===w.Float}static isBinary(e){return e?.typeId===w.Binary}static isBinaryView(e){return e?.typeId===w.BinaryView}static isLargeBinary(e){return e?.typeId===w.LargeBinary}static isUtf8(e){return e?.typeId===w.Utf8}static isUtf8View(e){return e?.typeId===w.Utf8View}static isLargeUtf8(e){return e?.typeId===w.LargeUtf8}static isBool(e){return e?.typeId===w.Bool}static isDecimal(e){return e?.typeId===w.Decimal}static isDate(e){return e?.typeId===w.Date}static isTime(e){return e?.typeId===w.Time}static isTimestamp(e){return e?.typeId===w.Timestamp}static isInterval(e){return e?.typeId===w.Interval}static isDuration(e){return e?.typeId===w.Duration}static isList(e){return e?.typeId===w.List}static isLargeList(e){return e?.typeId===w.LargeList}static isStruct(e){return e?.typeId===w.Struct}static isUnion(e){return e?.typeId===w.Union}static isFixedSizeBinary(e){return e?.typeId===w.FixedSizeBinary}static isFixedSizeList(e){return e?.typeId===w.FixedSizeList}static isMap(e){return e?.typeId===w.Map}static isDictionary(e){return e?.typeId===w.Dictionary}static isDenseUnion(e){return te.isUnion(e)&&e.mode===nn.Dense}static isSparseUnion(e){return te.isUnion(e)&&e.mode===nn.Sparse}constructor(e){this.typeId=e}}eb=Symbol.toStringTag;te[eb]=(t=>(t.children=null,t.ArrayType=Array,t.OffsetArrayType=Int32Array,t[Tb]=!0,t[Symbol.toStringTag]="DataType"))(te.prototype);class Xi extends te{constructor(){super(w.Null)}toString(){return"Null"}}tb=Symbol.toStringTag;Xi[tb]=(t=>t[Symbol.toStringTag]="Null")(Xi.prototype);class sn extends te{constructor(e,n){super(w.Int),this.isSigned=e,this.bitWidth=n}get ArrayType(){switch(this.bitWidth){case 8:return this.isSigned?Int8Array:Uint8Array;case 16:return this.isSigned?Int16Array:Uint16Array;case 32:return this.isSigned?Int32Array:Uint32Array;case 64:return this.isSigned?BigInt64Array:BigUint64Array}throw new Error(`Unrecognized ${this[Symbol.toStringTag]} type`)}toString(){return`${this.isSigned?"I":"Ui"}nt${this.bitWidth}`}}nb=Symbol.toStringTag;sn[nb]=(t=>(t.isSigned=null,t.bitWidth=null,t[Symbol.toStringTag]="Int"))(sn.prototype);class Mb extends sn{constructor(){super(!0,8)}get ArrayType(){return Int8Array}}class Eb extends sn{constructor(){super(!0,16)}get ArrayType(){return Int16Array}}class Fu extends sn{constructor(){super(!0,32)}get ArrayType(){return Int32Array}}class Du extends sn{constructor(){super(!0,64)}get ArrayType(){return BigInt64Array}}class Ib extends sn{constructor(){super(!1,8)}get ArrayType(){return Uint8Array}}class Cb extends sn{constructor(){super(!1,16)}get ArrayType(){return Uint16Array}}class Lb extends sn{constructor(){super(!1,32)}get ArrayType(){return Uint32Array}}class Rb extends sn{constructor(){super(!1,64)}get ArrayType(){return BigUint64Array}}Object.defineProperty(Mb.prototype,"ArrayType",{value:Int8Array});Object.defineProperty(Eb.prototype,"ArrayType",{value:Int16Array});Object.defineProperty(Fu.prototype,"ArrayType",{value:Int32Array});Object.defineProperty(Du.prototype,"ArrayType",{value:BigInt64Array});Object.defineProperty(Ib.prototype,"ArrayType",{value:Uint8Array});Object.defineProperty(Cb.prototype,"ArrayType",{value:Uint16Array});Object.defineProperty(Lb.prototype,"ArrayType",{value:Uint32Array});Object.defineProperty(Rb.prototype,"ArrayType",{value:BigUint64Array});class Yi extends te{constructor(e){super(w.Float),this.precision=e}get ArrayType(){switch(this.precision){case st.HALF:return Uint16Array;case st.SINGLE:return Float32Array;case st.DOUBLE:return Float64Array}throw new Error(`Unrecognized ${this[Symbol.toStringTag]} type`)}toString(){return`Float${this.precision<<5||16}`}}rb=Symbol.toStringTag;Yi[rb]=(t=>(t.precision=null,t[Symbol.toStringTag]="Float"))(Yi.prototype);class aI extends Yi{constructor(){super(st.HALF)}}class Nb extends Yi{constructor(){super(st.SINGLE)}}class ha extends Yi{constructor(){super(st.DOUBLE)}}Object.defineProperty(aI.prototype,"ArrayType",{value:Uint16Array});Object.defineProperty(Nb.prototype,"ArrayType",{value:Float32Array});Object.defineProperty(ha.prototype,"ArrayType",{value:Float64Array});class Rd extends te{constructor(){super(w.Binary)}toString(){return"Binary"}}ib=Symbol.toStringTag;Rd[ib]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="Binary"))(Rd.prototype);class ye extends te{constructor(){super(w.BinaryView)}toString(){return"BinaryView"}}sb=Symbol.toStringTag;ye.ELEMENT_WIDTH=16;ye.INLINE_CAPACITY=12;ye.LENGTH_OFFSET=0;ye.INLINE_OFFSET=4;ye.BUFFER_INDEX_OFFSET=8;ye.BUFFER_OFFSET_OFFSET=12;ye[sb]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="BinaryView"))(ye.prototype);class Nd extends te{constructor(){super(w.LargeBinary)}toString(){return"LargeBinary"}}ob=Symbol.toStringTag;Nd[ob]=(t=>(t.ArrayType=Uint8Array,t.OffsetArrayType=BigInt64Array,t[Symbol.toStringTag]="LargeBinary"))(Nd.prototype);class bl extends te{constructor(){super(w.Utf8)}toString(){return"Utf8"}}ab=Symbol.toStringTag;bl[ab]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="Utf8"))(bl.prototype);class Ji extends te{constructor(){super(w.Utf8View)}toString(){return"Utf8View"}}cb=Symbol.toStringTag;Ji.ELEMENT_WIDTH=ye.ELEMENT_WIDTH;Ji.INLINE_CAPACITY=ye.INLINE_CAPACITY;Ji[cb]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="Utf8View"))(Ji.prototype);class Pd extends te{constructor(){super(w.LargeUtf8)}toString(){return"LargeUtf8"}}lb=Symbol.toStringTag;Pd[lb]=(t=>(t.ArrayType=Uint8Array,t.OffsetArrayType=BigInt64Array,t[Symbol.toStringTag]="LargeUtf8"))(Pd.prototype);class yl extends te{constructor(){super(w.Bool)}toString(){return"Bool"}}ub=Symbol.toStringTag;yl[ub]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="Bool"))(yl.prototype);class Bd extends te{constructor(e,n,r=128){super(w.Decimal),this.scale=e,this.precision=n,this.bitWidth=r}toString(){return`Decimal[${this.precision}e${this.scale>0?"+":""}${this.scale}]`}}fb=Symbol.toStringTag;Bd[fb]=(t=>(t.scale=null,t.precision=null,t.ArrayType=Uint32Array,t[Symbol.toStringTag]="Decimal"))(Bd.prototype);class Uo extends te{constructor(e){super(w.Date),this.unit=e}toString(){return`Date${(this.unit+1)*32}<${rn[this.unit]}>`}get ArrayType(){return this.unit===rn.DAY?Int32Array:BigInt64Array}}hb=Symbol.toStringTag;Uo[hb]=(t=>(t.unit=null,t[Symbol.toStringTag]="Date"))(Uo.prototype);class lV extends Uo{constructor(){super(rn.DAY)}}class uV extends Uo{constructor(){super(rn.MILLISECOND)}}class Gr extends te{constructor(e,n){super(w.Time),this.unit=e,this.bitWidth=n}toString(){return`Time${this.bitWidth}<${re[this.unit]}>`}get ArrayType(){switch(this.bitWidth){case 32:return Int32Array;case 64:return BigInt64Array}throw new Error(`Unrecognized ${this[Symbol.toStringTag]} type`)}}db=Symbol.toStringTag;Gr[db]=(t=>(t.unit=null,t.bitWidth=null,t[Symbol.toStringTag]="Time"))(Gr.prototype);class fV extends Gr{constructor(){super(re.SECOND,32)}}class hV extends Gr{constructor(){super(re.MILLISECOND,32)}}class dV extends Gr{constructor(){super(re.MICROSECOND,64)}}class pV extends Gr{constructor(){super(re.NANOSECOND,64)}}class $r extends te{constructor(e,n){super(w.Timestamp),this.unit=e,this.timezone=n}toString(){return`Timestamp<${re[this.unit]}${this.timezone?`, ${this.timezone}`:""}>`}}pb=Symbol.toStringTag;$r[pb]=(t=>(t.unit=null,t.timezone=null,t.ArrayType=BigInt64Array,t[Symbol.toStringTag]="Timestamp"))($r.prototype);class mV extends $r{constructor(e){super(re.SECOND,e)}}class cI extends $r{constructor(e){super(re.MILLISECOND,e)}}class gV extends $r{constructor(e){super(re.MICROSECOND,e)}}class bV extends $r{constructor(e){super(re.NANOSECOND,e)}}class ko extends te{constructor(e){super(w.Interval),this.unit=e}toString(){return`Interval<${vt[this.unit]}>`}}mb=Symbol.toStringTag;ko[mb]=(t=>(t.unit=null,t.ArrayType=Int32Array,t[Symbol.toStringTag]="Interval"))(ko.prototype);class yV extends ko{constructor(){super(vt.DAY_TIME)}}class vV extends ko{constructor(){super(vt.YEAR_MONTH)}}class Od extends te{constructor(e){super(w.Duration),this.unit=e}toString(){return`Duration<${re[this.unit]}>`}}gb=Symbol.toStringTag;Od[gb]=(t=>(t.unit=null,t.ArrayType=BigInt64Array,t[Symbol.toStringTag]="Duration"))(Od.prototype);class gn extends te{constructor(e){super(w.List),this.children=[e]}toString(){return`List<${this.valueType}>`}get valueType(){return this.children[0].type}get valueField(){return this.children[0]}get ArrayType(){return this.valueType.ArrayType}}bb=Symbol.toStringTag;gn[bb]=(t=>(t.children=null,t[Symbol.toStringTag]="List"))(gn.prototype);class vl extends te{constructor(e){super(w.LargeList),this.children=[e]}toString(){return`LargeList<${this.valueType}>`}get valueType(){return this.children[0].type}get valueField(){return this.children[0]}get ArrayType(){return this.valueType.ArrayType}}yb=Symbol.toStringTag;vl[yb]=(t=>(t.children=null,t.OffsetArrayType=BigInt64Array,t[Symbol.toStringTag]="LargeList"))(vl.prototype);class Mt extends te{constructor(e){super(w.Struct),this.children=e}toString(){return`Struct<{${this.children.map(e=>`${e.name}:${e.type}`).join(", ")}}>`}}vb=Symbol.toStringTag;Mt[vb]=(t=>(t.children=null,t[Symbol.toStringTag]="Struct"))(Mt.prototype);class _l extends te{constructor(e,n,r){super(w.Union),this.mode=e,this.children=r,this.typeIds=n=Int32Array.from(n),this.typeIdToChildIndex=n.reduce((i,s,o)=>(i[s]=o)&&i||i,Object.create(null))}toString(){return`${this[Symbol.toStringTag]}<${this.children.map(e=>`${e.type}`).join(" | ")}>`}}_b=Symbol.toStringTag;_l[_b]=(t=>(t.mode=null,t.typeIds=null,t.children=null,t.typeIdToChildIndex=null,t.ArrayType=Int8Array,t[Symbol.toStringTag]="Union"))(_l.prototype);class Fd extends te{constructor(e){super(w.FixedSizeBinary),this.byteWidth=e}toString(){return`FixedSizeBinary[${this.byteWidth}]`}}xb=Symbol.toStringTag;Fd[xb]=(t=>(t.byteWidth=null,t.ArrayType=Uint8Array,t[Symbol.toStringTag]="FixedSizeBinary"))(Fd.prototype);class ir extends te{constructor(e,n){super(w.FixedSizeList),this.listSize=e,this.children=[n]}get valueType(){return this.children[0].type}get valueField(){return this.children[0]}get ArrayType(){return this.valueType.ArrayType}toString(){return`FixedSizeList[${this.listSize}]<${this.valueType}>`}}wb=Symbol.toStringTag;ir[wb]=(t=>(t.children=null,t.listSize=null,t[Symbol.toStringTag]="FixedSizeList"))(ir.prototype);class xl extends te{constructor(e,n=!1){var r,i,s;if(super(w.Map),this.children=[e],this.keysSorted=n,e&&(e.name="entries",!((r=e?.type)===null||r===void 0)&&r.children)){const o=(i=e?.type)===null||i===void 0?void 0:i.children[0];o&&(o.name="key");const a=(s=e?.type)===null||s===void 0?void 0:s.children[1];a&&(a.name="value")}}get keyType(){return this.children[0].type.children[0].type}get valueType(){return this.children[0].type.children[1].type}get childType(){return this.children[0].type}toString(){return`Map<{${this.children[0].type.children.map(e=>`${e.name}:${e.type}`).join(", ")}}>`}}Sb=Symbol.toStringTag;xl[Sb]=(t=>(t.children=null,t.keysSorted=null,t[Symbol.toStringTag]="Map_"))(xl.prototype);const lI=(t=>()=>++t)(-1);class Vo extends te{constructor(e,n,r,i){super(w.Dictionary),this.indices=n,this.dictionary=e,this.isOrdered=i||!1,this.id=r==null?lI():Je(r)}get children(){return this.dictionary.children}get valueType(){return this.dictionary}get ArrayType(){return this.dictionary.ArrayType}toString(){return`Dictionary<${this.indices}, ${this.dictionary}>`}}Ab=Symbol.toStringTag;Vo[Ab]=(t=>(t.id=null,t.indices=null,t.isOrdered=null,t.dictionary=null,t[Symbol.toStringTag]="Dictionary"))(Vo.prototype);function Kt(t){const e=t;switch(t.typeId){case w.Decimal:return t.bitWidth/32;case w.Interval:return e.unit===vt.MONTH_DAY_NANO?4:1+e.unit;case w.BinaryView:case w.Utf8View:return 16;case w.FixedSizeList:return e.listSize;case w.FixedSizeBinary:return e.byteWidth;default:return 1}}class de{visitMany(e,...n){return e.map((r,i)=>this.visit(r,...n.map(s=>s[i])))}visit(...e){return this.getVisitFn(e[0],!1).apply(this,e)}getVisitFn(e,n=!0){return uI(this,e,n)}getVisitFnByTypeId(e,n=!0){return _r(this,e,n)}visitNull(e,...n){return null}visitBool(e,...n){return null}visitInt(e,...n){return null}visitFloat(e,...n){return null}visitUtf8(e,...n){return null}visitLargeUtf8(e,...n){return null}visitUtf8View(e,...n){return null}visitBinary(e,...n){return null}visitLargeBinary(e,...n){return null}visitBinaryView(e,...n){return null}visitFixedSizeBinary(e,...n){return null}visitDate(e,...n){return null}visitTimestamp(e,...n){return null}visitTime(e,...n){return null}visitDecimal(e,...n){return null}visitList(e,...n){return null}visitLargeList(e,...n){return null}visitStruct(e,...n){return null}visitUnion(e,...n){return null}visitDictionary(e,...n){return null}visitInterval(e,...n){return null}visitDuration(e,...n){return null}visitFixedSizeList(e,...n){return null}visitMap(e,...n){return null}}function uI(t,e,n=!0){return typeof e=="number"?_r(t,e,n):typeof e=="string"&&e in w?_r(t,w[e],n):e&&e instanceof te?_r(t,Dd(e),n):e?.type&&e.type instanceof te?_r(t,Dd(e.type),n):_r(t,w.NONE,n)}function _r(t,e,n=!0){let r=null;switch(e){case w.Null:r=t.visitNull;break;case w.Bool:r=t.visitBool;break;case w.Int:r=t.visitInt;break;case w.Int8:r=t.visitInt8||t.visitInt;break;case w.Int16:r=t.visitInt16||t.visitInt;break;case w.Int32:r=t.visitInt32||t.visitInt;break;case w.Int64:r=t.visitInt64||t.visitInt;break;case w.Uint8:r=t.visitUint8||t.visitInt;break;case w.Uint16:r=t.visitUint16||t.visitInt;break;case w.Uint32:r=t.visitUint32||t.visitInt;break;case w.Uint64:r=t.visitUint64||t.visitInt;break;case w.Float:r=t.visitFloat;break;case w.Float16:r=t.visitFloat16||t.visitFloat;break;case w.Float32:r=t.visitFloat32||t.visitFloat;break;case w.Float64:r=t.visitFloat64||t.visitFloat;break;case w.Utf8:r=t.visitUtf8;break;case w.LargeUtf8:r=t.visitLargeUtf8;break;case w.Utf8View:r=t.visitUtf8View||t.visitUtf8;break;case w.Binary:r=t.visitBinary;break;case w.LargeBinary:r=t.visitLargeBinary;break;case w.BinaryView:r=t.visitBinaryView||t.visitBinary;break;case w.FixedSizeBinary:r=t.visitFixedSizeBinary;break;case w.Date:r=t.visitDate;break;case w.DateDay:r=t.visitDateDay||t.visitDate;break;case w.DateMillisecond:r=t.visitDateMillisecond||t.visitDate;break;case w.Timestamp:r=t.visitTimestamp;break;case w.TimestampSecond:r=t.visitTimestampSecond||t.visitTimestamp;break;case w.TimestampMillisecond:r=t.visitTimestampMillisecond||t.visitTimestamp;break;case w.TimestampMicrosecond:r=t.visitTimestampMicrosecond||t.visitTimestamp;break;case w.TimestampNanosecond:r=t.visitTimestampNanosecond||t.visitTimestamp;break;case w.Time:r=t.visitTime;break;case w.TimeSecond:r=t.visitTimeSecond||t.visitTime;break;case w.TimeMillisecond:r=t.visitTimeMillisecond||t.visitTime;break;case w.TimeMicrosecond:r=t.visitTimeMicrosecond||t.visitTime;break;case w.TimeNanosecond:r=t.visitTimeNanosecond||t.visitTime;break;case w.Decimal:r=t.visitDecimal;break;case w.List:r=t.visitList;break;case w.LargeList:r=t.visitLargeList;break;case w.Struct:r=t.visitStruct;break;case w.Union:r=t.visitUnion;break;case w.DenseUnion:r=t.visitDenseUnion||t.visitUnion;break;case w.SparseUnion:r=t.visitSparseUnion||t.visitUnion;break;case w.Dictionary:r=t.visitDictionary;break;case w.Interval:r=t.visitInterval;break;case w.IntervalDayTime:r=t.visitIntervalDayTime||t.visitInterval;break;case w.IntervalYearMonth:r=t.visitIntervalYearMonth||t.visitInterval;break;case w.IntervalMonthDayNano:r=t.visitIntervalMonthDayNano||t.visitInterval;break;case w.Duration:r=t.visitDuration;break;case w.DurationSecond:r=t.visitDurationSecond||t.visitDuration;break;case w.DurationMillisecond:r=t.visitDurationMillisecond||t.visitDuration;break;case w.DurationMicrosecond:r=t.visitDurationMicrosecond||t.visitDuration;break;case w.DurationNanosecond:r=t.visitDurationNanosecond||t.visitDuration;break;case w.FixedSizeList:r=t.visitFixedSizeList;break;case w.Map:r=t.visitMap;break}if(typeof r=="function")return r;if(!n)return()=>null;throw new Error(`Unrecognized type '${w[e]}'`)}function Dd(t){switch(t.typeId){case w.Null:return w.Null;case w.Int:{const{bitWidth:e,isSigned:n}=t;switch(e){case 8:return n?w.Int8:w.Uint8;case 16:return n?w.Int16:w.Uint16;case 32:return n?w.Int32:w.Uint32;case 64:return n?w.Int64:w.Uint64}return w.Int}case w.Float:switch(t.precision){case st.HALF:return w.Float16;case st.SINGLE:return w.Float32;case st.DOUBLE:return w.Float64}return w.Float;case w.Binary:return w.Binary;case w.LargeBinary:return w.LargeBinary;case w.BinaryView:return w.BinaryView;case w.Utf8:return w.Utf8;case w.LargeUtf8:return w.LargeUtf8;case w.Utf8View:return w.Utf8View;case w.Bool:return w.Bool;case w.Decimal:return w.Decimal;case w.Time:switch(t.unit){case re.SECOND:return w.TimeSecond;case re.MILLISECOND:return w.TimeMillisecond;case re.MICROSECOND:return w.TimeMicrosecond;case re.NANOSECOND:return w.TimeNanosecond}return w.Time;case w.Timestamp:switch(t.unit){case re.SECOND:return w.TimestampSecond;case re.MILLISECOND:return w.TimestampMillisecond;case re.MICROSECOND:return w.TimestampMicrosecond;case re.NANOSECOND:return w.TimestampNanosecond}return w.Timestamp;case w.Date:switch(t.unit){case rn.DAY:return w.DateDay;case rn.MILLISECOND:return w.DateMillisecond}return w.Date;case w.Interval:switch(t.unit){case vt.DAY_TIME:return w.IntervalDayTime;case vt.YEAR_MONTH:return w.IntervalYearMonth;case vt.MONTH_DAY_NANO:return w.IntervalMonthDayNano}return w.Interval;case w.Duration:switch(t.unit){case re.SECOND:return w.DurationSecond;case re.MILLISECOND:return w.DurationMillisecond;case re.MICROSECOND:return w.DurationMicrosecond;case re.NANOSECOND:return w.DurationNanosecond}return w.Duration;case w.Map:return w.Map;case w.List:return w.List;case w.LargeList:return w.LargeList;case w.Struct:return w.Struct;case w.Union:switch(t.mode){case nn.Dense:return w.DenseUnion;case nn.Sparse:return w.SparseUnion}return w.Union;case w.FixedSizeBinary:return w.FixedSizeBinary;case w.FixedSizeList:return w.FixedSizeList;case w.Dictionary:return w.Dictionary}throw new Error(`Unrecognized type '${w[t.typeId]}'`)}de.prototype.visitInt8=null;de.prototype.visitInt16=null;de.prototype.visitInt32=null;de.prototype.visitInt64=null;de.prototype.visitUint8=null;de.prototype.visitUint16=null;de.prototype.visitUint32=null;de.prototype.visitUint64=null;de.prototype.visitFloat16=null;de.prototype.visitFloat32=null;de.prototype.visitFloat64=null;de.prototype.visitDateDay=null;de.prototype.visitDateMillisecond=null;de.prototype.visitTimestampSecond=null;de.prototype.visitTimestampMillisecond=null;de.prototype.visitTimestampMicrosecond=null;de.prototype.visitTimestampNanosecond=null;de.prototype.visitTimeSecond=null;de.prototype.visitTimeMillisecond=null;de.prototype.visitTimeMicrosecond=null;de.prototype.visitTimeNanosecond=null;de.prototype.visitDenseUnion=null;de.prototype.visitSparseUnion=null;de.prototype.visitIntervalDayTime=null;de.prototype.visitIntervalYearMonth=null;de.prototype.visitIntervalMonthDayNano=null;de.prototype.visitDuration=null;de.prototype.visitDurationSecond=null;de.prototype.visitDurationMillisecond=null;de.prototype.visitDurationMicrosecond=null;de.prototype.visitDurationNanosecond=null;const Pb=new Float64Array(1),dr=new Uint32Array(Pb.buffer);function Bb(t){const e=(t&31744)>>10,n=(t&1023)/1024,r=Math.pow(-1,(t&32768)>>15);switch(e){case 31:return r*(n?Number.NaN:1/0);case 0:return r*(n?6103515625e-14*n:0)}return r*Math.pow(2,e-15)*(1+n)}function Ob(t){if(t!==t)return 32256;Pb[0]=t;const e=(dr[1]&2147483648)>>16&65535;let n=dr[1]&2146435072,r=0;return n>=1089470464?dr[0]>0?n=31744:(n=(n&2080374784)>>16,r=(dr[1]&1048575)>>10):n<=1056964608?(r=1048576+(dr[1]&1048575),r=1048576+(r<<(n>>20)-998)>>21,n=0):(n=n-1056964608>>10,r=(dr[1]&1048575)+512>>10),e|n|r&65535}class Y extends de{}function Q(t){return(e,n,r)=>{if(e.setValid(n,r!=null))return t(e,n,r)}}const fI=(t,e,n)=>{t[e]=Math.floor(n/864e5)},Fb=(t,e,n,r)=>{if(n+1<e.length){const i=Je(e[n]),s=Je(e[n+1]);t.set(r.subarray(0,s-i),i)}},hI=({offset:t,values:e},n,r)=>{const i=t+n;r?e[i>>3]|=1<<i%8:e[i>>3]&=~(1<<i%8)},_n=({values:t},e,n)=>{t[e]=n},Uu=({values:t},e,n)=>{t[e]=n},Db=({values:t},e,n)=>{t[e]=Ob(n)},dI=(t,e,n)=>{switch(t.type.precision){case st.HALF:return Db(t,e,n);case st.SINGLE:case st.DOUBLE:return Uu(t,e,n)}},ku=({values:t},e,n)=>{fI(t,e,n.valueOf())},Vu=({values:t},e,n)=>{t[e]=BigInt(n)},Ub=({stride:t,values:e},n,r)=>{e.set(r.subarray(0,t),t*n)},kb=({values:t,valueOffsets:e},n,r)=>Fb(t,e,n,r),pI=t=>{let e=t.variadicBuffers;return(!Array.isArray(e)||Object.isFrozen(e))&&(e=Array.from(e),t.variadicBuffers=e),e},Vb=(t,e,n)=>{var r,i,s,o;const a=t.values;if(!a)throw new Error("BinaryView data is missing view buffer");const c=ye.ELEMENT_WIDTH,l=e*c,u=l+c;if(l<0||u>a.length)throw new RangeError(`BinaryView index ${e} out of bounds`);a.fill(0,l,u);const f=new DataView(a.buffer,a.byteOffset+l,c),h=n.length;if(f.setInt32(ye.LENGTH_OFFSET,h,!0),h<=ye.INLINE_CAPACITY){a.set(n,l+ye.INLINE_OFFSET);return}const d=((r=n[0])!==null&&r!==void 0?r:0)|((i=n[1])!==null&&i!==void 0?i:0)<<8|((s=n[2])!==null&&s!==void 0?s:0)<<16|((o=n[3])!==null&&o!==void 0?o:0)<<24;f.setUint32(ye.INLINE_OFFSET,d>>>0,!0);const p=pI(t),m=n.slice(),g=p.push(m)-1;f.setInt32(ye.BUFFER_INDEX_OFFSET,g,!0),f.setInt32(ye.BUFFER_OFFSET_OFFSET,0,!0)},mI=(t,e,n)=>{const r=n instanceof Uint8Array?n:new Uint8Array(n);Vb(t,e,r)},jb=({values:t,valueOffsets:e},n,r)=>Fb(t,e,n,Zr(r)),gI=(t,e,n)=>{const r=Zr(n);Vb(t,e,r)},Gb=(t,e,n)=>{t.type.unit===rn.DAY?ku(t,e,n):Vu(t,e,n)},ju=({values:t},e,n)=>{t[e]=BigInt(n/1e3)},Gu=({values:t},e,n)=>{t[e]=BigInt(n)},$u=({values:t},e,n)=>{t[e]=BigInt(n*1e3)},zu=({values:t},e,n)=>{t[e]=BigInt(n*1e6)},$b=(t,e,n)=>{switch(t.type.unit){case re.SECOND:return ju(t,e,n);case re.MILLISECOND:return Gu(t,e,n);case re.MICROSECOND:return $u(t,e,n);case re.NANOSECOND:return zu(t,e,n)}},Hu=({values:t},e,n)=>{t[e]=n},Wu=({values:t},e,n)=>{t[e]=n},Ku=({values:t},e,n)=>{t[e]=n},qu=({values:t},e,n)=>{t[e]=n},zb=(t,e,n)=>{switch(t.type.unit){case re.SECOND:return Hu(t,e,n);case re.MILLISECOND:return Wu(t,e,n);case re.MICROSECOND:return Ku(t,e,n);case re.NANOSECOND:return qu(t,e,n)}},Hb=({values:t,stride:e},n,r)=>{t.set(r.subarray(0,e),e*n)},Wb=(t,e,n)=>{const r=t.children[0],i=t.valueOffsets,s=Dt.getVisitFn(r),o=Je(i[e]),a=Je(i[e+1]);if(Array.isArray(n))for(let c=-1,l=o;l<a;)s(r,l++,n[++c]);else for(let c=-1,l=o;l<a;)s(r,l++,n.get(++c))},bI=(t,e,n)=>{const r=t.children[0],{valueOffsets:i}=t,s=Dt.getVisitFn(r);let{[e]:o,[e+1]:a}=i;const c=n instanceof Map?n.entries():Object.entries(n);for(const l of c)if(s(r,o,l),++o>=a)break},yI=(t,e)=>(n,r,i,s)=>r&&n(r,t,e[s]),vI=(t,e)=>(n,r,i,s)=>r&&n(r,t,e.get(s)),_I=(t,e)=>(n,r,i,s)=>r&&n(r,t,e.get(i.name)),xI=(t,e)=>(n,r,i,s)=>r&&n(r,t,e[i.name]),wI=(t,e,n)=>{const r=t.type.children.map(s=>Dt.getVisitFn(s.type)),i=n instanceof Map?_I(e,n):n instanceof le?vI(e,n):Array.isArray(n)?yI(e,n):xI(e,n);t.type.children.forEach((s,o)=>i(r[o],t.children[o],s,o))},SI=(t,e,n)=>{t.type.mode===nn.Dense?Kb(t,e,n):qb(t,e,n)},Kb=(t,e,n)=>{const r=t.type.typeIdToChildIndex[t.typeIds[e]],i=t.children[r];Dt.visit(i,t.valueOffsets[e],n)},qb=(t,e,n)=>{const r=t.type.typeIdToChildIndex[t.typeIds[e]],i=t.children[r];Dt.visit(i,e,n)},AI=(t,e,n)=>{var r;(r=t.dictionary)===null||r===void 0||r.set(t.values[e],n)},Xb=(t,e,n)=>{switch(t.type.unit){case vt.YEAR_MONTH:return Yu(t,e,n);case vt.DAY_TIME:return Xu(t,e,n);case vt.MONTH_DAY_NANO:return Ju(t,e,n)}},Xu=({values:t},e,n)=>{t.set(n.subarray(0,2),2*e)},Yu=({values:t},e,n)=>{t[e]=n[0]*12+n[1]%12},Ju=({values:t,stride:e},n,r)=>{t.set(r.subarray(0,e),e*n)},Zu=({values:t},e,n)=>{t[e]=n},Qu=({values:t},e,n)=>{t[e]=n},ef=({values:t},e,n)=>{t[e]=n},tf=({values:t},e,n)=>{t[e]=n},Yb=(t,e,n)=>{switch(t.type.unit){case re.SECOND:return Zu(t,e,n);case re.MILLISECOND:return Qu(t,e,n);case re.MICROSECOND:return ef(t,e,n);case re.NANOSECOND:return tf(t,e,n)}},TI=(t,e,n)=>{const{stride:r}=t,i=t.children[0],s=Dt.getVisitFn(i);if(Array.isArray(n))for(let o=-1,a=e*r;++o<r;)s(i,a+o,n[o]);else for(let o=-1,a=e*r;++o<r;)s(i,a+o,n.get(o))};Y.prototype.visitBool=Q(hI);Y.prototype.visitInt=Q(_n);Y.prototype.visitInt8=Q(_n);Y.prototype.visitInt16=Q(_n);Y.prototype.visitInt32=Q(_n);Y.prototype.visitInt64=Q(_n);Y.prototype.visitUint8=Q(_n);Y.prototype.visitUint16=Q(_n);Y.prototype.visitUint32=Q(_n);Y.prototype.visitUint64=Q(_n);Y.prototype.visitFloat=Q(dI);Y.prototype.visitFloat16=Q(Db);Y.prototype.visitFloat32=Q(Uu);Y.prototype.visitFloat64=Q(Uu);Y.prototype.visitUtf8=Q(jb);Y.prototype.visitLargeUtf8=Q(jb);Y.prototype.visitUtf8View=Q(gI);Y.prototype.visitBinary=Q(kb);Y.prototype.visitLargeBinary=Q(kb);Y.prototype.visitBinaryView=Q(mI);Y.prototype.visitFixedSizeBinary=Q(Ub);Y.prototype.visitDate=Q(Gb);Y.prototype.visitDateDay=Q(ku);Y.prototype.visitDateMillisecond=Q(Vu);Y.prototype.visitTimestamp=Q($b);Y.prototype.visitTimestampSecond=Q(ju);Y.prototype.visitTimestampMillisecond=Q(Gu);Y.prototype.visitTimestampMicrosecond=Q($u);Y.prototype.visitTimestampNanosecond=Q(zu);Y.prototype.visitTime=Q(zb);Y.prototype.visitTimeSecond=Q(Hu);Y.prototype.visitTimeMillisecond=Q(Wu);Y.prototype.visitTimeMicrosecond=Q(Ku);Y.prototype.visitTimeNanosecond=Q(qu);Y.prototype.visitDecimal=Q(Hb);Y.prototype.visitList=Q(Wb);Y.prototype.visitLargeList=Q(Wb);Y.prototype.visitStruct=Q(wI);Y.prototype.visitUnion=Q(SI);Y.prototype.visitDenseUnion=Q(Kb);Y.prototype.visitSparseUnion=Q(qb);Y.prototype.visitDictionary=Q(AI);Y.prototype.visitInterval=Q(Xb);Y.prototype.visitIntervalDayTime=Q(Xu);Y.prototype.visitIntervalYearMonth=Q(Yu);Y.prototype.visitIntervalMonthDayNano=Q(Ju);Y.prototype.visitDuration=Q(Yb);Y.prototype.visitDurationSecond=Q(Zu);Y.prototype.visitDurationMillisecond=Q(Qu);Y.prototype.visitDurationMicrosecond=Q(ef);Y.prototype.visitDurationNanosecond=Q(tf);Y.prototype.visitFixedSizeList=Q(TI);Y.prototype.visitMap=Q(bI);const Dt=new Y,kt=Symbol.for("parent"),Fr=Symbol.for("rowIndex");class nf{constructor(e,n){return this[kt]=e,this[Fr]=n,new Proxy(this,II)}toArray(){return Object.values(this.toJSON())}toJSON(){const e=this[Fr],n=this[kt],r=n.type.children,i={};for(let s=-1,o=r.length;++s<o;)i[r[s].name]=_t.visit(n.children[s],e);return i}toString(){return`{${[...this].map(([e,n])=>`${rr(e)}: ${rr(n)}`).join(", ")}}`}[Symbol.for("nodejs.util.inspect.custom")](){return this.toString()}[Symbol.iterator](){return new MI(this[kt],this[Fr])}}class MI{constructor(e,n){this.childIndex=0,this.children=e.children,this.rowIndex=n,this.childFields=e.type.children,this.numChildren=this.childFields.length}[Symbol.iterator](){return this}next(){const e=this.childIndex;return e<this.numChildren?(this.childIndex=e+1,{done:!1,value:[this.childFields[e].name,_t.visit(this.children[e],this.rowIndex)]}):{done:!0,value:null}}}Object.defineProperties(nf.prototype,{[Symbol.toStringTag]:{enumerable:!1,configurable:!1,value:"Row"},[kt]:{writable:!0,enumerable:!1,configurable:!1,value:null},[Fr]:{writable:!0,enumerable:!1,configurable:!1,value:-1}});class EI{isExtensible(){return!1}deleteProperty(){return!1}preventExtensions(){return!0}ownKeys(e){return e[kt].type.children.map(n=>n.name)}has(e,n){return e[kt].type.children.some(r=>r.name===n)}getOwnPropertyDescriptor(e,n){if(e[kt].type.children.some(r=>r.name===n))return{writable:!0,enumerable:!0,configurable:!0}}get(e,n){if(Reflect.has(e,n))return e[n];const r=e[kt].type.children.findIndex(i=>i.name===n);if(r!==-1){const i=_t.visit(e[kt].children[r],e[Fr]);return Reflect.set(e,n,i),i}}set(e,n,r){const i=e[kt].type.children.findIndex(s=>s.name===n);return i!==-1?(Dt.visit(e[kt].children[i],e[Fr],r),Reflect.set(e,n,r)):Reflect.has(e,n)||typeof n=="symbol"?Reflect.set(e,n,r):!1}}const II=new EI;class H extends de{}function J(t){return(e,n)=>e.getValid(n)?t(e,n):null}const CI=(t,e)=>864e5*t[e],pr=16,LI=12,RI=(t,e)=>null,Jb=(t,e,n)=>{if(n+1>=e.length)return null;const r=Je(e[n]),i=Je(e[n+1]);return t.subarray(r,i)},NI=({offset:t,values:e},n)=>{const r=t+n;return(e[r>>3]&1<<r%8)!==0},Zb=({values:t},e)=>CI(t,e),Qb=({values:t},e)=>Je(t[e]),Un=({stride:t,values:e},n)=>e[t*n],PI=({stride:t,values:e},n)=>Bb(e[t*n]),ey=({values:t},e)=>t[e],BI=({stride:t,values:e},n)=>e.subarray(t*n,t*(n+1)),ty=({values:t,valueOffsets:e},n)=>Jb(t,e,n),ny=(t,e)=>{var n;const r=t.values;if(!r)throw new Error("BinaryView data is missing view buffer");const i=e*pr,s=i+pr;if(i<0||s>r.length)throw new Error(`BinaryView data buffer is too short: expected ${pr} bytes, got ${Math.max(0,r.length-i)}`);const o=r.subarray(i,s);if(o.length<pr)throw new Error(`BinaryView data buffer is too short: expected ${pr} bytes, got ${o.length}`);const a=new DataView(r.buffer,o.byteOffset,pr),c=a.getInt32(0,!0);if(c<=0)return new Uint8Array(0);if(c<=LI)return o.subarray(4,4+c);const l=a.getInt32(8,!0),u=a.getInt32(12,!0),f=(n=t.variadicBuffers)===null||n===void 0?void 0:n[l];if(!f)throw new Error(`BinaryView variadic buffer ${l} is missing`);return f.subarray(u,u+c)},OI=(t,e)=>ny(t,e),ry=({values:t,valueOffsets:e},n)=>{const r=Jb(t,e,n);return r!==null?Yg(r):null},FI=(t,e)=>{const n=ny(t,e);return Yg(n)},DI=({values:t},e)=>t[e],UI=({type:t,values:e},n)=>t.precision!==st.HALF?e[n]:Bb(e[n]),kI=(t,e)=>t.type.unit===rn.DAY?Zb(t,e):Qb(t,e),iy=({values:t},e)=>1e3*Je(t[e]),sy=({values:t},e)=>Je(t[e]),oy=({values:t},e)=>Zg(t[e],BigInt(1e3)),ay=({values:t},e)=>Zg(t[e],BigInt(1e6)),VI=(t,e)=>{switch(t.type.unit){case re.SECOND:return iy(t,e);case re.MILLISECOND:return sy(t,e);case re.MICROSECOND:return oy(t,e);case re.NANOSECOND:return ay(t,e)}},cy=({values:t},e)=>t[e],ly=({values:t},e)=>t[e],uy=({values:t},e)=>t[e],fy=({values:t},e)=>t[e],jI=(t,e)=>{switch(t.type.unit){case re.SECOND:return cy(t,e);case re.MILLISECOND:return ly(t,e);case re.MICROSECOND:return uy(t,e);case re.NANOSECOND:return fy(t,e)}},GI=({values:t,stride:e},n)=>Ou.decimal(t.subarray(e*n,e*(n+1))),hy=(t,e)=>{const{valueOffsets:n,stride:r,children:i}=t,s=Je(n[e*r]),o=Je(n[e*r+1]),c=i[0].slice(s,o-s);return new le([c])},$I=(t,e)=>{const{valueOffsets:n,children:r}=t,{[e]:i,[e+1]:s}=n,o=r[0];return new da(o.slice(i,s-i))},zI=(t,e)=>new nf(t,e),HI=(t,e)=>t.type.mode===nn.Dense?dy(t,e):py(t,e),dy=(t,e)=>{const n=t.type.typeIdToChildIndex[t.typeIds[e]],r=t.children[n];return _t.visit(r,t.valueOffsets[e])},py=(t,e)=>{const n=t.type.typeIdToChildIndex[t.typeIds[e]],r=t.children[n];return _t.visit(r,e)},WI=(t,e)=>{var n;return(n=t.dictionary)===null||n===void 0?void 0:n.get(t.values[e])},KI=(t,e)=>t.type.unit===vt.MONTH_DAY_NANO?by(t,e):t.type.unit===vt.DAY_TIME?my(t,e):gy(t,e),my=({values:t},e)=>t.subarray(2*e,2*(e+1)),gy=({values:t},e)=>{const n=t[e],r=new Int32Array(2);return r[0]=Math.trunc(n/12),r[1]=Math.trunc(n%12),r},by=({values:t},e)=>t.subarray(4*e,4*(e+1)),yy=({values:t},e)=>t[e],vy=({values:t},e)=>t[e],_y=({values:t},e)=>t[e],xy=({values:t},e)=>t[e],qI=(t,e)=>{switch(t.type.unit){case re.SECOND:return yy(t,e);case re.MILLISECOND:return vy(t,e);case re.MICROSECOND:return _y(t,e);case re.NANOSECOND:return xy(t,e)}},XI=(t,e)=>{const{stride:n,children:r}=t,s=r[0].slice(e*n,n);return new le([s])};H.prototype.visitNull=J(RI);H.prototype.visitBool=J(NI);H.prototype.visitInt=J(DI);H.prototype.visitInt8=J(Un);H.prototype.visitInt16=J(Un);H.prototype.visitInt32=J(Un);H.prototype.visitInt64=J(ey);H.prototype.visitUint8=J(Un);H.prototype.visitUint16=J(Un);H.prototype.visitUint32=J(Un);H.prototype.visitUint64=J(ey);H.prototype.visitFloat=J(UI);H.prototype.visitFloat16=J(PI);H.prototype.visitFloat32=J(Un);H.prototype.visitFloat64=J(Un);H.prototype.visitUtf8=J(ry);H.prototype.visitLargeUtf8=J(ry);H.prototype.visitUtf8View=J(FI);H.prototype.visitBinary=J(ty);H.prototype.visitLargeBinary=J(ty);H.prototype.visitBinaryView=J(OI);H.prototype.visitFixedSizeBinary=J(BI);H.prototype.visitDate=J(kI);H.prototype.visitDateDay=J(Zb);H.prototype.visitDateMillisecond=J(Qb);H.prototype.visitTimestamp=J(VI);H.prototype.visitTimestampSecond=J(iy);H.prototype.visitTimestampMillisecond=J(sy);H.prototype.visitTimestampMicrosecond=J(oy);H.prototype.visitTimestampNanosecond=J(ay);H.prototype.visitTime=J(jI);H.prototype.visitTimeSecond=J(cy);H.prototype.visitTimeMillisecond=J(ly);H.prototype.visitTimeMicrosecond=J(uy);H.prototype.visitTimeNanosecond=J(fy);H.prototype.visitDecimal=J(GI);H.prototype.visitList=J(hy);H.prototype.visitLargeList=J(hy);H.prototype.visitStruct=J(zI);H.prototype.visitUnion=J(HI);H.prototype.visitDenseUnion=J(dy);H.prototype.visitSparseUnion=J(py);H.prototype.visitDictionary=J(WI);H.prototype.visitInterval=J(KI);H.prototype.visitIntervalDayTime=J(my);H.prototype.visitIntervalYearMonth=J(gy);H.prototype.visitIntervalMonthDayNano=J(by);H.prototype.visitDuration=J(qI);H.prototype.visitDurationSecond=J(yy);H.prototype.visitDurationMillisecond=J(vy);H.prototype.visitDurationMicrosecond=J(_y);H.prototype.visitDurationNanosecond=J(xy);H.prototype.visitFixedSizeList=J(XI);H.prototype.visitMap=J($I);const _t=new H,Yn=Symbol.for("keys"),Dr=Symbol.for("vals"),xr=Symbol.for("kKeysAsStrings"),wl=Symbol.for("_kKeysAsStrings");class da{constructor(e){return this[Yn]=new le([e.children[0]]).memoize(),this[Dr]=e.children[1],new Proxy(this,new JI)}get[xr](){return this[wl]||(this[wl]=Array.from(this[Yn].toArray(),String))}[Symbol.iterator](){return new YI(this[Yn],this[Dr])}get size(){return this[Yn].length}toArray(){return Object.values(this.toJSON())}toJSON(){const e=this[Yn],n=this[Dr],r={};for(let i=-1,s=e.length;++i<s;)r[e.get(i)]=_t.visit(n,i);return r}toString(){return`{${[...this].map(([e,n])=>`${rr(e)}: ${rr(n)}`).join(", ")}}`}[Symbol.for("nodejs.util.inspect.custom")](){return this.toString()}}class YI{constructor(e,n){this.keys=e,this.vals=n,this.keyIndex=0,this.numKeys=e.length}[Symbol.iterator](){return this}next(){const e=this.keyIndex;return e===this.numKeys?{done:!0,value:null}:(this.keyIndex++,{done:!1,value:[this.keys.get(e),_t.visit(this.vals,e)]})}}class JI{isExtensible(){return!1}deleteProperty(){return!1}preventExtensions(){return!0}ownKeys(e){return e[xr]}has(e,n){return e[xr].includes(n)}getOwnPropertyDescriptor(e,n){if(e[xr].indexOf(n)!==-1)return{writable:!0,enumerable:!0,configurable:!0}}get(e,n){if(Reflect.has(e,n))return e[n];const r=e[xr].indexOf(n);if(r!==-1){const i=_t.visit(Reflect.get(e,Dr),r);return Reflect.set(e,n,i),i}}set(e,n,r){const i=e[xr].indexOf(n);return i!==-1?(Dt.visit(Reflect.get(e,Dr),i,r),Reflect.set(e,n,r)):Reflect.has(e,n)?Reflect.set(e,n,r):!1}}Object.defineProperties(da.prototype,{[Symbol.toStringTag]:{enumerable:!1,configurable:!1,value:"Row"},[Yn]:{writable:!0,enumerable:!1,configurable:!1,value:null},[Dr]:{writable:!0,enumerable:!1,configurable:!1,value:null},[wl]:{writable:!0,enumerable:!1,configurable:!1,value:null}});let Ud;function wy(t,e,n,r){const{length:i=0}=t;let s=typeof e!="number"?0:e,o=typeof n!="number"?i:n;return s<0&&(s=(s%i+i)%i),o<0&&(o=(o%i+i)%i),o<s&&(Ud=s,s=o,o=Ud),o>i&&(o=i),r?r(t,s,o):[s,o]}const rf=(t,e)=>t<0?e+t:t,kd=t=>t!==t;function Qr(t){if(typeof t!=="object"||t===null)return kd(t)?kd:n=>n===t;if(t instanceof Date){const n=t.valueOf();return r=>r instanceof Date?r.valueOf()===n:!1}return ArrayBuffer.isView(t)?n=>n?tI(t,n):!1:t instanceof Map?QI(t):Array.isArray(t)?ZI(t):t instanceof le?eC(t):tC(t,!0)}function ZI(t){const e=[];for(let n=-1,r=t.length;++n<r;)e[n]=Qr(t[n]);return pa(e)}function QI(t){let e=-1;const n=[];for(const r of t.values())n[++e]=Qr(r);return pa(n)}function eC(t){const e=[];for(let n=-1,r=t.length;++n<r;)e[n]=Qr(t.get(n));return pa(e)}function tC(t,e=!1){const n=Object.keys(t);if(!e&&n.length===0)return()=>!1;const r=[];for(let i=-1,s=n.length;++i<s;)r[i]=Qr(t[n[i]]);return pa(r,n)}function pa(t,e){return n=>{if(!n||typeof n!="object")return!1;switch(n.constructor){case Array:return nC(t,n);case Map:return Vd(t,n,n.keys());case da:case nf:case Object:case void 0:return Vd(t,n,e||Object.keys(n))}return n instanceof le?rC(t,n):!1}}function nC(t,e){const n=t.length;if(e.length!==n)return!1;for(let r=-1;++r<n;)if(!t[r](e[r]))return!1;return!0}function rC(t,e){const n=t.length;if(e.length!==n)return!1;for(let r=-1;++r<n;)if(!t[r](e.get(r)))return!1;return!0}function Vd(t,e,n){const r=n[Symbol.iterator](),i=e instanceof Map?e.keys():Object.keys(e)[Symbol.iterator](),s=e instanceof Map?e.values():Object.values(e)[Symbol.iterator]();let o=0;const a=t.length;let c=s.next(),l=r.next(),u=i.next();for(;o<a&&!l.done&&!u.done&&!c.done&&!(l.value!==u.value||!t[o](c.value));++o,l=r.next(),u=i.next(),c=s.next());return o===a&&l.done&&u.done&&c.done?!0:(r.return&&r.return(),i.return&&i.return(),s.return&&s.return(),!1)}function Sy(t,e,n,r){return(n&1<<r)!==0}function iC(t,e,n,r){return(n&1<<r)>>r}function jd(t,e,n){const r=n.byteLength+7&-8;if(t>0||n.byteLength<r){const i=new Uint8Array(r);return i.set(t%8===0?n.subarray(t>>3):sC(new sf(n,t,e,null,Sy)).subarray(0,r)),i}return n}function sC(t){const e=[];let n=0,r=0,i=0;for(const o of t)o&&(i|=1<<r),++r===8&&(e[n++]=i,i=r=0);(n===0||r>0)&&(e[n++]=i);const s=new Uint8Array(e.length+7&-8);return s.set(e),s}class sf{constructor(e,n,r,i,s){this.bytes=e,this.length=r,this.context=i,this.get=s,this.bit=n%8,this.byteIndex=n>>3,this.byte=e[this.byteIndex++],this.index=0}next(){return this.index<this.length?(this.bit===8&&(this.bit=0,this.byte=this.bytes[this.byteIndex++]),{value:this.get(this.context,this.index++,this.byte,this.bit++)}):{done:!0,value:null}}[Symbol.iterator](){return this}}function Sl(t,e,n){if(n-e<=0)return 0;if(n-e<8){let s=0;for(const o of new sf(t,e,n-e,t,iC))s+=o;return s}const r=n>>3<<3,i=e+(e%8===0?0:8-e%8);return Sl(t,e,i)+Sl(t,r,n)+oC(t,i>>3,r-i>>3)}function oC(t,e,n){let r=0,i=Math.trunc(e);const s=new DataView(t.buffer,t.byteOffset,t.byteLength),o=n===void 0?t.byteLength:i+n;for(;o-i>=4;)r+=mc(s.getUint32(i)),i+=4;for(;o-i>=2;)r+=mc(s.getUint16(i)),i+=2;for(;o-i>=1;)r+=mc(s.getUint8(i)),i+=1;return r}function mc(t){let e=Math.trunc(t);return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}const aC=-1,Ay=Symbol.for("apache-arrow/Data");class fe{static isData(e){return e?.[Ay]===!0}get typeId(){return this.type.typeId}get ArrayType(){return this.type.ArrayType}get buffers(){return[this.valueOffsets,this.values,this.nullBitmap,this.typeIds]}get nullable(){if(this._nullCount!==0){const{type:e}=this;return te.isSparseUnion(e)?this.children.some(n=>n.nullable):te.isDenseUnion(e)?this.children.some(n=>n.nullable):this.nullBitmap&&this.nullBitmap.byteLength>0}return!0}get byteLength(){let e=0;const{valueOffsets:n,values:r,nullBitmap:i,typeIds:s}=this;return n&&(e+=n.byteLength),r&&(e+=r.byteLength),i&&(e+=i.byteLength),s&&(e+=s.byteLength),e+=this.variadicBuffers.reduce((o,a)=>{var c;return o+((c=a?.byteLength)!==null&&c!==void 0?c:0)},0),this.children.reduce((o,a)=>o+a.byteLength,e)}get nullCount(){if(te.isUnion(this.type))return this.children.reduce((r,i)=>r+i.nullCount,0);let e=this._nullCount,n;return e<=aC&&(n=this.nullBitmap)&&(this._nullCount=e=n.length===0?0:this.length-Sl(n,this.offset,this.offset+this.length)),e}constructor(e,n,r,i,s,o=[],a,c=[]){var l;this.type=e,this.children=o,this.dictionary=a,this.offset=Math.floor(Math.max(n||0,0)),this.length=Math.floor(Math.max(r||0,0)),this._nullCount=Math.floor(Math.max(i||0,-1));let u;s instanceof fe?(this.stride=s.stride,this.values=s.values,this.typeIds=s.typeIds,this.nullBitmap=s.nullBitmap,this.valueOffsets=s.valueOffsets,this.variadicBuffers=s.variadicBuffers):(this.stride=Kt(e),s&&((u=s[0])&&(this.valueOffsets=u),(u=s[1])&&(this.values=u),(u=s[2])&&(this.nullBitmap=u),(u=s[3])&&(this.typeIds=u)),this.variadicBuffers=c),(l=this.variadicBuffers)!==null&&l!==void 0||(this.variadicBuffers=[])}getValid(e){const{type:n}=this;if(te.isUnion(n)){const r=n,i=this.typeIds[e],s=r.typeIdToChildIndex[i],o=this.children[s],a=this.valueOffsets,c=r.mode===nn.Dense&&a?Number(a[e]):e;return o.getValid(c)}if(this.nullable&&this.nullCount>0){const r=this.offset+e;return(this.nullBitmap[r>>3]&1<<r%8)!==0}return!0}setValid(e,n){let r;const{type:i}=this;if(te.isUnion(i)){const s=i,o=this.typeIds[e],a=s.typeIdToChildIndex[o],c=this.children[a],l=this.valueOffsets,u=s.mode===nn.Dense&&l?Number(l[e]):e;r=c.getValid(u),c.setValid(u,n)}else{let{nullBitmap:s}=this;const{offset:o,length:a}=this,c=o+e,l=1<<c%8,u=c>>3;(!s||s.byteLength<=u)&&(s=new Uint8Array((o+a+63&-64)>>3).fill(255),this.nullCount>0?(s.set(jd(o,a,this.nullBitmap),0),Object.assign(this,{nullBitmap:s})):Object.assign(this,{nullBitmap:s,_nullCount:0}));const f=s[u];r=(f&l)!==0,s[u]=n?f|l:f&~l}return r!==!!n&&(this._nullCount=this.nullCount+(n?-1:1)),n}clone(e=this.type,n=this.offset,r=this.length,i=this._nullCount,s=this,o=this.children,a=this.variadicBuffers){return new fe(e,n,r,i,s,o,this.dictionary,a)}slice(e,n){const{stride:r,typeId:i,children:s}=this,o=+(this._nullCount===0)-1,a=i===16?r:1,c=this._sliceBuffers(e,n,r,i);return this.clone(this.type,this.offset+e,n,o,c,s.length===0||this.valueOffsets?s:this._sliceChildren(s,a*e,a*n),this.variadicBuffers)}_changeLengthAndBackfillNullBitmap(e){if(this.typeId===w.Null)return this.clone(this.type,0,e,0,this.buffers,this.children,this.variadicBuffers);const{length:n,nullCount:r}=this,i=new Uint8Array((e+63&-64)>>3).fill(255,0,n>>3);i[n>>3]=(1<<n-(n&-8))-1,r>0&&i.set(jd(this.offset,n,this.nullBitmap),0);const s=this.buffers;return s[Ut.VALIDITY]=i,this.clone(this.type,0,e,r+(e-n),s,this.children,this.variadicBuffers)}_sliceBuffers(e,n,r,i){let s;const{buffers:o}=this;if((s=o[Ut.TYPE])&&(o[Ut.TYPE]=s.subarray(e,e+n)),te.isBinaryView(this.type)||te.isUtf8View(this.type)){const a=ye.ELEMENT_WIDTH;(s=o[Ut.DATA])&&(o[Ut.DATA]=s.subarray(e*a,(e+n)*a))}else(s=o[Ut.OFFSET])&&(o[Ut.OFFSET]=s.subarray(e,e+n+1))||(s=o[Ut.DATA])&&(o[Ut.DATA]=i===6?s:s.subarray(r*e,r*(e+n)));return o}_sliceChildren(e,n,r){return e.map(i=>i.slice(n,r))}}fe.prototype.children=Object.freeze([]);fe.prototype[Ay]=!0;Object.defineProperty(fe,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===fe&&fe.isData(e)}});class Bi extends de{visit(e){return this.getVisitFn(e.type).call(this,e)}visitNull(e){const{["type"]:n,["offset"]:r=0,["length"]:i=0}=e;return new fe(n,r,i,i)}visitBool(e){const{["type"]:n,["offset"]:r=0}=e,i=Se(e.nullBitmap),s=Ve(n.ArrayType,e.data),{["length"]:o=s.length>>3,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new fe(n,r,o,a,[void 0,s,i])}visitInt(e){const{["type"]:n,["offset"]:r=0}=e,i=Se(e.nullBitmap),s=Ve(n.ArrayType,e.data),{["length"]:o=s.length,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new fe(n,r,o,a,[void 0,s,i])}visitFloat(e){const{["type"]:n,["offset"]:r=0}=e,i=Se(e.nullBitmap),s=Ve(n.ArrayType,e.data),{["length"]:o=s.length,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new fe(n,r,o,a,[void 0,s,i])}visitUtf8(e){const{["type"]:n,["offset"]:r=0}=e,i=Se(e.data),s=Se(e.nullBitmap),o=bi(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new fe(n,r,a,c,[o,i,s])}visitUtf8View(e){var n;const{["type"]:r,["offset"]:i=0}=e,s=Ve(r.ArrayType,e.views),o=Se(e.nullBitmap),a=(e.variadicBuffers||[]).map(u=>Se(u)),c=(n=e.length)!==null&&n!==void 0?n:Math.trunc(s.length/Ji.ELEMENT_WIDTH),l=e.nullBitmap?-1:0;return new fe(r,i,c,l,[void 0,s,o],[],void 0,a)}visitLargeUtf8(e){const{["type"]:n,["offset"]:r=0}=e,i=Se(e.data),s=Se(e.nullBitmap),o=dc(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new fe(n,r,a,c,[o,i,s])}visitBinary(e){const{["type"]:n,["offset"]:r=0}=e,i=Se(e.data),s=Se(e.nullBitmap),o=bi(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new fe(n,r,a,c,[o,i,s])}visitBinaryView(e){var n;const{["type"]:r,["offset"]:i=0}=e,s=Ve(r.ArrayType,e.views),o=Se(e.nullBitmap),a=(e.variadicBuffers||[]).map(u=>Se(u)),c=(n=e.length)!==null&&n!==void 0?n:Math.trunc(s.length/ye.ELEMENT_WIDTH),l=e.nullBitmap?-1:0;return new fe(r,i,c,l,[void 0,s,o],[],void 0,a)}visitLargeBinary(e){const{["type"]:n,["offset"]:r=0}=e,i=Se(e.data),s=Se(e.nullBitmap),o=dc(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new fe(n,r,a,c,[o,i,s])}visitFixedSizeBinary(e){const{["type"]:n,["offset"]:r=0}=e,i=Se(e.nullBitmap),s=Ve(n.ArrayType,e.data),{["length"]:o=s.length/Kt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new fe(n,r,o,a,[void 0,s,i])}visitDate(e){const{["type"]:n,["offset"]:r=0}=e,i=Se(e.nullBitmap),s=Ve(n.ArrayType,e.data),{["length"]:o=s.length/Kt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new fe(n,r,o,a,[void 0,s,i])}visitTimestamp(e){const{["type"]:n,["offset"]:r=0}=e,i=Se(e.nullBitmap),s=Ve(n.ArrayType,e.data),{["length"]:o=s.length/Kt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new fe(n,r,o,a,[void 0,s,i])}visitTime(e){const{["type"]:n,["offset"]:r=0}=e,i=Se(e.nullBitmap),s=Ve(n.ArrayType,e.data),{["length"]:o=s.length/Kt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new fe(n,r,o,a,[void 0,s,i])}visitDecimal(e){const{["type"]:n,["offset"]:r=0}=e,i=Se(e.nullBitmap),s=Ve(n.ArrayType,e.data),{["length"]:o=s.length/Kt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new fe(n,r,o,a,[void 0,s,i])}visitList(e){const{["type"]:n,["offset"]:r=0,["child"]:i}=e,s=Se(e.nullBitmap),o=bi(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new fe(n,r,a,c,[o,void 0,s],[i])}visitLargeList(e){const{["type"]:n,["offset"]:r=0,["child"]:i}=e,s=Se(e.nullBitmap),o=dc(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new fe(n,r,a,c,[o,void 0,s],[i])}visitStruct(e){const{["type"]:n,["offset"]:r=0,["children"]:i=[]}=e,s=Se(e.nullBitmap),{length:o=i.reduce((c,{length:l})=>Math.max(c,l),0),nullCount:a=e.nullBitmap?-1:0}=e;return new fe(n,r,o,a,[void 0,void 0,s],i)}visitUnion(e){const{["type"]:n,["offset"]:r=0,["children"]:i=[]}=e,s=Ve(n.ArrayType,e.typeIds),{["length"]:o=s.length,["nullCount"]:a=-1}=e;if(te.isSparseUnion(n))return new fe(n,r,o,a,[void 0,void 0,void 0,s],i);const c=bi(e.valueOffsets);return new fe(n,r,o,a,[c,void 0,void 0,s],i)}visitDictionary(e){const{["type"]:n,["offset"]:r=0}=e,i=Se(e.nullBitmap),s=Ve(n.indices.ArrayType,e.data),{["dictionary"]:o=new le([new Bi().visit({type:n.dictionary})])}=e,{["length"]:a=s.length,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new fe(n,r,a,c,[void 0,s,i],[],o)}visitInterval(e){const{["type"]:n,["offset"]:r=0}=e,i=Se(e.nullBitmap),s=Ve(n.ArrayType,e.data),{["length"]:o=s.length/Kt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new fe(n,r,o,a,[void 0,s,i])}visitDuration(e){const{["type"]:n,["offset"]:r=0}=e,i=Se(e.nullBitmap),s=Ve(n.ArrayType,e.data),{["length"]:o=s.length,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new fe(n,r,o,a,[void 0,s,i])}visitFixedSizeList(e){const{["type"]:n,["offset"]:r=0,["child"]:i=new Bi().visit({type:n.valueType})}=e,s=Se(e.nullBitmap),{["length"]:o=i.length/Kt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new fe(n,r,o,a,[void 0,void 0,s],[i])}visitMap(e){const{["type"]:n,["offset"]:r=0,["child"]:i=new Bi().visit({type:n.childType})}=e,s=Se(e.nullBitmap),o=bi(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new fe(n,r,a,c,[o,void 0,s],[i])}}const cC=new Bi;function Ie(t){return cC.visit(t)}class Gd{constructor(e=0,n){this.numChunks=e,this.getChunkIterator=n,this.chunkIndex=0,this.chunkIterator=this.getChunkIterator(0)}next(){for(;this.chunkIndex<this.numChunks;){const e=this.chunkIterator.next();if(!e.done)return e;++this.chunkIndex<this.numChunks&&(this.chunkIterator=this.getChunkIterator(this.chunkIndex))}return{done:!0,value:null}}[Symbol.iterator](){return this}}function lC(t){return t.some(e=>e.nullable)}function Ty(t){return t.reduce((e,n)=>e+n.nullCount,0)}function My(t){return t.reduce((e,n,r)=>(e[r+1]=e[r]+n.length,e),new Uint32Array(t.length+1))}function Ey(t,e,n,r){const i=[];for(let s=-1,o=t.length;++s<o;){const a=t[s],c=e[s],{length:l}=a;if(c>=r)break;if(n>=c+l)continue;if(c>=n&&c+l<=r){i.push(a);continue}const u=Math.max(0,n-c),f=Math.min(r-c,l);i.push(a.slice(u,f-u))}return i.length===0&&i.push(t[0].slice(0,0)),i}function of(t,e,n,r){let i=0,s=0,o=e.length-1;do{if(i>=o-1)return n<e[o]?r(t,i,n-e[i]):null;s=i+Math.trunc((o-i)*.5),n<e[s]?o=s:i=s}while(i<o)}function af(t,e){return t.getValid(e)}function jo(t){function e(n,r,i){return t(n[r],i)}return function(n){const r=this.data;return of(r,this._offsets,n,e)}}function Iy(t){let e;function n(r,i,s){return t(r[i],s,e)}return function(r,i){const s=this.data;e=i;const o=of(s,this._offsets,r,n);return e=void 0,o}}function Cy(t){let e;function n(r,i,s){let o=s,a=0,c=0;for(let l=i-1,u=r.length;++l<u;){const f=r[l];if(~(a=t(f,e,o)))return c+a;o=0,c+=f.length}return-1}return function(r,i){e=r;const s=this.data,o=typeof i!="number"?n(s,0,0):of(s,this._offsets,i,n);return e=void 0,o}}class W extends de{}function uC(t,e){return e===null&&t.length>0?0:-1}function fC(t,e){const{nullBitmap:n}=t;if(!n||t.nullCount<=0)return-1;let r=0;for(const i of new sf(n,t.offset+(e||0),t.length,n,Sy)){if(!i)return r;++r}return-1}function ne(t,e,n){if(e===void 0)return-1;if(e===null)switch(t.typeId){case w.Union:break;case w.Dictionary:break;default:return fC(t,n)}const r=_t.getVisitFn(t),i=Qr(e);for(let s=(n||0)-1,o=t.length;++s<o;)if(i(r(t,s)))return s;return-1}function Ly(t,e,n){const r=_t.getVisitFn(t),i=Qr(e);for(let s=(n||0)-1,o=t.length;++s<o;)if(i(r(t,s)))return s;return-1}W.prototype.visitNull=uC;W.prototype.visitBool=ne;W.prototype.visitInt=ne;W.prototype.visitInt8=ne;W.prototype.visitInt16=ne;W.prototype.visitInt32=ne;W.prototype.visitInt64=ne;W.prototype.visitUint8=ne;W.prototype.visitUint16=ne;W.prototype.visitUint32=ne;W.prototype.visitUint64=ne;W.prototype.visitFloat=ne;W.prototype.visitFloat16=ne;W.prototype.visitFloat32=ne;W.prototype.visitFloat64=ne;W.prototype.visitUtf8=ne;W.prototype.visitLargeUtf8=ne;W.prototype.visitUtf8View=ne;W.prototype.visitBinary=ne;W.prototype.visitLargeBinary=ne;W.prototype.visitBinaryView=ne;W.prototype.visitFixedSizeBinary=ne;W.prototype.visitDate=ne;W.prototype.visitDateDay=ne;W.prototype.visitDateMillisecond=ne;W.prototype.visitTimestamp=ne;W.prototype.visitTimestampSecond=ne;W.prototype.visitTimestampMillisecond=ne;W.prototype.visitTimestampMicrosecond=ne;W.prototype.visitTimestampNanosecond=ne;W.prototype.visitTime=ne;W.prototype.visitTimeSecond=ne;W.prototype.visitTimeMillisecond=ne;W.prototype.visitTimeMicrosecond=ne;W.prototype.visitTimeNanosecond=ne;W.prototype.visitDecimal=ne;W.prototype.visitList=ne;W.prototype.visitLargeList=ne;W.prototype.visitStruct=ne;W.prototype.visitUnion=ne;W.prototype.visitDenseUnion=Ly;W.prototype.visitSparseUnion=Ly;W.prototype.visitDictionary=ne;W.prototype.visitInterval=ne;W.prototype.visitIntervalDayTime=ne;W.prototype.visitIntervalYearMonth=ne;W.prototype.visitIntervalMonthDayNano=ne;W.prototype.visitDuration=ne;W.prototype.visitDurationSecond=ne;W.prototype.visitDurationMillisecond=ne;W.prototype.visitDurationMicrosecond=ne;W.prototype.visitDurationNanosecond=ne;W.prototype.visitFixedSizeList=ne;W.prototype.visitMap=ne;const Go=new W;class K extends de{}function Z(t){const{type:e}=t;if(t.nullCount===0&&t.stride===1&&(te.isInt(e)&&e.bitWidth!==64||te.isTime(e)&&e.bitWidth!==64||te.isFloat(e)&&e.precision!==st.HALF))return new Gd(t.data.length,r=>{const i=t.data[r];return i.values.subarray(0,i.length)[Symbol.iterator]()});let n=0;return new Gd(t.data.length,r=>{const s=t.data[r].length,o=t.slice(n,n+s);return n+=s,new hC(o)})}class hC{constructor(e){this.vector=e,this.index=0}next(){return this.index<this.vector.length?{value:this.vector.get(this.index++)}:{done:!0,value:null}}[Symbol.iterator](){return this}}K.prototype.visitNull=Z;K.prototype.visitBool=Z;K.prototype.visitInt=Z;K.prototype.visitInt8=Z;K.prototype.visitInt16=Z;K.prototype.visitInt32=Z;K.prototype.visitInt64=Z;K.prototype.visitUint8=Z;K.prototype.visitUint16=Z;K.prototype.visitUint32=Z;K.prototype.visitUint64=Z;K.prototype.visitFloat=Z;K.prototype.visitFloat16=Z;K.prototype.visitFloat32=Z;K.prototype.visitFloat64=Z;K.prototype.visitUtf8=Z;K.prototype.visitLargeUtf8=Z;K.prototype.visitUtf8View=Z;K.prototype.visitBinary=Z;K.prototype.visitLargeBinary=Z;K.prototype.visitBinaryView=Z;K.prototype.visitFixedSizeBinary=Z;K.prototype.visitDate=Z;K.prototype.visitDateDay=Z;K.prototype.visitDateMillisecond=Z;K.prototype.visitTimestamp=Z;K.prototype.visitTimestampSecond=Z;K.prototype.visitTimestampMillisecond=Z;K.prototype.visitTimestampMicrosecond=Z;K.prototype.visitTimestampNanosecond=Z;K.prototype.visitTime=Z;K.prototype.visitTimeSecond=Z;K.prototype.visitTimeMillisecond=Z;K.prototype.visitTimeMicrosecond=Z;K.prototype.visitTimeNanosecond=Z;K.prototype.visitDecimal=Z;K.prototype.visitList=Z;K.prototype.visitLargeList=Z;K.prototype.visitStruct=Z;K.prototype.visitUnion=Z;K.prototype.visitDenseUnion=Z;K.prototype.visitSparseUnion=Z;K.prototype.visitDictionary=Z;K.prototype.visitInterval=Z;K.prototype.visitIntervalDayTime=Z;K.prototype.visitIntervalYearMonth=Z;K.prototype.visitIntervalMonthDayNano=Z;K.prototype.visitDuration=Z;K.prototype.visitDurationSecond=Z;K.prototype.visitDurationMillisecond=Z;K.prototype.visitDurationMicrosecond=Z;K.prototype.visitDurationNanosecond=Z;K.prototype.visitFixedSizeList=Z;K.prototype.visitMap=Z;const cf=new K;var Ry;const Ny=Symbol.for("apache-arrow/Vector"),Py={},By={};let le=class Wn{static isVector(e){return e?.[Ny]===!0}constructor(e){var n,r,i;const s=e[0]instanceof Wn?e.flatMap(a=>a.data):e;if(s.length===0||s.some(a=>!(a instanceof fe)))throw new TypeError("Vector constructor expects an Array of Data instances.");const o=(n=s[0])===null||n===void 0?void 0:n.type;switch(s.length){case 0:this._offsets=[0];break;case 1:{const{get:a,set:c,indexOf:l}=Py[o.typeId],u=s[0];this.isValid=f=>af(u,f),this.get=f=>a(u,f),this.set=(f,h)=>c(u,f,h),this.indexOf=f=>l(u,f),this._offsets=[0,u.length];break}default:Object.setPrototypeOf(this,By[o.typeId]),this._offsets=My(s);break}this.data=s,this.type=o,this.stride=Kt(o),this.numChildren=(i=(r=o.children)===null||r===void 0?void 0:r.length)!==null&&i!==void 0?i:0,this.length=this._offsets.at(-1)}get byteLength(){return this.data.reduce((e,n)=>e+n.byteLength,0)}get nullable(){return lC(this.data)}get nullCount(){return Ty(this.data)}get ArrayType(){return this.type.ArrayType}get[Symbol.toStringTag](){return`${this.VectorName}<${this.type[Symbol.toStringTag]}>`}get VectorName(){return`${w[this.type.typeId]}Vector`}isValid(e){return!1}get(e){return null}at(e){return this.get(rf(e,this.length))}set(e,n){}indexOf(e,n){return-1}includes(e,n){return this.indexOf(e,n)>-1}[Symbol.iterator](){return cf.visit(this)}concat(...e){return new Wn(this.data.concat(e.flatMap(n=>n.data).flat(Number.POSITIVE_INFINITY)))}slice(e,n){return new Wn(wy(this,e,n,({data:r,_offsets:i},s,o)=>Ey(r,i,s,o)))}toJSON(){return[...this]}toArray(){const{type:e,data:n,length:r,stride:i,ArrayType:s}=this;switch(e.typeId){case w.Int:case w.Float:case w.Decimal:case w.Time:case w.Timestamp:switch(n.length){case 0:return new s;case 1:return n[0].values.subarray(0,r*i);default:return n.reduce((o,{values:a,length:c})=>(o.array.set(a.subarray(0,c*i),o.offset),o.offset+=c*i,o),{array:new s(r*i),offset:0}).array}}return[...this]}toString(){return`[${[...this].join(",")}]`}getChild(e){var n;return this.getChildAt((n=this.type.children)===null||n===void 0?void 0:n.findIndex(r=>r.name===e))}getChildAt(e){return e>-1&&e<this.numChildren?new Wn(this.data.map(({children:n})=>n[e])):null}get isMemoized(){return te.isDictionary(this.type)?this.data[0].dictionary.isMemoized:!1}memoize(){if(te.isDictionary(this.type)){const e=new $o(this.data[0].dictionary),n=this.data.map(r=>{const i=r.clone();return i.dictionary=e,i});return new Wn(n)}return new $o(this)}unmemoize(){if(te.isDictionary(this.type)&&this.isMemoized){const e=this.data[0].dictionary.unmemoize(),n=this.data.map(r=>{const i=r.clone();return i.dictionary=e,i});return new Wn(n)}return this}};Ry=Symbol.toStringTag;le[Ry]=(t=>{t.type=te.prototype,t.data=[],t.length=0,t.stride=1,t.numChildren=0,t._offsets=new Uint32Array([0]),t[Symbol.isConcatSpreadable]=!0,t[Ny]=!0;const e=Object.keys(w).map(n=>w[n]).filter(n=>typeof n=="number"&&n!==w.NONE);for(const n of e){const r=_t.getVisitFnByTypeId(n),i=Dt.getVisitFnByTypeId(n),s=Go.getVisitFnByTypeId(n);Py[n]={get:r,set:i,indexOf:s},By[n]=Object.create(t,{isValid:{value:jo(af)},get:{value:jo(_t.getVisitFnByTypeId(n))},set:{value:Iy(Dt.getVisitFnByTypeId(n))},indexOf:{value:Cy(Go.getVisitFnByTypeId(n))}})}return"Vector"})(le.prototype);Object.defineProperty(le,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===le&&le.isVector(e)}});class $o extends le{constructor(e){super(e.data);const n=this.get,r=this.set,i=this.slice,s=new Array(this.length);Object.defineProperty(this,"get",{value(o){const a=s[o];if(a!==void 0)return a;const c=n.call(this,o);return s[o]=c,c}}),Object.defineProperty(this,"set",{value(o,a){r.call(this,o,a),s[o]=a}}),Object.defineProperty(this,"slice",{value:(o,a)=>new $o(i.call(this,o,a))}),Object.defineProperty(this,"isMemoized",{value:!0}),Object.defineProperty(this,"unmemoize",{value:()=>new le(this.data)}),Object.defineProperty(this,"memoize",{value:()=>this})}}function Oy(t){if(t){if(t instanceof fe)return new le([t]);if(t instanceof le)return new le(t.data);if(t.type instanceof te)return new le([Ie(t)]);if(Array.isArray(t))return new le(t.flatMap(e=>dC(e)));if(ArrayBuffer.isView(t)){t instanceof DataView&&(t=new Uint8Array(t.buffer));const e={offset:0,length:t.length,nullCount:-1,data:t};if(t instanceof Int8Array)return new le([Ie(Object.assign(Object.assign({},e),{type:new Mb}))]);if(t instanceof Int16Array)return new le([Ie(Object.assign(Object.assign({},e),{type:new Eb}))]);if(t instanceof Int32Array)return new le([Ie(Object.assign(Object.assign({},e),{type:new Fu}))]);if(t instanceof BigInt64Array)return new le([Ie(Object.assign(Object.assign({},e),{type:new Du}))]);if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)return new le([Ie(Object.assign(Object.assign({},e),{type:new Ib}))]);if(t instanceof Uint16Array)return new le([Ie(Object.assign(Object.assign({},e),{type:new Cb}))]);if(t instanceof Uint32Array)return new le([Ie(Object.assign(Object.assign({},e),{type:new Lb}))]);if(t instanceof BigUint64Array)return new le([Ie(Object.assign(Object.assign({},e),{type:new Rb}))]);if(t instanceof Float32Array)return new le([Ie(Object.assign(Object.assign({},e),{type:new Nb}))]);if(t instanceof Float64Array)return new le([Ie(Object.assign(Object.assign({},e),{type:new ha}))]);throw new Error("Unrecognized input")}}throw new Error("Unrecognized input")}function dC(t){return t instanceof fe?[t]:t instanceof le?t.data:Oy(t).data}function pC(t){if(!t||t.length<=0)return function(i){return!0};let e="";const n=t.filter(r=>r===r);return n.length>0&&(e=`
    switch (x) {${n.map(r=>`
        case ${mC(r)}:`).join("")}
            return false;
    }`),t.length!==n.length&&(e=`if (x !== x) return false;
${e}`),new Function("x",`${e}
return true;`)}function mC(t){return typeof t!="bigint"?rr(t):`${rr(t)}n`}function gc(t,e){const n=Math.ceil(t)*e-1;return(n-n%64+64||64)/e}function $d(t,e=0){return t.length>=e?t.subarray(0,e):eI(new t.constructor(e),t,0)}class sr{constructor(e,n=0,r=1){this.length=Math.ceil(n/r),this.buffer=new e(this.length),this.stride=r,this.BYTES_PER_ELEMENT=e.BYTES_PER_ELEMENT,this.ArrayType=e}get byteLength(){return Math.ceil(this.length*this.stride)*this.BYTES_PER_ELEMENT}get reservedLength(){return this.buffer.length/this.stride}get reservedByteLength(){return this.buffer.byteLength}set(e,n){return this}append(e){return this.set(this.length,e)}reserve(e){if(e>0){this.length+=e;const n=this.stride,r=this.length*n,i=this.buffer.length;r>=i&&this._resize(i===0?gc(r*1,this.BYTES_PER_ELEMENT):gc(r*2,this.BYTES_PER_ELEMENT))}return this}flush(e=this.length){e=gc(e*this.stride,this.BYTES_PER_ELEMENT);const n=$d(this.buffer,e);return this.clear(),n}clear(){return this.length=0,this.buffer=new this.ArrayType,this}_resize(e){return this.buffer=$d(this.buffer,e)}}class ls extends sr{last(){return this.get(this.length-1)}get(e){return this.buffer[e]}set(e,n){return this.reserve(e-this.length+1),this.buffer[e*this.stride]=n,this}}class Fy extends ls{constructor(){super(Uint8Array,0,1/8),this.numValid=0}get numInvalid(){return this.length-this.numValid}get(e){return this.buffer[e>>3]>>e%8&1}set(e,n){const{buffer:r}=this.reserve(e-this.length+1),i=e>>3,s=e%8,o=r[i]>>s&1;return n?o===0&&(r[i]|=1<<s,++this.numValid):o===1&&(r[i]&=~(1<<s),--this.numValid),this}clear(){return this.numValid=0,super.clear()}}class lf extends ls{constructor(e){super(e.OffsetArrayType,1,1)}append(e){return this.set(this.length-1,e)}set(e,n){const r=this.length-1,i=this.reserve(e-r+1).buffer;return r<e++&&r>=0&&i.fill(i[r],r,e),i[e]=i[e-1]+n,this}flush(e=this.length-1){return e>this.length&&this.set(e-1,this.BYTES_PER_ELEMENT>4?BigInt(0):0),super.flush(e+1)}}class ut{static throughNode(e){throw new Error('"throughNode" not available in this environment')}static throughDOM(e){throw new Error('"throughDOM" not available in this environment')}constructor({type:e,nullValues:n}){this.length=0,this.finished=!1,this.type=e,this.children=[],this.nullValues=n,this.stride=Kt(e),this._nulls=new Fy,n&&n.length>0&&(this._isValid=pC(n))}toVector(){return new le([this.flush()])}get ArrayType(){return this.type.ArrayType}get nullCount(){return this._nulls.numInvalid}get numChildren(){return this.children.length}get byteLength(){let e=0;const{_offsets:n,_values:r,_nulls:i,_typeIds:s,children:o}=this;return n&&(e+=n.byteLength),r&&(e+=r.byteLength),i&&(e+=i.byteLength),s&&(e+=s.byteLength),o.reduce((a,c)=>a+c.byteLength,e)}get reservedLength(){return this._nulls.reservedLength}get reservedByteLength(){let e=0;return this._offsets&&(e+=this._offsets.reservedByteLength),this._values&&(e+=this._values.reservedByteLength),this._nulls&&(e+=this._nulls.reservedByteLength),this._typeIds&&(e+=this._typeIds.reservedByteLength),this.children.reduce((n,r)=>n+r.reservedByteLength,e)}get valueOffsets(){return this._offsets?this._offsets.buffer:null}get values(){return this._values?this._values.buffer:null}get nullBitmap(){return this._nulls?this._nulls.buffer:null}get typeIds(){return this._typeIds?this._typeIds.buffer:null}append(e){return this.set(this.length,e)}isValid(e){return this._isValid(e)}set(e,n){return this.setValid(e,this.isValid(n))&&this.setValue(e,n),this}setValue(e,n){this._setValue(this,e,n)}setValid(e,n){return this.length=this._nulls.set(e,+n).length,n}addChild(e,n=`${this.numChildren}`){throw new Error(`Cannot append children to non-nested type "${this.type}"`)}getChildAt(e){return this.children[e]||null}flush(){let e,n,r,i;const{type:s,length:o,nullCount:a,_typeIds:c,_offsets:l,_values:u,_nulls:f}=this;(n=c?.flush(o))?i=l?.flush(o):(i=l?.flush(o))?e=u?.flush(l.last()):e=u?.flush(o),a>0&&(r=f?.flush(o));const h=this.children.map(d=>d.flush());return this.clear(),Ie({type:s,length:o,nullCount:a,children:h,child:h[0],data:e,typeIds:n,nullBitmap:r,valueOffsets:i})}finish(){this.finished=!0;for(const e of this.children)e.finish();return this}clear(){var e,n,r,i;this.length=0,(e=this._nulls)===null||e===void 0||e.clear(),(n=this._values)===null||n===void 0||n.clear(),(r=this._offsets)===null||r===void 0||r.clear(),(i=this._typeIds)===null||i===void 0||i.clear();for(const s of this.children)s.clear();return this}}ut.prototype.length=1;ut.prototype.stride=1;ut.prototype.children=null;ut.prototype.finished=!1;ut.prototype.nullValues=null;ut.prototype._isValid=()=>!0;class xn extends ut{constructor(e){super(e),this._values=new ls(this.ArrayType,0,this.stride)}setValue(e,n){const r=this._values;return r.reserve(e-r.length+1),super.setValue(e,n)}}class cr extends ut{constructor(e){super(e),this._pendingLength=0,this._offsets=new lf(e.type)}setValue(e,n){const r=this._pending||(this._pending=new Map),i=r.get(e);i&&(this._pendingLength-=i.length),this._pendingLength+=n instanceof da?n[Yn].length:n.length,r.set(e,n)}setValid(e,n){return super.setValid(e,n)?!0:((this._pending||(this._pending=new Map)).set(e,void 0),!1)}clear(){return this._pendingLength=0,this._pending=void 0,super.clear()}flush(){return this._flush(),super.flush()}finish(){return this._flush(),super.finish()}_flush(){const e=this._pending,n=this._pendingLength;return this._pendingLength=0,this._pending=void 0,e&&e.size>0&&this._flushPending(e,n),this}}const Dy=Symbol.for("apache-arrow/Schema"),Uy=Symbol.for("apache-arrow/Field");class Re{static isSchema(e){return e?.[Dy]===!0}constructor(e=[],n,r,i=gl.V5){this.fields=e||[],this.metadata=n||new Map,r||(r=Al(this.fields)),this.dictionaries=r,this.metadataVersion=i}get[Symbol.toStringTag](){return"Schema"}get names(){return this.fields.map(e=>e.name)}toString(){return`Schema<{ ${this.fields.map((e,n)=>`${n}: ${e}`).join(", ")} }>`}select(e){const n=new Set(e),r=this.fields.filter(i=>n.has(i.name));return new Re(r,this.metadata)}selectAt(e){const n=e.map(r=>this.fields[r]).filter(Boolean);return new Re(n,this.metadata)}assign(...e){const n=e[0]instanceof Re?e[0]:Array.isArray(e[0])?new Re(e[0]):new Re(e),r=[...this.fields],i=Ks(Ks(new Map,this.metadata),n.metadata),s=n.fields.filter(a=>{const c=r.findIndex(l=>l.name===a.name);return~c?(r[c]=a.clone({metadata:Ks(Ks(new Map,r[c].metadata),a.metadata)}))&&!1:!0}),o=Al(s,new Map);return new Re([...r,...s],i,new Map([...this.dictionaries,...o]))}}Re.prototype.fields=null;Re.prototype.metadata=null;Re.prototype.dictionaries=null;Re.prototype[Dy]=!0;Object.defineProperty(Re,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===Re&&Re.isSchema(e)}});class Ce{static isField(e){return e?.[Uy]===!0}static new(...e){let[n,r,i,s]=e;return e[0]&&typeof e[0]=="object"&&({name:n}=e[0],r===void 0&&(r=e[0].type),i===void 0&&(i=e[0].nullable),s===void 0&&(s=e[0].metadata)),new Ce(`${n}`,r,i,s)}constructor(e,n,r=!1,i){this.name=e,this.type=n,this.nullable=r,this.metadata=i||new Map}get typeId(){return this.type.typeId}get[Symbol.toStringTag](){return"Field"}toString(){return`${this.name}: ${this.type}`}clone(...e){let[n,r,i,s]=e;return!e[0]||typeof e[0]!="object"?[n=this.name,r=this.type,i=this.nullable,s=this.metadata]=e:{name:n=this.name,type:r=this.type,nullable:i=this.nullable,metadata:s=this.metadata}=e[0],Ce.new(n,r,i,s)}}Ce.prototype.type=null;Ce.prototype.name=null;Ce.prototype.nullable=null;Ce.prototype.metadata=null;Ce.prototype[Uy]=!0;Object.defineProperty(Ce,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===Ce&&Ce.isField(e)}});function Ks(t,e){return new Map([...t||new Map,...e||new Map])}function Al(t,e=new Map){for(let n=-1,r=t.length;++n<r;){const s=t[n].type;if(te.isDictionary(s)){if(!e.has(s.id))e.set(s.id,s.dictionary);else if(e.get(s.id)!==s.dictionary)throw new Error("Cannot create Schema containing two different dictionaries with the same Id")}s.children&&s.children.length>0&&Al(s.children,e)}return e}class ky extends cr{constructor(e){super(e),this._values=new sr(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,n){return super.setValue(e,Se(n))}_flushPending(e,n){const r=this._offsets,i=this._values.reserve(n).buffer;let s=0;for(const[o,a]of e)if(a===void 0)r.set(o,0);else{const c=a.length;i.set(a,s),r.set(o,c),s+=c}}}class Vy extends cr{constructor(e){super(e),this._values=new sr(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,n){return super.setValue(e,Se(n))}_flushPending(e,n){const r=this._offsets,i=this._values.reserve(n).buffer;let s=0;for(const[o,a]of e)if(a===void 0)r.set(o,BigInt(0));else{const c=a.length;i.set(a,s),r.set(o,BigInt(c)),s+=c}}}class gC extends ut{constructor(e){super(e),this._values=new Fy}setValue(e,n){this._values.set(e,+n)}}class ma extends xn{}ma.prototype._setValue=Gb;class jy extends ma{}jy.prototype._setValue=ku;class Gy extends ma{}Gy.prototype._setValue=Vu;class $y extends xn{}$y.prototype._setValue=Hb;class bC extends ut{constructor({type:e,nullValues:n,dictionaryHashFunction:r}){super({type:new Vo(e.dictionary,e.indices,e.id,e.isOrdered)}),this._nulls=null,this._dictionaryOffset=0,this._keysToIndices=Object.create(null),this.indices=zo({type:this.type.indices,nullValues:n}),this.dictionary=zo({type:this.type.dictionary,nullValues:null}),typeof r=="function"&&(this.valueToKey=r)}get values(){return this.indices.values}get nullCount(){return this.indices.nullCount}get nullBitmap(){return this.indices.nullBitmap}get byteLength(){return this.indices.byteLength+this.dictionary.byteLength}get reservedLength(){return this.indices.reservedLength+this.dictionary.reservedLength}get reservedByteLength(){return this.indices.reservedByteLength+this.dictionary.reservedByteLength}isValid(e){return this.indices.isValid(e)}setValid(e,n){const r=this.indices;return n=r.setValid(e,n),this.length=r.length,n}setValue(e,n){const r=this._keysToIndices,i=this.valueToKey(n);let s=r[i];return s===void 0&&(r[i]=s=this._dictionaryOffset+this.dictionary.append(n).length-1),this.indices.setValue(e,s)}flush(){const e=this.type,n=this._dictionary,r=this.dictionary.toVector(),i=this.indices.flush().clone(e);return i.dictionary=n?n.concat(r):r,this.finished||(this._dictionaryOffset+=r.length),this._dictionary=i.dictionary,this.clear(),i}finish(){return this.indices.finish(),this.dictionary.finish(),this._dictionaryOffset=0,this._keysToIndices=Object.create(null),super.finish()}clear(){return this.indices.clear(),this.dictionary.clear(),super.clear()}valueToKey(e){return typeof e=="string"?e:`${e}`}}class zy extends xn{}zy.prototype._setValue=Ub;class yC extends ut{setValue(e,n){const[r]=this.children,i=e*this.stride;for(let s=-1,o=this.stride;++s<o;)r.set(i+s,n[s])}setValid(e,n){return super.setValid(e,n)||this.children[0].setValid((e+1)*this.stride-1,!1),n}addChild(e,n="0"){if(this.numChildren>0)throw new Error("FixedSizeListBuilder can only have one child.");const r=this.children.push(e);return this.type=new ir(this.type.listSize,new Ce(n,e.type,!0)),r}}class ga extends xn{setValue(e,n){this._values.set(e,n)}}class vC extends ga{setValue(e,n){super.setValue(e,Ob(n))}}class _C extends ga{}class xC extends ga{}class us extends xn{}us.prototype._setValue=Xb;class Hy extends us{}Hy.prototype._setValue=Xu;class Wy extends us{}Wy.prototype._setValue=Yu;class Ky extends us{}Ky.prototype._setValue=Ju;class ei extends xn{}ei.prototype._setValue=Yb;class qy extends ei{}qy.prototype._setValue=Zu;class Xy extends ei{}Xy.prototype._setValue=Qu;class Yy extends ei{}Yy.prototype._setValue=ef;class Jy extends ei{}Jy.prototype._setValue=tf;class wn extends xn{setValue(e,n){this._values.set(e,n)}}class wC extends wn{}class SC extends wn{}class AC extends wn{}class TC extends wn{}class MC extends wn{}class EC extends wn{}class IC extends wn{}class CC extends wn{}class LC extends cr{constructor(e){super(e),this._offsets=new lf(e.type)}addChild(e,n="0"){if(this.numChildren>0)throw new Error("ListBuilder can only have one child.");return this.children[this.numChildren]=e,this.type=new gn(new Ce(n,e.type,!0)),this.numChildren-1}_flushPending(e){const n=this._offsets,[r]=this.children;for(const[i,s]of e)if(typeof s>"u")n.set(i,0);else{const o=s,a=o.length,c=n.set(i,a).buffer[i];for(let l=-1;++l<a;)r.set(c+l,o[l])}}}class RC extends cr{constructor(e){super(e),this._offsets=new lf(e.type)}addChild(e,n="0"){if(this.numChildren>0)throw new Error("LargeListBuilder can only have one child.");return this.children[this.numChildren]=e,this.type=new vl(new Ce(n,e.type,!0)),this.numChildren-1}_flushPending(e){const n=this._offsets,[r]=this.children;for(const[i,s]of e)if(typeof s>"u")n.set(i,BigInt(0));else{const o=s,a=o.length,c=Je(n.set(i,BigInt(a)).buffer[i]);for(let l=-1;++l<a;)r.set(c+l,o[l])}}}class NC extends cr{set(e,n){return super.set(e,n)}setValue(e,n){const r=n instanceof Map?n:new Map(Object.entries(n)),i=this._pending||(this._pending=new Map),s=i.get(e);s&&(this._pendingLength-=s.size),this._pendingLength+=r.size,i.set(e,r)}addChild(e,n=`${this.numChildren}`){if(this.numChildren>0)throw new Error("ListBuilder can only have one child.");return this.children[this.numChildren]=e,this.type=new xl(new Ce(n,e.type,!0),this.type.keysSorted),this.numChildren-1}_flushPending(e){const n=this._offsets,[r]=this.children;for(const[i,s]of e)if(s===void 0)n.set(i,0);else{let{[i]:o,[i+1]:a}=n.set(i,s.size).buffer;for(const c of s.entries())if(r.set(o,c),++o>=a)break}}}class PC extends ut{setValue(e,n){}setValid(e,n){return this.length=Math.max(e+1,this.length),n}}class BC extends ut{setValue(e,n){const{children:r,type:i}=this;switch(Array.isArray(n)||n.constructor){case!0:return i.children.forEach((s,o)=>r[o].set(e,n[o]));case Map:return i.children.forEach((s,o)=>r[o].set(e,n.get(s.name)));default:return i.children.forEach((s,o)=>r[o].set(e,n[s.name]))}}setValid(e,n){return super.setValid(e,n)||this.children.forEach(r=>r.setValid(e,n)),n}addChild(e,n=`${this.numChildren}`){const r=this.children.push(e);return this.type=new Mt([...this.type.children,new Ce(n,e.type,!0)]),r}}class ti extends xn{}ti.prototype._setValue=$b;class Zy extends ti{}Zy.prototype._setValue=ju;class Qy extends ti{}Qy.prototype._setValue=Gu;class e0 extends ti{}e0.prototype._setValue=$u;class t0 extends ti{}t0.prototype._setValue=zu;class ni extends xn{}ni.prototype._setValue=zb;class n0 extends ni{}n0.prototype._setValue=Hu;class r0 extends ni{}r0.prototype._setValue=Wu;class i0 extends ni{}i0.prototype._setValue=Ku;class s0 extends ni{}s0.prototype._setValue=qu;class uf extends ut{constructor(e){super(e),this._typeIds=new ls(Int8Array,0,1),typeof e.valueToChildTypeId=="function"&&(this._valueToChildTypeId=e.valueToChildTypeId)}get typeIdToChildIndex(){return this.type.typeIdToChildIndex}append(e,n){return this.set(this.length,e,n)}set(e,n,r){return r===void 0&&(r=this._valueToChildTypeId(this,n,e)),this.setValue(e,n,r),this}setValue(e,n,r){this._typeIds.set(e,r);const i=this.type.typeIdToChildIndex[r],s=this.children[i];s?.set(e,n),this.length=Math.max(e+1,this.length)}addChild(e,n=`${this.children.length}`){const r=this.children.push(e),{type:{children:i,mode:s,typeIds:o}}=this,a=[...i,new Ce(n,e.type)];return this.type=new _l(s,[...o,r],a),r}_valueToChildTypeId(e,n,r){throw new Error("Cannot map UnionBuilder value to child typeId. Pass the `childTypeId` as the second argument to unionBuilder.append(), or supply a `valueToChildTypeId` function as part of the UnionBuilder constructor options.")}}class OC extends uf{}class FC extends uf{constructor(e){super(e),this._offsets=new ls(Int32Array)}setValue(e,n,r){const i=this._typeIds.set(e,r).buffer[e],s=this.getChildAt(this.type.typeIdToChildIndex[i]),o=this._offsets.set(e,s.length).buffer[e];s?.set(o,n),this.length=Math.max(e+1,this.length)}}class o0 extends cr{constructor(e){super(e),this._values=new sr(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,n){return super.setValue(e,Zr(n))}_flushPending(e,n){}}o0.prototype._flushPending=ky.prototype._flushPending;class a0 extends cr{constructor(e){super(e),this._values=new sr(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,n){return super.setValue(e,Zr(n))}_flushPending(e,n){}}a0.prototype._flushPending=Vy.prototype._flushPending;class c0 extends ut{constructor(e){super(e),this._variadicBuffers=[],this._currentBuffer=null,this._currentBufferIndex=0,this._currentBufferOffset=0,this._bufferSize=32*1024*1024,this._views=new sr(Uint8Array)}get byteLength(){let e=0;this._views&&(e+=this._views.byteLength),this._nulls&&(e+=this._nulls.byteLength);for(const n of this._variadicBuffers)e+=n.byteLength;return this._currentBuffer&&(e+=this._currentBuffer.byteLength),e}setValue(e,n){return this.writeBinaryValue(e,this.encodeValue(n))}writeBinaryValue(e,n){const r=n.length,i=(e+1)*ye.ELEMENT_WIDTH,s=this._views.length;i>s&&this._views.reserve(i-s);const o=this._views.buffer,a=e*ye.ELEMENT_WIDTH,c=new DataView(o.buffer,o.byteOffset+a,ye.ELEMENT_WIDTH);if(c.setInt32(ye.LENGTH_OFFSET,r,!0),r<=ye.INLINE_CAPACITY){o.set(n,a+ye.INLINE_OFFSET);for(let l=r;l<ye.INLINE_CAPACITY;l++)o[a+ye.INLINE_OFFSET+l]=0}else{const l=new DataView(n.buffer,n.byteOffset,Math.min(4,r));c.setUint32(ye.INLINE_OFFSET,l.getUint32(0,!0),!0),(!this._currentBuffer||this._currentBufferOffset+r>this._bufferSize)&&(this._currentBuffer&&this._variadicBuffers.push(this._currentBuffer.buffer.slice(0,this._currentBufferOffset)),this._currentBuffer=new sr(Uint8Array),this._currentBufferIndex=this._variadicBuffers.length,this._currentBufferOffset=0),this._currentBuffer.reserve(r).buffer.set(n,this._currentBufferOffset),c.setInt32(ye.BUFFER_INDEX_OFFSET,this._currentBufferIndex,!0),c.setInt32(ye.BUFFER_OFFSET_OFFSET,this._currentBufferOffset,!0),this._currentBufferOffset+=r}return this}encodeValue(e){return Se(e)}setValid(e,n){const r=(e+1)*ye.ELEMENT_WIDTH,i=this._views.length;r>i&&this._views.reserve(r-i);const s=super.setValid(e,n);if(!s){const o=this._views.buffer,a=e*ye.ELEMENT_WIDTH;for(let c=0;c<ye.ELEMENT_WIDTH;c++)o[a+c]=0}return s}clear(){return this._variadicBuffers=[],this._currentBuffer=null,this._currentBufferIndex=0,this._currentBufferOffset=0,this._views.clear(),super.clear()}flush(){const{type:e,length:n,nullCount:r,_views:i,_nulls:s}=this;this._currentBuffer&&this._currentBufferOffset>0&&(this._variadicBuffers.push(this._currentBuffer.buffer.slice(0,this._currentBufferOffset)),this._currentBuffer=null,this._currentBufferOffset=0);const o=i.flush(n*ye.ELEMENT_WIDTH),a=r>0?s.flush(n):void 0,c=this._variadicBuffers.slice();return this._variadicBuffers=[],this._currentBufferIndex=0,this.clear(),Ie({type:e,length:n,nullCount:r,nullBitmap:a,views:o,variadicBuffers:c})}finish(){return this.finished=!0,this}}class DC extends c0{constructor(e){super(e)}setValue(e,n){return this.writeBinaryValue(e,Zr(n))}}class UC extends de{visitNull(){return PC}visitBool(){return gC}visitInt(){return wn}visitInt8(){return wC}visitInt16(){return SC}visitInt32(){return AC}visitInt64(){return TC}visitUint8(){return MC}visitUint16(){return EC}visitUint32(){return IC}visitUint64(){return CC}visitFloat(){return ga}visitFloat16(){return vC}visitFloat32(){return _C}visitFloat64(){return xC}visitUtf8(){return o0}visitLargeUtf8(){return a0}visitBinary(){return ky}visitLargeBinary(){return Vy}visitFixedSizeBinary(){return zy}visitDate(){return ma}visitDateDay(){return jy}visitDateMillisecond(){return Gy}visitTimestamp(){return ti}visitTimestampSecond(){return Zy}visitTimestampMillisecond(){return Qy}visitTimestampMicrosecond(){return e0}visitTimestampNanosecond(){return t0}visitTime(){return ni}visitTimeSecond(){return n0}visitTimeMillisecond(){return r0}visitTimeMicrosecond(){return i0}visitTimeNanosecond(){return s0}visitDecimal(){return $y}visitList(){return LC}visitLargeList(){return RC}visitStruct(){return BC}visitUnion(){return uf}visitDenseUnion(){return FC}visitSparseUnion(){return OC}visitDictionary(){return bC}visitInterval(){return us}visitIntervalDayTime(){return Hy}visitIntervalYearMonth(){return Wy}visitIntervalMonthDayNano(){return Ky}visitDuration(){return ei}visitDurationSecond(){return qy}visitDurationMillisecond(){return Xy}visitDurationMicrosecond(){return Yy}visitDurationNanosecond(){return Jy}visitFixedSizeList(){return yC}visitMap(){return NC}visitBinaryView(){return c0}visitUtf8View(){return DC}}const kC=new UC;class q extends de{compareSchemas(e,n){return e===n||n instanceof e.constructor&&this.compareManyFields(e.fields,n.fields)}compareManyFields(e,n){return e===n||Array.isArray(e)&&Array.isArray(n)&&e.length===n.length&&e.every((r,i)=>this.compareFields(r,n[i]))}compareFields(e,n){return e===n||n instanceof e.constructor&&e.name===n.name&&e.nullable===n.nullable&&this.visit(e.type,n.type)}}function ft(t,e){return e instanceof t.constructor}function Sn(t,e){return t===e||ft(t,e)}function An(t,e){return t===e||ft(t,e)&&t.bitWidth===e.bitWidth&&t.isSigned===e.isSigned}function ba(t,e){return t===e||ft(t,e)&&t.precision===e.precision}function VC(t,e){return t===e||ft(t,e)&&t.byteWidth===e.byteWidth}function ff(t,e){return t===e||ft(t,e)&&t.unit===e.unit}function fs(t,e){return t===e||ft(t,e)&&t.unit===e.unit&&t.timezone===e.timezone}function hs(t,e){return t===e||ft(t,e)&&t.unit===e.unit&&t.bitWidth===e.bitWidth}function l0(t,e){return t===e||ft(t,e)&&t.children.length===e.children.length&&bn.compareManyFields(t.children,e.children)}function jC(t,e){return t===e||ft(t,e)&&t.children.length===e.children.length&&bn.compareManyFields(t.children,e.children)}function hf(t,e){return t===e||ft(t,e)&&t.mode===e.mode&&t.typeIds.every((n,r)=>n===e.typeIds[r])&&bn.compareManyFields(t.children,e.children)}function GC(t,e){return t===e||ft(t,e)&&t.id===e.id&&t.isOrdered===e.isOrdered&&bn.visit(t.indices,e.indices)&&bn.visit(t.dictionary,e.dictionary)}function ya(t,e){return t===e||ft(t,e)&&t.unit===e.unit}function ds(t,e){return t===e||ft(t,e)&&t.unit===e.unit}function $C(t,e){return t===e||ft(t,e)&&t.listSize===e.listSize&&t.children.length===e.children.length&&bn.compareManyFields(t.children,e.children)}function zC(t,e){return t===e||ft(t,e)&&t.keysSorted===e.keysSorted&&t.children.length===e.children.length&&bn.compareManyFields(t.children,e.children)}q.prototype.visitNull=Sn;q.prototype.visitBool=Sn;q.prototype.visitInt=An;q.prototype.visitInt8=An;q.prototype.visitInt16=An;q.prototype.visitInt32=An;q.prototype.visitInt64=An;q.prototype.visitUint8=An;q.prototype.visitUint16=An;q.prototype.visitUint32=An;q.prototype.visitUint64=An;q.prototype.visitFloat=ba;q.prototype.visitFloat16=ba;q.prototype.visitFloat32=ba;q.prototype.visitFloat64=ba;q.prototype.visitUtf8=Sn;q.prototype.visitLargeUtf8=Sn;q.prototype.visitUtf8View=Sn;q.prototype.visitBinary=Sn;q.prototype.visitLargeBinary=Sn;q.prototype.visitBinaryView=Sn;q.prototype.visitFixedSizeBinary=VC;q.prototype.visitDate=ff;q.prototype.visitDateDay=ff;q.prototype.visitDateMillisecond=ff;q.prototype.visitTimestamp=fs;q.prototype.visitTimestampSecond=fs;q.prototype.visitTimestampMillisecond=fs;q.prototype.visitTimestampMicrosecond=fs;q.prototype.visitTimestampNanosecond=fs;q.prototype.visitTime=hs;q.prototype.visitTimeSecond=hs;q.prototype.visitTimeMillisecond=hs;q.prototype.visitTimeMicrosecond=hs;q.prototype.visitTimeNanosecond=hs;q.prototype.visitDecimal=Sn;q.prototype.visitList=l0;q.prototype.visitLargeList=l0;q.prototype.visitStruct=jC;q.prototype.visitUnion=hf;q.prototype.visitDenseUnion=hf;q.prototype.visitSparseUnion=hf;q.prototype.visitDictionary=GC;q.prototype.visitInterval=ya;q.prototype.visitIntervalDayTime=ya;q.prototype.visitIntervalYearMonth=ya;q.prototype.visitIntervalMonthDayNano=ya;q.prototype.visitDuration=ds;q.prototype.visitDurationSecond=ds;q.prototype.visitDurationMillisecond=ds;q.prototype.visitDurationMicrosecond=ds;q.prototype.visitDurationNanosecond=ds;q.prototype.visitFixedSizeList=$C;q.prototype.visitMap=zC;const bn=new q;function HC(t,e){return bn.compareSchemas(t,e)}function WC(t,e){return bn.visit(t,e)}function zo(t){const e=t.type,n=new(kC.getVisitFn(e)())(t);if(e.children&&e.children.length>0){const r=t.children||[],i={nullValues:t.nullValues},s=Array.isArray(r)?((o,a)=>r[a]||i):(({name:o})=>r[o]||i);for(const[o,a]of e.children.entries()){const{type:c}=a,l=s(a,o);n.children.push(zo(Object.assign(Object.assign({},l),{type:c})))}}return n}function u0(t,e){if(t instanceof fe||t instanceof le||t.type instanceof te||ArrayBuffer.isView(t))return Oy(t);const n={type:e??yo(t),nullValues:[null]},r=[...KC(n)(t)],i=r.length===1?r[0]:r.reduce((s,o)=>s.concat(o));return te.isDictionary(i.type)?i.memoize():i}function yo(t){if(t.length===0)return new Xi;let e=0,n=0,r=0,i=0,s=0,o=0,a=0,c=0;for(const l of t){if(l==null){++e;continue}switch(typeof l){case"bigint":++o;continue;case"boolean":++a;continue;case"number":++i;continue;case"string":++s;continue;case"object":Array.isArray(l)?++n:Object.prototype.toString.call(l)==="[object Date]"?++c:++r;continue}throw new TypeError("Unable to infer Vector type from input values, explicit type declaration expected.")}if(i+e===t.length)return new ha;if(s+e===t.length)return new Vo(new bl,new Fu);if(o+e===t.length)return new Du;if(a+e===t.length)return new yl;if(c+e===t.length)return new cI;if(n+e===t.length){const l=t,u=yo(l[l.findIndex(f=>f!=null)]);if(l.every(f=>f==null||WC(u,yo(f))))return new gn(new Ce("",u,!0))}else if(r+e===t.length){const l=new Map;for(const u of t)for(const f of Object.keys(u))!l.has(f)&&u[f]!=null&&l.set(f,new Ce(f,yo([u[f]]),!0));return new Mt([...l.values()])}throw new TypeError("Unable to infer Vector type from input values, explicit type declaration expected.")}function KC(t){const{["queueingStrategy"]:e="count"}=t,{["highWaterMark"]:n=e!=="bytes"?Number.POSITIVE_INFINITY:Math.pow(2,14)}=t,r=e!=="bytes"?"length":"byteLength";return function*(i){let s=0;const o=zo(t);for(const a of i)o.append(a)[r]>=n&&++s&&(yield o.toVector());(o.finish().length>0||s===0)&&(yield o.toVector())}}function bc(t,e){return qC(t,e.map(n=>n.data.concat()))}function qC(t,e){const n=[...t.fields],r=[],i={numBatches:e.reduce((f,h)=>Math.max(f,h.length),0)};let s=0,o=0,a=-1;const c=e.length;let l,u=[];for(;i.numBatches-- >0;){for(o=Number.POSITIVE_INFINITY,a=-1;++a<c;)u[a]=l=e[a].shift(),o=Math.min(o,l?l.length:o);Number.isFinite(o)&&(u=XC(n,o,u,e,i),o>0&&(r[s++]=Ie({type:new Mt(n),length:o,nullCount:0,children:u.slice()})))}return[t=t.assign(n),r.map(f=>new nt(t,f))]}function XC(t,e,n,r,i){var s;const o=(e+63&-64)>>3;for(let a=-1,c=r.length;++a<c;){const l=n[a],u=l?.length;if(u>=e)u===e?n[a]=l:(n[a]=l.slice(0,e),i.numBatches=Math.max(i.numBatches,r[a].unshift(l.slice(e,u-e))));else{const f=t[a];t[a]=f.clone({nullable:!0}),n[a]=(s=l?._changeLengthAndBackfillNullBitmap(e))!==null&&s!==void 0?s:Ie({type:f.type,length:e,nullCount:e,nullBitmap:new Uint8Array(o)})}}return n}var f0;const h0=Symbol.for("apache-arrow/Table");class yt{static isTable(e){return e?.[h0]===!0}constructor(...e){var n,r;if(e.length===0)return this.batches=[],this.schema=new Re([]),this._offsets=[0],this;let i,s;e[0]instanceof Re&&(i=e.shift()),e.at(-1)instanceof Uint32Array&&(s=e.pop());const o=c=>{if(c){if(c instanceof nt)return[c];if(c instanceof yt)return c.batches;if(c instanceof fe){if(c.type instanceof Mt)return[new nt(new Re(c.type.children),c)]}else{if(Array.isArray(c))return c.flatMap(l=>o(l));if(typeof c[Symbol.iterator]=="function")return[...c].flatMap(l=>o(l));if(typeof c=="object"){const l=Object.keys(c),u=l.map(d=>new le([c[d]])),f=i??new Re(l.map((d,p)=>new Ce(String(d),u[p].type,u[p].nullable))),[,h]=bc(f,u);return h.length===0?[new nt(c)]:h}}}return[]},a=e.flatMap(c=>o(c));if(i=(r=i??((n=a[0])===null||n===void 0?void 0:n.schema))!==null&&r!==void 0?r:new Re([]),!(i instanceof Re))throw new TypeError("Table constructor expects a [Schema, RecordBatch[]] pair.");for(const c of a){if(!(c instanceof nt))throw new TypeError("Table constructor expects a [Schema, RecordBatch[]] pair.");if(!HC(i,c.schema))throw new TypeError("Table and inner RecordBatch schemas must be equivalent.")}this.schema=i,this.batches=a,this._offsets=s??My(this.data)}get data(){return this.batches.map(({data:e})=>e)}get numCols(){return this.schema.fields.length}get numRows(){return this.data.reduce((e,n)=>e+n.length,0)}get nullCount(){return this._nullCount===-1&&(this._nullCount=Ty(this.data)),this._nullCount}isValid(e){return!1}get(e){return null}at(e){return this.get(rf(e,this.numRows))}set(e,n){}indexOf(e,n){return-1}[Symbol.iterator](){return this.batches.length>0?cf.visit(new le(this.data)):new Array(0)[Symbol.iterator]()}toArray(){return[...this]}toString(){return`[
  ${this.toArray().join(`,
  `)}
]`}concat(...e){const n=this.schema,r=this.data.concat(e.flatMap(({data:i})=>i));return new yt(n,r.map(i=>new nt(n,i)))}slice(e,n){const r=this.schema;[e,n]=wy({length:this.numRows},e,n);const i=Ey(this.data,this._offsets,e,n);return new yt(r,i.map(s=>new nt(r,s)))}getChild(e){return this.getChildAt(this.schema.fields.findIndex(n=>n.name===e))}getChildAt(e){if(e>-1&&e<this.schema.fields.length){const n=this.data.map(r=>r.children[e]);if(n.length===0){const{type:r}=this.schema.fields[e],i=Ie({type:r,length:0,nullCount:0});n.push(i._changeLengthAndBackfillNullBitmap(this.numRows))}return new le(n)}return null}setChild(e,n){var r;return this.setChildAt((r=this.schema.fields)===null||r===void 0?void 0:r.findIndex(i=>i.name===e),n)}setChildAt(e,n){let r=this.schema,i=[...this.batches];if(e>-1&&e<this.numCols){n||(n=new le([Ie({type:new Xi,length:this.numRows})]));const s=r.fields.slice(),o=s[e].clone({type:n.type}),a=this.schema.fields.map((c,l)=>this.getChildAt(l));[s[e],a[e]]=[o,n],[r,i]=bc(r,a)}return new yt(r,i)}select(e){const n=this.schema.fields.reduce((r,i,s)=>r.set(i.name,s),new Map);return this.selectAt(e.map(r=>n.get(r)).filter(r=>r>-1))}selectAt(e){const n=this.schema.selectAt(e),r=this.batches.map(i=>i.selectAt(e));return new yt(n,r)}assign(e){const n=this.schema.fields,[r,i]=e.schema.fields.reduce((a,c,l)=>{const[u,f]=a,h=n.findIndex(d=>d.name===c.name);return~h?f[h]=l:u.push(l),a},[[],[]]),s=this.schema.assign(e.schema),o=[...n.map((a,c)=>[c,i[c]]).map(([a,c])=>c===void 0?this.getChildAt(a):e.getChildAt(c)),...r.map(a=>e.getChildAt(a))].filter(Boolean);return new yt(...bc(s,o))}}f0=Symbol.toStringTag;yt[f0]=(t=>(t.schema=null,t.batches=[],t._offsets=new Uint32Array([0]),t._nullCount=-1,t[Symbol.isConcatSpreadable]=!0,t[h0]=!0,t.isValid=jo(af),t.get=jo(_t.getVisitFn(w.Struct)),t.set=Iy(Dt.getVisitFn(w.Struct)),t.indexOf=Cy(Go.getVisitFn(w.Struct)),"Table"))(yt.prototype);Object.defineProperty(yt,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===yt&&yt.isTable(e)}});function YC(t){const e={},n=Object.entries(t);for(const[r,i]of n)e[r]=u0(i);return new yt(e)}var d0;const p0=Symbol.for("apache-arrow/RecordBatch");class nt{static isRecordBatch(e){return e?.[p0]===!0}constructor(...e){switch(e.length){case 3:case 2:{if([this.schema]=e,!(this.schema instanceof Re))throw new TypeError("RecordBatch constructor expects a [Schema, Data] pair.");if([,this.data=Ie({nullCount:0,type:new Mt(this.schema.fields),children:this.schema.fields.map(n=>Ie({type:n.type,nullCount:0}))}),this._metadata=new Map]=e,!(this.data instanceof fe))throw new TypeError("RecordBatch constructor expects a [Schema, Data] pair.");[this.schema,this.data]=zd(this.schema,this.data.children,this.data.length);break}case 1:{const[n]=e,{fields:r,children:i,length:s}=Object.keys(n).reduce((c,l,u)=>(c.children[u]=n[l],c.length=Math.max(c.length,n[l].length),c.fields[u]=Ce.new({name:l,type:n[l].type,nullable:!0}),c),{length:0,fields:new Array,children:new Array}),o=new Re(r),a=Ie({type:new Mt(r),length:s,children:i,nullCount:0});[this.schema,this.data]=zd(o,a.children,s),this._metadata=new Map;break}default:throw new TypeError("RecordBatch constructor expects an Object mapping names to child Data, or a [Schema, Data] pair.")}}get metadata(){return this._metadata}get dictionaries(){return this._dictionaries||(this._dictionaries=m0(this.schema.fields,this.data.children))}get numCols(){return this.schema.fields.length}get numRows(){return this.data.length}get nullCount(){return this.data.nullCount}isValid(e){return this.data.getValid(e)}get(e){return _t.visit(this.data,e)}at(e){return this.get(rf(e,this.numRows))}set(e,n){return Dt.visit(this.data,e,n)}indexOf(e,n){return Go.visit(this.data,e,n)}[Symbol.iterator](){return cf.visit(new le([this.data]))}toArray(){return[...this]}concat(...e){return new yt(this.schema,[this,...e])}slice(e,n){const[r]=new le([this.data]).slice(e,n).data;return new nt(this.schema,r,this._metadata)}getChild(e){var n;return this.getChildAt((n=this.schema.fields)===null||n===void 0?void 0:n.findIndex(r=>r.name===e))}getChildAt(e){return e>-1&&e<this.schema.fields.length?new le([this.data.children[e]]):null}setChild(e,n){var r;return this.setChildAt((r=this.schema.fields)===null||r===void 0?void 0:r.findIndex(i=>i.name===e),n)}setChildAt(e,n){let r=this.schema,i=this.data;if(e>-1&&e<this.numCols){n||(n=new le([Ie({type:new Xi,length:this.numRows})]));const s=r.fields.slice(),o=i.children.slice(),a=s[e].clone({type:n.type});[s[e],o[e]]=[a,n.data[0]],r=new Re(s,new Map(this.schema.metadata)),i=Ie({type:new Mt(s),length:i.length,children:o})}return new nt(r,i,this._metadata)}select(e){const n=this.schema.select(e),r=new Mt(n.fields),i=[];for(const s of e){const o=this.schema.fields.findIndex(a=>a.name===s);~o&&(i[o]=this.data.children[o])}return new nt(n,Ie({type:r,length:this.numRows,children:i}),this._metadata)}selectAt(e){const n=this.schema.selectAt(e),r=e.map(s=>this.data.children[s]).filter(Boolean),i=Ie({type:new Mt(n.fields),length:this.numRows,children:r});return new nt(n,i,this._metadata)}}d0=Symbol.toStringTag;nt[d0]=(t=>(t._nullCount=-1,t[Symbol.isConcatSpreadable]=!0,t[p0]=!0,"RecordBatch"))(nt.prototype);Object.defineProperty(nt,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===nt&&nt.isRecordBatch(e)}});function zd(t,e,n=e.reduce((r,i)=>Math.max(r,i.length),0)){var r;const i=[...t.fields],s=[...e],o=(n+63&-64)>>3;for(const[a,c]of t.fields.entries()){const l=e[a];(!l||l.length!==n)&&(i[a]=c.clone({nullable:!0}),s[a]=(r=l?._changeLengthAndBackfillNullBitmap(n))!==null&&r!==void 0?r:Ie({type:c.type,length:n,nullCount:n,nullBitmap:new Uint8Array(o)}))}return[t.assign(i),Ie({type:new Mt(i),length:n,children:s})]}function m0(t,e,n=new Map){var r,i;if(((r=t?.length)!==null&&r!==void 0?r:0)>0&&t?.length===e?.length)for(let s=-1,o=t.length;++s<o;){const{type:a}=t[s],c=e[s];for(const l of[c,...((i=c?.dictionary)===null||i===void 0?void 0:i.data)||[]])m0(a.children,l?.children,n);if(te.isDictionary(a)){const{id:l}=a;if(!n.has(l))c?.dictionary&&n.set(l,c.dictionary);else if(n.get(l)!==c.dictionary)throw new Error("Cannot create Schema containing two different dictionaries with the same Id")}}return n}const Hd=new WeakMap;function ps(t,e){let n=Hd.get(t);if(n||(n=new Array(t.length),Hd.set(t,n)),e in n)return n[e];const r=t.geometryColumn??"geometry",i={};for(const o of t.arrow.schema.fields){if(o.name===r)continue;const a=t.arrow.getChild(o.name)?.get(e);if(a!=null)if(o.type instanceof Mt&&o.name==="properties")for(const[c,l]of Object.entries(a))l!==null&&l!==""&&(i[c]=l);else i[o.name]=a}const s=Object.keys(i).length>0?i:null;return n[e]=s,s}function Wd(t){return typeof t.build=="function"&&typeof t.draw=="function"&&typeof t.pick=="function"&&typeof t.destroy=="function"}function JC([[t,e],[n,r]],i,s){const o=i.width/i.dpr,a=i.height/i.dpr;if(i.projection!=="simple"&&n<t&&(n+=360),!i.projection){const f=new Pm({width:o,height:a}).fitBounds([[t,e],[n,r]],{padding:s});return{longitude:f.longitude,latitude:f.latitude,zoom:f.zoom,bearing:0,pitch:0}}const c={longitude:(t+n)/2,latitude:(e+r)/2,zoom:0,bearing:0,pitch:0};let l=n-t,u=r-e;if(i.projection==="globe"){const f=new Jl(c,o,a,1);if(n-t>180||r-e>=180)l=u=2*f.radius;else{l=u=0;for(const h of[t,c.longitude,n])for(const d of[e,c.latitude,r]){const[p,m]=f.project([h,d]);l=Math.max(l,2*Math.abs(p-o/2)),u=Math.max(u,2*Math.abs(m-a/2))}}}return c.zoom=Math.min(24,Math.log2(Math.min(Math.max(1,o-s*2)/l,Math.max(1,a-s*2)/u))),c}function ZC(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)&&"value"in t}function QC(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)&&"field"in t}function e2(t){const e=t.startsWith("properties.")?t.slice(11):t,n=e.split(".");if(e.length===0||n.some(r=>r.length===0))throw new Error("[l7] channel.field 必须是非空点路径");return n}function t2(t,e){let n=t;for(const r of e){if(typeof n!="object"||n===null)return;n=n[r]}return n}function yi(t){if("fallback"in t)return t.fallback;if(t.scale&&"unknown"in t.scale)return t.scale.unknown;throw new Error(`[l7] 字段 ${t.field} 的值无法映射，且未配置 fallback 或 scale.unknown`)}function n2(t,e){if(e){if(e.length!==2||e.some(i=>typeof i!="number"||!Number.isFinite(i)))throw new Error("[l7] 连续比例尺 domain 必须是两个有限数字");return[e[0],e[1]]}let n=1/0,r=-1/0;for(const i of t)typeof i!="number"||!Number.isFinite(i)||(i<n&&(n=i),i>r&&(r=i));if(!Number.isFinite(n))throw new Error("[l7] 数值比例尺没有可用数值");return[n,r]}function r2(t,e){let n=0,r=t.length;for(;n<r;){const i=n+r>>>1;e>=t[i]?n=i+1:r=i}return n}function yc(t,e){return e==="log"?Math.log(t):e==="sqrt"?Math.sign(t)*Math.sqrt(Math.abs(t)):t}function i2(t,e,n){if(typeof t=="number"&&typeof e=="number")return t+(e-t)*n;if((typeof t=="string"&&t.startsWith("#")||Array.isArray(t))&&(typeof e=="string"&&e.startsWith("#")||Array.isArray(e))){const i=tn(t),s=tn(e);return i.map((o,a)=>Math.max(0,Math.min(1,o+(s[a]-o)*n)))}return n<.5?t:e}function s2(t,e){if(t.length===0)throw new Error("[l7] scale.range 不能为空");if(t.length===1)return t[0];const n=e*(t.length-1),r=Math.max(0,Math.min(t.length-2,Math.floor(n)));return i2(t[r],t[r+1],n-r)}function o2(t,e){const n=e.scale;if(!n||(n.type??"identity")==="identity"){if(n?.domain||n?.range)throw new Error("[l7] identity 比例尺不接受 domain/range；请显式设置 scale.type");return t.map(l=>l??yi(e))}const r=n.type??"identity",i=n.range;if(!i||i.length===0)throw new Error(`[l7] ${r} 比例尺需要非空 range`);if(r==="ordinal"){const l=n.domain??[...new Set(t.filter(f=>f!=null))];if(l.some(f=>typeof f!="string"&&typeof f!="number"||typeof f=="number"&&!Number.isFinite(f)))throw new Error("[l7] ordinal 比例尺 domain 只能包含字符串或有限数字");if(new Set(l).size!==l.length)throw new Error("[l7] ordinal 比例尺 domain 不能包含重复值");const u=new Map(l.map((f,h)=>[f,h]));return t.map(f=>{const h=u.get(f);return h===void 0?yi(e):i[h%i.length]})}if(r==="threshold"){const l=n.domain;if(!l||l.some(u=>typeof u!="number"||!Number.isFinite(u)))throw new Error("[l7] threshold 比例尺需要数字 domain");for(let u=1;u<l.length;u++)if(l[u]<=l[u-1])throw new Error("[l7] threshold 比例尺 domain 必须严格递增");if(i.length!==l.length+1)throw new Error("[l7] threshold 比例尺 range 长度必须等于 domain 长度 + 1");return t.map(u=>typeof u!="number"||!Number.isFinite(u)?yi(e):i[r2(l,u)])}const[s,o]=n2(t,n.domain);if(r==="log"&&(s<=0||o<=0))throw new Error("[l7] log 比例尺 domain 必须大于 0");const a=yc(s,r),c=yc(o,r);return t.map(l=>{if(typeof l!="number"||!Number.isFinite(l)||r==="log"&&l<=0)return yi(e);let u=c===a?.5:(yc(l,r)-a)/(c-a);if(n.clamp&&(u=Math.max(0,Math.min(1,u))),r==="quantize"){const f=Math.max(0,Math.min(i.length-1,Math.floor(u*i.length)));return i[f]}return s2(i,u)})}function df(t,e,n){if(typeof n=="function")return Array.from({length:e},(s,o)=>{const a=t(o)??{};return n({properties:a,index:o},o)});const r=ZC(n),i=QC(n);if(r&&i)throw new Error("[l7] ChannelSpec 不能同时配置 value 和 field");if(r)return new Array(e).fill(n.value);if(i){const s=e2(n.field),o=Array.from({length:e},(a,c)=>t2(t(c)??{},s));return o2(o,n)}return new Array(e).fill(n)}function va(t,e){return df(n=>ps(t,n),t.length,e)}function kn(t,e,n=1){return pf(r=>ps(t,r),t.length,e,n)}function pf(t,e,n,r=1){const i=df(t,e,n),s=new Float32Array(e*4);for(let o=0;o<e;o++){const[a,c,l,u]=tn(i[o]);s[o*4]=a,s[o*4+1]=c,s[o*4+2]=l,s[o*4+3]=u*r}return s}function Et(t,e){return g0(va(t,e))}function a2(t,e,n){return g0(df(t,e,n))}function g0(t){if(t.some(e=>typeof e!="number"||!Number.isFinite(e)))throw new Error("[l7] 数值通道只能产生有限数字");return Float32Array.from(t)}const xt=`
uniform mat4 u_view_projection;
uniform float u_center_world_x;
uniform bool u_wrap_longitude;
uniform float u_units_per_meter;
uniform vec2 u_viewport;
uniform float u_dpr;
uniform float u_projection;

vec3 globeNormal(vec2 pos) {
  vec2 angle = radians(pos);
  return vec3(cos(angle.y) * cos(angle.x), cos(angle.y) * sin(angle.x), sin(angle.y));
}

vec3 worldPosition(vec2 pos, float elevation) {
  if (u_projection == 1.0) return vec3(pos, elevation);
  if (u_projection == 2.0) return globeNormal(pos) * (1.0 + elevation * u_units_per_meter);
  float latitude = clamp(pos.y, -85.05112878, 85.05112878);
  float x = (pos.x / 360.0 + 0.5) * 512.0;
  float y = (0.5 + asinh(tan(radians(latitude))) / 6.283185307179586) * 512.0;
#ifndef PROJECT_UNWRAPPED
  if (u_wrap_longitude) x -= floor((x - u_center_world_x) / 512.0 + 0.5) * 512.0;
#endif
  return vec3(x, y, elevation * u_units_per_meter);
}

vec4 projectPosition(vec2 pos, float elevation) {
  return u_view_projection * vec4(worldPosition(pos, elevation), 1.0);
}

vec4 projectOffset(vec2 pos, vec3 offset) {
  vec3 world = worldPosition(pos, offset.z);
  vec2 xy = offset.xy * u_units_per_meter;
  if (u_projection == 2.0) {
    float lon = radians(pos.x);
    vec3 east = vec3(-sin(lon), cos(lon), 0.0);
    vec3 north = cross(globeNormal(pos), east);
    world += east * xy.x + north * xy.y;
  } else {
    world.xy += xy;
  }
  return u_view_projection * vec4(world, 1.0);
}

vec3 projectToScreen(vec2 pos) {
  vec4 clip = projectPosition(pos, 0.0);
  vec2 ndc = clip.xy / clip.w;
  return vec3(
    (ndc.x + 1.0) * 0.5 * u_viewport.x,
    (1.0 - ndc.y) * 0.5 * u_viewport.y,
    u_projection == 2.0 ? clip.z : 0.0
  );
}

// screen.xy 是 y 向下的画布像素，screen.z 保留地球背面裁剪深度。
vec4 screenToNdc(vec3 screen) {
  return vec4(
    screen.x / u_viewport.x * 2.0 - 1.0,
    1.0 - screen.y / u_viewport.y * 2.0,
    screen.z, 1.0
  );
}
`;function ht(t){const e=t;return{u_view_projection:e.viewProjectionMatrix,u_center_world_x:e.centerWorld[0],u_wrap_longitude:e.wrapLongitude!==!1,u_units_per_meter:e.unitsPerMeter,u_viewport:[e.width,e.height],u_dpr:e.dpr,u_projection:e.projection==="globe"?2:e.projection==="simple"?1:0}}const at={blend:!0,blendColorOperation:"add",blendColorSrcFactor:"src-alpha",blendColorDstFactor:"one-minus-src-alpha",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha",stencilReadMask:255,stencilWriteMask:0,stencilCompare:"equal"};function c2(t){const e=t;return e?[e.get(0),e.get(1)]:null}function b0(t){const e=[];for(let n=0;n<t.length;n++){const r=c2(t.get(n));r&&e.push(r)}return e}function mf(t){const e=[];for(let n=0;n<t.length;n++){const r=t.get(n);r&&e.push(b0(r))}return e}function y0(t){const e=t.arrow.getChild(t.geometryColumn??"geometry");if(!e)throw new Error("[l7] 图层需要含几何列的数据");const n=e.type.children[0].type;if(!(n instanceof ir)&&!(n instanceof gn))throw new Error("[l7] line 图层需要 LineString / MultiLineString 几何");const r=[];for(let i=0;i<t.length;i++){const s=e.get(i);s&&r.push(n instanceof ir?[b0(s)]:mf(s))}return r}function l2(t){const e=[];for(let n=0;n<t.length;n++){const r=t.get(n);r&&e.push(mf(r))}return e}function v0(t){const e=t.arrow.getChild(t.geometryColumn??"geometry");if(!e)throw new Error("[l7] 图层需要含几何列的数据");const n=e.type.children[0].type;if(!(n instanceof gn))throw new Error("[l7] fill 图层需要 Polygon / MultiPolygon 几何");const r=n.children[0].type instanceof ir,i=[];for(let s=0;s<t.length;s++){const o=e.get(s);o&&i.push(r?[mf(o)]:l2(o))}return i}function Vn(t){const e=t.arrow.getChild(t.geometryColumn??"geometry"),n=new Float32Array(t.length*2);if(!e)return n;const r=e.getChildAt(0);for(let i=0;i<t.length*2;i++)n[i]=r.get(i);return n}var je={};je.Constants={};je.Math={};je.Accumulator={};(function(t){t.WGS84={a:6378137,f:1/298.257223563},t.version={major:2,minor:2,patch:0},t.version_string="2.2.0"})(je.Constants);(function(t){t.digits=53,t.epsilon=Math.pow(.5,t.digits-1),t.degree=Math.PI/180,t.sq=function(e){return e*e},t.hypot=function(e,n){return Math.sqrt(e*e+n*n)},t.cbrt=Math.cbrt||function(e){var n=Math.pow(Math.abs(e),.3333333333333333);return e>0?n:e<0?-n:e},t.log1p=Math.log1p||function(e){var n=1+e,r=n-1;return r===0?e:e*Math.log(n)/r},t.atanh=Math.atanh||function(e){var n=Math.abs(e);return n=t.log1p(2*n/(1-n))/2,e>0?n:e<0?-n:e},t.copysign=function(e,n){return Math.abs(e)*(n<0||n===0&&1/n<0?-1:1)},t.sum=function(e,n){var r=e+n,i=r-n,s=r-i,o;return i-=e,s-=n,o=r&&0-(i+s),{s:r,t:o}},t.polyval=function(e,n,r,i){for(var s=e<0?0:n[r++];--e>=0;)s=s*i+n[r++];return s},t.AngRound=function(e){var n=.0625,r=Math.abs(e);return r=r<n?n-(n-r):r,t.copysign(r,e)},t.remainder=function(e,n){return e%=n,e<-n/2?e+n:e<n/2?e:e-n},t.AngNormalize=function(e){var n=t.remainder(e,360);return Math.abs(n)===180?t.copysign(180,e):n},t.LatFix=function(e){return Math.abs(e)>90?NaN:e},t.AngDiff=function(e,n){var r=t.sum(t.remainder(-e,360),t.remainder(n,360)),i,s;return r=t.sum(t.remainder(r.s,360),r.t),i=r.s,s=r.t,(i===0||Math.abs(i)===180)&&(i=t.copysign(i,s===0?n-e:-s)),{d:i,e:s}},t.sincosd=function(e){var n,r,i,s,o,a,c;switch(n=e%360,i=Math.round(n/90),n-=90*i,r=n*this.degree,s=Math.sin(r),o=Math.cos(r),Math.abs(n)===45?(o=Math.sqrt(.5),s=t.copysign(o,r)):Math.abs(n)===30&&(o=Math.sqrt(.75),s=t.copysign(.5,r)),i&3){case 0:a=s,c=o;break;case 1:a=o,c=-s;break;case 2:a=-s,c=-o;break;default:a=-o,c=s;break}return c+=0,a===0&&(a=t.copysign(a,e)),{s:a,c}},t.sincosde=function(e,n){var r,i,s,o,a,c,l;switch(r=e%360,s=Math.round(r/90),r=t.AngRound(r-90*s+n),i=r*this.degree,o=Math.sin(i),a=Math.cos(i),Math.abs(r)===45?(a=Math.sqrt(.5),o=t.copysign(a,i)):Math.abs(r)===30&&(a=Math.sqrt(.75),o=t.copysign(.5,i)),s&3){case 0:c=o,l=a;break;case 1:c=a,l=-o;break;case 2:c=-o,l=-a;break;default:c=-a,l=o;break}return l+=0,c===0&&(c=t.copysign(c,e+n)),{s:c,c:l}},t.atan2d=function(e,n){var r=0,i;switch(Math.abs(e)>Math.abs(n)&&([e,n]=[n,e],r=2),t.copysign(1,n)<0&&(n=-n,++r),i=Math.atan2(e,n)/this.degree,r){case 1:i=t.copysign(180,e)-i;break;case 2:i=90-i;break;case 3:i=-90+i;break}return i}})(je.Math);(function(t,e){t.Accumulator=function(n){this.Set(n)},t.Accumulator.prototype.Set=function(n){n||(n=0),n.constructor===t.Accumulator?(this._s=n._s,this._t=n._t):(this._s=n,this._t=0)},t.Accumulator.prototype.Add=function(n){var r=e.sum(n,this._t),i=e.sum(r.s,this._s);r=r.t,this._s=i.s,this._t=i.t,this._s===0?this._s=r:this._t+=r},t.Accumulator.prototype.Sum=function(n){var r;return n?(r=new t.Accumulator(this),r.Add(n),r._s):this._s},t.Accumulator.prototype.Negate=function(){this._s*=-1,this._t*=-1},t.Accumulator.prototype.Remainder=function(n){this._s=e.remainder(this._s,n),this.Add(0)}})(je.Accumulator,je.Math);je.Geodesic={};je.GeodesicLine={};je.PolygonArea={};(function(t,e,n,r,i){var s=6,o=s,a=s,c=s,l=c,u,f,h=20,d=h+r.digits+10,p=r.epsilon,m=200*p,g=Math.sqrt(p),v=p,y=1e3*g,b=0,_=31,x=32640,S,I,L,N,P,U,F,G,k;t.tiny_=Math.sqrt(Number.MIN_VALUE/Number.EPSILON),t.nC1_=s,t.nC1p_=s,t.nC2_=s,t.nC3_=s,t.nC4_=s,u=t.nC3_*(t.nC3_-1)/2,f=t.nC4_*(t.nC4_+1)/2,t.CAP_C1=1,t.CAP_C1p=2,t.CAP_C2=4,t.CAP_C3=8,t.CAP_C4=16,t.NONE=0,t.ARC=64,t.LATITUDE=128|b,t.LONGITUDE=256|t.CAP_C3,t.AZIMUTH=512|b,t.DISTANCE=1024|t.CAP_C1,t.STANDARD=t.LATITUDE|t.LONGITUDE|t.AZIMUTH|t.DISTANCE,t.DISTANCE_IN=2048|t.CAP_C1|t.CAP_C1p,t.REDUCEDLENGTH=4096|t.CAP_C1|t.CAP_C2,t.GEODESICSCALE=8192|t.CAP_C1|t.CAP_C2,t.AREA=16384|t.CAP_C4,t.ALL=x|_,t.LONG_UNROLL=32768,t.OUT_MASK=x|t.LONG_UNROLL,t.SinCosSeries=function(T,M,C,R,E){if(E!==void 0){var A=E/2,O=Math.sin(A),$=Math.cos(A);return-2*t.SinCosSeries(!1,C*$-M*O,M*$+C*O,R.map(function(oe,D){return(D%2?-oe:oe)*Math.sin((2*D+1)*A)}))}var ee=R.length,z=ee-(T?1:0),ae=2*(C-M)*(C+M),V=z&1?R[--ee]:0,X=0;for(z=Math.floor(z/2);z--;)X=ae*V-X+R[--ee],V=ae*X-V+R[--ee];return T?2*M*C*V:C*(V-X)},S=function(T,M){var C,R=r.sq(T),E=r.sq(M),A=(R+E-1)/6,O,$,ee,z,ae,V,X,oe,D,ce,ue;return E===0&&A<=0?C=0:(O=R*E/4,$=r.sq(A),ee=A*$,z=O*(O+2*ee),ae=A,z>=0?(V=O+ee,V+=V<0?-Math.sqrt(z):Math.sqrt(z),X=r.cbrt(V),ae+=X+(X!==0?$/X:0)):(oe=Math.atan2(Math.sqrt(-z),-(O+ee)),ae+=2*A*Math.cos(oe/3)),D=Math.sqrt(r.sq(ae)+E),ce=ae<0?E/(D-ae):ae+D,ue=(ce-E)/(2*D),C=ce/(Math.sqrt(ce+r.sq(ue))+ue)),C},I=[1,4,64,0,256],t.A1m1f=function(T){var M=Math.floor(o/2),C=r.polyval(M,I,0,r.sq(T))/I[M+1];return(C+T)/(1-T)},L=[-1,6,-16,32,-9,64,-128,2048,9,-16,768,3,-5,512,-7,1280,-7,2048],t.C1f=function(T,M){var C=r.sq(T),R=T,E=0,A,O;for(A=1;A<=t.nC1_;++A)O=Math.floor((t.nC1_-A)/2),M[A]=R*r.polyval(O,L,E,C)/L[E+O+1],E+=O+2,R*=T},N=[205,-432,768,1536,4005,-4736,3840,12288,-225,116,384,-7173,2695,7680,3467,7680,38081,61440],t.C1pf=function(T,M){var C=r.sq(T),R=T,E=0,A,O;for(A=1;A<=t.nC1p_;++A)O=Math.floor((t.nC1p_-A)/2),M[A]=R*r.polyval(O,N,E,C)/N[E+O+1],E+=O+2,R*=T},P=[-11,-28,-192,0,256],t.A2m1f=function(T){var M=Math.floor(a/2),C=r.polyval(M,P,0,r.sq(T))/P[M+1];return(C-T)/(1+T)},U=[1,2,16,32,35,64,384,2048,15,80,768,7,35,512,63,1280,77,2048],t.C2f=function(T,M){var C=r.sq(T),R=T,E=0,A,O;for(A=1;A<=t.nC2_;++A)O=Math.floor((t.nC2_-A)/2),M[A]=R*r.polyval(O,U,E,C)/U[E+O+1],E+=O+2,R*=T},t.Geodesic=function(T,M){if(this.a=T,this.f=M,this._f1=1-this.f,this._e2=this.f*(2-this.f),this._ep2=this._e2/r.sq(this._f1),this._n=this.f/(2-this.f),this._b=this.a*this._f1,this._c2=(r.sq(this.a)+r.sq(this._b)*(this._e2===0?1:(this._e2>0?r.atanh(Math.sqrt(this._e2)):Math.atan(Math.sqrt(-this._e2)))/Math.sqrt(Math.abs(this._e2))))/2,this._etol2=.1*g/Math.sqrt(Math.max(.001,Math.abs(this.f))*Math.min(1,1-this.f/2)/2),!(isFinite(this.a)&&this.a>0))throw new Error("Equatorial radius is not positive");if(!(isFinite(this._b)&&this._b>0))throw new Error("Polar semi-axis is not positive");this._A3x=new Array(l),this._C3x=new Array(u),this._C4x=new Array(f),this.A3coeff(),this.C3coeff(),this.C4coeff()},F=[-3,128,-2,-3,64,-1,-3,-1,16,3,-1,-2,8,1,-1,2,1,1],t.Geodesic.prototype.A3coeff=function(){var T=0,M=0,C,R;for(C=c-1;C>=0;--C)R=Math.min(c-C-1,C),this._A3x[M++]=r.polyval(R,F,T,this._n)/F[T+R+1],T+=R+2},G=[3,128,2,5,128,-1,3,3,64,-1,0,1,8,-1,1,4,5,256,1,3,128,-3,-2,3,64,1,-3,2,32,7,512,-10,9,384,5,-9,5,192,7,512,-14,7,512,21,2560],t.Geodesic.prototype.C3coeff=function(){var T=0,M=0,C,R,E;for(C=1;C<t.nC3_;++C)for(R=t.nC3_-1;R>=C;--R)E=Math.min(t.nC3_-R-1,R),this._C3x[M++]=r.polyval(E,G,T,this._n)/G[T+E+1],T+=E+2},k=[97,15015,1088,156,45045,-224,-4784,1573,45045,-10656,14144,-4576,-858,45045,64,624,-4576,6864,-3003,15015,100,208,572,3432,-12012,30030,45045,1,9009,-2944,468,135135,5792,1040,-1287,135135,5952,-11648,9152,-2574,135135,-64,-624,4576,-6864,3003,135135,8,10725,1856,-936,225225,-8448,4992,-1144,225225,-1440,4160,-4576,1716,225225,-136,63063,1024,-208,105105,3584,-3328,1144,315315,-128,135135,-2560,832,405405,128,99099],t.Geodesic.prototype.C4coeff=function(){var T=0,M=0,C,R,E;for(C=0;C<t.nC4_;++C)for(R=t.nC4_-1;R>=C;--R)E=t.nC4_-R-1,this._C4x[M++]=r.polyval(E,k,T,this._n)/k[T+E+1],T+=E+2},t.Geodesic.prototype.A3f=function(T){return r.polyval(l-1,this._A3x,0,T)},t.Geodesic.prototype.C3f=function(T,M){var C=1,R=0,E,A;for(E=1;E<t.nC3_;++E)A=t.nC3_-E-1,C*=T,M[E]=C*r.polyval(A,this._C3x,R,T),R+=A+1},t.Geodesic.prototype.C4f=function(T,M){var C=1,R=0,E,A;for(E=0;E<t.nC4_;++E)A=t.nC4_-E-1,M[E]=C*r.polyval(A,this._C4x,R,T),R+=A+1,C*=T},t.Geodesic.prototype.Lengths=function(T,M,C,R,E,A,O,$,ee,z,ae,V,X){ae&=t.OUT_MASK;var oe={},D=0,ce=0,ue=0,xe=0,Ae,Te,Ee,Ue,We;if(ae&(t.DISTANCE|t.REDUCEDLENGTH|t.GEODESICSCALE)&&(ue=t.A1m1f(T),t.C1f(T,V),ae&(t.REDUCEDLENGTH|t.GEODESICSCALE)&&(xe=t.A2m1f(T),t.C2f(T,X),D=ue-xe,xe=1+xe),ue=1+ue),ae&t.DISTANCE)Ae=t.SinCosSeries(!0,A,O,V)-t.SinCosSeries(!0,C,R,V),oe.s12b=ue*(M+Ae),ae&(t.REDUCEDLENGTH|t.GEODESICSCALE)&&(Te=t.SinCosSeries(!0,A,O,X)-t.SinCosSeries(!0,C,R,X),ce=D*M+(ue*Ae-xe*Te));else if(ae&(t.REDUCEDLENGTH|t.GEODESICSCALE)){for(Ee=1;Ee<=t.nC2_;++Ee)X[Ee]=ue*V[Ee]-xe*X[Ee];ce=D*M+(t.SinCosSeries(!0,A,O,X)-t.SinCosSeries(!0,C,R,X))}return ae&t.REDUCEDLENGTH?(oe.m0=D,oe.m12b=$*(R*A)-E*(C*O)-R*O*ce):oe.m12b=NaN,ae&t.GEODESICSCALE&&(Ue=R*O+C*A,We=this._ep2*(ee-z)*(ee+z)/(E+$),oe.M12=Ue+(We*A-O*ce)*C/E,oe.M21=Ue-(We*C-R*ce)*A/$),oe},t.Geodesic.prototype.InverseStart=function(T,M,C,R,E,A,O,$,ee,z,ae){var V={},X=R*M-E*T,oe=E*M+R*T,D,ce,ue,xe,Ae,Te,Ee,Ue,We,me,pe,ge,Pe,Ke,Tn,Mn,ii,$t,we,ct,et,dt,wt;return V.sig12=-1,D=R*M,D+=E*T,ce=oe>=0&&X<.5&&E*O<.5,ce?(xe=r.sq(T+R),xe/=xe+r.sq(M+E),V.dnm=Math.sqrt(1+this._ep2*xe),ue=O/(this._f1*V.dnm),Ae=Math.sin(ue),Te=Math.cos(ue)):(Ae=$,Te=ee),V.salp1=E*Ae,V.calp1=Te>=0?X+E*T*r.sq(Ae)/(1+Te):D-E*T*r.sq(Ae)/(1-Te),Ue=r.hypot(V.salp1,V.calp1),We=T*R+M*E*Te,ce&&Ue<this._etol2?(V.salp2=M*Ae,V.calp2=X-M*R*(Te>=0?r.sq(Ae)/(1+Te):1-Te),Ee=r.hypot(V.salp2,V.calp2),V.salp2/=Ee,V.calp2/=Ee,V.sig12=Math.atan2(Ue,We)):Math.abs(this._n)>.1||We>=0||Ue>=6*Math.abs(this._n)*Math.PI*r.sq(M)||(wt=Math.atan2(-$,-ee),this.f>=0?(Ke=r.sq(T)*this._ep2,Tn=Ke/(2*(1+Math.sqrt(1+Ke))+Ke),ge=this.f*M*this.A3f(Tn)*Math.PI,Pe=ge*M,me=wt/ge,pe=D/Pe):(Mn=E*M-R*T,ii=Math.atan2(D,Mn),ct=this.Lengths(this._n,Math.PI+ii,T,-M,C,R,E,A,M,E,t.REDUCEDLENGTH,z,ae),$t=ct.m12b,we=ct.m0,me=-1+$t/(M*E*we*Math.PI),Pe=me<-.01?D/me:-this.f*r.sq(M)*Math.PI,ge=Pe/M,pe=O/ge),pe>-m&&me>-1-y?this.f>=0?(V.salp1=Math.min(1,-me),V.calp1=-Math.sqrt(1-r.sq(V.salp1))):(V.calp1=Math.max(me>-m?0:-1,me),V.salp1=Math.sqrt(1-r.sq(V.calp1))):(et=S(me,pe),dt=ge*(this.f>=0?-me*et/(1+et):-pe*(1+et)/et),Ae=Math.sin(dt),Te=-Math.cos(dt),V.salp1=E*Ae,V.calp1=D-E*T*r.sq(Ae)/(1-Te))),V.salp1<=0?(V.salp1=1,V.calp1=0):(Ee=r.hypot(V.salp1,V.calp1),V.salp1/=Ee,V.calp1/=Ee),V},t.Geodesic.prototype.Lambda12=function(T,M,C,R,E,A,O,$,ee,z,ae,V,X,oe){var D={},ce,ue,xe,Ae,Te,Ee,Ue,We,me,pe,ge,Pe,Ke;return T===0&&$===0&&($=-t.tiny_),ue=O*M,xe=r.hypot($,O*T),D.ssig1=T,Ae=ue*T,D.csig1=Te=$*M,ce=r.hypot(D.ssig1,D.csig1),D.ssig1/=ce,D.csig1/=ce,D.salp2=E!==M?ue/E:O,D.calp2=E!==M||Math.abs(R)!==-T?Math.sqrt(r.sq($*M)+(M<-T?(E-M)*(M+E):(T-R)*(T+R)))/E:Math.abs($),D.ssig2=R,Ee=ue*R,D.csig2=Ue=D.calp2*E,ce=r.hypot(D.ssig2,D.csig2),D.ssig2/=ce,D.csig2/=ce,D.sig12=Math.atan2(Math.max(0,D.csig1*D.ssig2-D.ssig1*D.csig2),D.csig1*D.csig2+D.ssig1*D.ssig2),We=Math.max(0,Te*Ee-Ae*Ue),me=Te*Ue+Ae*Ee,ge=Math.atan2(We*z-me*ee,me*z+We*ee),Pe=r.sq(xe)*this._ep2,D.eps=Pe/(2*(1+Math.sqrt(1+Pe))+Pe),this.C3f(D.eps,oe),pe=t.SinCosSeries(!0,D.ssig2,D.csig2,oe)-t.SinCosSeries(!0,D.ssig1,D.csig1,oe),D.domg12=-this.f*this.A3f(D.eps)*ue*(D.sig12+pe),D.lam12=ge+D.domg12,ae&&(D.calp2===0?D.dlam12=-2*this._f1*C/T:(Ke=this.Lengths(D.eps,D.sig12,D.ssig1,D.csig1,C,D.ssig2,D.csig2,A,M,E,t.REDUCEDLENGTH,V,X),D.dlam12=Ke.m12b,D.dlam12*=this._f1/(D.calp2*E))),D},t.Geodesic.prototype.Inverse=function(T,M,C,R,E){var A,O;return E||(E=t.STANDARD),E===t.LONG_UNROLL&&(E|=t.STANDARD),E&=t.OUT_MASK,A=this.InverseInt(T,M,C,R,E),O=A.vals,E&t.AZIMUTH&&(O.azi1=r.atan2d(A.salp1,A.calp1),O.azi2=r.atan2d(A.salp2,A.calp2)),O},t.Geodesic.prototype.InverseInt=function(T,M,C,R,E){var A={},O,$,ee,z,ae,V,X,oe,D,ce,ue,xe,Ae,Te,Ee,Ue,We,me,pe,ge,Pe,Ke,Tn,Mn,ii,$t,we,ct,et,dt,wt,_s,xs,lr,$n,si,oi,ai,ci,ws,Pa,ur,Ba,Ss,Oa,Fa,Da,zf,Ua,As,ka,Ts,Hf,li,Wf,Kf,ui,Ms,fi,Va,ja,Es,Is,Ga,$a;if(A.lat1=T=r.LatFix(T),A.lat2=C=r.LatFix(C),T=r.AngRound(T),C=r.AngRound(C),O=r.AngDiff(M,R),$=O.e,O=O.d,E&t.LONG_UNROLL?(A.lon1=M,A.lon2=M+O+$):(A.lon1=r.AngNormalize(M),A.lon2=r.AngNormalize(R)),ee=r.copysign(1,O),O*=ee,$*=ee,Ee=O*r.degree,z=r.sincosde(O,$),Ue=z.s,We=z.c,$=180-O-$,ae=Math.abs(T)<Math.abs(C)||isNaN(C)?-1:1,ae<0&&(ee*=-1,[C,T]=[T,C]),V=r.copysign(1,-T),T*=V,C*=V,z=r.sincosd(T),X=this._f1*z.s,oe=z.c,z=r.hypot(X,oe),X/=z,oe/=z,oe=Math.max(t.tiny_,oe),z=r.sincosd(C),D=this._f1*z.s,ce=z.c,z=r.hypot(D,ce),D/=z,ce/=z,ce=Math.max(t.tiny_,ce),oe<-X?ce===oe&&(D=r.copysign(X,D)):Math.abs(D)===-X&&(ce=oe),Ae=Math.sqrt(1+this._ep2*r.sq(X)),Te=Math.sqrt(1+this._ep2*r.sq(D)),Tn=new Array(t.nC1_+1),Mn=new Array(t.nC2_+1),ii=new Array(t.nC3_),$t=T===-90||Ue===0,$t&&(pe=We,ge=Ue,Pe=1,Ke=0,ct=X,et=pe*oe,dt=D,wt=Pe*ce,me=Math.atan2(Math.max(0,et*dt-ct*wt),et*wt+ct*dt),we=this.Lengths(this._n,me,ct,et,Ae,dt,wt,Te,oe,ce,E|t.DISTANCE|t.REDUCEDLENGTH,Tn,Mn),ue=we.s12b,xe=we.m12b,E&t.GEODESICSCALE&&(A.M12=we.M12,A.M21=we.M21),me<g||xe>=0?((me<3*t.tiny_||me<p&&(ue<0||xe<0))&&(me=xe=ue=0),xe*=this._b,ue*=this._b,A.a12=me/r.degree):$t=!1),ui=2,!$t&&X===0&&(this.f<=0||$>=this.f*180))pe=Pe=0,ge=Ke=1,ue=this.a*Ee,me=xs=Ee/this._f1,xe=this._b*Math.sin(me),E&t.GEODESICSCALE&&(A.M12=A.M21=Math.cos(me)),A.a12=O/this._f1;else if(!$t)if(we=this.InverseStart(X,oe,Ae,D,ce,Te,Ee,Ue,We,Tn,Mn),me=we.sig12,ge=we.salp1,pe=we.calp1,me>=0)Ke=we.salp2,Pe=we.calp2,lr=we.dnm,ue=me*this._b*lr,xe=r.sq(lr)*this._b*Math.sin(me/lr),E&t.GEODESICSCALE&&(A.M12=A.M21=Math.cos(me/lr)),A.a12=me/r.degree,xs=Ee/(this._f1*lr);else{for($n=0,si=t.tiny_,oi=1,ai=t.tiny_,ci=-1,ws=!1,Pa=!1;we=this.Lambda12(X,oe,Ae,D,ce,Te,ge,pe,Ue,We,$n<h,Tn,Mn,ii),ur=we.lam12,Ke=we.salp2,Pe=we.calp2,me=we.sig12,ct=we.ssig1,et=we.csig1,dt=we.ssig2,wt=we.csig2,_s=we.eps,fi=we.domg12,Ba=we.dlam12,!(Pa||!(Math.abs(ur)>=(ws?8:1)*p)||$n==d);++$n){if(ur>0&&($n<h||pe/ge>ci/ai)?(ai=ge,ci=pe):ur<0&&($n<h||pe/ge<oi/si)&&(si=ge,oi=pe),$n<h&&Ba>0&&(Ss=-ur/Ba,Math.abs(Ss)<Math.PI&&(Oa=Math.sin(Ss),Fa=Math.cos(Ss),Da=ge*Fa+pe*Oa,Da>0))){pe=pe*Fa-ge*Oa,ge=Da,z=r.hypot(ge,pe),ge/=z,pe/=z,ws=Math.abs(ur)<=16*p;continue}ge=(si+ai)/2,pe=(oi+ci)/2,z=r.hypot(ge,pe),ge/=z,pe/=z,ws=!1,Pa=Math.abs(si-ge)+(oi-pe)<v||Math.abs(ge-ai)+(pe-ci)<v}zf=E|(E&(t.REDUCEDLENGTH|t.GEODESICSCALE)?t.DISTANCE:t.NONE),we=this.Lengths(_s,me,ct,et,Ae,dt,wt,Te,oe,ce,zf,Tn,Mn),ue=we.s12b,xe=we.m12b,E&t.GEODESICSCALE&&(A.M12=we.M12,A.M21=we.M21),xe*=this._b,ue*=this._b,A.a12=me/r.degree,E&t.AREA&&(Ga=Math.sin(fi),$a=Math.cos(fi),ui=Ue*$a-We*Ga,Ms=We*$a+Ue*Ga)}return E&t.DISTANCE&&(A.s12=0+ue),E&t.REDUCEDLENGTH&&(A.m12=0+xe),E&t.AREA&&(Ua=ge*oe,As=r.hypot(pe,ge*X),As!==0&&Ua!==0?(ct=X,et=pe*oe,dt=D,wt=Pe*ce,Ts=r.sq(As)*this._ep2,_s=Ts/(2*(1+Math.sqrt(1+Ts))+Ts),Hf=r.sq(this.a)*As*Ua*this._e2,z=r.hypot(ct,et),ct/=z,et/=z,z=r.hypot(dt,wt),dt/=z,wt/=z,li=new Array(t.nC4_),this.C4f(_s,li),Wf=t.SinCosSeries(!1,ct,et,li),Kf=t.SinCosSeries(!1,dt,wt,li),A.S12=Hf*(me<.01?t.SinCosSeries(!1,ct,et,li,me):Kf-Wf)):A.S12=0,!$t&&ui==2&&(ui=Math.sin(xs),Ms=Math.cos(xs)),!$t&&Ms>-.7071&&D-X<1.75?(fi=1+Ms,Va=1+oe,ja=1+ce,ka=2*Math.atan2(ui*(X*ja+D*Va),fi*(X*D+Va*ja))):(Es=Ke*pe-Pe*ge,Is=Pe*pe+Ke*ge,Es===0&&Is<0&&(Es=t.tiny_*pe,Is=-1),ka=Math.atan2(Es,Is)),A.S12+=this._c2*ka,A.S12*=ae*ee*V,A.S12+=0),ae<0&&([Ke,ge]=[ge,Ke],[Pe,pe]=[pe,Pe],E&t.GEODESICSCALE&&([A.M21,A.M12]=[A.M12,A.M21])),ge*=ae*ee,pe*=ae*V,Ke*=ae*ee,Pe*=ae*V,{vals:A,salp1:ge,calp1:pe,salp2:Ke,calp2:Pe}},t.Geodesic.prototype.GenDirect=function(T,M,C,R,E,A){var O;return A?A===t.LONG_UNROLL&&(A|=t.STANDARD):A=t.STANDARD,R||(A|=t.DISTANCE_IN),O=new e.GeodesicLine(this,T,M,C,A),O.GenPosition(R,E,A)},t.Geodesic.prototype.Direct=function(T,M,C,R,E){return this.GenDirect(T,M,C,!1,R,E)},t.Geodesic.prototype.ArcDirect=function(T,M,C,R,E){return this.GenDirect(T,M,C,!0,R,E)},t.Geodesic.prototype.Line=function(T,M,C,R){return new e.GeodesicLine(this,T,M,C,R)},t.Geodesic.prototype.DirectLine=function(T,M,C,R,E){return this.GenDirectLine(T,M,C,!1,R,E)},t.Geodesic.prototype.ArcDirectLine=function(T,M,C,R,E){return this.GenDirectLine(T,M,C,!0,R,E)},t.Geodesic.prototype.GenDirectLine=function(T,M,C,R,E,A){var O;return A||(A=t.STANDARD|t.DISTANCE_IN),R||(A|=t.DISTANCE_IN),O=new e.GeodesicLine(this,T,M,C,A),O.GenSetDistance(R,E),O},t.Geodesic.prototype.InverseLine=function(T,M,C,R,E){var A,O,$;return E||(E=t.STANDARD|t.DISTANCE_IN),A=this.InverseInt(T,M,C,R,t.ARC),$=r.atan2d(A.salp1,A.calp1),E&(t.OUT_MASK&t.DISTANCE_IN)&&(E|=t.DISTANCE),O=new e.GeodesicLine(this,T,M,$,E,A.salp1,A.calp1),O.SetArc(A.vals.a12),O},t.Geodesic.prototype.Polygon=function(T){return new n.PolygonArea(this,T)},t.WGS84=new t.Geodesic(i.WGS84.a,i.WGS84.f)})(je.Geodesic,je.GeodesicLine,je.PolygonArea,je.Math,je.Constants);(function(t,e,n){e.GeodesicLine=function(r,i,s,o,a,c,l){var u,f,h,d,p,m;a||(a=t.STANDARD|t.DISTANCE_IN),this.a=r.a,this.f=r.f,this._b=r._b,this._c2=r._c2,this._f1=r._f1,this.caps=a|t.LATITUDE|t.AZIMUTH|t.LONG_UNROLL,this.lat1=n.LatFix(i),this.lon1=s,typeof c>"u"||typeof l>"u"?(this.azi1=n.AngNormalize(o),u=n.sincosd(n.AngRound(this.azi1)),this.salp1=u.s,this.calp1=u.c):(this.azi1=o,this.salp1=c,this.calp1=l),u=n.sincosd(n.AngRound(this.lat1)),h=this._f1*u.s,f=u.c,u=n.hypot(h,f),h/=u,f/=u,f=Math.max(t.tiny_,f),this._dn1=Math.sqrt(1+r._ep2*n.sq(h)),this._salp0=this.salp1*f,this._calp0=n.hypot(this.calp1,this.salp1*h),this._ssig1=h,this._somg1=this._salp0*h,this._csig1=this._comg1=h!==0||this.calp1!==0?f*this.calp1:1,u=n.hypot(this._ssig1,this._csig1),this._ssig1/=u,this._csig1/=u,this._k2=n.sq(this._calp0)*r._ep2,d=this._k2/(2*(1+Math.sqrt(1+this._k2))+this._k2),this.caps&t.CAP_C1&&(this._A1m1=t.A1m1f(d),this._C1a=new Array(t.nC1_+1),t.C1f(d,this._C1a),this._B11=t.SinCosSeries(!0,this._ssig1,this._csig1,this._C1a),p=Math.sin(this._B11),m=Math.cos(this._B11),this._stau1=this._ssig1*m+this._csig1*p,this._ctau1=this._csig1*m-this._ssig1*p),this.caps&t.CAP_C1p&&(this._C1pa=new Array(t.nC1p_+1),t.C1pf(d,this._C1pa)),this.caps&t.CAP_C2&&(this._A2m1=t.A2m1f(d),this._C2a=new Array(t.nC2_+1),t.C2f(d,this._C2a),this._B21=t.SinCosSeries(!0,this._ssig1,this._csig1,this._C2a)),this.caps&t.CAP_C3&&(this._C3a=new Array(t.nC3_),r.C3f(d,this._C3a),this._A3c=-this.f*this._salp0*r.A3f(d),this._B31=t.SinCosSeries(!0,this._ssig1,this._csig1,this._C3a)),this.caps&t.CAP_C4&&(this._C4a=new Array(t.nC4_),r.C4f(d,this._C4a),this._A4=n.sq(this.a)*this._calp0*this._salp0*r._e2,this._B41=t.SinCosSeries(!1,this._ssig1,this._csig1,this._C4a)),this.a13=this.s13=NaN},e.GeodesicLine.prototype.GenPosition=function(r,i,s,o={}){var a,c,l,u,f,h,d,p,m,g,v,y,b,_,x,S,I,L,N,P,U,F,G,k,T,M,C,R,E;return s?s===t.LONG_UNROLL&&(s|=t.STANDARD):s=t.STANDARD,s&=this.caps&t.OUT_MASK,o.lat1=this.lat1,o.azi1=this.azi1,o.lon1=s&t.LONG_UNROLL?this.lon1:n.AngNormalize(this.lon1),r?o.a12=i:o.s12=i,r||this.caps&t.DISTANCE_IN&t.OUT_MASK?(u=0,f=0,r?(a=i*n.degree,M=n.sincosd(i),c=M.s,l=M.c):(p=i/(this._b*(1+this._A1m1)),m=Math.sin(p),g=Math.cos(p),u=-t.SinCosSeries(!0,this._stau1*g+this._ctau1*m,this._ctau1*g-this._stau1*m,this._C1pa),a=p-(u-this._B11),c=Math.sin(a),l=Math.cos(a),Math.abs(this.f)>.01&&(h=this._ssig1*l+this._csig1*c,d=this._csig1*l-this._ssig1*c,u=t.SinCosSeries(!0,h,d,this._C1a),v=(1+this._A1m1)*(a+(u-this._B11))-i/this._b,a=a-v/Math.sqrt(1+this._k2*n.sq(h)),c=Math.sin(a),l=Math.cos(a))),h=this._ssig1*l+this._csig1*c,d=this._csig1*l-this._ssig1*c,F=Math.sqrt(1+this._k2*n.sq(h)),s&(t.DISTANCE|t.REDUCEDLENGTH|t.GEODESICSCALE)&&((r||Math.abs(this.f)>.01)&&(u=t.SinCosSeries(!0,h,d,this._C1a)),f=(1+this._A1m1)*(u-this._B11)),S=this._calp0*h,I=n.hypot(this._salp0,this._calp0*d),I===0&&(I=d=t.tiny_),P=this._salp0,U=this._calp0*d,r&&s&t.DISTANCE&&(o.s12=this._b*((1+this._A1m1)*a+f)),s&t.LONGITUDE&&(L=this._salp0*h,N=d,x=n.copysign(1,this._salp0),y=s&t.LONG_UNROLL?x*(a-(Math.atan2(h,d)-Math.atan2(this._ssig1,this._csig1))+(Math.atan2(x*L,N)-Math.atan2(x*this._somg1,this._comg1))):Math.atan2(L*this._comg1-N*this._somg1,N*this._comg1+L*this._somg1),b=y+this._A3c*(a+(t.SinCosSeries(!0,h,d,this._C3a)-this._B31)),_=b/n.degree,o.lon2=s&t.LONG_UNROLL?this.lon1+_:n.AngNormalize(n.AngNormalize(this.lon1)+n.AngNormalize(_))),s&t.LATITUDE&&(o.lat2=n.atan2d(S,this._f1*I)),s&t.AZIMUTH&&(o.azi2=n.atan2d(P,U)),s&(t.REDUCEDLENGTH|t.GEODESICSCALE)&&(G=t.SinCosSeries(!0,h,d,this._C2a),k=(1+this._A2m1)*(G-this._B21),T=(this._A1m1-this._A2m1)*a+(f-k),s&t.REDUCEDLENGTH&&(o.m12=this._b*(F*(this._csig1*h)-this._dn1*(this._ssig1*d)-this._csig1*d*T)),s&t.GEODESICSCALE&&(M=this._k2*(h-this._ssig1)*(h+this._ssig1)/(this._dn1+F),o.M12=l+(M*h-d*T)*this._ssig1/this._dn1,o.M21=l-(M*this._ssig1-this._csig1*T)*h/F)),s&t.AREA&&(C=t.SinCosSeries(!1,h,d,this._C4a),this._calp0===0||this._salp0===0?(R=P*this.calp1-U*this.salp1,E=U*this.calp1+P*this.salp1):(R=this._calp0*this._salp0*(l<=0?this._csig1*(1-l)+c*this._ssig1:c*(this._csig1*c/(1+l)+this._ssig1)),E=n.sq(this._salp0)+n.sq(this._calp0)*this._csig1*d),o.S12=this._c2*Math.atan2(R,E)+this._A4*(Math.abs(a)<.01?t.SinCosSeries(!1,this._ssig1,this._csig1,this._C4a,a):C-this._B41)),r||(o.a12=a/n.degree),o):(o.a12=NaN,o)},e.GeodesicLine.prototype.Position=function(r,i){return this.GenPosition(!1,r,i)},e.GeodesicLine.prototype.ArcPosition=function(r,i){return this.GenPosition(!0,r,i)},e.GeodesicLine.prototype.GenSetDistance=function(r,i){r?this.SetArc(i):this.SetDistance(i)},e.GeodesicLine.prototype.SetDistance=function(r){var i;this.s13=r,i=this.GenPosition(!1,this.s13,t.ARC),this.a13=0+i.a12},e.GeodesicLine.prototype.SetArc=function(r){var i;this.a13=r,i=this.GenPosition(!0,this.a13,t.DISTANCE),this.s13=0+i.s12}})(je.Geodesic,je.GeodesicLine,je.Math);const Qn=je.Geodesic;class u2{constructor({semiMajorAxis:e,semiMinorAxis:n}){this.engine=f2({semiMajorAxis:e,semiMinorAxis:n})}get surfaceArea(){return 4*Math.PI*this.engine._c2}inverse(e,n,r,i,s={}){return vc(e,n),vc(r,i),this.engine.Inverse(e,n,r,i,Kd(s))}direct(e,n,r,i,s={}){return this.line(e,n,r,s).position(i)}arcDirect(e,n,r,i,s={}){return this.line(e,n,r,s).arcPosition(i)}line(e,n,r,i={}){vc(e,n),Oi(r);const s=Kd(i),o=this.engine.Line(e,n,r,s|Qn.DISTANCE_IN);return{position(a,c,l,u){return Oi(a),o.GenPosition(!1,a,s,u)},arcPosition(a){return Oi(a),o.ArcPosition(a,s)}}}}function vc(t,e){if(!(Number.isFinite(t)&&Math.abs(t)<=90&&Number.isFinite(e)))throw new Error("Invalid geodesic coordinates")}function Kd(t){return Qn.ALL&~(t.area?0:Qn.AREA)|(t.unrollLongitude?Qn.LONG_UNROLL:0)}function Oi(t){if(!Number.isFinite(t))throw new Error("Nonfinite axis, azimuth, distance or arc")}Qn.ALL&~Qn.AREA;function f2({semiMajorAxis:t,semiMinorAxis:e}){return Oi(t),Oi(e),new Qn.Geodesic(t,(t-e)/t)}const h2=6378137,d2=6356752314245179e-9;let _c;class p2{constructor(e,n,r={}){if(qd(e),qd(n),e.length!==n.length)throw new RangeError("Geodesic endpoint dimensions must match");const i=r.geodesic||m2(),s=i.inverse(e[1],e[0],n[1],n[0],{unrollLongitude:!0});if(!Number.isFinite(s.s12)||s.s12<0||!Number.isFinite(s.azi1)||!Number.isFinite(s.lon2))throw new RangeError("Unresolved geodesic path");this.size=e.length,this.length=s.s12,this.first=Object.freeze(Array.from(e));const o=Array.from(n);o[0]=s.lon2,this.length===0&&(o[0]=e[0],o[1]=e[1]),this.last=Object.freeze(o),this.line=i.line(e[1],e[0],s.azi1,{unrollLongitude:!0})}get start(){return this.first.slice()}get end(){return this.last.slice()}sample(e,n=new Array(this.size)){if(!Number.isFinite(e)||e<0||e>1)throw new RangeError("Geodesic fraction must be in [0, 1]");if(n.length!==this.size)throw new RangeError("Invalid geodesic sample output length");let r,i;if(e===0||this.length===0)r=this.first[0],i=this.first[1];else if(e===1)r=this.last[0],i=this.last[1];else{const o=this.line.position(this.length*e);r=o.lon2,i=o.lat2}const s=this.size===3?this.first[2]*(1-e)+this.last[2]*e:0;if(![r,i,s].every(Number.isFinite)||n instanceof Float32Array&&![r,i,s].every(o=>Number.isFinite(Math.fround(o))))throw new RangeError("Unrepresentable geodesic sample");return n[0]=r,n[1]=i,this.size===3&&(n[2]=s),n}sampleByDistance(e,n=new Array(this.size)){if(!Number.isFinite(e)||e<0||e>this.length)throw new RangeError("Distance must be within the geodesic path");return this.sample(this.length===0?0:e/this.length,n)}}function qd(t){if(t.length!==2&&t.length!==3||!Array.from(t).every(Number.isFinite)||Math.abs(t[1])>90)throw new RangeError("Expected finite longitude/latitude[/height], latitude in [-90, 90]")}function m2(){return _c||(_c=new u2({semiMajorAxis:h2,semiMinorAxis:d2})),_c}const g2=222e3;function b2(t,e){const n=new p2(t,e);if(n.length<7)return[t,e];const r=Math.min(64,Math.max(4,Math.round(n.length/g2)));return Array.from({length:r+1},(i,s)=>{const o=n.sample(s/r);return[o[0],o[1]]})}function y2(t){if(t.length<2)return t;const e=[];for(let n=0;n<t.length-1;n++){const r=b2(t[n],t[n+1]);e.push(...r.slice(0,-1))}return e.push(t[t.length-1]),e}const Zi=new Set;let Tl=!1;function v2(t,e,n=2){const r=e&&e.length,i=r?e[0]*n:t.length;Zi.size&&Zi.clear();let s=_0(t,0,i,n,!0);const o=[];if(!s||s.next===s.prev)return o;let a=0,c=0,l=0;if(r&&(s=A2(t,e,s,n)),t.length>80*n){a=t[0],c=t[1];let u=a,f=c;for(let h=n;h<i;h+=n){const d=t[h],p=t[h+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>f&&(f=p)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Ml(s,o,a,c,l),o}function _0(t,e,n,r,i){let s=null;if(i===D2(t,e,n,r)>0)for(let o=e;o<n;o+=r)s=Jd(o/r|0,t[o],t[o+1],s);else for(let o=n-r;o>=e;o-=r)s=Jd(o/r|0,t[o],t[o+1],s);return s&&Qi(s,s.next)&&(ts(s),s=s.next),s}function or(t,e=t){const n=e===t;let r=t,i;do i=!1,r!==r.next&&(Zi.size===0||!Zi.has(r))&&(Qi(r,r.next)||ke(r.prev,r,r.next)===0)?((n||r===e)&&(e=r.prev),Tl=!0,ts(r),r=r.prev,i=!0):(n||r!==e)&&(r=r.next,i=!n);while(i||r!==e);return e}function Ml(t,e,n,r,i){i&&R2(t,n,r,i);let s=t,o=!1;for(;t.prev!==t.next;){const a=t.prev,c=t.next;if(ke(a,t,c)<0&&(i?x2(t,n,r,i):_2(t))){e.push(a.i,t.i,c.i),ts(t),t=c,s=c;continue}if(t=c,t===s){if(Tl=!1,t=or(t),Tl){s=t;continue}if(!o){t=w2(t,e),s=t,o=!0;continue}S2(t,e,n,r,i);break}}}function _2(t){const e=t.prev,n=t,r=t.next,i=e.x,s=n.x,o=r.x,a=e.y,c=n.y,l=r.y,u=Math.min(i,s,o),f=Math.min(a,c,l),h=Math.max(i,s,o),d=Math.max(a,c,l);let p=r.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&!(i===p.x&&a===p.y)&&Wo(i,a,s,c,o,l,p.x,p.y)&&ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function x2(t,e,n,r){const i=t.prev,s=t,o=t.next,a=i.x,c=s.x,l=o.x,u=i.y,f=s.y,h=o.y,d=Math.min(a,c,l),p=Math.min(u,f,h),m=Math.max(a,c,l),g=Math.max(u,f,h),v=Ll(d,p,e,n,r),y=Ll(m,g,e,n,r);let b=t.prevZ;for(;b&&b.z>=v;){if(b.x>=d&&b.x<=m&&b.y>=p&&b.y<=g&&b!==o&&!(a===b.x&&u===b.y)&&Wo(a,u,c,f,l,h,b.x,b.y)&&ke(b.prev,b,b.next)>=0)return!1;b=b.prevZ}let _=t.nextZ;for(;_&&_.z<=y;){if(_.x>=d&&_.x<=m&&_.y>=p&&_.y<=g&&_!==o&&!(a===_.x&&u===_.y)&&Wo(a,u,c,f,l,h,_.x,_.y)&&ke(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function w2(t,e){let n=t,r=!1;do{const i=n.prev,s=n.next.next;S0(i,n,n.next,s,!1)&&es(i,s)&&es(s,i)&&(e.push(i.i,n.i,s.i),ts(n),ts(n.next),n=t=s,r=!0),n=n.next}while(n!==t);return r?or(n):n}function S2(t,e,n,r,i){let s=t;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&B2(s,o)){let a=A0(s,o);s=or(s,s.next),a=or(a,a.next),Ml(s,e,n,r,i),Ml(a,e,n,r,i);return}o=o.next}s=s.next}while(s!==t)}let El=!1;function A2(t,e,n,r){const i=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*r,c=s<o-1?e[s+1]*r:t.length,l=_0(t,a,c,r,!1);l===l.next&&Zi.add(l),i.push(P2(l))}i.sort(T2),E2(t.length/r,e.length),w0(n,n),El=!0;for(let s=0;s<i.length;s++)n=M2(i[s],n);return El=!1,or(n)}function T2(t,e){return t.x-e.x||t.y-e.y||(t.next.y-t.y)/(t.next.x-t.x)-(e.next.y-e.y)/(e.next.x-e.x)}function M2(t,e){const n=C2(t,e);if(!n)return e;const r=A0(n,t),i=r.next;return w0(n,i.next),or(r,r.next),or(n,n.next)}const x0=16;let Be=new Float64Array(0),Ho=0;const Il=[],Cl=[];function E2(t,e){const n=Math.ceil((t+2*e)/x0)+e+2;Be.length<n*4&&(Be=new Float64Array(n*4)),Ho=0}function w0(t,e){let n=t;do{const r=Ho++;Il[r]=n;let i=n.x,s=n.y,o=n.x,a=n.y,c=0;do{const u=n.next;n.z=r,u.x<i&&(i=u.x),u.x>o&&(o=u.x),u.y<s&&(s=u.y),u.y>a&&(a=u.y),n=u}while(++c<x0&&n!==e);Cl[r]=n;const l=r*4;Be[l]=i,Be[l+1]=s,Be[l+2]=o,Be[l+3]=a}while(n!==e)}function I2(t,e){const n=t.z*4;e.x<Be[n]&&(Be[n]=e.x),e.y<Be[n+1]&&(Be[n+1]=e.y),e.x>Be[n+2]&&(Be[n+2]=e.x),e.y>Be[n+3]&&(Be[n+3]=e.y)}function Xd(t){let e=Cl[t];for(;e.prev.next!==e;)e=e.next;return Cl[t]=e,e}function Yd(t){let e=Il[t];for(;e.prev.next!==e;)e=e.next;return Il[t]=e,e}function C2(t,e){let n=e;const r=t.x,i=t.y;let s=-1/0,o;if(Qi(t,n))return n;for(let h=0,d=0;h<Ho;h++,d+=4){if(i<Be[d+1]||i>Be[d+3]||Be[d]>r||Be[d+2]<=s)continue;const p=Xd(h);n=Yd(h);do{if(n.prev.next===n){if(Qi(t,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){const m=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(m<=r&&m>s&&(s=m,o=n.x<n.next.x?n:n.next,m===r))return o}}n=n.next}while(n!==p)}if(!o)return null;const a=o.x,c=o.y,l=Math.min(i,c),u=Math.max(i,c);let f=1/0;for(let h=0,d=0;h<Ho;h++,d+=4){if(Be[d+2]<a||Be[d]>r||Be[d+3]<l||Be[d+1]>u)continue;const p=Xd(h);n=Yd(h);do{if(n.prev.next===n&&r>=n.x&&n.x>=a&&r!==n.x&&Wo(i<c?r:s,i,a,c,i<c?s:r,i,n.x,n.y)){const m=Math.abs(i-n.y)/(r-n.x);(es(n,t)||n.y===i&&n.next.y===i&&n.next.x>r)&&(m<f||m===f&&(n.x>o.x||n.x===o.x&&L2(o,n)))&&(o=n,f=m)}n=n.next}while(n!==p)}return o}function L2(t,e){return ke(t.prev,t,e.prev)<0&&ke(e.next,t,t.next)<0}const At=[];let wr=[],Hn=new Uint32Array(0),vi=new Uint32Array(0);const _i=new Uint32Array(256);function R2(t,e,n,r){let i=t,s=0;do i.z=Ll(i.x,i.y,e,n,r),At[s++]=i,i=i.next;while(i!==t);N2(s);let o=null;for(let a=0;a<s;a++){const c=At[a];c.prevZ=o,o&&(o.nextZ=c),o=c}o.nextZ=null,At.fill(null,0,s),wr.fill(null,0,s)}function N2(t){if(t<=32){for(let e=1;e<t;e++){const n=At[e],r=n.z;let i=e-1;for(;i>=0&&At[i].z>r;)At[i+1]=At[i],i--;At[i+1]=n}return}Hn.length<t&&(Hn=new Uint32Array(t),vi=new Uint32Array(t),wr=new Array(t));for(let e=0;e<t;e++)Hn[e]=At[e].z;qs(t,At,Hn,wr,vi,0),qs(t,wr,vi,At,Hn,8),qs(t,At,Hn,wr,vi,16),qs(t,wr,vi,At,Hn,24)}function qs(t,e,n,r,i,s){_i.fill(0);for(let a=0;a<t;a++)_i[n[a]>>>s&255]++;let o=0;for(let a=0;a<256;a++){const c=_i[a];_i[a]=o,o+=c}for(let a=0;a<t;a++){const c=n[a],l=_i[c>>>s&255]++;r[l]=e[a],i[l]=c}}function Ll(t,e,n,r,i){return t=(t-n)*i|0,e=(e-r)*i|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function P2(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Wo(t,e,n,r,i,s,o,a){return(i-o)*(e-a)>=(t-o)*(s-a)&&(t-o)*(r-a)>=(n-o)*(e-a)&&(n-o)*(s-a)>=(i-o)*(r-a)}function B2(t,e){const n=Qi(t,e)&&ke(t.prev,t,t.next)>0&&ke(e.prev,e,e.next)>0;return t.next.i!==e.i&&(n||es(t,e)&&es(e,t)&&(ke(t.prev,t,e.prev)!==0||ke(t,e.prev,e)!==0))&&!O2(t,e)&&(n||F2(t,e))}function ke(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Qi(t,e){return t.x===e.x&&t.y===e.y}function S0(t,e,n,r,i=!0){const s=ke(t,e,n),o=ke(t,e,r),a=ke(n,r,t),c=ke(n,r,e);return(s>0&&o<0||s<0&&o>0)&&(a>0&&c<0||a<0&&c>0)?!0:i?!!(s===0&&Xs(t,n,e)||o===0&&Xs(t,r,e)||a===0&&Xs(n,t,r)||c===0&&Xs(n,e,r)):!1}function Xs(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function O2(t,e){const n=Math.min(t.x,e.x),r=Math.max(t.x,e.x),i=Math.min(t.y,e.y),s=Math.max(t.y,e.y);let o=t;do{const a=o.next;if(o.x>r&&a.x>r||o.x<n&&a.x<n||o.y>s&&a.y>s||o.y<i&&a.y<i){o=a;continue}if(o.i!==t.i&&a.i!==t.i&&o.i!==e.i&&a.i!==e.i&&S0(o,a,t,e))return!0;o=a}while(o!==t);return!1}function es(t,e){return ke(t.prev,t,t.next)<0?ke(t,e,t.next)>=0&&ke(t,t.prev,e)>=0:ke(t,e,t.prev)<0||ke(t,t.next,e)<0}function F2(t,e){let n=t,r=!1;const i=(t.x+e.x)/2,s=(t.y+e.y)/2;do{const o=n.next;n.y>s!=o.y>s&&i<(o.x-n.x)*(s-n.y)/(o.y-n.y)+n.x&&(r=!r),n=o}while(n!==t);return r}function A0(t,e){const n=Rl(t.i,t.x,t.y),r=Rl(e.i,e.x,e.y),i=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=i,i.prev=n,r.next=n,n.prev=r,s.next=r,r.prev=s,r}function Jd(t,e,n,r){const i=Rl(t,e,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ts(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ),El&&I2(t.prev,t.next)}function Rl(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function D2(t,e,n,r){let i=0;for(let s=e,o=n-r;s<n;s+=r)i+=(t[o]-t[s])*(t[s+1]+t[o+1]),o=s;return i}function U2(t){const e=[],n=[];for(const s of t)if(!(s.length<3)){e.length>0&&n.push(e.length/2);for(const o of s)e.push(o[0],o[1])}if(e.length===0)return[];const r=v2(e,n),i=[];for(let s=0;s<r.length;s+=3)i.push([[e[r[s]*2],e[r[s]*2+1]],[e[r[s+1]*2],e[r[s+1]*2+1]],[e[r[s+2]*2],e[r[s+2]*2+1]]]);return i}function k2(t,e){return t[0]===e[0]&&t[1]===e[1]}function Ii(t,e,n,r){const i=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.hypot(n[0]-e[0],n[1]-e[1]),o=Math.hypot(t[0]-n[0],t[1]-n[1]);if(Math.max(i,s,o)<=8){r(t),r(e),r(n);return}if(s>i&&s>=o)return Ii(e,n,t,r);if(o>i)return Ii(n,t,e,r);const a=[(t[0]+e[0])/2,(t[1]+e[1])/2];Ii(t,a,n,r),Ii(a,e,n,r)}function T0(t,e,n,r=!1){const i=[],s=[],o=[],a=(c,l,u,f)=>{i.push(c[0],c[1],l),s.push(u),o.push(f)};for(let c=0;c<t.length;c++){const l=n?Math.max(0,e[c]??0):0;for(const u of t[c]){for(const f of U2(u))if(r)Ii(f[0],f[1],f[2],h=>a(h,l,c,1));else for(const h of f)a(h,l,c,1);if(!(!n||l===0))for(const f of u){if(f.length<2)continue;const h=k2(f[0],f[f.length-1])?f.length-1:f.length;for(let d=0;d<h;d++){const p=f[d],m=f[(d+1)%h],g=m[0]-p[0],v=m[1]-p[1],y=Math.hypot(g,v)||1,b=Math.max(.48,Math.min(.86,.66+(v*-.4-g*.6)/y*.18));a(p,0,c,b),a(m,0,c,b),a(m,l,c,b),a(p,0,c,b),a(m,l,c,b),a(p,l,c,b)}}}}return{positions:Float32Array.from(i),featureIndexes:Uint32Array.from(s),shades:Float32Array.from(o)}}function M0(t,e,n){return n.projection==="globe"?Zd(t,n.unproject(e)):Zd(t,e,r=>n.project(r))}function Zd(t,e,n){if(t.length<3)return!1;let r=!1;const i=t[t.length-1];let[s,o]=n?n(i):i;for(const a of t){const[c,l]=n?n(a):a;o>e[1]!=l>e[1]&&e[0]<s+(c-s)*(e[1]-o)/(l-o)&&(r=!r),s=c,o=l}return r}function E0(t,e,n){let r=!1;for(const i of t)M0(i,e,n)&&(r=!r);return r}const Ko=40075016686e-3,Qd=85.05112878;function V2(t,e){const n=Math.max(-Qd,Math.min(Qd,e)),r=(t+180)/360*Ko,i=Ko/(2*Math.PI)*(Math.PI-Math.asinh(Math.tan(n*Math.PI/180)));return[r,i]}function j2(t,e){const n=t/Ko*360-180,r=Math.atan(Math.sinh(Math.PI-2*Math.PI*e/Ko))*180/Math.PI;return[n,r]}function G2(t,e,n,r){const i=new Map;for(let o=0;o<t.length;o+=2){const[a,c]=V2(t[o],t[o+1]),l=n(a,c);let u=i.get(l);u||i.set(l,u={count:0,weightSum:0}),u.count++,u.weightSum+=e[o/2]}const s=[];for(const[o,a]of i){const c=r(o).map(([l,u])=>j2(l,u));s.push({ring:c,stats:a})}return s}function $2(t,e){const n=[],r=[];for(let i=0;i<t.length;i++){const s=t[i].ring,o=[e[i*4],e[i*4+1],e[i*4+2],e[i*4+3]];for(let a=1;a<s.length-1;a++)for(const c of[s[0],s[a],s[a+1]])n.push(c[0],c[1]),r.push(o[0],o[1],o[2],o[3])}return{positions:Float32Array.from(n),vertColors:Float32Array.from(r)}}function z2(t,e,n){for(let r=0;r<t.length;r++)if(M0(t[r].ring,e,n))return r;return null}const I0=`#version 300 es
in vec2 a_pos;
in float a_size;
in vec4 a_color;
out vec4 v_color;
${xt}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  gl_PointSize = a_size * u_dpr;
  v_color = a_color;
}
`,C0=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  if (length(gl_PointCoord - 0.5) > 0.5) discard;
  fragColor = v_color;
}
`;function H2(t,e,n,r){const i=new Float32Array(t.length*4),s=new Float32Array(t.length*3);return t.forEach((o,a)=>{const c=e[o];if(!c)throw new Error(`[l7] iconMapping 不包含图标：${o}`);if(c.width<=0||c.height<=0)throw new Error(`[l7] iconMapping.${o} 的 width/height 必须大于 0`);i.set([c.x/n,c.y/r,(c.x+c.width)/n,(c.y+c.height)/r],a*4),s.set([c.width/c.height,(c.anchorX??c.width/2)/c.width,(c.anchorY??c.height/2)/c.height],a*3)}),{uvRects:i,layouts:s}}function _a(t,e){return new Promise((n,r)=>{const i=new Image,s=()=>{i.onload=null,i.onerror=null,e?.removeEventListener("abort",o)},o=()=>{s(),i.src="",r(new DOMException("图片加载已取消","AbortError"))};if(e?.aborted){o();return}i.crossOrigin="anonymous",i.onload=()=>{s(),n(i)},i.onerror=()=>{s(),r(new Error(`图片加载失败: ${t}`))},e?.addEventListener("abort",o,{once:!0}),i.src=t})}function W2(t,e,n){const r=Math.min(1,n/Math.max(t,e));return[Math.max(1,Math.round(t*r)),Math.max(1,Math.round(e*r))]}async function K2(t,e){const n=await t.getImageCount();let r=await t.getImage();for(let i=1;i<n;i++){const s=await t.getImage(i);Math.abs(s.getWidth()-e)<Math.abs(r.getWidth()-e)&&(r=s)}return r}function q2(t){return[t[0],t[1],t[2],t[3]]}async function gf(t,e,n){const{fromUrl:r}=await Cr(async()=>{const{fromUrl:l}=await import("./geotiff-1u3BxcAy.js").then(u=>u.g);return{fromUrl:l}},__vite__mapDeps([4,1,2,3])),i=await r(t,{},n),s=await i.getImage(),[o,a]=W2(s.getWidth(),s.getHeight(),e),c=await K2(i,o);return{base:s,image:c,width:o,height:a,bounds:q2(s.getBoundingBox())}}async function X2(t,e,n){const{image:r,width:i,height:s,bounds:o}=await gf(t,e,n),a=await r.readRGB({width:i,height:s,interleave:!0,resampleMethod:"bilinear",signal:n}),c=Math.max(3,Math.floor(a.length/(i*s))),l=new Uint8Array(i*s*4);for(let u=0;u<i*s;u++)l[u*4]=a[u*c],l[u*4+1]=a[u*c+1],l[u*4+2]=a[u*c+2],l[u*4+3]=c>3?a[u*c+3]:255;return{bounds:o,width:i,height:s,pixels:l}}async function Y2(t,e,n,r){const{base:i,image:s,width:o,height:a,bounds:c}=await gf(t,e,r),l=await s.readRasters({samples:n,width:o,height:a,resampleMethod:"nearest",signal:r});return{bounds:c,width:o,height:a,bands:l,noData:s.getGDALNoData()??i.getGDALNoData()}}async function J2(t,e,n){const{image:r,width:i,height:s,bounds:o}=await gf(t,e,n),a=await r.readRasters({samples:[0],width:i,height:s,interleave:!0,resampleMethod:"bilinear",signal:n}),c=r.getGDALNoData(),l=Float32Array.from(a,u=>Number.isFinite(u)&&u!==c?u:0);return{bounds:o,width:i,height:s,elevations:l}}function L0(t,e,n,r){if(!Number.isFinite(e)||e===r)return null;if(t==="band")return e;if(!Number.isFinite(n)||n===r)return null;let i;switch(t){case"add":i=e+n;break;case"subtract":i=e-n;break;case"multiply":i=e*n;break;case"divide":i=e/n;break;case"normalizedDifference":i=(e-n)/(e+n);break}return Number.isFinite(i)?i:null}function Z2(t,e){const{bounds:n,width:r,height:i,bands:[s,o],noData:a}=t,[c,l]=e.domain??(e.operation==="normalizedDifference"?[-1,1]:[0,255]);if(!(c<l))throw new Error("[l7] 栅格分析 domain 必须按升序排列");const u=new Uint8Array(r*i*4);for(let f=0;f<r*i;f++){const h=L0(e.operation,s[f],o?.[f],a);if(h===null)continue;const d=Math.round(255*Math.max(0,Math.min(1,(h-c)/(l-c)))),p=f*4;u[p]=d,u[p+1]=d,u[p+2]=d,u[p+3]=255}return{bounds:n,width:r,height:i,pixels:u}}function Q2(){const t=[{shade:1,vertices:[[-1,-1,1],[1,-1,1],[1,1,1],[-1,-1,1],[1,1,1],[-1,1,1]]},{shade:.82,vertices:[[-1,-1,0],[1,-1,0],[1,-1,1],[-1,-1,0],[1,-1,1],[-1,-1,1]]},{shade:.7,vertices:[[1,-1,0],[1,1,0],[1,1,1],[1,-1,0],[1,1,1],[1,-1,1]]},{shade:.62,vertices:[[1,1,0],[-1,1,0],[-1,1,1],[1,1,0],[-1,1,1],[1,1,1]]},{shade:.74,vertices:[[-1,1,0],[-1,-1,0],[-1,-1,1],[-1,1,0],[-1,-1,1],[-1,1,1]]}],e=[],n=[];for(const r of t)for(const i of r.vertices)e.push(...i),n.push(r.shade);return{corners:Float32Array.from(e),shades:Float32Array.from(n)}}function eL(t){const[e,n,r,i]=t.bounds,s=new Float32Array((t.width-1)*(t.height-1)*6*3),o=new Float32Array((t.width-1)*(t.height-1)*6*2);let a=0,c=0;const l=(u,f)=>{const h=u/(t.width-1),d=f/(t.height-1);s[a++]=e+h*(r-e),s[a++]=i-d*(i-n),s[a++]=t.elevations[f*t.width+u],o[c++]=h,o[c++]=d};for(let u=0;u<t.height-1;u++)for(let f=0;f<t.width-1;f++)l(f,u),l(f+1,u),l(f+1,u+1),l(f,u),l(f+1,u+1),l(f,u+1);return{positions:s,uvs:o}}function tL(t){const e=Array.isArray(t)?t:t&&typeof t=="object"&&"length"in t&&"get"in t?Array.from({length:t.length},(n,r)=>t.get(r)):[];if(e.some(n=>typeof n!="number"||!Number.isFinite(n)))throw new Error("[l7] trips 时间数组只能包含有限数字");return e}function pn(t,e){this.x=t,this.y=e}pn.prototype={clone(){return new pn(this.x,this.y)},add(t){return this.clone()._add(t)},sub(t){return this.clone()._sub(t)},multByPoint(t){return this.clone()._multByPoint(t)},divByPoint(t){return this.clone()._divByPoint(t)},mult(t){return this.clone()._mult(t)},div(t){return this.clone()._div(t)},rotate(t){return this.clone()._rotate(t)},rotateAround(t,e){return this.clone()._rotateAround(t,e)},matMult(t){return this.clone()._matMult(t)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(t){return this.x===t.x&&this.y===t.y},dist(t){return Math.sqrt(this.distSqr(t))},distSqr(t){const e=t.x-this.x,n=t.y-this.y;return e*e+n*n},angle(){return Math.atan2(this.y,this.x)},angleTo(t){return Math.atan2(this.y-t.y,this.x-t.x)},angleWith(t){return this.angleWithSep(t.x,t.y)},angleWithSep(t,e){return Math.atan2(this.x*e-this.y*t,this.x*t+this.y*e)},_matMult(t){const e=t[0]*this.x+t[1]*this.y,n=t[2]*this.x+t[3]*this.y;return this.x=e,this.y=n,this},_add(t){return this.x+=t.x,this.y+=t.y,this},_sub(t){return this.x-=t.x,this.y-=t.y,this},_mult(t){return this.x*=t,this.y*=t,this},_div(t){return this.x/=t,this.y/=t,this},_multByPoint(t){return this.x*=t.x,this.y*=t.y,this},_divByPoint(t){return this.x/=t.x,this.y/=t.y,this},_unit(){return this._div(this.mag()),this},_perp(){const t=this.y;return this.y=this.x,this.x=-t,this},_rotate(t){const e=Math.cos(t),n=Math.sin(t),r=e*this.x-n*this.y,i=n*this.x+e*this.y;return this.x=r,this.y=i,this},_rotateAround(t,e){const n=Math.cos(t),r=Math.sin(t),i=e.x+n*(this.x-e.x)-r*(this.y-e.y),s=e.y+r*(this.x-e.x)+n*(this.y-e.y);return this.x=i,this.y=s,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:pn};pn.convert=function(t){if(t instanceof pn)return t;if(Array.isArray(t))return new pn(+t[0],+t[1]);if(t.x!==void 0&&t.y!==void 0)return new pn(+t.x,+t.y);throw new Error("Expected [x, y] or {x, y} point format")};class R0{constructor(e,n,r,i,s){for(this.properties=Object.create(null),this.extent=r,this.type=0,this.id=void 0,this._pbf=e,this._geometry=-1,this._keys=i,this._values=s;e.pos<n;){const o=e.readVarint();if(o===8)this.id=e.readVarint();else if(o===18){const a=e.readVarint()+e.pos;for(;e.pos<a;){const c=i[e.readVarint()],l=s[e.readVarint()];this.properties[c]=l}}else o===24?this.type=e.readVarint():(o===34&&(this._geometry=e.pos),e.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");const e=this._pbf;e.pos=this._geometry;const n=e.readVarint()+e.pos,r=[];let i,s=1,o=0,a=0,c=0;for(;e.pos<n;){if(o<=0){const l=e.readVarint();if(s=l&7,o=l>>3,o===0)continue}if(o--,s===1)a+=e.readSVarint(),c+=e.readSVarint(),i&&r.push(i),i=[new pn(a,c)];else if(s===2)a+=e.readSVarint(),c+=e.readSVarint(),i&&i.push(new pn(a,c));else if(s===7)i&&i.push(i[0].clone());else throw new Error(`unknown command ${s}`)}return i&&r.push(i),r}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");const e=this._pbf;e.pos=this._geometry;const n=e.readVarint()+e.pos;let r=1,i=0,s=0,o=0,a=1/0,c=-1/0,l=1/0,u=-1/0;for(;e.pos<n;){if(i<=0){const f=e.readVarint();if(r=f&7,i=f>>3,i===0)continue}if(i--,r===1||r===2)s+=e.readSVarint(),o+=e.readSVarint(),s<a&&(a=s),s>c&&(c=s),o<l&&(l=o),o>u&&(u=o);else if(r!==7)throw new Error(`unknown command ${r}`)}return[a,l,c,u]}toGeoJSON(e,n,r){const i=this.extent*Math.pow(2,r),s=this.extent*e,o=this.extent*n,a=this.loadGeometry();function c(h){return[(h.x+s)*360/i-180,360/Math.PI*Math.atan(Math.exp((1-(h.y+o)*2/i)*Math.PI))-90]}function l(h){return h.map(c)}let u;if(this.type===1){const h=[];for(const p of a)h.push(p[0]);const d=l(h);u=h.length===1?{type:"Point",coordinates:d[0]}:{type:"MultiPoint",coordinates:d}}else if(this.type===2){const h=a.map(l);u=h.length===1?{type:"LineString",coordinates:h[0]}:{type:"MultiLineString",coordinates:h}}else if(this.type===3){const h=nL(a),d=[];for(const p of h)d.push(p.map(l));u=d.length===1?{type:"Polygon",coordinates:d[0]}:{type:"MultiPolygon",coordinates:d}}else throw new Error("unknown feature type");const f={type:"Feature",geometry:u,properties:this.properties};return this.id!=null&&(f.id=this.id),f}}R0.types=["Unknown","Point","LineString","Polygon"];function nL(t){const e=t.length;if(e<=1)return[t];const n=[];let r,i;for(let s=0;s<e;s++){const o=rL(t[s]);o!==0&&(i===void 0&&(i=o<0),i===o<0?(r&&n.push(r),r=[t[s]]):r&&r.push(t[s]))}return r&&n.push(r),n}function rL(t){let e=0;for(let n=0,r=t.length,i=r-1,s,o;n<r;i=n++)s=t[n],o=t[i],e+=(o.x-s.x)*(s.y+o.y);return e}class iL{constructor(e,n){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=e,this._keys=[],this._values=[],this._features=[],n===void 0&&(n=e.length);e.pos<n;){const r=e.readVarint();r===10?this.name=e.readString():r===18?(this._features.push(e.pos),e.skip(r)):r===26?this._keys.push(e.readString()):r===34?this._values.push(sL(e)):r===40?this.extent=e.readVarint():r===120?this.version=e.readVarint():e.skip(r)}this.length=this._features.length}feature(e){if(e<0||e>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[e];const n=this._pbf.readVarint()+this._pbf.pos;return new R0(this._pbf,n,this.extent,this._keys,this._values)}}function sL(t){let e=null;const n=t.readVarint()+t.pos;for(;t.pos<n;){const r=t.readVarint();e=r===10?t.readString():r===21?t.readFloat():r===25?t.readDouble():r===32?t.readVarint(!0):r===40?t.readVarint():r===48?t.readSVarint():r===56?t.readBoolean():(t.skip(r),null)}if(e==null)throw new Error("unknown feature value");return e}class oL{constructor(e,n=e.length){const r=Object.create(null);for(;e.pos<n;){const i=e.readVarint();if(i===26){const s=new iL(e,e.readVarint()+e.pos);s.length&&(r[s.name]=s)}else e.skip(i)}this.layers=r}}const ep=65536*65536,aL=12,cL=32,N0=new TextDecoder,lL=0,uL=1,tp=2,fL=5;class hL{constructor(e){this.buf=ArrayBuffer.isView(e)?e:new Uint8Array(e),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(e,n,r=this.length){let i;for(;i=this.nextField(r);)e(i,n,this);return n}readMessage(e,n){return this.readFields(e,n,this.readVarint()+this.pos)}readFixed32(){const e=this.dataView.getUint32(this.pos,!0);return this.pos+=4,e}readSFixed32(){const e=this.dataView.getInt32(this.pos,!0);return this.pos+=4,e}readFixed64(){const e=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*ep;return this.pos+=8,e}readSFixed64(){const e=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*ep;return this.pos+=8,e}readFloat(){const e=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,e}readDouble(){const e=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,e}readVarint(e){const n=this.buf,r=n[this.pos++];if(r<128)return r;let i=r&127,s;return s=n[this.pos++],i|=(s&127)<<7,s<128||(s=n[this.pos++],i|=(s&127)<<14,s<128)||(s=n[this.pos++],i|=(s&127)<<21,s<128)?i:(s=n[this.pos],i|=(s&15)<<28,dL(i,e,this))}readSVarint(){const e=this.readVarint();return e<4294967296?e>>>1^-(e&1):e%2===1?(e+1)/-2:e/2}readBoolean(){return!!this.readVarint()}readString(){const e=this.readVarint()+this.pos,n=this.pos;return this.pos=e,e-n>=(this.buf[n]<128?aL:cL)?N0.decode(this.buf.subarray(n,e)):pL(this.buf,n,e)}readBytes(){const e=this.readVarint()+this.pos,n=this.buf.subarray(this.pos,e);return this.pos=e,n}readPackedVarint(e=[],n){const r=this.readPackedEnd(),i=this.buf;let s=this.pos;for(;s<r;){const o=i[s];if(o<128){e.push(o),s++;continue}const a=i[s+1];if(a<128){e.push(o&127|a<<7),s+=2;continue}this.pos=s,e.push(this.readVarint(n)),s=this.pos}return this.pos=s,e}readPackedSVarint(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readSVarint());return e}readPackedBoolean(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readBoolean());return e}readPackedFloat(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readFloat());return e}readPackedDouble(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readDouble());return e}readPackedFixed32(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readFixed32());return e}readPackedSFixed32(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readSFixed32());return e}readPackedFixed64(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readFixed64());return e}readPackedSFixed64(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readSFixed64());return e}readPackedEnd(){return this.type===tp?this.readVarint()+this.pos:this.pos+1}nextField(e=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=e)return 0;const n=this.readVarint();return this.type=n&7,this._valueStart=this.pos,n>>>3}skip(e){const n=e&7;if(n===lL)for(;this.buf[this.pos++]>127;);else if(n===tp)this.pos=this.readVarint()+this.pos;else if(n===fL)this.pos+=4;else if(n===uL)this.pos+=8;else throw new Error(`Unimplemented type: ${n}`)}}function dL(t,e,n){const r=n.buf;let i,s;if(s=r[n.pos++],i=(s&112)>>4,s<128||(s=r[n.pos++],i|=(s&127)<<3,s<128)||(s=r[n.pos++],i|=(s&127)<<10,s<128)||(s=r[n.pos++],i|=(s&127)<<17,s<128)||(s=r[n.pos++],i|=(s&127)<<24,s<128)||(s=r[n.pos++],i|=(s&1)<<31,s<128))return mr(t,i,e);throw new Error("Expected varint not more than 10 bytes")}function mr(t,e,n){return n?e*4294967296+(t>>>0):(e>>>0)*4294967296+(t>>>0)}function pL(t,e,n){let r="";for(let i=e;i<n;i++){let s=t[i];if(s>127){const o=t[i+1]^128,a=t[i+2]^128;if(s>=194&&s<224&&o<64&&i+1<n)s=(s&31)<<6|o,i++;else if((s&240)===224&&o<64&&a<64&&i+2<n&&(s=(s&15)<<12|o<<6|a)>=2048&&(s<55296||s>57343))i+=2;else return N0.decode(t.subarray(e,n))}r+=String.fromCharCode(s)}return r}function mL(t,e,n){const r=new oL(new hL(t)),i={points:[],lines:[],polygons:[]},s=n??Object.keys(r.layers);for(const o of s){const a=r.layers[o];if(a)for(let c=0;c<a.length;c++){const l=a.feature(c).toGeoJSON(e.x,e.y,e.z),u={...l.properties??{},sourceLayer:o,...l.id===void 0?{}:{id:l.id}},f=l.geometry;if(f.type==="Point")i.points.push({geometry:f,properties:u});else if(f.type==="MultiPoint")for(const h of f.coordinates)i.points.push({geometry:{type:"Point",coordinates:h},properties:u});else f.type==="LineString"?i.lines.push({geometry:{type:"MultiLineString",coordinates:[f.coordinates]},properties:u}):f.type==="MultiLineString"?i.lines.push({geometry:f,properties:u}):f.type==="Polygon"?i.polygons.push({geometry:{type:"MultiPolygon",coordinates:[f.coordinates]},properties:u}):f.type==="MultiPolygon"&&i.polygons.push({geometry:f,properties:u})}}return i}const np=200;function gL(t,e){const n=[...e.filter((o,a)=>a%16===0),...e.filter((o,a)=>a%4===0&&a%16!==0),...e.filter((o,a)=>a%4!==0)],r=new Float32Array(n.length*3),i=new Float32Array(n.length*4),s=[0,0,0];for(let o=0;o<n.length;o++){const a=n[o];r.set(t.positions.subarray(a*3,a*3+3),o*3),i.set(t.colors.subarray(a*4,a*4+4),o*4),s[0]+=t.positions[a*3],s[1]+=t.positions[a*3+1],s[2]+=t.positions[a*3+2]}return n.length&&(s[0]/=n.length,s[1]/=n.length,s[2]/=n.length),{positions:r,colors:i,center:s,counts:[Math.ceil(n.length/16),Math.ceil(n.length/4),n.length]}}function bL(t,e){if(!e||t.pointCount===0)return[{positions:t.positions,colors:t.colors,center:[0,0,0],counts:[t.pointCount,t.pointCount,t.pointCount]}];const n=new Map;for(let r=0;r<t.pointCount;r++){const i=t.positions[r*3],s=t.positions[r*3+1],o=`${Math.floor(i/np)},${Math.floor(s/np)}`,a=n.get(o);a?a.push(r):n.set(o,[r])}return[...n.values()].map(r=>gL(t,r))}function yL(t,e,n){return e<.03||n>.45?t[0]:e<.1||n>.22?t[1]:t[2]}function vL(t,e){const n=t[1]+e[1]/111320;return[t[0]+e[0]/(111320*Math.cos(t[1]*Math.PI/180)),n]}async function _L(t,e){const[{load:n},{LASLoader:r},{PLYLoader:i}]=await Promise.all([Cr(()=>import("./dist-B_SjKkvJ.js"),__vite__mapDeps([5,6,1,2,3])),Cr(()=>import("./dist-Dkf42RRm.js"),__vite__mapDeps([7,8,1,2,3])),Cr(()=>import("./dist-CaIc_ZH8.js"),__vite__mapDeps([9,6,8,1,2,3]))]),s=await n(t,[i,r],{core:{worker:!0,fetch:{signal:e}}}),o=s.attributes.POSITION?.value;if(!o)throw new Error("[l7] 点云文件缺少 POSITION 属性");const a=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let u=0;u<o.length;u+=3)a[0]=Math.min(a[0],o[u]),a[1]=Math.min(a[1],o[u+1]),a[2]=Math.min(a[2],o[u+2]),a[3]=Math.max(a[3],o[u]),a[4]=Math.max(a[4],o[u+1]),a[5]=Math.max(a[5],o[u+2]);const c=[(a[0]+a[3])/2,(a[1]+a[4])/2,a[2]],l=new Float32Array(o.length);for(let u=0;u<o.length;u+=3)l[u]=o[u]-c[0],l[u+1]=o[u+1]-c[1],l[u+2]=o[u+2]-c[2];return{positions:l,colors:s.attributes.COLOR_0?.value}}function xL(t,e,n){if(t.positions.length%3!==0)throw new Error("[l7] point-cloud.positions 长度必须是 3 的倍数");const r=t.positions.length/3,i=t.positions instanceof Float32Array?t.positions:Float32Array.from(t.positions),s=new Float32Array(r*4),o=tn(e);if(!t.colors){for(let c=0;c<r;c++)s.set([o[0],o[1],o[2],o[3]*n],c*4);return{positions:i,colors:s,pointCount:r}}const a=t.colors.length/r;if(a!==3&&a!==4)throw new Error("[l7] point-cloud.colors 必须为逐点 RGB 或 RGBA");for(let c=0;c<r;c++){const l=c*a,u=c*4;s[u]=t.colors[l]/255,s[u+1]=t.colors[l+1]/255,s[u+2]=t.colors[l+2]/255,s[u+3]=(a===4?t.colors[l+3]/255:1)*n}return{positions:i,colors:s,pointCount:r}}function Ys(t){return Array.isArray(t)&&t.length===2&&t.every(e=>typeof e=="number"&&Number.isFinite(e))}function P0(t){if(Array.isArray(t)){if(t.length!==4||t.some(s=>typeof s!="number"||!Number.isFinite(s)))throw new Error("[l7] bitmap.bounds 必须是四个有限数字");const[e,n,r,i]=t;return[[e,i],[r,i],[r,n],[e,n]]}if(!t||!Ys(t.topLeft)||!Ys(t.topRight)||!Ys(t.bottomRight)||!Ys(t.bottomLeft))throw new Error("[l7] bitmap.bounds 具名四角必须都是有限经纬度坐标");return[t.topLeft,t.topRight,t.bottomRight,t.bottomLeft]}function bf(t,e=1){const[n,r,i,s]=t,o=new Float32Array(e*e*12),a=new Float32Array(o.length),c=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];let l=0;for(let u=0;u<e;u++)for(let f=0;f<e;f++)for(const[h,d]of c){const p=(f+h)/e,m=(u+d)/e,g=(1-m)*(1-p),v=(1-m)*p;o[l]=g*n[0]+v*r[0]+m*(p*i[0]+(1-p)*s[0]),o[l+1]=g*n[1]+v*r[1]+m*(p*i[1]+(1-p)*s[1]),a[l]=p,a[l+1]=m,l+=2}return{positions:o,uvs:a}}const B0=`
in vec2 a_pos;
in vec2 a_uv;
out vec2 v_uv;
${xt}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  v_uv = a_uv;
}
`,wL=`#version 300 es${B0}`,SL=`#version 300 es
#define PROJECT_UNWRAPPED${B0}`,AL=`#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_texture;
uniform float u_opacity;
out vec4 fragColor;
void main(void) {
  vec4 c = texture(u_texture, v_uv);
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`;function yf(t,e,n,r,i,s=wL){const o=e.add(t.createTexture({id:`${n}-texture`,data:"pixels"in i?i.pixels:i,width:i.width,height:i.height,format:"rgba8unorm",sampler:{magFilter:"linear",minFilter:"linear"}}));return e.add(new Ge(t,{id:n,vs:s,fs:AL,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_uv",stepMode:"vertex",format:"float32x2"}],vertexCount:r.positions.length/2,attributes:{a_pos:e.add(t.createBuffer({data:r.positions})),a_uv:e.add(t.createBuffer({data:r.uvs}))},bindings:{u_texture:o},parameters:at}))}function vf(t,e,n,r){t.props.uniforms={...ht(n),u_opacity:r},t.draw(e)}function $e(t,e){return t.id??e}function ze(t){return t.visible??!0}function Qe(t){return t.opacity??1}function on(t){return t.pickable??!!(t.onHover||t.onClick)}function xa(t,e,n,r){let i=-1,s=1/0;for(let o=0;o<t.length;o+=2){const a=(typeof r=="number"?r:r[o/2]/2+2)*n.dpr,c=[t[o],t[o+1]];if((n.projectDepth?.(c)??0)>1)continue;const[l,u]=n.project(c),f=l-e[0],h=u-e[1],d=f*f+h*h;d<=a*a&&d<s&&(i=o/2,s=d)}return i>=0?i:null}class Ze{constructor(){this.resources=[]}add(e){return this.resources.push(e),e}destroy(){for(let e=this.resources.length-1;e>=0;e--)this.resources[e].destroy();this.resources.length=0}}class O0{constructor(e,n={}){this.resources=new Ze,this.model=null,this.id=$e(n,"point-layer"),this.data=e,this.positions=Vn(e);const r=Et(e,n.getRadius??5);for(let i=0;i<r.length;i++)r[i]=r[i]*2;this.sizes=r,this.colors=kn(e,n.getFillColor??"#3873d9",Qe(n)),this.visible=ze(n),this.pickable=on(n),this.onHover=n.onHover,this.onClick=n.onClick}build(e){this.resources.destroy(),this.model=this.resources.add(new Ge(e,{id:this.id,vs:I0,fs:C0,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_size",stepMode:"vertex",format:"float32"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.resources.add(e.createBuffer({data:this.positions})),a_size:this.resources.add(e.createBuffer({data:this.sizes})),a_color:this.resources.add(e.createBuffer({data:this.colors}))},parameters:at}))}draw(e,n){const r=this.model;r.props.uniforms=ht(n),r.draw(e)}pick(e,n){return xa(this.positions,e,n,this.sizes)}destroy(){this.resources.destroy(),this.model=null}}function rp(t,e,n){const r=n[0]-e[0],i=n[1]-e[1],s=t[0]-e[0],o=t[1]-e[1],a=r*r+i*i,c=a===0?0:Math.max(0,Math.min(1,(s*r+o*i)/a)),l=s-c*r,u=o-c*i;return l*l+u*u}function F0(t,e,n,r){if(t.length<2)return!1;let i=r.project(t[0]),s=r.projectDepth?.(t[0])??0;for(let o=1;o<t.length;o++){const a=r.project(t[o]),c=r.projectDepth?.(t[o])??0;if(s<=1||c<=1){if(s>1||c>1){const l=(1-s)/(c-s),u=[i[0]+(a[0]-i[0])*l,i[1]+(a[1]-i[1])*l];if(rp(e,s>1?u:i,c>1?u:a)<=n)return!0}else if(rp(e,i,a)<=n)return!0}i=a,s=c}return!1}const TL=new Float32Array([0,-1,1,-1,0,1,1,-1,1,1,0,1]),ML=`#version 300 es
in vec2 a_start;
in vec2 a_end;
in vec2 a_corner;
in vec4 a_color;
in float a_width;
out vec4 v_color;
${xt}
void main(void) {
  vec3 start = projectToScreen(a_start);
  vec3 end = projectToScreen(a_end);
  vec2 s = start.xy;
  vec2 e = end.xy;
  vec2 dir = e - s;
  vec2 normal = vec2(dir.y, -dir.x) / max(length(dir), 1e-6);
  // 线宽为屏幕像素（deck.gl PathLayer 口径），缩放时线宽恒定
  vec2 pos = s + a_corner.x * dir + normal * (a_corner.y * a_width * 0.5 * u_dpr);
  gl_Position = screenToNdc(vec3(pos, mix(start.z, end.z, a_corner.x)));
  v_color = a_color;
}
`,EL=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`;class _f{constructor(e,n={}){this.resources=new Ze,this.model=null,this.id=$e(n,"line-layer"),this.data=e,this.visible=ze(n),this.pickable=on(n),this.onHover=n.onHover,this.onClick=n.onClick;const r=y0(e);this.paths=n.curve==="great-circle"?r.map(o=>o.map(y2)):r,this.widths=Et(e,n.getWidth??1),this.colors=kn(e,n.getColor??"#1890ff",Qe(n));let i=0;for(const o of this.paths)for(const a of o)i+=Math.max(a.length-1,0);this.starts=new Float32Array(i*2),this.ends=new Float32Array(i*2),this.segmentColors=new Float32Array(i*4),this.segmentWidths=new Float32Array(i);let s=0;for(let o=0;o<this.paths.length;o++){const a=this.colors[o*4],c=this.colors[o*4+1],l=this.colors[o*4+2],u=this.colors[o*4+3],f=this.widths[o];for(const h of this.paths[o])for(let d=0;d<h.length-1;d++){const p=s*2;this.starts[p]=h[d][0],this.starts[p+1]=h[d][1],this.ends[p]=h[d+1][0],this.ends[p+1]=h[d+1][1];const m=s*4;this.segmentColors[m]=a,this.segmentColors[m+1]=c,this.segmentColors[m+2]=l,this.segmentColors[m+3]=u,this.segmentWidths[s]=f,s++}}}build(e){this.starts.length!==0&&(this.resources.destroy(),this.model=this.resources.add(new Ge(e,{id:this.id,vs:ML,fs:EL,topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_start",stepMode:"instance",format:"float32x2"},{name:"a_end",stepMode:"instance",format:"float32x2"},{name:"a_corner",stepMode:"vertex",format:"float32x2"},{name:"a_color",stepMode:"instance",format:"float32x4"},{name:"a_width",stepMode:"instance",format:"float32"}],vertexCount:6,instanceCount:this.starts.length/2,attributes:{a_start:this.resources.add(e.createBuffer({data:this.starts})),a_end:this.resources.add(e.createBuffer({data:this.ends})),a_corner:this.resources.add(e.createBuffer({data:TL})),a_color:this.resources.add(e.createBuffer({data:this.segmentColors})),a_width:this.resources.add(e.createBuffer({data:this.segmentWidths}))},parameters:at})))}draw(e,n){const r=this.model;r&&(r.props.uniforms=ht(n),r.draw(e))}pick(e,n){for(let r=0;r<this.paths.length;r++){const i=((this.widths[r]/2+2)*n.dpr)**2;for(const s of this.paths[r])if(F0(s,e,i,n))return r}return null}destroy(){this.resources.destroy(),this.model=null}}class IL extends _f{constructor(e,n={}){super(e,{...n,id:n.id??"arc-layer",curve:"great-circle"})}}const CL=`#version 300 es
in vec3 a_pos;
in vec4 a_color;
in float a_shade;
out vec4 v_color;
${xt}
void main(void) {
  gl_Position = projectPosition(a_pos.xy, a_pos.z);
  v_color = vec4(a_color.rgb * a_shade, a_color.a);
}
`,LL=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`;class D0{constructor(e,n={}){this.resources=new Ze,this.model=null,this.id=$e(n,"polygon-layer"),this.data=e,this.visible=ze(n),this.pickable=on(n),this.onHover=n.onHover,this.onClick=n.onClick,this.polygons=v0(e),this.extruded=n.extruded??n.getElevation!==void 0,this.colors=kn(e,n.getFillColor??"#1890ff",Qe(n)),this.elevations=Et(e,n.getElevation??0)}build(e,n,r){const i=T0(this.polygons,this.elevations,this.extruded,r?.projection==="globe");if(i.positions.length===0)return;const s=new Float32Array(i.featureIndexes.length*4);for(let o=0;o<i.featureIndexes.length;o++){const a=i.featureIndexes[o];s.set(this.colors.subarray(a*4,a*4+4),o*4)}this.resources.destroy(),this.model=this.resources.add(new Ge(e,{id:this.id,vs:CL,fs:LL,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x3"},{name:"a_color",stepMode:"vertex",format:"float32x4"},{name:"a_shade",stepMode:"vertex",format:"float32"}],vertexCount:i.positions.length/3,attributes:{a_pos:this.resources.add(e.createBuffer({data:i.positions})),a_color:this.resources.add(e.createBuffer({data:s})),a_shade:this.resources.add(e.createBuffer({data:i.shades}))},parameters:{...at,depthWriteEnabled:this.extruded,depthCompare:"less-equal"}}))}draw(e,n){const r=this.model;r&&(r.props.uniforms=ht(n),r.draw(e))}pick(e,n){for(let r=0;r<this.polygons.length;r++){let i=!1;for(const s of this.polygons[r])E0(s,e,n)&&(i=!i);if(i)return r}return null}destroy(){this.resources.destroy(),this.model=null}}const RL=["#0000ff00","#0000ff","#00ffff","#00ff00","#ffff00","#ff0000"];function NL(t){if(t.length<2)throw new Error("[l7] heatmap.colorRange 至少需要两个颜色");const e=t.map(i=>tn(i)),n=e.map((i,s)=>`const vec4 RAMP_${s} = vec4(${i.map(o=>o.toFixed(4)).join(", ")});`).join(`
`),r=e.slice(1).map((i,s)=>`c = mix(c, RAMP_${s+1}, clamp(s - ${s}.0, 0.0, 1.0));`).join(`
  `);return`#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_density;
uniform float u_opacity;
out vec4 fragColor;
${n}
void main(void) {
  float density = texture(u_density, v_uv).r;
  if (density <= 0.0) discard;
  float s = clamp(density, 0.0, 1.0) * ${e.length-1}.0;
  vec4 c = RAMP_0;
  ${r}
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`}const PL=`#version 300 es
in vec2 a_pos;
in float a_weight;
uniform float u_radius;
out float v_weight;
${xt}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  gl_PointSize = u_radius * u_dpr * 2.0;
  v_weight = a_weight;
}
`,BL=`#version 300 es
precision highp float;
uniform float u_intensity;
in float v_weight;
out vec4 fragColor;
void main(void) {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float f = 1.0 - d;
  fragColor = vec4(f * f * u_intensity * v_weight, 0.0, 0.0, 1.0);
}
`,OL=`#version 300 es
out vec2 v_uv;
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  v_uv = (pos + 1.0) * 0.5;
  gl_Position = vec4(pos, 0.0, 1.0);
}
`;class FL{constructor(e,n={}){this.pickable=!1,this.splatResources=new Ze,this.targetResources=new Ze,this.device=null,this.fbo=null,this.splatModel=null,this.colorizeModel=null,this.id=$e(n,"heatmap-layer"),this.data=e,this.positions=Vn(e),this.weights=Et(e,n.getWeight??1),this.radius=n.radiusPixels??30,this.intensity=n.intensity??.05,this.opacity=Qe(n),this.visible=ze(n),this.colorizeFragment=NL(n.colorRange??RL)}build(e){this.splatResources.destroy(),this.targetResources.destroy(),this.fbo=null,this.colorizeModel=null,this.device=e,this.positions.length!==0&&(this.splatModel=this.splatResources.add(new Ge(e,{id:`${this.id}-splat`,vs:PL,fs:BL,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_weight",stepMode:"vertex",format:"float32"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.splatResources.add(e.createBuffer({data:this.positions})),a_weight:this.splatResources.add(e.createBuffer({data:this.weights}))},parameters:{blend:!0,blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one"}})))}draw(e,n){const r=this.device,i=this.splatModel;if(!r||!i)return;const s=n;(!this.fbo||this.fbo.width!==s.width||this.fbo.height!==s.height)&&this.rebuildTargets(r,s.width,s.height);const o=r.beginRenderPass({framebuffer:this.fbo,clearColor:[0,0,0,0]});i.props.uniforms={...ht(s),u_radius:this.radius,u_intensity:this.intensity},i.draw(o),o.end();const a=this.colorizeModel;a.props.uniforms={u_opacity:this.opacity},a.draw(e)}pick(){return null}rebuildTargets(e,n,r){this.targetResources.destroy(),this.fbo=this.targetResources.add(e.createFramebuffer({width:n,height:r,colorAttachments:["rgba8unorm"]})),this.colorizeModel=this.targetResources.add(new Ge(e,{id:`${this.id}-colorize`,vs:OL,fs:this.colorizeFragment,topology:"triangle-list",vertexCount:3,bindings:{u_density:this.fbo.colorAttachments[0]},parameters:at}))}destroy(){this.targetResources.destroy(),this.colorizeModel=null,this.splatResources.destroy(),this.splatModel=null,this.fbo=null,this.device=null}}function DL(t,e,n){const r=[...new Set(Array.from({length:e.length},(u,f)=>t[f*2]))].sort((u,f)=>u-f),i=[...new Set(Array.from({length:n.length},(u,f)=>t[f*2+1]))].sort((u,f)=>u-f),s=new Map(r.map((u,f)=>[u,f])),o=new Map(i.map((u,f)=>[u,f])),a=new Float32Array(r.length*i.length).fill(Number.NaN),c=new Float32Array(a.length).fill(Number.NaN);for(let u=0;u<e.length;u++){const f=s.get(t[u*2]),h=o.get(t[u*2+1]);a[h*r.length+f]=e[u],c[h*r.length+f]=n[u]}let l=!1;for(let u=0;u<i.length-1&&!l;u++)for(let f=0;f<r.length-1;f++)if([u*r.length+f,u*r.length+f+1,(u+1)*r.length+f,(u+1)*r.length+f+1].every(d=>Number.isFinite(a[d])&&Number.isFinite(c[d]))){l=!0;break}if(!l)throw new Error("[l7] wind 图层至少需要一个完整的 2×2 经纬网格");return{units:"m/s",west:r[0],south:i[0],east:r[r.length-1],north:i[i.length-1],columns:r.length,rows:i.length,longitudes:r,latitudes:i,u:a,v:c}}function qo(t,e,n){if(e<t.west||e>t.east||n<t.south||n>t.north)return null;const r=ip(t.longitudes,e),i=ip(t.latitudes,n);if(!r||!i)return null;const[s,o]=r,[a,c]=i,l=[a*t.columns+s,a*t.columns+s+1,(a+1)*t.columns+s,(a+1)*t.columns+s+1];if(l.some(f=>!Number.isFinite(t.u[f])||!Number.isFinite(t.v[f])))return null;const u=f=>{const h=f[l[0]]*(1-o)+f[l[1]]*o,d=f[l[2]]*(1-o)+f[l[3]]*o;return h*(1-c)+d*c};return[u(t.u),u(t.v)]}function Nl(t,e,n,r){const i=Nx([t,e],[n,r]);return[i[0],i[1]]}function UL(t,e,n,r,i){const s=qo(t,e,n);if(!s)return null;const o=Nl(e,n,s[0]*r*i*.5,s[1]*r*i*.5),a=qo(t,o[0],o[1]);return a?Nl(e,n,a[0]*r*i,a[1]*r*i):null}function ip(t,e){if(t.length<2||e<t[0]||e>t[t.length-1])return null;let n=0,r=t.length-1;for(;n+1<r;){const s=n+r>>1;t[s]<=e?n=s:r=s}const i=t[n+1]-t[n];return[n,i===0?0:(e-t[n])/i]}function xc(t,e){const n=Math.sin((t+1)*(12.9898+e*17.23))*43758.5453;return n-Math.floor(n)}const kL=`#version 300 es
in vec2 a_pos;
in vec2 a_velocity;
in float a_size;
in vec4 a_color;
in float a_opacity;
uniform float u_trail_length;
out vec4 v_color;
out vec2 v_direction;
out float v_sprite_size;
out float v_width;
out float v_trail_length;
${xt}
void main(void) {
  float speed = length(a_velocity);
  vec3 screen = projectToScreen(a_pos);
  vec2 direction = vec2(0.0);
  if (speed > 0.0) {
    vec2 next = projectToScreen(a_pos + a_velocity / speed * 0.01).xy;
    vec2 delta = next - screen.xy;
    direction = delta / max(length(delta), 1e-6);
  }
  float trailLength = u_trail_length * u_dpr;
  float width = a_size * u_dpr;
  float spriteSize = max(trailLength, width);
  screen.xy -= direction * trailLength * 0.5;
  gl_Position = screenToNdc(screen);
  gl_PointSize = speed > 0.0 ? spriteSize : 0.0;
  v_color = vec4(a_color.rgb, a_color.a * a_opacity);
  v_direction = direction;
  v_sprite_size = spriteSize;
  v_width = width;
  v_trail_length = trailLength;
}
`,VL=`#version 300 es
precision highp float;
in vec4 v_color;
in vec2 v_direction;
in float v_sprite_size;
in float v_width;
in float v_trail_length;
out vec4 fragColor;
void main(void) {
  // WebGL gl_PointCoord 与屏幕坐标同为 y 向下，不再额外翻转。
  vec2 p = (gl_PointCoord - 0.5) * v_sprite_size;
  float along = dot(p, v_direction);
  float across = abs(dot(p, vec2(-v_direction.y, v_direction.x)));
  float halfLength = v_trail_length * 0.5;
  float halfWidth = v_width * 0.5;
  if (abs(along) > halfLength || across > halfWidth) discard;
  float tail = smoothstep(-halfLength, halfLength, along);
  float edge = 1.0 - smoothstep(halfWidth * 0.35, halfWidth, across);
  fragColor = vec4(v_color.rgb, v_color.a * tail * edge);
}
`;class jL{constructor(e,n={}){this.pickable=!1,this.needsRedraw=!0,this.seedIndex=0,this.lastFrame=0,this.resources=new Ze,this.positionBuffer=null,this.velocityBuffer=null,this.opacityBuffer=null,this.model=null,this.id=$e(n,"wind-layer"),this.data=e,this.visible=ze(n);const r=Vn(e),i=Et(e,n.getU??{field:"u",fallback:0}),s=Et(e,n.getV??{field:"v",fallback:0}),o=Et(e,n.getSize??2),a=kn(e,n.getColor??"#47a3ff",Qe(n));this.field=DL(r,i,s);const c=n.particleCount??1200;this.positions=new Float32Array(c*2),this.velocities=new Float32Array(c*2),this.sizes=new Float32Array(c),this.colors=new Float32Array(c*4),this.opacities=new Float32Array(c),this.ages=new Float32Array(c),this.maxAges=new Float32Array(c);for(let l=0;l<c;l++){const u=l%e.length;this.sizes[l]=o[u],this.colors.set(a.subarray(u*4,u*4+4),l*4),this.maxAges[l]=4+xc(l,3)*8,this.seedParticle(l)}this.speedFactor=n.speedFactor??1e4,this.trailLength=n.trailLengthPixels??12}build(e){this.resources.destroy(),this.positionBuffer=this.resources.add(e.createBuffer({data:this.positions,usage:se.VERTEX|se.COPY_DST})),this.velocityBuffer=this.resources.add(e.createBuffer({data:this.velocities,usage:se.VERTEX|se.COPY_DST})),this.opacityBuffer=this.resources.add(e.createBuffer({data:this.opacities,usage:se.VERTEX|se.COPY_DST})),this.model=this.resources.add(new Ge(e,{id:this.id,vs:kL,fs:VL,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_velocity",stepMode:"vertex",format:"float32x2"},{name:"a_size",stepMode:"vertex",format:"float32"},{name:"a_color",stepMode:"vertex",format:"float32x4"},{name:"a_opacity",stepMode:"vertex",format:"float32"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.positionBuffer,a_velocity:this.velocityBuffer,a_size:this.resources.add(e.createBuffer({data:this.sizes})),a_color:this.resources.add(e.createBuffer({data:this.colors})),a_opacity:this.opacityBuffer},parameters:at}))}draw(e,n){const r=this.model;r&&(this.advance(performance.now()),r.props.uniforms={...ht(n),u_trail_length:this.trailLength},r.draw(e),this.needsRedraw=!0)}pick(){return null}destroy(){this.resources.destroy(),this.model=null,this.positionBuffer=null,this.velocityBuffer=null,this.opacityBuffer=null,this.needsRedraw=!1}advance(e){if(this.lastFrame===0){this.lastFrame=e;return}const n=Math.min((e-this.lastFrame)/1e3,.05);this.lastFrame=e;for(let r=0;r<this.positions.length/2;r++){if(this.ages[r]<0){this.ages[r]-=n,this.opacities[r]=Math.max(0,1+this.ages[r]/.8),this.ages[r]<=-.8&&this.seedParticle(r);continue}const i=r*2,s=qo(this.field,this.positions[i],this.positions[i+1]);if(!s||Math.hypot(s[0],s[1])<.01){this.startFadeOut(r);continue}const o=UL(this.field,this.positions[i],this.positions[i+1],n,this.speedFactor);if(!o){this.startFadeOut(r);continue}this.velocities[i]=o[0]-this.positions[i],this.velocities[i+1]=o[1]-this.positions[i+1],this.positions[i]=o[0],this.positions[i+1]=o[1],this.ages[r]+=n,this.opacities[r]=Math.max(0,Math.min(this.ages[r]/.3,(this.maxAges[r]-this.ages[r])/.8)),this.ages[r]>=this.maxAges[r]&&this.seedParticle(r)}this.positionBuffer?.write(this.positions),this.velocityBuffer?.write(this.velocities),this.opacityBuffer?.write(this.opacities)}seedParticle(e){const n=e*2,r=this.seedIndex++;this.positions[n]=this.field.west+(this.field.east-this.field.west)*xc(r,1),this.positions[n+1]=this.field.south+(this.field.north-this.field.south)*xc(r,2);const i=qo(this.field,this.positions[n],this.positions[n+1]),s=i?Nl(this.positions[n],this.positions[n+1],i[0],i[1]):null;this.velocities[n]=s?s[0]-this.positions[n]:0,this.velocities[n+1]=s?s[1]-this.positions[n+1]:0,this.ages[e]=0,this.opacities[e]=0}startFadeOut(e){this.ages[e]=Math.min(-1e-6,(this.opacities[e]-1)*.8)}}const GL=`#version 300 es
in vec2 a_pos;
in vec4 a_color;
out vec4 v_color;
${xt}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  v_color = a_color;
}
`,$L=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`;class U0{constructor(e,n,r,i){this.resources=new Ze,this.model=null,this.id=$e(n,r),this.data=e,this.visible=ze(n),this.pickable=on(n),this.onHover=n.onHover,this.onClick=n.onClick,this.cells=G2(Vn(e),Et(e,n.getWeight??1),i.key,i.ring);const s=pf(a=>this.cells[a].stats,this.cells.length,n.getFillColor??"#1890ff",Qe(n)),o=$2(this.cells,s);this.positions=o.positions,this.vertColors=o.vertColors}build(e){this.positions.length!==0&&(this.resources.destroy(),this.model=this.resources.add(new Ge(e,{id:this.id,vs:GL,fs:$L,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.resources.add(e.createBuffer({data:this.positions})),a_color:this.resources.add(e.createBuffer({data:this.vertColors}))},parameters:at})))}draw(e,n){const r=this.model;r&&(r.props.uniforms=ht(n),r.draw(e))}pick(e,n){return z2(this.cells,e,n)}getFeatureProperties(e){return this.cells[e].stats}destroy(){this.resources.destroy(),this.model=null}}class zL extends U0{constructor(e,n={}){const r=n.cellSizeMeters??5e4;super(e,n,"grid-layer",{key:(i,s)=>`${Math.floor(i/r)}:${Math.floor(s/r)}`,ring:i=>{const[s,o]=i.split(":").map(Number),a=s*r,c=o*r,l=(s+1)*r,u=(o+1)*r;return[[a,c],[l,c],[l,u],[a,u]]}})}}function HL(t,e,n){const r=(Math.sqrt(3)/3*t-e/3)/n,i=2/3*e/n,s=r,o=i,a=-s-o;let c=Math.round(s);const l=Math.round(a);let u=Math.round(o);const f=Math.abs(c-s),h=Math.abs(l-a),d=Math.abs(u-o);return f>h&&f>d?c=-l-u:d>=h&&(u=-c-l),`${c}:${u}`}function WL(t,e){const[n,r]=t.split(":").map(Number);return[e*Math.sqrt(3)*(n+r/2),e*1.5*r]}function KL(t,e,n){const r=[];for(let i=0;i<6;i++){const s=Math.PI/6+Math.PI/3*i;r.push([t+n*Math.cos(s),e+n*Math.sin(s)])}return r}class qL extends U0{constructor(e,n={}){const r=n.radiusMeters??5e4;super(e,n,"hexagon-layer",{key:(i,s)=>HL(i,s,r),ring:i=>{const[s,o]=WL(i,r);return KL(s,o,r)}})}}const sp=[Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array],wc=1,xi=8,Le=new Uint32Array(96);class xf{static from(e){if(!e||e.byteLength===void 0||e.buffer)throw new Error("Data must be an instance of ArrayBuffer or SharedArrayBuffer.");const[n,r]=new Uint8Array(e,0,2);if(n!==219)throw new Error("Data does not appear to be in a KDBush format.");const i=r>>4;if(i!==wc)throw new Error(`Got v${i} data when expected v${wc}.`);const s=sp[r&15];if(!s)throw new Error("Unrecognized array type.");const[o]=new Uint16Array(e,2,1),[a]=new Uint32Array(e,4,1);return new xf(a,o,s,void 0,e)}constructor(e,n=64,r=Float64Array,i=ArrayBuffer,s){if(isNaN(e)||e<0)throw new Error(`Unexpected numItems value: ${e}.`);this.numItems=+e,this.nodeSize=Math.min(Math.max(+n,2),65535),this.ArrayType=r,this.IndexArrayType=e<65536?Uint16Array:Uint32Array;const o=sp.indexOf(this.ArrayType),a=e*2*this.ArrayType.BYTES_PER_ELEMENT,c=e*this.IndexArrayType.BYTES_PER_ELEMENT,l=(8-c%8)%8;if(o<0)throw new Error(`Unexpected typed array class: ${r}.`);if(s)this.data=s,this.ids=new this.IndexArrayType(s,xi,e),this.coords=new r(s,xi+c+l,e*2),this._pos=e*2,this._finished=!0;else{const u=this.data=new i(xi+a+c+l);this.ids=new this.IndexArrayType(u,xi,e),this.coords=new r(u,xi+c+l,e*2),this._pos=0,this._finished=!1,new Uint8Array(u,0,2).set([219,(wc<<4)+o]),new Uint16Array(u,2,1)[0]=n,new Uint32Array(u,4,1)[0]=e}}add(e,n){const r=this._pos>>1;return this.ids[r]=r,this.coords[this._pos++]=e,this.coords[this._pos++]=n,r}finish(){const e=this._pos>>1;if(e!==this.numItems)throw new Error(`Added ${e} items when expected ${this.numItems}.`);return Pl(this.ids,this.coords,this.nodeSize,0,this.numItems-1,0),this._finished=!0,this}range(e,n,r,i){if(!this._finished)throw new Error("Data not yet indexed - call index.finish().");const{ids:s,coords:o,nodeSize:a}=this;Le[0]=0,Le[1]=s.length-1,Le[2]=0;let c=3;const l=[];for(;c>0;){const u=Le[--c],f=Le[--c],h=Le[--c];if(f-h<=a){for(let g=h;g<=f;g++){const v=o[2*g],y=o[2*g+1];v>=e&&v<=r&&y>=n&&y<=i&&l.push(s[g])}continue}const d=h+f>>1,p=o[2*d],m=o[2*d+1];p>=e&&p<=r&&m>=n&&m<=i&&l.push(s[d]),(u===0?e<=p:n<=m)&&(Le[c++]=h,Le[c++]=d-1,Le[c++]=1-u),(u===0?r>=p:i>=m)&&(Le[c++]=d+1,Le[c++]=f,Le[c++]=1-u)}return l}within(e,n,r){const i=[];return this.withinInto(e,n,r,i),i}withinInto(e,n,r,i){if(!this._finished)throw new Error("Data not yet indexed - call index.finish().");const{ids:s,coords:o,nodeSize:a}=this;Le[0]=0,Le[1]=s.length-1,Le[2]=0;let c=3,l=0;const u=r*r;for(;c>0;){const f=Le[--c],h=Le[--c],d=Le[--c];if(h-d<=a){for(let v=d;v<=h;v++)op(o[2*v],o[2*v+1],e,n)<=u&&(i[l++]=s[v]);continue}const p=d+h>>1,m=o[2*p],g=o[2*p+1];op(m,g,e,n)<=u&&(i[l++]=s[p]),(f===0?e-r<=m:n-r<=g)&&(Le[c++]=d,Le[c++]=p-1,Le[c++]=1-f),(f===0?e+r>=m:n+r>=g)&&(Le[c++]=p+1,Le[c++]=h,Le[c++]=1-f)}return l}}function Pl(t,e,n,r,i,s){if(i-r<=n)return;const o=r+i>>1;k0(t,e,o,r,i,s),Pl(t,e,n,r,o-1,1-s),Pl(t,e,n,o+1,i,1-s)}function k0(t,e,n,r,i,s){for(;i>r;){if(i-r>600){const l=i-r+1,u=n-r+1,f=Math.log(l),h=.5*Math.exp(2*f/3),d=.5*Math.sqrt(f*h*(l-h)/l)*(u-l/2<0?-1:1),p=Math.max(r,Math.floor(n-u*h/l+d)),m=Math.min(i,Math.floor(n+(l-u)*h/l+d));k0(t,e,n,p,m,s)}const o=e[2*n+s];let a=r,c=i;for(wi(t,e,r,n),e[2*i+s]>o&&wi(t,e,r,i);a<c;){for(wi(t,e,a,c),a++,c--;e[2*a+s]<o;)a++;for(;e[2*c+s]>o;)c--}e[2*r+s]===o?wi(t,e,r,c):(c++,wi(t,e,c,i)),c<=n&&(r=c+1),n<=c&&(i=c-1)}}function wi(t,e,n,r){Sc(t,n,r),Sc(e,2*n,2*r),Sc(e,2*n+1,2*r+1)}function Sc(t,e,n){const r=t[e];t[e]=t[n],t[n]=r}function op(t,e,n,r){const i=t-n,s=e-r;return i*i+s*s}const XL={minZoom:0,maxZoom:16,minPoints:2,radius:40,extent:512,nodeSize:64,log:!1,generateId:!1,reduce:null,map:t=>t},Xo=1073741824,YL=1/Xo,pt=t=>(t-.5)*Xo,Js=t=>t*YL+.5,cn=2,Kn=3,Si=4,ln=5,Bl=6;class JL{constructor(e){const n=this.options=Object.assign(Object.create(XL),e);n.maxZoom=Math.min(n.maxZoom,30),n.minZoom=Math.min(n.minZoom,n.maxZoom),this.trees=new Array(n.maxZoom+1),this.stride=n.reduce?7:6,this.clusterProps=[]}load(e){const{log:n,minZoom:r,maxZoom:i}=this.options;n&&console.time("total time");const s=i+1,o=`z${s}: ${e.length} points`;n&&console.time(o);const a=this.stride;let c=e.length;for(const y of e){const b=y.geometry;b&&b.type==="MultiPoint"&&(c+=b.coordinates.length-1)}this.numPoints=c;const l=this.props=new Array(c),u=this.coords=new Float64Array(c*2);let f=null;const h=new Int32Array(c*a);let d=0,p=0;for(const y of e){const b=y.geometry;if(!b){p++;continue}const _=b.coordinates,x=b.type==="MultiPoint";for(let S=0,I=x?_.length:1;S<I;S++,p++){const[L,N]=x?_[S]:_,P=Ac(L),U=Tc(N);u[2*p]=P,u[2*p+1]=U,h[d]=pt(P),h[d+1]=pt(U),h[d+cn]=s,h[d+Kn]=p,h[d+Si]=-1,h[d+ln]=1,l[p]=y.properties,y.id!==void 0&&(f||(f=new Array(c)),f[p]=y.id),d+=a}}this.ids=f;let m=d===h.length?h:h.subarray(0,d),g=d/a;this.trees[i+1]=this._createTree(m,g),n&&console.timeEnd(o);let v=null;for(let y=i;y>=r;y--){const b=performance.now(),_=v||new Int32Array(g*a);v=null;const x=this._cluster(m,g,y,_);x===g?(this.trees[y]=this.trees[y+1],v=_):(this.trees[y]=this._createTree(_,x),m=_,g=x),n&&console.log(`z${y}: ${this.trees[y].numItems} clusters in ${(performance.now()-b).toFixed(2)}ms`)}return n&&console.timeEnd("total time"),this}getClusters(e,n){let r=((e[0]+180)%360+360)%360-180;const i=Math.max(-90,Math.min(90,e[1]));let s=e[2]===180?180:((e[2]+180)%360+360)%360-180;const o=Math.max(-90,Math.min(90,e[3]));if(e[2]-e[0]>=360)r=-180,s=180;else if(r>s){const f=this.getClusters([r,i,180,o],n),h=this.getClusters([-180,i,s,o],n);return f.concat(h)}const a=this.trees[this._limitZoom(n)],c=a.range(pt(Ac(r)),pt(Tc(o)),pt(Ac(s)),pt(Tc(i))),l=a.data,u=[];for(const f of c)u.push(this._featureJSON(l,this.stride*f));return u}getChildren(e){const n=this._getOriginId(e),r=this._getOriginZoom(e),i="No cluster with the specified id.",s=this.trees[r];if(!s)throw new Error(i);const o=s.data;if(n>=s.numItems)throw new Error(i);const a=this.options.radius/(this.options.extent*Math.pow(2,r-1)),c=o[n*this.stride],l=o[n*this.stride+1],u=s.within(c,l,a*Xo),f=[];for(const h of u){const d=h*this.stride;o[d+Si]===e&&f.push(this._featureJSON(o,d))}if(f.length===0)throw new Error(i);return f}getLeaves(e,n,r){n=n||10,r=r||0;const i=[];return this._appendLeaves(i,e,n,r,0),i}getTile(e,n,r){return this._getTile(e,n,r,!1)}getTileRaw(e,n,r){return this._getTile(e,n,r,!0)}_getTile(e,n,r,i){const s=this.trees[this._limitZoom(e)],o=Math.pow(2,e),{extent:a,radius:c}=this.options,l=c/a,u=pt((r-l)/o),f=pt((r+1+l)/o),h={features:[]};return this._addTileFeatures(s.range(pt((n-l)/o),u,pt((n+1+l)/o),f),s.data,n,r,o,h,i),n===0&&this._addTileFeatures(s.range(pt(1-l/o),u,pt(1),f),s.data,o,r,o,h,i),n===o-1&&this._addTileFeatures(s.range(pt(0),u,pt(l/o),f),s.data,-1,r,o,h,i),h.features.length?h:null}getClusterExpansionZoom(e){let n=this._getOriginZoom(e)-1;for(;n<=this.options.maxZoom;){const r=this.getChildren(e);if(n++,r.length!==1)break;e=r[0].properties.cluster_id}return n}_appendLeaves(e,n,r,i,s){const o=this.getChildren(n);for(const a of o){const c=a.properties;if(c&&c.cluster?s+c.point_count<=i?s+=c.point_count:s=this._appendLeaves(e,c.cluster_id,r,i,s):s<i?s++:e.push(a),e.length===r)break}return s}_createTree(e,n){const r=new xf(n,this.options.nodeSize,Int32Array),i=this.stride;for(let s=0;s<n;s++)r.add(e[s*i],e[s*i+1]);return r.finish(),r.data=e,r}_addTileFeatures(e,n,r,i,s,o,a){for(const c of e){const l=c*this.stride,u=n[l+ln]>1;let f,h,d;if(u)f=ap(n,l,this.clusterProps),h=Js(n[l]),d=Js(n[l+1]);else{const b=n[l+Kn];f=this.props[b],h=this.coords[2*b],d=this.coords[2*b+1]}const p=Math.round(this.options.extent*(h*s-r)),m=Math.round(this.options.extent*(d*s-i)),g=a?{type:4,x:p,y:m,tags:f}:{type:1,geometry:[[p,m]],tags:f},v=n[l+Kn],y=u||this.options.generateId?v:this.ids?this.ids[v]:void 0;y!==void 0&&(g.id=y),o.features.push(g)}}_limitZoom(e){return Math.max(this.options.minZoom,Math.min(Math.floor(+e),this.options.maxZoom+1))}_cluster(e,n,r,i){const{radius:s,extent:o,reduce:a,minPoints:c,maxZoom:l}=this.options,u=s/(o*(1<<r))*Xo,f=l+1,h=this.trees[r+1],d=this.stride,p=n*d,m=new Uint32Array(n);let g=0;for(let v=0;v<p;v+=d){if(e[v+cn]<=r)continue;e[v+cn]=r;const y=e[v],b=e[v+1],_=h.withinInto(y,b,u,m),x=e[v+ln];let S=x;for(let I=0;I<_;I++){const L=m[I]*d;e[L+cn]>r&&(S+=e[L+ln])}if(S>x&&S>=c){let I=y*x,L=b*x,N,P=-1;const U=((v/d|0)<<5)+(r+1)+this.numPoints;for(let F=0;F<_;F++){const G=m[F]*d;if(e[G+cn]<=r)continue;e[G+cn]=r;const k=e[G+ln];I+=e[G]*k,L+=e[G+1]*k,e[G+Si]=U,a&&(N||(N=this._map(e,v,!0),P=this.clusterProps.length,this.clusterProps.push(N)),a(N,this._map(e,G)))}e[v+Si]=U,i[g]=I/S,i[g+1]=L/S,i[g+cn]=f,i[g+Kn]=U,i[g+Si]=-1,i[g+ln]=S,a&&(i[g+Bl]=P),g+=d}else{for(let I=0;I<d;I++)i[g+I]=e[v+I];if(g+=d,S>1)for(let I=0;I<_;I++){const L=m[I]*d;if(!(e[L+cn]<=r)){e[L+cn]=r;for(let N=0;N<d;N++)i[g+N]=e[L+N];g+=d}}}}return g/d}_getOriginId(e){return e-this.numPoints>>5}_getOriginZoom(e){return(e-this.numPoints)%32}_featureJSON(e,n){const r=e[n+Kn],i=e[n+ln]>1,s=i?r:this.ids?this.ids[r]:void 0,o=i?ap(e,n,this.clusterProps):this.props[r],a=i?[cp(Js(e[n])),lp(Js(e[n+1]))]:[cp(this.coords[2*r]),lp(this.coords[2*r+1])],c={type:"Feature",properties:o,geometry:{type:"Point",coordinates:a}};return s!==void 0&&(c.id=s),c}_map(e,n,r){if(e[n+ln]>1){const o=this.clusterProps[e[n+Bl]];return r?Object.assign({},o):o}const i=this.props[e[n+Kn]],s=this.options.map(i);return r&&s===i?Object.assign({},s):s}}function ap(t,e,n){const r=t[e+ln],i=r>=1e4?`${Math.round(r/1e3)}k`:r>=1e3?`${Math.round(r/100)/10}k`:r,s=t[e+Bl],o=s===-1?{}:Object.assign({},n[s]);return Object.assign(o,{cluster:!0,cluster_id:t[e+Kn],point_count:r,point_count_abbreviated:i})}function Ac(t){return t/360+.5}function Tc(t){const e=Math.sin(t*Math.PI/180),n=.5-.25*Math.log((1+e)/(1-e))/Math.PI;return n<0?0:n>1?1:n}function cp(t){return(t-.5)*360}function lp(t){const e=(180-t*360)*Math.PI/180;return 360*Math.atan(Math.exp(e))/Math.PI-90}const ZL=[-180,-85,180,85];class QL{constructor(e,n={}){this.features=[],this.positions=new Float32Array(0),this.sizes=new Float32Array(0),this.colors=new Float32Array(0),this.clusteredZoom=-1,this.modelResources=new Ze,this.device=null,this.model=null,this.id=$e(n,"cluster-layer"),this.data=e,this.visible=ze(n),this.pickable=on(n),this.onHover=n.onHover,this.onClick=n.onClick,this.maxZoom=n.maxZoom??16,this.radiusOption=n.getRadius??5,this.colorOption=n.getFillColor??"#3873d9",this.opacity=Qe(n);const r=Vn(e),i=[];for(let s=0;s<e.length;s++)i.push({type:"Feature",geometry:{type:"Point",coordinates:[r[s*2],r[s*2+1]]},properties:ps(e,s)??{}});this.index=new JL({radius:n.clusterRadiusPixels??40,maxZoom:this.maxZoom,minPoints:n.minPoints??2}),this.index.load(i),this.applyClusters(0)}build(e){this.modelResources.destroy(),this.device=e,this.model=this.createModel(e)}draw(e,n){const r=n,i=Math.max(0,Math.min(this.maxZoom,Math.floor(r.zoom)));i!==this.clusteredZoom&&this.applyClusters(i);const s=this.model;s&&(s.props.uniforms=ht(r),s.draw(e))}pick(e,n){return xa(this.positions,e,n,this.sizes)}getFeatureProperties(e){return this.features[e].properties}destroy(){this.modelResources.destroy(),this.model=null,this.device=null}applyClusters(e){this.clusteredZoom=e,this.features=this.index.getClusters(ZL,e).map(i=>{const o={...i.properties??{}},a=o.cluster,c=o.cluster_id,l=o.point_count;return delete o.cluster,delete o.cluster_id,delete o.point_count,delete o.point_count_abbreviated,{...i,properties:a?{...o,isCluster:!0,clusterId:c,pointCount:l}:{...o,isCluster:!1}}});const n=this.features.length;this.positions=new Float32Array(n*2);for(let i=0;i<n;i++){const[s,o]=this.features[i].geometry.coordinates;this.positions[i*2]=s,this.positions[i*2+1]=o}const r=a2(i=>this.features[i].properties,n,this.radiusOption);for(let i=0;i<r.length;i++)r[i]=r[i]*2;this.sizes=r,this.colors=pf(i=>this.features[i].properties,n,this.colorOption,this.opacity),this.modelResources.destroy(),this.model=null,this.device&&(this.model=this.createModel(this.device))}createModel(e){return this.positions.length===0?null:this.modelResources.add(new Ge(e,{id:this.id,vs:I0,fs:C0,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_size",stepMode:"vertex",format:"float32"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.modelResources.add(e.createBuffer({data:this.positions})),a_size:this.modelResources.add(e.createBuffer({data:this.sizes})),a_color:this.modelResources.add(e.createBuffer({data:this.colors}))},parameters:at}))}}class eR{constructor(e){this.pickable=!1,this.resources=new Ze,this.model=null,this.id=$e(e,"bitmap-layer"),this.visible=ze(e),this.url=e.image,this.opacity=Qe(e),this.coordinates=P0(e.bounds)}async build(e,n,r){this.resources.destroy();const i=bf(this.coordinates,r?.projection==="globe"?64:1),s=await _a(this.url,n);this.model=yf(e,this.resources,this.id,i,s)}draw(e,n){this.model&&vf(this.model,e,n,this.opacity)}pick(){return null}destroy(){this.resources.destroy(),this.model=null}}const tR=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]),nR=`#version 300 es
in vec2 a_pos;
in vec2 a_uv;
in vec4 a_uv_rect;
in vec3 a_layout;
in float a_size;
in vec4 a_color;
out vec2 v_uv;
out vec4 v_color;
${xt}
void main(void) {
  vec3 screen = projectToScreen(a_pos);
  vec2 size = vec2(a_layout.x, 1.0) * a_size * u_dpr;
  screen.xy += (a_uv - a_layout.yz) * size;
  gl_Position = screenToNdc(screen);
  v_uv = mix(a_uv_rect.xy, a_uv_rect.zw, a_uv);
  v_color = a_color;
}
`,rR=`#version 300 es
precision highp float;
in vec2 v_uv;
in vec4 v_color;
uniform sampler2D u_icon;
out vec4 fragColor;
void main(void) {
  vec4 c = texture(u_icon, v_uv);
  fragColor = vec4(c.rgb * v_color.rgb, c.a * v_color.a);
}
`;class iR{constructor(e,n){this.resources=new Ze,this.model=null,this.id=$e(n,"icon-layer"),this.data=e;const r=n.iconAtlas??n.iconUrl;if(!r)throw new Error("[l7] icon 图层需要 iconUrl 或 iconAtlas");if(n.iconAtlas&&(!n.iconMapping||Object.keys(n.iconMapping).length===0))throw new Error("[l7] iconAtlas 需要非空 iconMapping");this.atlas=r,this.iconMapping=n.iconMapping;const i=n.iconMapping?Object.keys(n.iconMapping)[0]:"__single__";if(this.iconNames=va(e,n.getIcon??i),this.iconNames.some(s=>typeof s!="string"||s.length===0))throw new Error("[l7] icon.getIcon 只能产生非空字符串");this.visible=ze(n),this.pickable=on(n),this.onHover=n.onHover,this.onClick=n.onClick,this.positions=Vn(e),this.sizes=Et(e,n.getSize??16),this.colors=kn(e,n.getColor??"#ffffff",Qe(n))}async build(e,n){if(this.positions.length===0)return;this.resources.destroy();const r=await _a(this.atlas,n),i=this.iconMapping??{__single__:{x:0,y:0,width:r.width,height:r.height}},s=H2(this.iconNames,i,r.width,r.height),o=this.resources.add(e.createTexture({id:`${this.id}-texture`,data:r,width:r.width,height:r.height,sampler:{magFilter:"linear",minFilter:"linear"}}));this.model=this.resources.add(new Ge(e,{id:this.id,vs:nR,fs:rR,topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_pos",stepMode:"instance",format:"float32x2"},{name:"a_uv",stepMode:"vertex",format:"float32x2"},{name:"a_uv_rect",stepMode:"instance",format:"float32x4"},{name:"a_layout",stepMode:"instance",format:"float32x3"},{name:"a_size",stepMode:"instance",format:"float32"},{name:"a_color",stepMode:"instance",format:"float32x4"}],vertexCount:6,instanceCount:this.data.length,attributes:{a_pos:this.resources.add(e.createBuffer({data:this.positions})),a_uv:this.resources.add(e.createBuffer({data:tR})),a_uv_rect:this.resources.add(e.createBuffer({data:s.uvRects})),a_layout:this.resources.add(e.createBuffer({data:s.layouts})),a_size:this.resources.add(e.createBuffer({data:this.sizes})),a_color:this.resources.add(e.createBuffer({data:this.colors}))},bindings:{u_icon:o},parameters:at}))}draw(e,n){const r=this.model;r&&(r.props.uniforms=ht(n),r.draw(e))}pick(e,n){return xa(this.positions,e,n,this.sizes)}destroy(){this.resources.destroy(),this.model=null}}const Fi=1e20,wf=new Float64Array(256);for(let t=0;t<256;t++){const e=.5-Math.pow(t/255,.45454545454545453);wf[t]=e*Math.abs(e)}wf[255]=-Fi;class sR{constructor({fontSize:e=24,buffer:n=3,radius:r=8,cutoff:i=.25,fontFamily:s="sans-serif",fontWeight:o="normal",fontStyle:a="normal",lang:c=null}={}){n=this.buffer=Math.round(n),this.radius=r,this.cutoff=i,this.lang=c;const l=this.size=Math.ceil(e)+n*4,u=this._createCanvas(l),f=this.ctx=u.getContext("2d",{willReadFrequently:!0});f.font=`${a} ${o} ${e}px ${s}`,f.textBaseline="alphabetic",f.textAlign="left",f.fillStyle="black",c&&(f.lang=c);const d=(this.maxGlyphDim=l-n)+2*n;this.gridOuter=new Float64Array(d*d),this.gridInner=new Float64Array(d*d),this.f=new Float64Array(d),this.z=new Float64Array(d+1),this.v=new Uint16Array(d)}_createCanvas(e){if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(e,e);const n=document.createElement("canvas");return n.width=n.height=e,n}draw(e){const{width:n,actualBoundingBoxAscent:r,actualBoundingBoxDescent:i,actualBoundingBoxLeft:s,actualBoundingBoxRight:o}=this.ctx.measureText(e),a=Math.ceil(r),c=Math.floor(-s),l=Math.max(0,Math.min(this.maxGlyphDim,Math.ceil(o)-c)),u=Math.max(0,Math.min(this.maxGlyphDim,a+Math.ceil(i))),f=l+2*this.buffer,h=u+2*this.buffer,d=f*h,p=new Uint8ClampedArray(d),m={data:p,width:f,height:h,glyphWidth:l,glyphHeight:u,glyphTop:a,glyphLeft:c,glyphAdvance:n};if(l===0||u===0)return m;const{ctx:g,buffer:v,gridInner:y,gridOuter:b}=this;g.clearRect(v,v,l,u),g.fillText(e,v-c,v+a);const _=g.getImageData(v,v,l,u);b.fill(Fi,0,d),y.fill(0,0,d);let x=3;for(let N=0;N<u;N++){let P=(N+v)*f+v;for(let U=0;U<l;U++,x+=4,P++){const F=_.data[x];if(F===0)continue;const G=wf[F];b[P]=Math.max(0,G),y[P]=Math.max(0,-G)}}up(b,0,0,f,h,f,this.f,this.v,this.z,v);const S=Math.min(v,1);up(y,v-S,v-S,l+2*S,u+2*S,f,this.f,this.v,this.z);const I=255/this.radius,L=255*(1-this.cutoff);for(let N=0;N<d;N++){const P=Math.sqrt(b[N])-Math.sqrt(y[N]);p[N]=L-I*P}return m}}function up(t,e,n,r,i,s,o,a,c,l=0){for(let u=e+l;u<e+r-l;u++)fp(t,n*s+u,s,i,o,a,c);for(let u=n;u<n+i;u++)fp(t,u*s+e,1,r,o,a,c)}function fp(t,e,n,r,i,s,o){s[0]=0,o[0]=-Fi,o[1]=Fi,i[0]=t[e];for(let a=1,c=0;a<r;a++){const l=i[a]=t[e+a*n],u=a*a;let f;do{const h=s[c];f=(l-i[h]+u-h*h)/(a-h)/2}while(f<=o[c]&&--c>-1);c++,s[c]=a,o[c]=f,o[c+1]=Fi}for(let a=0,c=0;a<r;a++){for(;o[c+1]<a;)c++;const l=s[c],u=a-l;t[e+a*n]=i[l]+u*u}}function oR(t,e){const n=[];let r=0,i=0,s=0;for(const o of t)r+o.width>e&&r>0&&(r=0,i+=s,s=0),n.push([r,i]),r+=o.width,s=Math.max(s,o.height);return{positions:n,atlasHeight:i+s}}function aR(t,e,n=512){const r=Math.ceil(e.fontSize/8),i=new sR({fontSize:e.fontSize,buffer:r,radius:8,cutoff:.25,fontFamily:e.fontFamily,fontWeight:e.fontWeight}),s=[...new Set(t)],o=s.map(h=>i.draw(h)),{positions:a,atlasHeight:c}=oR(o.map(h=>({width:h.width,height:h.height})),n),l=document.createElement("canvas");l.width=n,l.height=Math.max(1,c);const u=l.getContext("2d"),f=new Map;return s.forEach((h,d)=>{const p=o[d],[m,g]=a[d],v=u.createImageData(p.width,p.height);for(let y=0;y<p.data.length;y++){const b=p.data[y];v.data[y*4]=b,v.data[y*4+1]=b,v.data[y*4+2]=b,v.data[y*4+3]=255}u.putImageData(v,m,g),f.set(h,{x:m,y:g,width:p.width,height:p.height,glyphLeft:p.glyphLeft,glyphTop:p.glyphTop,glyphHeight:p.glyphHeight,advance:p.glyphAdvance})}),{cells:f,width:l.width,height:l.height,buffer:r,texture:l}}function cR(t,e){let n=0;for(const r of t)n+=e.get(r)?.advance??0;return n}function lR(t,e){let n=0,r=0;for(const i of t){const s=e.get(i);s&&(n=Math.max(n,s.glyphTop),r=Math.max(r,s.glyphHeight-s.glyphTop))}return(n-r)/2}const uR=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]),hp=24,fR=`#version 300 es
in vec2 a_pos;
in vec4 a_rect;   // 相对锚点 [x, y, w, h]（atlas 字号系）
in vec2 a_uv;     // 角点 0/1
in vec4 a_tlbr;   // 图集 UV
in float a_scale;
in vec4 a_color;
out vec2 v_uv;
out vec4 v_color;
${xt}
void main(void) {
  vec2 px = a_rect.xy + a_uv * a_rect.zw;
  vec3 screen = projectToScreen(a_pos);
  screen.xy += px * a_scale * u_dpr;
  gl_Position = screenToNdc(screen);
  v_uv = mix(a_tlbr.xy, a_tlbr.zw, a_uv);
  v_color = a_color;
}
`,hR=`#version 300 es
precision highp float;
in vec2 v_uv;
in vec4 v_color;
uniform sampler2D u_atlas;
uniform vec4 u_outline;
out vec4 fragColor;
void main(void) {
  float d = texture(u_atlas, v_uv).r;
  // tiny-sdf 编码中字形内值高，当前 cutoff 使边缘位于 0.75
  float fill = smoothstep(0.65, 0.85, d);
  // 描边环：边缘外一圈（≈2px @atlas 字号），u_outline.a = 0 时退化为纯字面
  float ring = smoothstep(0.45, 0.75, d);
  float hasOutline = step(0.001, u_outline.a);
  float alpha = mix(fill, max(fill, ring), hasOutline);
  vec4 col = mix(u_outline, v_color, fill);
  fragColor = vec4(col.rgb, col.a * alpha);
}
`;class dR{constructor(e,n){if(this.resources=new Ze,this.model=null,this.id=$e(n,"text-layer"),this.data=e,this.visible=ze(n),this.pickable=on(n),this.onHover=n.onHover,this.onClick=n.onClick,this.fontFamily=n.fontFamily??"sans-serif",this.fontWeight=n.fontWeight??"normal",this.texts=va(e,n.getText),this.texts.some(r=>typeof r!="string"))throw new Error("[l7] text.getText 只能产生字符串");this.positions=Vn(e),this.sizes=Et(e,n.getSize??14),this.colors=kn(e,n.getColor??"#333333",Qe(n)),this.outline=tn(n.outlineColor??"#00000000"),this.charSet=[...new Set(this.texts.join(""))]}async build(e){if(this.positions.length===0)return;this.resources.destroy();const n=aR(this.charSet,{fontSize:hp,fontFamily:this.fontFamily,fontWeight:this.fontWeight}),r=this.resources.add(e.createTexture({id:`${this.id}-atlas`,data:n.texture,width:n.width,height:n.height,sampler:{magFilter:"linear",minFilter:"linear"}})),i=[],s=[],o=[],a=[],c=[];for(let l=0;l<this.texts.length;l++){const u=this.texts[l];if(!u)continue;const f=this.sizes[l],[h,d,p,m]=[this.colors[l*4],this.colors[l*4+1],this.colors[l*4+2],this.colors[l*4+3]],g=cR(u,n.cells),v=lR(u,n.cells);let y=-g/2;for(const b of u){const _=n.cells.get(b),x=y+_.glyphLeft-n.buffer,S=v-_.glyphTop-n.buffer,I=_.x/n.width,L=_.y/n.height,N=(_.x+_.width)/n.width,P=(_.y+_.height)/n.height;i.push(this.positions[l*2],this.positions[l*2+1]),s.push(x,S,_.width,_.height),o.push(I,L,N,P),a.push(f/hp),c.push(h,d,p,m),y+=_.advance}}this.model=this.resources.add(new Ge(e,{id:this.id,vs:fR,fs:hR,topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_pos",stepMode:"instance",format:"float32x2"},{name:"a_rect",stepMode:"instance",format:"float32x4"},{name:"a_uv",stepMode:"vertex",format:"float32x2"},{name:"a_tlbr",stepMode:"instance",format:"float32x4"},{name:"a_scale",stepMode:"instance",format:"float32"},{name:"a_color",stepMode:"instance",format:"float32x4"}],vertexCount:6,instanceCount:a.length,attributes:{a_pos:this.resources.add(e.createBuffer({data:Float32Array.from(i)})),a_rect:this.resources.add(e.createBuffer({data:Float32Array.from(s)})),a_uv:this.resources.add(e.createBuffer({data:uR})),a_tlbr:this.resources.add(e.createBuffer({data:Float32Array.from(o)})),a_scale:this.resources.add(e.createBuffer({data:Float32Array.from(a)})),a_color:this.resources.add(e.createBuffer({data:Float32Array.from(c)}))},bindings:{u_atlas:r},parameters:at}))}draw(e,n){const r=this.model;r&&(r.props.uniforms={...ht(n),u_outline:this.outline},r.draw(e))}pick(e,n){return xa(this.positions,e,n,this.sizes)}destroy(){this.resources.destroy(),this.model=null}}const pR=`#version 300 es
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(pos, 0.0, 1.0);
}
`,mR=`#version 300 es
precision highp float;
uniform vec4 u_color;
out vec4 fragColor;
void main(void) {
  fragColor = u_color;
}
`,gR=`#version 300 es
in vec3 a_pos;
${xt}
void main(void) {
  gl_Position = projectPosition(a_pos.xy, 0.0);
}
`,bR=`#version 300 es
precision highp float;
out vec4 fragColor;
void main(void) {
  fragColor = vec4(0.0);
}
`;class yR{constructor(e,n={}){this.pickable=!1,this.resources=new Ze,this.veilModel=null,this.maskModel=null,this.id=$e(n,"mask-layer"),this.data=e,this.visible=ze(n);const r=v0(e);if(r.length===0||r[0].length===0)throw new Error("[l7] mask 图层需要至少一个 Polygon 要素");this.polygons=r[0],this.veil=tn(n.color??"#00000080");const i=Qe(n);if(this.veil[3]*=i,n.targetIds){if(n.targetIds.length===0||n.targetIds.some(s=>s.trim().length===0))throw new Error("[l7] mask.targetIds 需要至少一个非空图层 id");this.maskTargets=[...new Set(n.targetIds)],this.maskMode=n.clipMode??"inside"}}build(e,n,r){this.resources.destroy();const i=this.maskTargets?this.polygons:[[this.polygons[0][0]]],{positions:s}=T0([i],[0],!1,r?.projection==="globe");this.maskModel=this.resources.add(new Ge(e,{id:`${this.id}-stencil`,vs:gR,fs:bR,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x3"}],vertexCount:s.length/3,attributes:{a_pos:this.resources.add(e.createBuffer({data:s}))},parameters:{colorMask:0,depthWriteEnabled:!1,depthCompare:"always",stencilReadMask:255,stencilWriteMask:this.maskTargets?1:2,stencilCompare:"always",stencilPassOperation:this.maskTargets?"replace":"invert"}})),!this.maskTargets&&(this.veilModel=this.resources.add(new Ge(e,{id:this.id,vs:pR,fs:mR,topology:"triangle-list",vertexCount:3,parameters:at,uniforms:{u_color:this.veil}})))}draw(e,n){this.veilModel&&(this.drawMask(e,n),this.veilModel.draw(e),this.drawMask(e,n))}drawMask(e,n){this.maskModel&&(this.maskModel.props.uniforms=ht(n),this.maskModel.draw(e))}containsMaskPoint(e,n){return this.polygons.some(r=>E0(r,e,n))}pick(){return null}destroy(){this.resources.destroy(),this.veilModel=null,this.maskModel=null}}const Zs=85.05112878;function vR(t,e,n){const r=2**t,i=e/r*360-180,s=(e+1)/r*360-180,o=dp(n,t),a=dp(n+1,t);return[[i,o],[s,o],[s,a],[i,a]]}function V0(t,e=22,n=!1){if(t.projection)return[];const r=Math.max(0,Math.min(e,Math.floor(t.zoom))),i=2**r;let s=1/0,o=-1/0,a=1/0,c=-1/0;for(const[m,g]of[[0,0],[t.width,0],[0,t.height],[t.width,t.height]]){const[v,y]=t.unproject([m,g]);s=Math.min(s,v),o=Math.max(o,v),a=Math.min(a,Math.max(-Zs,Math.min(Zs,y))),c=Math.max(c,Math.max(-Zs,Math.min(Zs,y)))}const l=Math.max(0,Math.floor(pp(c,i))-1),u=Math.min(i-1,Math.floor(pp(a,i))+1),f=Math.floor((s+180)/360*i)-1,h=Math.floor((o+180)/360*i)+1,d=new Set;if(n)for(let m=f;m<=h;m++)d.add(m);else if(o-s>=360)for(let m=0;m<i;m++)d.add(m);else for(let m=f;m<=h;m++)d.add(j0(m,i));const p=[];for(const m of d)for(let g=l;g<=u;g++)p.push({z:r,x:m,y:g});return p}function dp(t,e){return Math.atan(Math.sinh(Math.PI*(1-2*t/2**e)))*180/Math.PI}function pp(t,e){const n=t*Math.PI/180;return(1-Math.asinh(Math.tan(n))/Math.PI)/2*e}function Vt(t){return`${t.z}/${t.x}/${t.y}`}function mp(t){return{...t,x:j0(t.x,2**t.z)}}function j0(t,e){return(t%e+e)%e}class _R{constructor(e){if(this.pickable=!1,this.cache=new Map,this.inflight=new Map,this.retryAt=new Map,this.retryTimers=new Map,this.models=new Map,this.visibleIds=new Set,this.device=null,this.lastKey="",this.destroyed=!1,this.id=$e(e,"raster-tile-layer"),this.visible=ze(e),this.templates=Array.isArray(e.data)?e.data:[e.data],this.templates.length===0||this.templates.some(n=>typeof n!="string"||n.trim().length===0||!["{z}","{x}","{y}"].every(r=>n.includes(r))))throw new Error("[l7] raster-tile.data 需要非空 XYZ URL 模板");if(this.minZoom=e.minZoom??0,this.maxZoom=e.maxZoom??20,this.maxZoom<this.minZoom)throw new Error("[l7] maxZoom 不能小于 minZoom");this.cacheSize=e.maxCacheSize??128,this.opacity=Qe(e)}build(e){this.destroyed=!1,this.device=e}draw(e,n){const r=this.device;if(!r)return;const i=n,s=i.zoom<this.minZoom?[]:V0(i,this.maxZoom,!0),o=s.map(mp);this.visibleIds=new Set(o.map(Vt));for(const c of o)this.ensureTile(c);const a=s.map((c,l)=>`${Vt(c)}:${this.cache.has(Vt(o[l]))?1:0}`).join("|");a!==this.lastKey&&(this.lastKey=a,this.syncModels(r,s));for(const{model:c}of this.models.values())vf(c,e,n,this.opacity)}pick(){return null}destroy(){this.destroyed=!0;for(const e of this.inflight.values())e.abort();this.inflight.clear();for(const e of this.retryTimers.values())clearTimeout(e);this.retryTimers.clear();for(const{resources:e}of this.models.values())e.destroy();this.models.clear(),this.cache.clear(),this.retryAt.clear(),this.visibleIds.clear(),this.lastKey="",this.needsRedraw=!1,this.device=null}ensureTile(e){const n=Vt(e);if(this.getCachedTile(n)||this.inflight.has(n))return;const r=this.retryAt.get(n)??0;if(Date.now()<r)return;const i=new AbortController;this.inflight.set(n,i);const s=this.templates[(e.x+e.y)%this.templates.length].replace("{z}",String(e.z)).replace("{x}",String(e.x)).replace("{y}",String(e.y));_a(s,i.signal).then(o=>{this.destroyed||(this.cache.delete(n),this.cache.set(n,o),this.retryAt.delete(n),this.evictCache(),this.needsRedraw=!0)}).catch(o=>{if(this.destroyed||o instanceof DOMException&&o.name==="AbortError")return;this.retryAt.set(n,Date.now()+5e3);const a=setTimeout(()=>{this.retryTimers.delete(n),this.destroyed||(this.needsRedraw=!0)},5e3);this.retryTimers.set(n,a),console.warn("[l7] 瓦片加载失败:",n,o)}).finally(()=>this.inflight.delete(n))}syncModels(e,n){const r=new Set;for(const i of n){const s=Vt(i),o=this.getCachedTile(Vt(mp(i)));o&&(r.add(s),this.models.has(s)||this.models.set(s,this.createModel(e,i,o,s)))}for(const[i,s]of this.models)r.has(i)||(s.resources.destroy(),this.models.delete(i));this.evictCache()}createModel(e,n,r,i){const s=new Ze;try{const o=bf(vR(n.z,n.x,n.y));return{model:yf(e,s,`${this.id}-${i}`,o,r,SL),resources:s}}catch(o){throw s.destroy(),o}}getCachedTile(e){const n=this.cache.get(e);if(n)return this.cache.delete(e),this.cache.set(e,n),n}evictCache(){for(;this.cache.size>this.cacheSize;){const e=[...this.cache.keys()].find(n=>!this.visibleIds.has(n));if(!e)return;this.cache.delete(e)}}}const G0=new ir(2,new Ce("xy",new ha)),$0=new gn(new Ce("coords",G0)),z0=new gn(new Ce("paths",$0)),xR=new gn(new Ce("rings",z0));function wR(t){switch(t){case"Point":return G0;case"LineString":return $0;case"MultiLineString":case"Polygon":return z0;case"MultiPolygon":return xR}}function Di(t){const e=t.features;if(e.length===0)throw new Error("[l7] FeatureCollection 不能为空");const n=e[0].geometry.type;for(const s of e)if(s.geometry.type!==n)throw new Error(`[l7] 一个集合一种几何类型：${n} 与 ${s.geometry.type} 混用`);const r=u0(e.map(s=>s.geometry.coordinates),wR(n)),i=YC({geometry:r,properties:e.map(s=>s.properties??{})});return{arrow:i,geometryColumn:"geometry",length:i.numRows}}const SR=async t=>{const e=typeof t=="string"?await(await fetch(t)).text():new TextDecoder().decode(t);return Di(JSON.parse(e))};function AR(t){return typeof t=="object"&&t!==null&&"arrow"in t&&"length"in t}async function mt(t){return AR(t)?t:typeof t=="string"||t instanceof Uint8Array?SR(t):Di(t)}class TR{constructor(e){this.cache=new Map,this.inflight=new Map,this.children=[],this.visibleIds=new Set,this.device=null,this.lastKey="",this.destroyed=!1,this.id=$e(e,"mvt-layer"),this.visible=ze(e),this.pickable=on(e),this.onHover=e.onHover,this.onClick=e.onClick,this.template=e.data,this.sourceLayers=e.sourceLayer?Array.isArray(e.sourceLayer)?e.sourceLayer:[e.sourceLayer]:void 0,this.minZoom=e.minZoom??0,this.maxZoom=e.maxZoom??20,this.maxCacheSize=e.maxCacheSize??64,this.options=e}build(e){this.device=e,this.destroyed=!1}draw(e,n){const r=this.device;if(!r)return;const i=n,s=i.zoom<this.minZoom?[]:V0(i,this.maxZoom);this.visibleIds=new Set(s.map(Vt));for(const[a,c]of this.inflight)this.visibleIds.has(a)||(c.abort(),this.inflight.delete(a));for(const a of s)this.ensureTile(a);const o=s.map(a=>`${Vt(a)}:${this.cache.has(Vt(a))?1:0}`).join("|");o!==this.lastKey&&(this.lastKey=o,this.syncChildren(r,s));for(const a of this.children)a.layer.draw(e,n)}pick(e,n){for(let r=this.children.length-1;r>=0;r--){const i=this.children[r],s=i.layer.pick(e,n);if(s!==null)return i.offset+s}return null}getFeatureProperties(e){for(const n of this.children)if(e>=n.offset&&e<n.offset+n.data.length)return ps(n.data,e-n.offset);return null}destroy(){this.destroyed=!0;for(const e of this.inflight.values())e.abort();this.inflight.clear(),this.destroyChildren(),this.cache.clear(),this.visibleIds.clear(),this.device=null,this.needsRedraw=!1}ensureTile(e){const n=Vt(e);if(this.cache.has(n)||this.inflight.has(n))return;const r=new AbortController;this.inflight.set(n,r);const i=this.template.replace("{z}",String(e.z)).replace("{x}",String(e.x)).replace("{y}",String(e.y));fetch(i,{signal:r.signal}).then(s=>{if(!s.ok)throw new Error(`${s.status} ${s.statusText}`);return s.arrayBuffer()}).then(s=>{this.destroyed||(this.cache.delete(n),this.cache.set(n,mL(new Uint8Array(s),e,this.sourceLayers)),this.evictCache(),this.needsRedraw=!0)}).catch(s=>{this.destroyed||s instanceof DOMException&&s.name==="AbortError"||console.warn("[l7] MVT 瓦片加载失败:",n,s)}).finally(()=>this.inflight.delete(n))}syncChildren(e,n){const r={points:[],lines:[],polygons:[]};for(const s of n){const o=this.getCachedTile(Vt(s));o&&(r.points.push(...o.points),r.lines.push(...o.lines),r.polygons.push(...o.polygons))}this.destroyChildren();let i=0;i=this.addPolygonChild(e,r.polygons,i),i=this.addLineChild(e,r.lines,i),this.addPointChild(e,r.points,i),this.evictCache()}addPolygonChild(e,n,r){if(n.length===0)return r;const i=Di({features:n}),s=new D0(i,{id:`${this.id}-polygons`,pickable:this.pickable,getFillColor:this.options.getFillColor??"#6f8faf"});return s.build(e),this.children.push({layer:s,data:i,offset:r}),r+i.length}addLineChild(e,n,r){if(n.length===0)return r;const i=Di({features:n}),s=new _f(i,{id:`${this.id}-lines`,pickable:this.pickable,getWidth:this.options.getLineWidth??1,getColor:this.options.getLineColor??"#667788"});return s.build(e),this.children.push({layer:s,data:i,offset:r}),r+i.length}addPointChild(e,n,r){if(n.length===0)return;const i=Di({features:n}),s=new O0(i,{id:`${this.id}-points`,pickable:this.pickable,getRadius:this.options.getPointRadius??3,getFillColor:this.options.getPointColor??"#3873d9"});s.build(e),this.children.push({layer:s,data:i,offset:r})}destroyChildren(){for(const e of this.children)e.layer.destroy();this.children.length=0}getCachedTile(e){const n=this.cache.get(e);if(n)return this.cache.delete(e),this.cache.set(e,n),n}evictCache(){for(;this.cache.size>this.maxCacheSize;){const e=[...this.cache.keys()].find(n=>!this.visibleIds.has(n));if(!e)return;this.cache.delete(e)}}}class MR{constructor(e){this.pickable=!1,this.resources=new Ze,this.model=null,this.image=null,this.raster=null,this.id=$e(e,"cog-layer"),this.visible=ze(e),this.input=e.data,this.maxSize=e.maxSize??2048,this.bounds=e.bounds,this.opacity=Qe(e),this.analysis=e.analysis??(typeof this.input!="string"&&"bands"in this.input?{operation:"band",bands:[0]}:void 0)}async build(e,n,r){this.destroy();const{analysis:i,input:s}=this;let o=null,a;if(i){if(typeof s=="string")o=await Y2(s,this.maxSize,i.bands,n);else if("bands"in s){const l=i.bands.map(u=>s.bands[u]);if(l.some(u=>!u))throw new Error("[l7] 栅格分析波段索引超出范围");o={...s,bands:l}}else throw new Error("[l7] 栅格分析需要 COG URL 或原始波段数据");a=Z2(o,i)}else a=typeof s=="string"?await X2(s,this.maxSize,n):s;n?.throwIfAborted(),this.bounds&&(a={...a,bounds:this.bounds});const c=bf(P0(a.bounds),r?.projection==="globe"?64:1);this.model=yf(e,this.resources,this.id,c,a),this.image=a,this.raster=o}draw(e,n){this.model&&vf(this.model,e,n,this.opacity)}pick(){return null}queryPixel([e,n]){if(!this.image)return null;const{bounds:[r,i,s,o],width:a,height:c,pixels:l}=this.image,u=e>=r&&e<=s?e:e-360*Math.round((e-(r+s)/2)/360);if(!(u>=r&&u<=s&&n>=i&&n<=o))return null;const f=Math.min(a-1,Math.floor(a*(u-r)/(s-r))),h=Math.min(c-1,Math.floor(c*(o-n)/(o-i))),d=h*a+f,p=d*4,m=[l[p],l[p+1],l[p+2],l[p+3]];if(!this.raster||!this.analysis)return{column:f,row:h,rgba:m};const g=this.raster.bands.map(y=>y[d]),v=L0(this.analysis.operation,g[0],g[1],this.raster.noData);return{column:f,row:h,rgba:m,bands:g,value:v}}destroy(){this.resources.destroy(),this.model=null,this.image=null,this.raster=null}}const ER=new Float32Array([0,-1,1,-1,0,1,1,-1,1,1,0,1]),IR=`#version 300 es
in vec2 a_previous;
in vec2 a_start;
in vec2 a_end;
in vec2 a_next;
in vec2 a_corner;
in vec4 a_color;
in float a_width;
in float a_start_time;
in float a_end_time;
in float a_start_cap;
in float a_end_cap;
out vec4 v_color;
out vec2 v_screen_position;
flat out vec2 v_segment_start;
flat out vec2 v_segment_direction;
flat out float v_segment_length;
flat out float v_segment_radius;
flat out float v_segment_start_time;
flat out float v_segment_end_time;
flat out float v_start_cap;
flat out float v_end_cap;
${xt}

vec2 joinOffset(vec2 incoming, vec2 outgoing, float side, float radius) {
  vec2 incomingNormal = vec2(incoming.y, -incoming.x);
  vec2 outgoingNormal = vec2(outgoing.y, -outgoing.x);
  vec2 sum = incomingNormal + outgoingNormal;
  vec2 miter = length(sum) > 1e-6 ? normalize(sum) : outgoingNormal;
  float scale = radius / max(abs(dot(miter, outgoingNormal)), 0.25);
  return miter * side * scale;
}

void main(void) {
  vec3 startScreen = projectToScreen(a_start);
  vec3 endScreen = projectToScreen(a_end);
  vec2 s = startScreen.xy;
  vec2 e = endScreen.xy;
  vec2 previous = projectToScreen(a_previous).xy;
  vec2 next = projectToScreen(a_next).xy;
  vec2 dir = e - s;
  float lengthPx = length(dir);
  vec2 unitDir = dir / max(lengthPx, 1e-6);
  vec2 incomingVector = s - previous;
  vec2 outgoingVector = next - e;
  vec2 incoming = a_start_cap > 0.5
    ? unitDir
    : normalize(incomingVector);
  vec2 outgoing = a_end_cap > 0.5
    ? unitDir
    : normalize(outgoingVector);
  float radius = a_width * 0.5 * u_dpr;
  float startCap = a_start_cap;
  float endCap = a_end_cap;
  float start = -radius * startCap;
  float end = lengthPx + radius * endCap;
  float along = mix(start, end, a_corner.x);
  vec2 startOffset = joinOffset(incoming, unitDir, a_corner.y, radius);
  vec2 endOffset = joinOffset(unitDir, outgoing, a_corner.y, radius);
  vec2 pos = s + unitDir * along + mix(startOffset, endOffset, a_corner.x);
  gl_Position = screenToNdc(vec3(pos, mix(startScreen.z, endScreen.z, a_corner.x)));
  v_color = a_color;
  v_screen_position = pos;
  v_segment_start = s;
  v_segment_direction = unitDir;
  v_segment_length = lengthPx;
  v_segment_radius = radius;
  v_segment_start_time = a_start_time;
  v_segment_end_time = a_end_time;
  v_start_cap = startCap;
  v_end_cap = endCap;
}
`,CR=`#version 300 es
precision highp float;
in vec4 v_color;
in vec2 v_screen_position;
flat in vec2 v_segment_start;
flat in vec2 v_segment_direction;
flat in float v_segment_length;
flat in float v_segment_radius;
flat in float v_segment_start_time;
flat in float v_segment_end_time;
flat in float v_start_cap;
flat in float v_end_cap;
uniform float u_current_time;
uniform float u_loop_length;
uniform float u_trail_length;
out vec4 fragColor;
const float MIN_TRAIL_ALPHA = 0.15;
void main(void) {
  vec2 relative = v_screen_position - v_segment_start;
  float along = dot(relative, v_segment_direction);
  float across = dot(relative, vec2(v_segment_direction.y, -v_segment_direction.x));
  if (v_start_cap > 0.5 && along < 0.0 &&
      along * along + across * across > v_segment_radius * v_segment_radius) discard;
  float endDistance = along - v_segment_length;
  if (v_end_cap > 0.5 && endDistance > 0.0 &&
      endDistance * endDistance + across * across > v_segment_radius * v_segment_radius) discard;
  float progress = clamp(along / max(v_segment_length, 1e-6), 0.0, 1.0);
  float time = mix(v_segment_start_time, v_segment_end_time, progress);
  float segmentDuration = max(v_segment_end_time - v_segment_start_time, 1e-6);
  float headProgress = (u_current_time - v_segment_start_time) / segmentDuration;
  if (headProgress >= 0.0 && headProgress <= 1.0) {
    float headDistance = along - headProgress * v_segment_length;
    if (headDistance > 0.0) {
      if (headDistance * headDistance + across * across >
          v_segment_radius * v_segment_radius) discard;
      fragColor = v_color;
      return;
    }
  }
  float startAge = mod(
    u_current_time - v_segment_start_time + u_loop_length,
    u_loop_length
  );
  float tailProgress = (startAge - u_trail_length) / segmentDuration;
  if (tailProgress >= 0.0 && tailProgress < 1.0) {
    float capAlong = along - tailProgress * v_segment_length;
    if (capAlong < v_segment_radius) {
      if (capAlong < 0.0 && capAlong * capAlong + across * across >
          v_segment_radius * v_segment_radius) discard;
      fragColor = vec4(v_color.rgb, v_color.a * MIN_TRAIL_ALPHA);
      return;
    }
  }
  float age = mod(u_current_time - time + u_loop_length, u_loop_length);
  if (age > u_trail_length) discard;
  float fade = mix(MIN_TRAIL_ALPHA, 1.0, 1.0 - age / u_trail_length);
  fragColor = vec4(v_color.rgb, v_color.a * fade);
}
`;class LR{constructor(e,n={}){this.startedAt=performance.now(),this.resources=new Ze,this.model=null,this.id=$e(n,"trips-layer"),this.data=e,this.visible=ze(n),this.pickable=on(n),this.onHover=n.onHover,this.onClick=n.onClick,this.paths=y0(e),this.widths=Et(e,n.getWidth??2);const r=kn(e,n.getColor??"#47a3ff",Qe(n)),i=va(e,n.getTimestamps??{field:"timestamps",fallback:[]}).map(tL);let s=0,o=1/0,a=-1/0;for(let l=0;l<this.paths.length;l++){if(this.paths[l].length!==1)throw new Error("[l7] TripsLayer v1 仅支持 LineString");const u=this.paths[l][0],f=i[l];if(f.length!==u.length)throw new Error("[l7] trips 时间数组长度必须与路径点数一致");s+=Math.max(0,u.length-1);for(const h of f)o=Math.min(o,h),a=Math.max(a,h)}this.minTime=o,this.loopLength=Math.max(a-o,1e-6),this.trailLength=n.trailLength??this.loopLength*.2,this.speed=n.speed??1,this.manualTime=n.currentTime,this.needsRedraw=n.currentTime===void 0,this.previous=new Float32Array(s*2),this.starts=new Float32Array(s*2),this.ends=new Float32Array(s*2),this.next=new Float32Array(s*2),this.colors=new Float32Array(s*4),this.segmentWidths=new Float32Array(s),this.startTimes=new Float32Array(s),this.endTimes=new Float32Array(s),this.startCaps=new Float32Array(s),this.endCaps=new Float32Array(s);let c=0;for(let l=0;l<this.paths.length;l++){const u=this.paths[l][0],f=i[l];for(let h=0;h<u.length-1;h++)this.previous.set(u[Math.max(0,h-1)],c*2),this.starts.set(u[h],c*2),this.ends.set(u[h+1],c*2),this.next.set(u[Math.min(u.length-1,h+2)],c*2),this.colors.set(r.subarray(l*4,l*4+4),c*4),this.segmentWidths[c]=this.widths[l],this.startTimes[c]=f[h],this.endTimes[c]=f[h+1],this.startCaps[c]=h===0?1:0,this.endCaps[c]=h===u.length-2?1:0,c++}}setTime(e){this.manualTime=e,this.needsRedraw=!0}build(e){this.resources.destroy(),this.model=null,this.starts.length!==0&&(this.model=this.resources.add(new Ge(e,{id:this.id,vs:IR,fs:CR,topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_previous",stepMode:"instance",format:"float32x2"},{name:"a_start",stepMode:"instance",format:"float32x2"},{name:"a_end",stepMode:"instance",format:"float32x2"},{name:"a_next",stepMode:"instance",format:"float32x2"},{name:"a_corner",stepMode:"vertex",format:"float32x2"},{name:"a_color",stepMode:"instance",format:"float32x4"},{name:"a_width",stepMode:"instance",format:"float32"},{name:"a_start_time",stepMode:"instance",format:"float32"},{name:"a_end_time",stepMode:"instance",format:"float32"},{name:"a_start_cap",stepMode:"instance",format:"float32"},{name:"a_end_cap",stepMode:"instance",format:"float32"}],vertexCount:6,instanceCount:this.starts.length/2,attributes:{a_previous:this.resources.add(e.createBuffer({data:this.previous})),a_start:this.resources.add(e.createBuffer({data:this.starts})),a_end:this.resources.add(e.createBuffer({data:this.ends})),a_next:this.resources.add(e.createBuffer({data:this.next})),a_corner:this.resources.add(e.createBuffer({data:ER})),a_color:this.resources.add(e.createBuffer({data:this.colors})),a_width:this.resources.add(e.createBuffer({data:this.segmentWidths})),a_start_time:this.resources.add(e.createBuffer({data:this.startTimes})),a_end_time:this.resources.add(e.createBuffer({data:this.endTimes})),a_start_cap:this.resources.add(e.createBuffer({data:this.startCaps})),a_end_cap:this.resources.add(e.createBuffer({data:this.endCaps}))},parameters:at})))}draw(e,n){if(!this.model)return;const r=(performance.now()-this.startedAt)/1e3*this.speed,i=this.manualTime??this.minTime+r%this.loopLength,s={...ht(n),u_current_time:i,u_loop_length:this.loopLength,u_trail_length:Math.max(this.trailLength,1e-6)};this.model.props.uniforms=s,this.model.draw(e),this.needsRedraw=this.manualTime===void 0}pick(e,n){for(let r=0;r<this.paths.length;r++){const i=((this.widths[r]/2+2)*n.dpr)**2,s=this.paths[r][0];if(F0(s,e,i,n))return r}return null}destroy(){this.resources.destroy(),this.model=null,this.needsRedraw=!1}}const RR=`#version 300 es
in vec2 a_pos;
in float a_elevation;
in float a_radius;
in vec4 a_color;
in vec3 a_corner;
in float a_shade;
out vec4 v_color;
${xt}
void main(void) {
  gl_Position = projectOffset(a_pos, vec3(a_corner.xy * a_radius, a_corner.z * a_elevation));
  v_color = vec4(a_color.rgb * a_shade, a_color.a);
}
`,NR=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`;class PR{constructor(e,n={}){this.resources=new Ze,this.model=null,this.id=$e(n,"column-layer"),this.data=e,this.visible=ze(n),this.pickable=on(n),this.onHover=n.onHover,this.onClick=n.onClick,this.positions=Vn(e),this.elevations=Et(e,n.getElevation??100),this.radii=Et(e,n.getRadius??50),this.colors=kn(e,n.getFillColor??"#1890ff",Qe(n))}build(e){this.resources.destroy();const n=Q2();this.model=this.resources.add(new Ge(e,{id:this.id,vs:RR,fs:NR,topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_pos",stepMode:"instance",format:"float32x2"},{name:"a_elevation",stepMode:"instance",format:"float32"},{name:"a_radius",stepMode:"instance",format:"float32"},{name:"a_color",stepMode:"instance",format:"float32x4"},{name:"a_corner",stepMode:"vertex",format:"float32x3"},{name:"a_shade",stepMode:"vertex",format:"float32"}],vertexCount:n.shades.length,instanceCount:this.data.length,attributes:{a_pos:this.resources.add(e.createBuffer({data:this.positions})),a_elevation:this.resources.add(e.createBuffer({data:this.elevations})),a_radius:this.resources.add(e.createBuffer({data:this.radii})),a_color:this.resources.add(e.createBuffer({data:this.colors})),a_corner:this.resources.add(e.createBuffer({data:n.corners})),a_shade:this.resources.add(e.createBuffer({data:n.shades}))},parameters:{...at,depthWriteEnabled:!0,depthCompare:"less-equal"}}))}draw(e,n){this.model&&(this.model.props.uniforms=ht(n),this.model.draw(e))}pick(e,n){for(let r=this.data.length-1;r>=0;r--){const i=this.positions[r*2],s=this.positions[r*2+1];if((n.projectDepth?.([i,s])??0)>1)continue;const o=n.project([i,s]),a=n.projection==="simple"?this.radii[r]:this.radii[r]/(111320*Math.max(Math.cos(s*Math.PI/180),.01)),c=n.project([i+a,s]),l=Math.max(3,Math.hypot(c[0]-o[0],c[1]-o[1]));if(Math.hypot(e[0]-o[0],e[1]-o[1])<=l)return r}return null}destroy(){this.resources.destroy(),this.model=null}}const BR=`#version 300 es
in vec3 a_pos;
in vec2 a_uv;
uniform float u_elevation_scale;
out vec3 v_world;
out vec2 v_uv;
${xt}
void main(void) {
  v_world = worldPosition(a_pos.xy, a_pos.z * u_elevation_scale);
  gl_Position = u_view_projection * vec4(v_world, 1.0);
  v_uv = a_uv;
}
`,OR=`#version 300 es
precision highp float;
in vec3 v_world;
in vec2 v_uv;
uniform vec4 u_color;
uniform sampler2D u_image;
uniform float u_has_image;
out vec4 fragColor;
void main(void) {
  vec3 normal = normalize(cross(dFdx(v_world), dFdy(v_world)));
  float light = 0.55 + 0.45 * abs(dot(normal, normalize(vec3(-0.4, 0.6, 1.0))));
  vec4 imageColor = texture(u_image, v_uv);
  vec4 base = mix(u_color, vec4(imageColor.rgb, imageColor.a * u_color.a), u_has_image);
  fragColor = vec4(base.rgb * light, base.a);
}
`;class FR{constructor(e){this.pickable=!1,this.resources=new Ze,this.model=null,this.id=$e(e,"terrain-layer"),this.visible=ze(e),this.input=e.data,this.elevationScale=e.elevationScale??1,this.maxSize=e.maxSize??128,this.image=e.image;const n=tn(e.color??"#6c9f5d");this.color=[n[0],n[1],n[2],n[3]*Qe(e)]}async build(e,n){this.resources.destroy();const r=typeof this.input=="string"?await J2(this.input,this.maxSize,n):this.input,i=eL(r),s=typeof this.image=="string"?await _a(this.image,n):this.image,o=s&&"pixels"in s,a=this.resources.add(e.createTexture({id:`${this.id}-image`,data:o?Uint8Array.from(s.pixels):s??new Uint8Array([255,255,255,255]),width:s?.width??1,height:s?.height??1,sampler:{magFilter:"linear",minFilter:"linear"}}));this.model=this.resources.add(new Ge(e,{id:this.id,vs:BR,fs:OR,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x3"},{name:"a_uv",stepMode:"vertex",format:"float32x2"}],vertexCount:i.positions.length/3,attributes:{a_pos:this.resources.add(e.createBuffer({data:i.positions})),a_uv:this.resources.add(e.createBuffer({data:i.uvs}))},bindings:{u_image:a},parameters:{...at,depthWriteEnabled:!0,depthCompare:"less-equal"}}))}draw(e,n){this.model&&(this.model.props.uniforms={...ht(n),u_elevation_scale:this.elevationScale,u_color:this.color,u_has_image:this.image?1:0},this.model.draw(e))}pick(){return null}destroy(){this.resources.destroy(),this.model=null}}async function H0(t,e,n,r){return r._parse(t,e,n,r)}function yn(t,e){if(!t)throw new Error(e||"loader assertion failed.")}const en={self:typeof self<"u"&&self,window:typeof window<"u"&&window,global:typeof global<"u"&&global,document:typeof document<"u"&&document},_V=en.self||en.window||en.global||{},xV=en.window||en.self||en.global||{},wV=en.global||en.self||en.window||{},SV=en.document||{},ms=!!(typeof process!="object"||String(process)!=="[object process]"||process.browser),AV=typeof importScripts=="function",gp=typeof process<"u"&&process.version&&/v([0-9]*)/.exec(process.version);gp&&parseFloat(gp[1]);const Mc=globalThis,bp=globalThis.process||{};function DR(t){if(typeof window<"u"&&window.process?.type==="renderer"||typeof process<"u"&&process.versions?.electron)return!0;const n=typeof navigator<"u"&&navigator.userAgent;return!!(n&&n.indexOf("Electron")>=0)}function Sf(){return!(typeof process=="object"&&String(process)==="[object process]"&&!process?.browser)||DR()}const W0="4.1.2";function Af(t,e){if(!t)throw new Error("Assertion failed")}function K0(t){if(!t)return 0;let e;switch(typeof t){case"number":e=t;break;case"object":e=t.logLevel||t.priority||0;break;default:return 0}return Af(Number.isFinite(e)&&e>=0),e}function UR(t){const{logLevel:e,message:n}=t;t.logLevel=K0(e);const r=t.args?Array.from(t.args):[];for(;r.length&&r.shift()!==n;);switch(typeof e){case"string":case"function":n!==void 0&&r.unshift(n),t.message=e;break;case"object":Object.assign(t,e);break}typeof t.message=="function"&&(t.message=t.message());const i=typeof t.message;return Af(i==="string"||i==="object"),Object.assign(t,{args:r},t.opts)}const Ir=()=>{};class kR{constructor({level:e=0}={}){this.userData={},this._onceCache=new Set,this._level=e}set level(e){this.setLevel(e)}get level(){return this.getLevel()}setLevel(e){return this._level=e,this}getLevel(){return this._level}warn(e,...n){return this._log("warn",0,e,n,{once:!0})}error(e,...n){return this._log("error",0,e,n)}log(e,n,...r){return this._log("log",e,n,r)}info(e,n,...r){return this._log("info",e,n,r)}once(e,n,...r){return this._log("once",e,n,r,{once:!0})}_log(e,n,r,i,s={}){const o=UR({logLevel:n,message:r,args:this._buildArgs(n,r,i),opts:s});return this._createLogFunction(e,o,s)}_buildArgs(e,n,r){return[e,n,...r]}_createLogFunction(e,n,r){if(!this._shouldLog(n.logLevel))return Ir;const i=this._getOnceTag(r.tag??n.tag??n.message);if((r.once||n.once)&&i!==void 0){if(this._onceCache.has(i))return Ir;this._onceCache.add(i)}return this._emit(e,n)}_shouldLog(e){return this.getLevel()>=K0(e)}_getOnceTag(e){if(e!==void 0)try{return typeof e=="string"?e:String(e)}catch{return}}}function VR(t){try{const e=window[t],n="__storage_test__";return e.setItem(n,n),e.removeItem(n),e}catch{return null}}class jR{constructor(e,n,r="sessionStorage"){this.storage=VR(r),this.id=e,this.config=n,this._loadConfiguration()}getConfiguration(){return this.config}setConfiguration(e){if(Object.assign(this.config,e),this.storage){const n=JSON.stringify(this.config);this.storage.setItem(this.id,n)}}_loadConfiguration(){let e={};if(this.storage){const n=this.storage.getItem(this.id);e=n?JSON.parse(n):{}}return Object.assign(this.config,e),this}}function GR(t){let e;return t<10?e=`${t.toFixed(2)}ms`:t<100?e=`${t.toFixed(1)}ms`:t<1e3?e=`${t.toFixed(0)}ms`:e=`${(t/1e3).toFixed(2)}s`,e}function $R(t,e=8){const n=Math.max(e-t.length,0);return`${" ".repeat(n)}${t}`}var Yo;(function(t){t[t.BLACK=30]="BLACK",t[t.RED=31]="RED",t[t.GREEN=32]="GREEN",t[t.YELLOW=33]="YELLOW",t[t.BLUE=34]="BLUE",t[t.MAGENTA=35]="MAGENTA",t[t.CYAN=36]="CYAN",t[t.WHITE=37]="WHITE",t[t.BRIGHT_BLACK=90]="BRIGHT_BLACK",t[t.BRIGHT_RED=91]="BRIGHT_RED",t[t.BRIGHT_GREEN=92]="BRIGHT_GREEN",t[t.BRIGHT_YELLOW=93]="BRIGHT_YELLOW",t[t.BRIGHT_BLUE=94]="BRIGHT_BLUE",t[t.BRIGHT_MAGENTA=95]="BRIGHT_MAGENTA",t[t.BRIGHT_CYAN=96]="BRIGHT_CYAN",t[t.BRIGHT_WHITE=97]="BRIGHT_WHITE"})(Yo||(Yo={}));const zR=10;function yp(t){return typeof t!="string"?t:(t=t.toUpperCase(),Yo[t]||Yo.WHITE)}function HR(t,e,n){return!Sf&&typeof t=="string"&&(e&&(t=`\x1B[${yp(e)}m${t}\x1B[39m`),n&&(t=`\x1B[${yp(n)+zR}m${t}\x1B[49m`)),t}function WR(t,e=["constructor"]){const n=Object.getPrototypeOf(t),r=Object.getOwnPropertyNames(n),i=t;for(const s of r){const o=i[s];typeof o=="function"&&(e.find(a=>s===a)||(i[s]=o.bind(t)))}}class q0{getHighResolutionTimer(){let e;if(Sf()&&Mc.performance)e=Mc?.performance?.now?.();else if("hrtime"in bp){const n=bp?.hrtime?.();e=n[0]*1e3+n[1]/1e6}else e=Date.now();return e}getMemoryUsageMB(){const n=Mc?.performance?.memory?.usedJSHeapSize;return n==null?null:Math.trunc(n/1024/1024)}}const qn=new q0;globalThis.Probe=q0;globalThis.probe=qn;const gr={debug:Sf()&&console.debug||console.log,log:console.log,info:console.info,warn:console.warn,error:console.error},Ec={enabled:!0,level:0};class Tf extends kR{constructor({id:e}={id:""}){super({level:0}),this.VERSION=W0,this._startTs=qn.getHighResolutionTimer(),this._deltaTs=qn.getHighResolutionTimer(),this.userData={},this.LOG_THROTTLE_TIMEOUT=0,this.id=e,this.userData={},this._storage=new jR(`__probe-${this.id}__`,{[this.id]:Ec}),this.timeStamp(`${this.id} started`),WR(this),Object.seal(this)}isEnabled(){return this._getConfiguration().enabled}getLevel(){return this._getConfiguration().level}getTotal(){return Number((qn.getHighResolutionTimer()-this._startTs).toPrecision(10))}getDelta(){return Number((qn.getHighResolutionTimer()-this._deltaTs).toPrecision(10))}set priority(e){this.level=e}get priority(){return this.level}getPriority(){return this.level}enable(e=!0){return this._updateConfiguration({enabled:e}),this}setLevel(e){return this._updateConfiguration({level:e}),this}get(e){return this._getConfiguration()[e]}set(e,n){this._updateConfiguration({[e]:n})}settings(){console.table?console.table(this._storage.config):console.log(this._storage.config)}assert(e,n){if(!e)throw new Error(n||"Assertion failed")}warn(e,...n){return this._log("warn",0,e,n,{method:gr.warn,once:!0})}error(e,...n){return this._log("error",0,e,n,{method:gr.error})}deprecated(e,n){return this.warn(`\`${e}\` is deprecated and will be removed in a later version. Use \`${n}\` instead`)}removed(e,n){return this.error(`\`${e}\` has been removed. Use \`${n}\` instead`)}probe(e,n,...r){const i=qn.getMemoryUsageMB();if(i!==null){const s=`${i}MB `;typeof n=="function"?n=()=>`${s}${n()}`:typeof n=="string"&&(n=`${s}${n}`)}return this._log("log",e,n,r,{method:gr.log,time:!0,once:!0})}log(e,n,...r){return this._log("log",e,n,r,{method:gr.debug})}info(e,n,...r){return this._log("info",e,n,r,{method:console.info})}once(e,n,...r){return this._log("once",e,n,r,{method:gr.debug||gr.info,once:!0})}table(e,n,r){return n?this._log("table",e,n,r&&[r]||[],{method:console.table||Ir,tag:qR(n)}):Ir}time(e,n){return this._log("time",e,n,[],{method:console.time?console.time:console.info})}timeEnd(e,n){return this._log("time",e,n,[],{method:console.timeEnd?console.timeEnd:console.info})}timeStamp(e,n){return this._log("time",e,n,[],{method:console.timeStamp||Ir})}group(e,n,r={collapsed:!1}){const i=(r.collapsed?console.groupCollapsed:console.group)||console.info;return this._log("group",e,n,[],{method:i})}groupCollapsed(e,n,r={}){return this.group(e,n,Object.assign({},r,{collapsed:!0}))}groupEnd(e){return this._log("groupEnd",e,"",[],{method:console.groupEnd||Ir})}withGroup(e,n,r){this.group(e,n)();try{r()}finally{this.groupEnd(e)()}}trace(){console.trace&&console.trace()}_shouldLog(e){return this.isEnabled()&&super._shouldLog(e)}_emit(e,n){const r=n.method;Af(r),n.total=this.getTotal(),n.delta=this.getDelta(),this._deltaTs=qn.getHighResolutionTimer();const i=KR(this.id,n.message,n);return r.bind(console,i,...n.args)}_getConfiguration(){return this._storage.config[this.id]||this._updateConfiguration(Ec),this._storage.config[this.id]}_updateConfiguration(e){const n=this._storage.config[this.id]||{...Ec};this._storage.setConfiguration({[this.id]:{...n,...e}})}}Tf.VERSION=W0;function KR(t,e,n){if(typeof e=="string"){const r=n.time?$R(GR(n.total)):"";e=n.time?`${t}: ${r}  ${e}`:`${t}: ${e}`,e=HR(e,n.color,n.background)}return e}function qR(t){for(const e in t)for(const n in t[e])return n||"untitled";return"empty"}const Ic="4.5.5",XR=Ic[0]>="0"&&Ic[0]<="9"?`v${Ic}`:"";function YR(){const t=new Tf({id:"loaders.gl"});return globalThis.loaders||={},globalThis.loaders.log=t,globalThis.loaders.version=XR,globalThis.probe||={},globalThis.probe.loaders=t,t}const JR=YR(),X0=t=>typeof t=="boolean",ot=t=>typeof t=="function",an=t=>t!==null&&typeof t=="object",vp=t=>an(t)&&t.constructor==={}.constructor,Y0=t=>typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer,wa=t=>an(t)&&typeof t.byteLength=="number"&&typeof t.slice=="function",ZR=t=>an(t)&&"then"in t&&ot(t.then),Mf=t=>!!t&&ot(t[Symbol.iterator]),J0=t=>!!t&&ot(t[Symbol.asyncIterator]),Z0=t=>!!t&&ot(t.next),jn=t=>typeof Response<"u"&&t instanceof Response||an(t)&&ot(t.arrayBuffer)&&ot(t.text)&&ot(t.json),Gn=t=>typeof Blob<"u"&&t instanceof Blob,QR=t=>an(t)&&ot(t.abort)&&ot(t.getWriter),e3=t=>typeof ReadableStream<"u"&&t instanceof ReadableStream||an(t)&&ot(t.tee)&&ot(t.cancel)&&ot(t.getReader),t3=t=>an(t)&&ot(t.end)&&ot(t.write)&&X0(t.writable),n3=t=>an(t)&&ot(t.read)&&ot(t.pipe)&&X0(t.readable),Ef=t=>e3(t)||n3(t),TV=t=>QR(t)||t3(t);function r3(t,e){return Q0(t||{},e)}function Q0(t,e,n=0){if(n>3)return e;const r={...t};for(const[i,s]of Object.entries(e))s&&typeof s=="object"&&!Array.isArray(s)?r[i]=Q0(r[i]||{},e[i],n+1):r[i]=e[i];return r}function ev(t){globalThis.loaders||={},globalThis.loaders.modules||={},Object.assign(globalThis.loaders.modules,t)}function i3(t){return globalThis.loaders?.modules?.[t]||null}const s3="latest";function o3(){return globalThis._loadersgl_?.version||(globalThis._loadersgl_=globalThis._loadersgl_||{},globalThis._loadersgl_.version="4.5.5"),globalThis._loadersgl_.version}const Jo=o3();function vn(t,e){if(!t)throw new Error(e||"loaders.gl assertion failed.")}const Bt=typeof process!="object"||String(process)!=="[object process]"||process.browser,tv=typeof importScripts=="function",a3=typeof window<"u"&&typeof window.orientation<"u",_p=typeof process<"u"&&process.version&&/v([0-9]*)/.exec(process.version);_p&&parseFloat(_p[1]);class c3{name;workerThread;isRunning=!0;result;_resolve=()=>{};_reject=()=>{};constructor(e,n){this.name=e,this.workerThread=n,this.result=new Promise((r,i)=>{this._resolve=r,this._reject=i})}postMessage(e,n){this.workerThread.postMessage({source:"loaders.gl",type:e,payload:n})}done(e){vn(this.isRunning),this.isRunning=!1,this._resolve(e)}error(e){vn(this.isRunning),this.isRunning=!1,this._reject(e)}}class Cc{terminate(){}}const Lc=new Map;function l3(t){vn(t.source&&!t.url||!t.source&&t.url);let e=Lc.get(t.source||t.url);return e||(t.url&&(e=u3(t.url),Lc.set(t.url,e)),t.source&&(e=nv(t.source),Lc.set(t.source,e))),vn(e),e}function u3(t){if(!t.startsWith("http"))return t;const e=f3(t);return nv(e)}function nv(t){const e=new Blob([t],{type:"application/javascript"});return URL.createObjectURL(e)}function f3(t){return`try {
  importScripts('${t}');
} catch (error) {
  console.error(error);
  throw error;
}`}function rv(t,e=!0,n){const r=n||new Set;if(t){if(xp(t))r.add(t);else if(xp(t.buffer))r.add(t.buffer);else if(!ArrayBuffer.isView(t)){if(e&&typeof t=="object")for(const i in t)rv(t[i],e,r)}}return n===void 0?Array.from(r):[]}function xp(t){return t?t instanceof ArrayBuffer||typeof MessagePort<"u"&&t instanceof MessagePort||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&t instanceof OffscreenCanvas:!1}function h3(t){if(t===null)return{};const e=Object.assign({},t);return Object.keys(e).forEach(n=>{typeof t[n]=="object"&&!ArrayBuffer.isView(t[n])&&!(t[n]instanceof Array)?e[n]=h3(t[n]):typeof e[n]=="function"||e[n]instanceof RegExp?e[n]={}:e[n]=t[n]}),e}const Rc=()=>{};class Ol{name;source;url;terminated=!1;worker;onMessage;onError;_loadableURL="";static isSupported(){return typeof Worker<"u"&&Bt||typeof Cc<"u"&&!Bt}constructor(e){const{name:n,source:r,url:i}=e;vn(r||i),this.name=n,this.source=r,this.url=i,this.onMessage=Rc,this.onError=s=>console.log(s),this.worker=Bt?this._createBrowserWorker():this._createNodeWorker()}destroy(){this.onMessage=Rc,this.onError=Rc,this.worker.terminate(),this.terminated=!0}get isRunning(){return!!this.onMessage}postMessage(e,n){n=n||rv(e),this.worker.postMessage(e,n)}_getErrorFromErrorEvent(e){let n="Failed to load ";return n+=`worker ${this.name} from ${this.url}. `,e.message&&(n+=`${e.message} in `),e.lineno&&(n+=`:${e.lineno}:${e.colno}`),new Error(n)}_createBrowserWorker(){this._loadableURL=l3({source:this.source,url:this.url});const e=new Worker(this._loadableURL,{name:this.name});return e.onmessage=n=>{n.data?this.onMessage(n.data):this.onError(new Error("No data received"))},e.onerror=n=>{this.onError(this._getErrorFromErrorEvent(n)),this.terminated=!0},e.onmessageerror=n=>console.error(n),e}_createNodeWorker(){let e;if(this.url){const r=this.url.includes(":/")||this.url.startsWith("/")?this.url:`./${this.url}`,i=this.url.endsWith(".ts")||this.url.endsWith(".mjs")?"module":"commonjs";e=new Cc(r,{eval:!1,type:i})}else if(this.source)e=new Cc(this.source,{eval:!0});else throw new Error("no worker");return e.on("message",n=>{this.onMessage(n)}),e.on("error",n=>{this.onError(n)}),e.on("exit",n=>{}),e}}class d3{name="unnamed";source;url;maxConcurrency=1;maxMobileConcurrency=1;onDebug=()=>{};reuseWorkers=!0;props={};jobQueue=[];idleQueue=[];count=0;isDestroyed=!1;static isSupported(){return Ol.isSupported()}constructor(e){this.source=e.source,this.url=e.url,this.setProps(e)}destroy(){this.idleQueue.forEach(e=>e.destroy()),this.isDestroyed=!0}setProps(e){this.props={...this.props,...e},e.name!==void 0&&(this.name=e.name),e.maxConcurrency!==void 0&&(this.maxConcurrency=e.maxConcurrency),e.maxMobileConcurrency!==void 0&&(this.maxMobileConcurrency=e.maxMobileConcurrency),e.reuseWorkers!==void 0&&(this.reuseWorkers=e.reuseWorkers),e.onDebug!==void 0&&(this.onDebug=e.onDebug)}async startJob(e,n=(i,s,o)=>i.done(o),r=(i,s)=>i.error(s)){const i=new Promise(s=>(this.jobQueue.push({name:e,onMessage:n,onError:r,onStart:s}),this));return this._startQueuedJob(),await i}async _startQueuedJob(){if(!this.jobQueue.length)return;const e=this._getAvailableWorker();if(!e)return;const n=this.jobQueue.shift();if(n){this.onDebug({message:"Starting job",name:n.name,workerThread:e,backlog:this.jobQueue.length});const r=new c3(n.name,e);e.onMessage=i=>n.onMessage(r,i.type,i.payload),e.onError=i=>n.onError(r,i),n.onStart(r);try{await r.result}catch(i){console.error(`Worker exception: ${i}`)}finally{this.returnWorkerToQueue(e)}}}returnWorkerToQueue(e){!Bt||this.isDestroyed||!this.reuseWorkers||this.count>this._getMaxConcurrency()?(e.destroy(),this.count--):this.idleQueue.push(e),this.isDestroyed||this._startQueuedJob()}_getAvailableWorker(){if(this.idleQueue.length>0)return this.idleQueue.shift()||null;if(this.count<this._getMaxConcurrency()){this.count++;const e=`${this.name.toLowerCase()} (#${this.count} of ${this.maxConcurrency})`;return new Ol({name:e,source:this.source,url:this.url})}return null}_getMaxConcurrency(){return a3?this.maxMobileConcurrency:this.maxConcurrency}}const p3={maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:!0,onDebug:()=>{}};class Rn{props;workerPools=new Map;static _workerFarm;static isSupported(){return Ol.isSupported()}static getWorkerFarm(e={}){return Rn._workerFarm=Rn._workerFarm||new Rn({}),Rn._workerFarm.setProps(e),Rn._workerFarm}constructor(e){this.props={...p3},this.setProps(e),this.workerPools=new Map}destroy(){for(const e of this.workerPools.values())e.destroy();this.workerPools=new Map}setProps(e){this.props={...this.props,...e};for(const n of this.workerPools.values())n.setProps(this._getWorkerPoolProps())}getWorkerPool(e){const{name:n,source:r,url:i}=e;let s=this.workerPools.get(n);return s||(s=new d3({name:n,source:r,url:i}),s.setProps(this._getWorkerPoolProps()),this.workerPools.set(n,s)),s}_getWorkerPoolProps(){return{maxConcurrency:this.props.maxConcurrency,maxMobileConcurrency:this.props.maxMobileConcurrency,reuseWorkers:this.props.reuseWorkers,onDebug:this.props.onDebug}}}function MV(t){const e=t.version!==Jo?` (worker-utils@${Jo})`:"";return`${t.name}@${t.version}${e}`}function m3(t,e={}){const n=e[t.id]||{},r=Bt?t.workerFile||`${t.id}-worker.js`:`${t.id}-worker-node.js`;let i=n.workerUrl;if(!i&&t.id==="compression"&&(i=e.workerUrl),(e._workerType||e?.core?._workerType)==="test"&&(Bt?i=`modules/${t.module}/dist/${r}`:i=`modules/${t.module}/src/workers/${t.id}-worker-node.ts`),!i){let o=t.version;o==="latest"&&(o=s3);const a=o?`@${o}`:"";i=`https://unpkg.com/@loaders.gl/${t.module}${a}/dist/${r}`}return vn(i),i}function g3(t,e=Jo){vn(t,"no worker provided");const n=t.version;return!(!e||!n)}const Nc={};function iv(t={}){const e=t.useLocalLibraries??t.core?.useLocalLibraries,n=t.CDN??t.core?.CDN,r=t.modules;return{...e!==void 0?{useLocalLibraries:e}:{},...n!==void 0?{CDN:n}:{},...r!==void 0?{modules:r}:{}}}async function hn(t,e=null,n={},r=null){if(e){const i=n.modules?.[r||t];if(i!==void 0&&typeof i!="string")return i;t=b3(t,e,n,r)}return Nc[t]=Nc[t]||y3(t),await Nc[t]}function b3(t,e,n={},r=null){if(n?.core)throw new Error("loadLibrary: options.core must be pre-normalized");r=r||t;const i=n.modules||{};return typeof i[r]=="string"?i[r]:!n.useLocalLibraries&&t.startsWith("http")?t:Bt?n.CDN?(vn(n.CDN.startsWith("http")),`${n.CDN}/${e}@${Jo}/dist/libs/${r}`):tv?`../src/libs/${r}`:`modules/${e}/src/libs/${r}`:`modules/${e}/dist/libs/${r}`}async function y3(t){if(t.endsWith("wasm"))return await _3(t);if(!Bt){const{requireFromFile:n}=globalThis.loaders||{};try{const r=await n?.(t);return r||!t.includes("/dist/libs/")?r:await n?.(t.replace("/dist/libs/","/src/libs/"))}catch(r){if(t.includes("/dist/libs/"))try{return await n?.(t.replace("/dist/libs/","/src/libs/"))}catch{}return console.error(r),null}}if(tv)return importScripts(t);const e=await x3(t);return v3(e,t)}function v3(t,e){const n=document.createElement("script");n.id=e;try{n.appendChild(document.createTextNode(t))}catch{n.text=t}return document.body.appendChild(n),null}async function _3(t){const{readFileAsArrayBuffer:e}=globalThis.loaders||{};if(Bt||!e||t.startsWith("http"))return await(await fetch(t)).arrayBuffer();try{return await e(t)}catch{if(t.includes("/dist/libs/"))return await e(t.replace("/dist/libs/","/src/libs/"));throw new Error(`Failed to load ArrayBuffer from ${t}`)}}async function x3(t){const{readFileAsText:e}=globalThis.loaders||{};if(Bt||!e||t.startsWith("http"))return await(await fetch(t)).text();try{return await e(t)}catch{if(t.includes("/dist/libs/"))return await e(t.replace("/dist/libs/","/src/libs/"));throw new Error(`Failed to load text from ${t}`)}}function w3(t,e){if(!Rn.isSupported())return!1;const n=e?._nodeWorkers??e?.core?._nodeWorkers;if(!Bt&&!n)return!1;const r=e?.worker??e?.core?.worker;return!!(t.worker&&r)}async function S3(t,e,n,r,i){const s=t.id,o=m3(t,n),c=Rn.getWorkerFarm(n?.core).getWorkerPool({name:s,url:o});n=JSON.parse(JSON.stringify(n||{})),n._workerLoaderId=t.id,r=JSON.parse(JSON.stringify(r||{}));const l=await c.startJob("process-on-worker",A3.bind(null,i));return l.postMessage("process",{input:e,options:n,context:r}),await(await l.result).result}async function A3(t,e,n,r){switch(n){case"done":e.done(r);break;case"error":e.error(new Error(r.error));break;case"process":const{id:i,input:s,options:o}=r;try{const a=await t(s,o);e.postMessage("done",{id:i,result:a})}catch(a){const c=a instanceof Error?a.message:"unknown error";e.postMessage("error",{id:i,error:c})}break;default:console.warn(`parse-with-worker unknown message ${n}`)}}function T3(t,e=5){return typeof t=="string"?t.slice(0,e):ArrayBuffer.isView(t)?wp(t.buffer,t.byteOffset,e):t instanceof ArrayBuffer?wp(t,0,e):""}function wp(t,e,n){if(t.byteLength<=e+n)return"";const r=new DataView(t);let i="";for(let s=0;s<n;s++)i+=String.fromCharCode(r.getUint8(e+s));return i}function M3(t){try{return JSON.parse(t)}catch{throw new Error(`Failed to parse JSON from data starting with "${T3(t)}"`)}}function E3(t,e,n){if(n=n||t.byteLength,t.byteLength<n||e.byteLength<n)return!1;const r=new Uint8Array(t),i=new Uint8Array(e);for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0}function I3(...t){return C3(t)}function C3(t){const e=t.map(s=>s instanceof ArrayBuffer?new Uint8Array(s):s),n=e.reduce((s,o)=>s+o.byteLength,0),r=new Uint8Array(n);let i=0;for(const s of e)r.set(s,i),i+=s.byteLength;return r.buffer}function sv(t,e,n){const r=n!==void 0?new Uint8Array(t).subarray(e,e+n):new Uint8Array(t).subarray(e);return new Uint8Array(r).buffer}function gs(t,e){return yn(t>=0),yn(e>0),t+(e-1)&-4}function L3(t,e,n){let r;if(t instanceof ArrayBuffer)r=new Uint8Array(t);else{const i=t.byteOffset,s=t.byteLength;r=new Uint8Array(t.buffer||t.arrayBuffer,i,s)}return e.set(r,n),n+gs(r.byteLength,4)}async function EV(t,e){const n=N3(t);for(;;){const{done:r,value:i}=await n.next();if(r){n.return&&n.return();return}if(e(i))return}}async function R3(t){const e=[];for await(const n of t)e.push(ov(n));return I3(...e)}async function*IV(t){for await(const e of t)yield ov(e)}function ov(t){if(t instanceof ArrayBuffer)return t;if(ArrayBuffer.isView(t)){const{buffer:e,byteOffset:n,byteLength:r}=t;return Sp(e,n,r)}return Sp(t)}function Sp(t,e=0,n=t.byteLength-e){const r=new Uint8Array(t,e,n),i=new Uint8Array(r.length);return i.set(r),i.buffer}function N3(t){if(typeof t[Symbol.asyncIterator]=="function")return t[Symbol.asyncIterator]();if(typeof t[Symbol.iterator]=="function"){const e=t[Symbol.iterator]();return P3(e)}return t}function P3(t){return{next(e){return Promise.resolve(t.next(e))},return(e){return typeof t.return=="function"?Promise.resolve(t.return(e)):Promise.resolve({done:!0,value:e})},throw(e){return typeof t.throw=="function"?Promise.resolve(t.throw(e)):Promise.reject(e)}}}let If="";const Ap={};function CV(t){If=t}function LV(){return If}function B3(t){for(const e in Ap)if(t.startsWith(e)){const n=Ap[e];t=t.replace(e,n)}return!t.startsWith("http://")&&!t.startsWith("https://")&&(t=`${If}${t}`),t}function av(t){return t&&typeof t=="object"&&t.isBuffer}function ns(t){if(av(t))return t;if(t instanceof ArrayBuffer)return t;if(Y0(t))return Fl(t);if(ArrayBuffer.isView(t)){const e=t.buffer;return t.byteOffset===0&&t.byteLength===t.buffer.byteLength?e:e.slice(t.byteOffset,t.byteOffset+t.byteLength)}if(typeof t=="string"){const e=t;return new TextEncoder().encode(e).buffer}if(t&&typeof t=="object"&&t._toArrayBuffer)return t._toArrayBuffer();throw new Error("toArrayBuffer")}function bs(t){if(t instanceof ArrayBuffer)return t;if(Y0(t))return Fl(t);const{buffer:e,byteOffset:n,byteLength:r}=t;return e instanceof ArrayBuffer&&n===0&&r===e.byteLength?e:Fl(e,n,r)}function Fl(t,e=0,n=t.byteLength-e){const r=new Uint8Array(t,e,n),i=new Uint8Array(r.length);return i.set(r),i.buffer}function O3(t){return ArrayBuffer.isView(t)?t:new Uint8Array(t)}function cv(t){const e=t?t.lastIndexOf("/"):-1;return e>=0?t.substr(e+1):t}function lv(t){const e=t?t.lastIndexOf("/"):-1;return e>=0?t.substr(0,e):""}function Sa(t,e){return new Promise((n,r)=>{let i=!1;function s(a){i||(i=!0,r(a))}function o(a){if(!i){i=!0;try{n(e(a))}catch(c){r(c)}}}try{t(o,s)?.then(o,s)}catch(a){s(a)}})}class F3 extends Error{constructor(e,n){super(e),this.reason=n.reason,this.url=n.url,this.response=n.response}reason;url;response}const D3=/^data:([-\w.]+\/[-\w.+]+)(;|,)/,U3=/^([-\w.]+\/[-\w.+]+)/;function Tp(t,e){return t.toLowerCase()===e.toLowerCase()}function k3(t){const e=U3.exec(t);return e?e[1]:t}function Mp(t){const e=D3.exec(t);return e?e[1]:""}const uv=/\?.*/;function V3(t){const e=t.match(uv);return e&&e[0]}function Aa(t){return t.replace(uv,"")}function j3(t){if(t.length<50)return t;const e=t.slice(t.length-15);return`${t.substr(0,32)}...${e}`}function Ta(t){return jn(t)?t.url:Gn(t)?("name"in t?t.name:"")||"":typeof t=="string"?t:""}function Ma(t){if(jn(t)){const e=t.headers.get("content-type")||"",n=Aa(t.url);return k3(e)||Mp(n)}return Gn(t)?t.type||"":typeof t=="string"?Mp(t):""}function G3(t){return jn(t)?t.headers["content-length"]||-1:Gn(t)?t.size:typeof t=="string"?t.length:t instanceof ArrayBuffer||ArrayBuffer.isView(t)?t.byteLength:-1}async function fv(t){if(jn(t))return t;const e={},n=G3(t);n>=0&&(e["content-length"]=String(n));const r=Ta(t),i=Ma(t);i&&(e["content-type"]=i);const s=await z3(t);s&&(e["x-first-bytes"]=s),typeof t=="string"&&(t=new TextEncoder().encode(t));const o=new Response(t,{headers:e});return Object.defineProperty(o,"url",{value:r}),o}async function hv(t){if(!t.ok)throw await $3(t)}async function $3(t){const e=j3(t.url);let n=`Failed to fetch resource (${t.status}) ${t.statusText}: ${e}`;n=n.length>100?`${n.slice(0,100)}...`:n;const r={reason:t.statusText,url:t.url,response:t};try{const i=t.headers.get("Content-Type");r.reason=!t.bodyUsed&&i?.includes("application/json")?await t.json():await t.text()}catch{}return new F3(n,r)}async function z3(t){if(typeof t=="string")return`data:,${t.slice(0,5)}`;if(t instanceof Blob){const n=t.slice(0,5);return await new Promise(r=>{const i=new FileReader;i.onload=s=>r(s?.target?.result),i.readAsDataURL(n)})}if(t instanceof ArrayBuffer){const n=t.slice(0,5);return`data:base64,${H3(n)}`}return null}function H3(t){let e="";const n=new Uint8Array(t);for(let r=0;r<n.byteLength;r++)e+=String.fromCharCode(n[r]);return btoa(e)}function W3(t){return!K3(t)&&!q3(t)}function K3(t){return t.startsWith("http:")||t.startsWith("https:")}function q3(t){return t.startsWith("data:")}async function Ep(t,e){if(typeof t=="string"){const n=B3(t);return W3(n)&&globalThis.loaders?.fetchNode?globalThis.loaders?.fetchNode(n,e):await fetch(n,e)}return await fv(t)}const Qs=new Tf({id:"loaders.gl"});class X3{log(){return()=>{}}info(){return()=>{}}warn(){return()=>{}}error(){return()=>{}}}class Y3{console;constructor(){this.console=console}log(...e){return this.console.log.bind(this.console,...e)}info(...e){return this.console.info.bind(this.console,...e)}warn(...e){return this.console.warn.bind(this.console,...e)}error(...e){return this.console.error.bind(this.console,...e)}}const Dl={core:{baseUrl:void 0,fetch:null,mimeType:void 0,fallbackMimeType:void 0,ignoreRegisteredLoaders:void 0,nothrow:!1,log:new Y3,useLocalLibraries:!1,CDN:"https://unpkg.com/@loaders.gl",worker:!0,maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:ms,_nodeWorkers:!1,_workerType:"",limit:0,_limitMB:0,batchSize:"auto",batchDebounceMs:0,metadata:!1,transforms:[]}},J3={baseUri:"core.baseUrl",fetch:"core.fetch",mimeType:"core.mimeType",fallbackMimeType:"core.fallbackMimeType",ignoreRegisteredLoaders:"core.ignoreRegisteredLoaders",nothrow:"core.nothrow",log:"core.log",useLocalLibraries:"core.useLocalLibraries",CDN:"core.CDN",worker:"core.worker",maxConcurrency:"core.maxConcurrency",maxMobileConcurrency:"core.maxMobileConcurrency",reuseWorkers:"core.reuseWorkers",_nodeWorkers:"core.nodeWorkers",_workerType:"core._workerType",_worker:"core._workerType",limit:"core.limit",_limitMB:"core._limitMB",batchSize:"core.batchSize",batchDebounceMs:"core.batchDebounceMs",metadata:"core.metadata",transforms:"core.transforms",throws:"nothrow",dataType:"(no longer used)",uri:"core.baseUrl",method:"core.fetch.method",headers:"core.fetch.headers",body:"core.fetch.body",mode:"core.fetch.mode",credentials:"core.fetch.credentials",cache:"core.fetch.cache",redirect:"core.fetch.redirect",referrer:"core.fetch.referrer",referrerPolicy:"core.fetch.referrerPolicy",integrity:"core.fetch.integrity",keepalive:"core.fetch.keepalive",signal:"core.fetch.signal"},Cf=["baseUrl","fetch","mimeType","fallbackMimeType","ignoreRegisteredLoaders","nothrow","log","useLocalLibraries","CDN","worker","maxConcurrency","maxMobileConcurrency","reuseWorkers","_nodeWorkers","_workerType","limit","_limitMB","batchSize","batchDebounceMs","metadata","transforms"];function Ea(){globalThis.loaders=globalThis.loaders||{};const{loaders:t}=globalThis;return t._state||(t._state={}),t._state}function Lf(){const t=Ea();return t.globalOptions=t.globalOptions||{...Dl,core:{...Dl.core}},ar(t.globalOptions)}function RV(t){const e=Ea(),n=Lf();e.globalOptions=dv(n,t),ev(t.modules)}function Z3(t,e,n,r){return n=n||[],n=Array.isArray(n)?n:[n],Q3(t,n),ar(dv(e,t,r))}function ar(t){const e=nN(t);pv(e);for(const n of Cf)e.core&&e.core[n]!==void 0&&delete e[n];return e.core&&e.core._workerType!==void 0&&delete e._worker,e}function Q3(t,e){Ip(t,null,Dl,J3,e);for(const n of e){const r=t&&t[n.id]||{},i=n.options&&n.options[n.id]||{},s=n.deprecatedOptions&&n.deprecatedOptions[n.id]||{};Ip(r,n.id,i,s,e)}}function Ip(t,e,n,r,i){const s=e||"Top level",o=e?`${e}.`:"";for(const a in t){const c=!e&&an(t[a]),l=a==="baseUri"&&!e,u=a==="workerUrl"&&e;if(!(a in n)&&!l&&!u){if(a in r)Qs.level>0&&Qs.warn(`${s} loader option '${o}${a}' no longer supported, use '${r[a]}'`)();else if(!c&&Qs.level>0){const f=eN(a,i);Qs.warn(`${s} loader option '${o}${a}' not recognized. ${f}`)()}}}}function eN(t,e){const n=t.toLowerCase();let r="";for(const i of e)for(const s in i.options){if(t===s)return`Did you mean '${i.id}.${s}'?`;const o=s.toLowerCase();(n.startsWith(o)||o.startsWith(n))&&(r=r||`Did you mean '${i.id}.${s}'?`)}return r}function dv(t,e,n){const r=t.options||{},i={...r};r.core&&(i.core={...r.core}),pv(i),i.core?.log===null&&(i.core={...i.core,log:new X3}),Cp(i,ar(Lf()));const s=ar(e);return Cp(i,s),tN(i,n),rN(i),i}function Cp(t,e){for(const n in e)if(n in e){const r=e[n];vp(r)&&vp(t[n])?t[n]={...t[n],...e[n]}:t[n]=e[n]}}function tN(t,e){if(!e)return;t.core?.baseUrl!==void 0||(t.core||={},t.core.baseUrl=lv(Aa(e)))}function nN(t){const e={...t};return t.core&&(e.core={...t.core}),e}function pv(t){t.baseUri!==void 0&&(t.core||={},t.core.baseUrl===void 0&&(t.core.baseUrl=t.baseUri));for(const n of Cf)if(t[n]!==void 0){const i=t.core=t.core||{};i[n]===void 0&&(i[n]=t[n])}const e=t._worker;e!==void 0&&(t.core||={},t.core._workerType===void 0&&(t.core._workerType=e))}function rN(t){const e=t.core;if(e)for(const n of Cf)e[n]!==void 0&&(t[n]=e[n])}function Rf(t){return t?(Array.isArray(t)&&(t=t[0]),Array.isArray(t?.extensions)):!1}function Nf(t){yn(t,"null loader"),yn(Rf(t),"invalid loader");let e;return Array.isArray(t)&&(e=t[1],t=t[0],t={...t,options:{...t.options,...e}}),(t?.parseTextSync||t?.parseText)&&(t.text=!0),t.text||(t.binary=!0),t}const mv=()=>{const t=Ea();return t.loaderRegistry=t.loaderRegistry||[],t.loaderRegistry};function NV(t){const e=mv();t=Array.isArray(t)?t:[t];for(const n of t){const r=Nf(n);e.find(i=>r===i)||e.unshift(r)}}function iN(){return mv()}function PV(){const t=Ea();t.loaderRegistry=[]}const sN=/\.([^.]+)$/;async function oN(t,e=[],n,r){if(!gv(t))return null;const i=ar(n||{});if(i.core||={},t instanceof Response&&Lp(t)){const o=await t.clone().text(),a=eo(o,e,{...i,core:{...i.core,nothrow:!0}},r);if(a)return a}let s=eo(t,e,{...i,core:{...i.core,nothrow:!0}},r);if(s)return s;if(Gn(t)&&(t=await t.slice(0,10).arrayBuffer(),s=eo(t,e,i,r)),!s&&t instanceof Response&&Lp(t)){const o=await t.clone().text();s=eo(o,e,i,r)}if(!s&&!i.core.nothrow)throw new Error(bv(t));return s}function Lp(t){const e=Ma(t);return!!(e&&(e.startsWith("text/")||e==="application/json"||e.endsWith("+json")))}function eo(t,e=[],n,r){if(!gv(t))return null;const i=ar(n||{});if(i.core||={},e&&!Array.isArray(e))return Nf(e);let s=[];e&&(s=s.concat(e)),i.core.ignoreRegisteredLoaders||s.push(...iN()),cN(s);const o=aN(t,s,i,r);if(!o&&!i.core.nothrow)throw new Error(bv(t));return o}function aN(t,e,n,r){const i=Ta(t),s=Ma(t),o=Aa(i)||r?.url;let a=null,c="";return n?.core?.mimeType&&(a=Pc(e,n?.core?.mimeType),c=`match forced by supplied MIME type ${n?.core?.mimeType}`),a=a||lN(e,o),c=c||(a?`matched url ${o}`:""),a=a||Pc(e,s),c=c||(a?`matched MIME type ${s}`:""),a=a||fN(e,t),c=c||(a?`matched initial data ${yv(t)}`:""),n?.core?.fallbackMimeType&&(a=a||Pc(e,n?.core?.fallbackMimeType),c=c||(a?`matched fallback MIME type ${s}`:"")),c&&JR.log(1,`selectLoader selected ${a?.name}: ${c}.`),a}function gv(t){return!(t instanceof Response&&t.status===204)}function bv(t){const e=Ta(t),n=Ma(t);let r="No valid loader found (";r+=e?`${cv(e)}, `:"no url provided, ",r+=`MIME type: ${n?`"${n}"`:"not provided"}, `;const i=t?yv(t):"";return r+=i?` first bytes: "${i}"`:"first bytes: not available",r+=")",r}function cN(t){for(const e of t)Nf(e)}function lN(t,e){const n=e&&sN.exec(e),r=n&&n[1];return r?uN(t,r):null}function uN(t,e){e=e.toLowerCase();for(const n of t)for(const r of n.extensions)if(r.toLowerCase()===e)return n;return null}function Pc(t,e){for(const n of t)if(n.mimeTypes?.some(r=>Tp(e,r))||Tp(e,`application/x.${n.id}`))return n;return null}function fN(t,e){if(!e)return null;for(const n of t)if(typeof e=="string"){if(hN(e,n))return n}else if(ArrayBuffer.isView(e)){if(Rp(e.buffer,e.byteOffset,n))return n}else if(e instanceof ArrayBuffer&&Rp(e,0,n))return n;return null}function hN(t,e){return e.testText?e.testText(t):(Array.isArray(e.tests)?e.tests:[e.tests]).some(r=>t.startsWith(r))}function Rp(t,e,n){return(Array.isArray(n.tests)?n.tests:[n.tests]).some(i=>dN(t,e,n,i))}function dN(t,e,n,r){if(wa(r))return E3(r,t,r.byteLength);switch(typeof r){case"function":return r(bs(t));case"string":const i=Ul(t,e,r.length);return r===i;default:return!1}}function yv(t,e=5){return typeof t=="string"?t.slice(0,e):ArrayBuffer.isView(t)?Ul(t.buffer,t.byteOffset,e):t instanceof ArrayBuffer?Ul(t,0,e):""}function Ul(t,e,n){if(t.byteLength<e+n)return"";const r=new DataView(t);let i="";for(let s=0;s<n;s++)i+=String.fromCharCode(r.getUint8(e+s));return i}const pN=256*1024;function*mN(t,e){const n=e?.chunkSize||pN;let r=0;const i=new TextEncoder;for(;r<t.length;){const s=Math.min(t.length-r,n),o=t.slice(r,r+s);r+=s,yield bs(i.encode(o))}}const gN=256*1024;function*bN(t,e={}){const{chunkSize:n=gN}=e;let r=0;for(;r<t.byteLength;){const i=Math.min(t.byteLength-r,n),s=new ArrayBuffer(i),o=new Uint8Array(t,r,i);new Uint8Array(s).set(o),r+=i,yield s}}const yN=1024*1024;async function*vN(t,e){const n=e?.chunkSize||yN;let r=0;for(;r<t.size;){const i=r+n,s=await t.slice(r,i).arrayBuffer();r=i,yield s}}function Np(t,e){return ms?_N(t,e):xN(t)}async function*_N(t,e){const n=t.getReader();let r;try{for(;;){const i=r||n.read();e?._streamReadAhead&&(r=n.read());const{done:s,value:o}=await i;if(s)return;yield ns(o)}}catch{n.releaseLock()}}async function*xN(t,e){for await(const n of t)yield ns(n)}function kl(t,e){if(typeof t=="string")return mN(t,e);if(t instanceof ArrayBuffer)return bN(t,e);if(Gn(t))return vN(t,e);if(Ef(t))return Np(t,e);if(jn(t)){const n=t.body;if(!n)throw new Error("Readable stream not available on Response");return Np(n,e)}throw new Error("makeIterator")}const Ia="Cannot convert supplied data type";function wN(t,e,n){if(e.text&&typeof t=="string")return t;if(av(t)&&(t=t.buffer),wa(t)){const r=O3(t);return e.text&&!e.binary?new TextDecoder("utf8").decode(r):ns(r)}throw new Error(Ia)}async function SN(t,e,n){if(typeof t=="string"||wa(t))return wN(t,e);if(Gn(t)&&(t=await fv(t)),jn(t))return await hv(t),e.binary?await t.arrayBuffer():await t.text();if(Ef(t)&&(t=kl(t,n)),Mf(t)||J0(t))return R3(t);throw new Error(Ia)}async function BV(t,e){if(ZR(t)&&(t=await t),Z0(t))return t;if(jn(t)){await hv(t);const n=await t.body;if(!n)throw new Error(Ia);return kl(n,e)}return Gn(t)||Ef(t)?kl(t,e):J0(t)||Mf(t)?t:AN(t)}function AN(t){if(ArrayBuffer.isView(t))return(function*(){yield ns(t)})();if(wa(t))return(function*(){yield ns(t)})();if(Z0(t))return t;if(Mf(t))return t[Symbol.iterator]();throw new Error(Ia)}function vv(t,e){const n=Lf(),r=t||n,i=r.fetch??r.core?.fetch;return typeof i=="function"?i:an(i)?s=>Ep(s,i):e?.fetch?e?.fetch:Ep}function TN(t,e,n){if(n)return n;const r={fetch:vv(e,t),...t};if(r.url){const i=Aa(r.url);r.baseUrl=i,r.queryString=V3(r.url),r.filename=cv(i),r.baseUrl=lv(i)}return Array.isArray(r.loaders)||(r.loaders=null),r}function MN(t,e){if(t&&!Array.isArray(t))return t;let n;if(t&&(n=Array.isArray(t)?t:[t]),e&&e.loaders){const r=Array.isArray(e.loaders)?e.loaders:[e.loaders];n=n?[...n,...r]:r}return n&&n.length?n:void 0}async function Zo(t,e,n,r){e&&!Array.isArray(e)&&!Rf(e)&&(r=void 0,n=e,e=void 0),t=await t,n=n||{};const i=Ta(t),o=MN(e,r),a=await oN(t,o,n);if(!a)return null;const c=Z3(n,a,o,i);return r=TN({url:i,_parse:Zo,loaders:o},c,r||null),await EN(a,t,c,r)}async function EN(t,e,n,r){if(g3(t),n=r3(t.options,n),jn(e)){const{ok:s,redirected:o,status:a,statusText:c,type:l,url:u}=e,f=Object.fromEntries(e.headers.entries());r.response={headers:f,ok:s,redirected:o,status:a,statusText:c,type:l,url:u}}e=await SN(e,t,n);const i=t;if(i.parseTextSync&&typeof e=="string")return i.parseTextSync(e,n,r);if(w3(t,n))return await S3(t,e,n,r,Zo);if(i.parseText&&typeof e=="string")return await i.parseText(e,n,r);if(i.parse)return await i.parse(e,n,r);throw vn(!i.parseSync),new Error(`${t.id} loader - no parser found and worker is disabled`)}function IN(t,e="float32"){return t instanceof Date?"date-millisecond":t instanceof Number?e:typeof t=="string"?"utf8":"null"}function OV(t){let e=_v(t);return e!=="null"?{type:e,nullable:!1}:t.length>0?(e=IN(t[0]),{type:e,nullable:!0}):{type:"null",nullable:!0}}function _v(t){switch(t.constructor){case Int8Array:return"int8";case Uint8Array:case Uint8ClampedArray:return"uint8";case Int16Array:return"int16";case Uint16Array:return"uint16";case Int32Array:return"int32";case Uint32Array:return"uint32";case Float32Array:return"float32";case Float64Array:return"float64";default:return"null"}}function CN(t){let e=1/0,n=1/0,r=1/0,i=-1/0,s=-1/0,o=-1/0;const a=t.POSITION?t.POSITION.value:[],c=a&&a.length;for(let l=0;l<c;l+=3){const u=a[l],f=a[l+1],h=a[l+2];e=u<e?u:e,n=f<n?f:n,r=h<r?h:r,i=u>i?u:i,s=f>s?f:s,o=h>o?h:o}return[[e,n,r],[i,s,o]]}function FV(t,e={}){return{fields:LN(t),metadata:e}}function xv(t,e,n){const r=_v(e.value),i=n||RN(e);return{name:t,type:{type:"fixed-size-list",listSize:e.size,children:[{name:"value",type:r}]},nullable:!1,metadata:i}}function LN(t){const e=[];for(const n in t){const r=t[n];e.push(xv(n,r))}return e}function RN(t){const e={};return"byteOffset"in t&&(e.byteOffset=t.byteOffset.toString(10)),"byteStride"in t&&(e.byteStride=t.byteStride.toString(10)),"normalized"in t&&(e.normalized=t.normalized.toString()),e}async function NN(t,e,n,r){let i,s;!Array.isArray(e)&&!Rf(e)?(i=[],s=e):(i=e,s=n);const o=vv(s);let a=t;return typeof t=="string"&&(a=await o(t)),Gn(t)&&(a=await o(t)),typeof t=="string"&&(ar(s||{}).core?.baseUrl||(s={...s,core:{...s?.core,baseUrl:t}})),Array.isArray(i)?await Zo(a,i,s):await Zo(a,i,s)}const PN="4.5.5",BN=globalThis.loaders?.parseImageNode,Vl=typeof Image<"u",jl=typeof ImageBitmap<"u",ON=!!BN,Gl=ms?!0:ON;function FN(t){switch(t){case"auto":return jl||Vl||Gl;case"imagebitmap":return jl;case"image":return Vl;case"data":return Gl;default:throw new Error(`@loaders.gl/images: image ${t} not supported in this environment`)}}function DN(){if(jl)return"imagebitmap";if(Vl)return"image";if(Gl)return"data";throw new Error("Install '@loaders.gl/polyfills' to parse images under Node.js")}function UN(t){const e=kN(t);if(!e)throw new Error("Not an image");return e}function wv(t){switch(UN(t)){case"data":return t;case"image":case"imagebitmap":const e=document.createElement("canvas"),n=e.getContext("2d");if(!n)throw new Error("getImageData");return e.width=t.width,e.height=t.height,n.drawImage(t,0,0),n.getImageData(0,0,t.width,t.height);default:throw new Error("getImageData")}}function kN(t){return typeof ImageBitmap<"u"&&t instanceof ImageBitmap?"imagebitmap":typeof Image<"u"&&t instanceof Image?"image":t&&typeof t=="object"&&t.data&&t.width&&t.height?"data":null}const VN=/^data:image\/svg\+xml/,jN=/\.svg((\?|#).*)?$/;function Pf(t){return t&&(VN.test(t)||jN.test(t))}function GN(t,e){if(Pf(e)){let r=new TextDecoder().decode(t);try{typeof unescape=="function"&&typeof encodeURIComponent=="function"&&(r=unescape(encodeURIComponent(r)))}catch(s){throw new Error(s.message)}return`data:image/svg+xml;base64,${btoa(r)}`}return Sv(t,e)}function Sv(t,e){if(Pf(e))throw new Error("SVG cannot be parsed directly to imagebitmap");return new Blob([new Uint8Array(t)])}async function Av(t,e,n){const r=GN(t,n),i=self.URL||self.webkitURL,s=typeof r!="string"&&i.createObjectURL(r);try{return await $N(s||r,e)}finally{s&&i.revokeObjectURL(s)}}async function $N(t,e){const n=new Image;return n.src=t,e.image&&e.image.decode&&n.decode?(await n.decode(),n):await new Promise((r,i)=>{try{n.onload=()=>r(n),n.onerror=s=>{const o=s instanceof Error?s.message:"error";i(new Error(o))}}catch(s){i(s)}})}let Pp=!0;async function zN(t,e,n){let r;Pf(n)?r=await Av(t,e,n):r=Sv(t,n);const i=e&&e.imagebitmap;return await HN(r,i)}async function HN(t,e=null){if((WN(e)||!Pp)&&(e=null),e)try{return await createImageBitmap(t,e)}catch(n){console.warn(n),Pp=!1}return await createImageBitmap(t)}function WN(t){if(!t)return!0;for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function KN(t){return!JN(t,"ftyp",4)||(t[8]&96)===0?null:qN(t)}function qN(t){switch(XN(t,8,12).replace("\0"," ").trim()){case"avif":case"avis":return{extension:"avif",mimeType:"image/avif"};default:return null}}function XN(t,e,n){return String.fromCharCode(...t.slice(e,n))}function YN(t){return[...t].map(e=>e.charCodeAt(0))}function JN(t,e,n=0){const r=YN(e);for(let i=0;i<r.length;++i)if(r[i]!==t[i+n])return!1;return!0}const qt=!1,Ui=!0;function Bf(t){const e=ys(t);return QN(e)||nP(e)||eP(e)||tP(e)||ZN(e)}function ZN(t){const e=new Uint8Array(t instanceof DataView?t.buffer:t),n=KN(e);return n?{mimeType:n.mimeType,width:0,height:0}:null}function QN(t){const e=ys(t);return e.byteLength>=24&&e.getUint32(0,qt)===2303741511?{mimeType:"image/png",width:e.getUint32(16,qt),height:e.getUint32(20,qt)}:null}function eP(t){const e=ys(t);return e.byteLength>=10&&e.getUint32(0,qt)===1195984440?{mimeType:"image/gif",width:e.getUint16(6,Ui),height:e.getUint16(8,Ui)}:null}function tP(t){const e=ys(t);return e.byteLength>=14&&e.getUint16(0,qt)===16973&&e.getUint32(2,Ui)===e.byteLength?{mimeType:"image/bmp",width:e.getUint32(18,Ui),height:e.getUint32(22,Ui)}:null}function nP(t){const e=ys(t);if(!(e.byteLength>=3&&e.getUint16(0,qt)===65496&&e.getUint8(2)===255))return null;const{tableMarkers:r,sofMarkers:i}=rP();let s=2;for(;s+9<e.byteLength;){const o=e.getUint16(s,qt);if(i.has(o))return{mimeType:"image/jpeg",height:e.getUint16(s+5,qt),width:e.getUint16(s+7,qt)};if(!r.has(o))return null;s+=2,s+=e.getUint16(s,qt)}return null}function rP(){const t=new Set([65499,65476,65484,65501,65534]);for(let n=65504;n<65520;++n)t.add(n);return{tableMarkers:t,sofMarkers:new Set([65472,65473,65474,65475,65477,65478,65479,65481,65482,65483,65485,65486,65487,65502])}}function ys(t){if(t instanceof DataView)return t;if(ArrayBuffer.isView(t))return new DataView(t.buffer);if(t instanceof ArrayBuffer)return new DataView(t);throw new Error("toDataView")}async function iP(t,e){const{mimeType:n}=Bf(t)||{},r=globalThis.loaders?.parseImageNode;return yn(r),await r(t,n)}async function sP(t,e,n){e=e||{};const i=(e.image||{}).type||"auto",{url:s}=n||{},o=oP(i);let a;switch(o){case"imagebitmap":a=await zN(t,e,s);break;case"image":a=await Av(t,e,s);break;case"data":a=await iP(t);break;default:yn(!1)}return i==="data"&&(a=wv(a)),a}function oP(t){switch(t){case"auto":case"data":return DN();default:return FN(t),t}}const aP=["png","jpg","jpeg","gif","webp","bmp","ico","svg","avif"],cP=["image/png","image/jpeg","image/gif","image/webp","image/avif","image/bmp","image/vnd.microsoft.icon","image/svg+xml"],lP={image:{type:"auto",decode:!0}},uP={dataType:null,batchType:null,id:"image",module:"images",name:"Images",version:PN,mimeTypes:cP,extensions:aP,parse:sP,tests:[t=>!!Bf(new DataView(t))],options:lP},fP=["image/png","image/jpeg","image/gif","image/webp","image/avif","image/tiff","image/svg","image/svg+xml","image/bmp","image/vnd.microsoft.icon"];let to=null;async function hP(){return to?await to:(to=dP(),await to)}async function dP(){const t=new Set;for(const e of fP)(ms?await bP(e):Tv(e))&&t.add(e);return t}const Bc={};function pP(t){if(Bc[t]===void 0){const e=ms?mP(t):Tv(t);Bc[t]=e}return Bc[t]}function Tv(t){const e=["image/png","image/jpeg","image/gif"],n=globalThis.loaders?.imageFormatsNode||e;return!!globalThis.loaders?.parseImageNode&&n.includes(t)}function mP(t){switch(t){case"image/avif":case"image/webp":return yP(t);default:return!0}}const gP={"image/avif":"data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A=","image/webp":"data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA"};async function bP(t){const e=gP[t];return e?await vP(e):!0}function yP(t){try{return document.createElement("canvas").toDataURL(t).indexOf(`data:${t}`)===0}catch{return!1}}async function vP(t){return new Promise(e=>{const n=new Image;n.src=t,n.onload=()=>e(n.height>0),n.onerror=()=>e(!1)})}function Nt(t,e){if(!t)throw new Error(e||"assert failed: gltf")}const Mv={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ev={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},Bp=["SCALAR","VEC2","VEC3","VEC4"],_P=[[Int8Array,5120],[Uint8Array,5121],[Int16Array,5122],[Uint16Array,5123],[Uint32Array,5125],[Float32Array,5126],[Float64Array,5130]],xP=new Map(_P),wP={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},SP={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},AP={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array};function Iv(t){return Bp[t-1]||Bp[0]}function Ca(t){const e=xP.get(t.constructor);if(!e)throw new Error("Illegal typed array");return e}function Cv(t,e){const n=AP[t.componentType],r=wP[t.type],i=SP[t.componentType],s=t.count*r,o=t.count*r*i;Nt(o>=0&&o<=e.byteLength);const a=Ev[t.componentType],c=Mv[t.type];return{ArrayType:n,length:s,byteLength:o,componentByteSize:a,numberOfComponentsInElement:c}}function TP(t,e,n){const r=t.bufferViews[n];Nt(r);const i=r.buffer,s=e[i];Nt(s);const o=(r.byteOffset||0)+s.byteOffset;return new Uint8Array(s.arrayBuffer,o,r.byteLength)}function MP(t,e,n){const r=typeof n=="number"?t.accessors?.[n]:n;if(!r)throw new Error(`No gltf accessor ${JSON.stringify(n)}`);const i=t.bufferViews?.[r.bufferView||0];if(!i)throw new Error(`No gltf buffer view for accessor ${i}`);const{arrayBuffer:s,byteOffset:o}=e[i.buffer],a=(o||0)+(r.byteOffset||0)+(i.byteOffset||0),{ArrayType:c,length:l,componentByteSize:u,numberOfComponentsInElement:f}=Cv(r,i),h=u*f,d=i.byteStride||h;if(typeof i.byteStride>"u"||i.byteStride===h)return new c(s,a,l);const p=new c(l);for(let m=0;m<r.count;m++){const g=new c(s,a+m*d,f);p.set(g,m*f)}return p}function EP(){return{asset:{version:"2.0",generator:"loaders.gl"},buffers:[],extensions:{},extensionsRequired:[],extensionsUsed:[]}}class He{gltf;sourceBuffers;byteLength;constructor(e){this.gltf={json:e?.json||EP(),buffers:e?.buffers||[],images:e?.images||[]},this.sourceBuffers=[],this.byteLength=0,this.gltf.buffers&&this.gltf.buffers[0]&&(this.byteLength=this.gltf.buffers[0].byteLength,this.sourceBuffers=[this.gltf.buffers[0]])}get json(){return this.gltf.json}getApplicationData(e){return this.json[e]}getExtraData(e){return(this.json.extras||{})[e]}hasExtension(e){const n=this.getUsedExtensions().find(i=>i===e),r=this.getRequiredExtensions().find(i=>i===e);return typeof n=="string"||typeof r=="string"}getExtension(e){const n=this.getUsedExtensions().find(i=>i===e),r=this.json.extensions||{};return n?r[e]:null}getRequiredExtension(e){return this.getRequiredExtensions().find(r=>r===e)?this.getExtension(e):null}getRequiredExtensions(){return this.json.extensionsRequired||[]}getUsedExtensions(){return this.json.extensionsUsed||[]}getRemovedExtensions(){return this.json.extensionsRemoved||[]}getObjectExtension(e,n){return(e.extensions||{})[n]}getScene(e){return this.getObject("scenes",e)}getNode(e){return this.getObject("nodes",e)}getSkin(e){return this.getObject("skins",e)}getMesh(e){return this.getObject("meshes",e)}getMaterial(e){return this.getObject("materials",e)}getAccessor(e){return this.getObject("accessors",e)}getTexture(e){return this.getObject("textures",e)}getSampler(e){return this.getObject("samplers",e)}getImage(e){return this.getObject("images",e)}getBufferView(e){return this.getObject("bufferViews",e)}getBuffer(e){return this.getObject("buffers",e)}getObject(e,n){if(typeof n=="object")return n;const r=this.json[e]&&this.json[e][n];if(!r)throw new Error(`glTF file error: Could not find ${e}[${n}]`);return r}getTypedArrayForBufferView(e){e=this.getBufferView(e);const n=e.buffer,r=this.gltf.buffers[n];Nt(r);const i=(e.byteOffset||0)+r.byteOffset;return new Uint8Array(r.arrayBuffer,i,e.byteLength)}getTypedArrayForAccessor(e){const n=this.getAccessor(e);return MP(this.gltf.json,this.gltf.buffers,n)}getTypedArrayForImageData(e){e=this.getAccessor(e);const n=this.getBufferView(e.bufferView),i=this.getBuffer(n.buffer).data,s=n.byteOffset||0;return new Uint8Array(i,s,n.byteLength)}addApplicationData(e,n){return this.json[e]=n,this}addExtraData(e,n){return this.json.extras=this.json.extras||{},this.json.extras[e]=n,this}addObjectExtension(e,n,r){return e.extensions=e.extensions||{},e.extensions[n]=r,this.registerUsedExtension(n),this}setObjectExtension(e,n,r){const i=e.extensions||{};i[n]=r}removeObjectExtension(e,n){const r=e?.extensions||{};if(r[n]){this.json.extensionsRemoved=this.json.extensionsRemoved||[];const i=this.json.extensionsRemoved;i.includes(n)||i.push(n)}delete r[n]}addExtension(e,n={}){return Nt(n),this.json.extensions=this.json.extensions||{},this.json.extensions[e]=n,this.registerUsedExtension(e),n}addRequiredExtension(e,n={}){return Nt(n),this.addExtension(e,n),this.registerRequiredExtension(e),n}registerUsedExtension(e){this.json.extensionsUsed=this.json.extensionsUsed||[],this.json.extensionsUsed.find(n=>n===e)||this.json.extensionsUsed.push(e)}registerRequiredExtension(e){this.registerUsedExtension(e),this.json.extensionsRequired=this.json.extensionsRequired||[],this.json.extensionsRequired.find(n=>n===e)||this.json.extensionsRequired.push(e)}removeExtension(e){if(this.json.extensions?.[e]){this.json.extensionsRemoved=this.json.extensionsRemoved||[];const n=this.json.extensionsRemoved;n.includes(e)||n.push(e)}this.json.extensions&&delete this.json.extensions[e],this.json.extensionsRequired&&this._removeStringFromArray(this.json.extensionsRequired,e),this.json.extensionsUsed&&this._removeStringFromArray(this.json.extensionsUsed,e)}setDefaultScene(e){this.json.scene=e}addScene(e){const{nodeIndices:n}=e;return this.json.scenes=this.json.scenes||[],this.json.scenes.push({nodes:n}),this.json.scenes.length-1}addNode(e){const{meshIndex:n,matrix:r}=e;this.json.nodes=this.json.nodes||[];const i={mesh:n};return r&&(i.matrix=r),this.json.nodes.push(i),this.json.nodes.length-1}addMesh(e){const{attributes:n,indices:r,material:i,mode:s=4}=e,a={primitives:[{attributes:this._addAttributes(n),mode:s}]};if(r){const c=this._addIndices(r);a.primitives[0].indices=c}return Number.isFinite(i)&&(a.primitives[0].material=i),this.json.meshes=this.json.meshes||[],this.json.meshes.push(a),this.json.meshes.length-1}addPointCloud(e){const r={primitives:[{attributes:this._addAttributes(e),mode:0}]};return this.json.meshes=this.json.meshes||[],this.json.meshes.push(r),this.json.meshes.length-1}addImage(e,n){const r=Bf(e),i=n||r?.mimeType,o={bufferView:this.addBufferView(e),mimeType:i};return this.json.images=this.json.images||[],this.json.images.push(o),this.json.images.length-1}addBufferView(e,n=0,r=this.byteLength){const i=e.byteLength;Nt(Number.isFinite(i)),this.sourceBuffers=this.sourceBuffers||[],this.sourceBuffers.push(e);const s={buffer:n,byteOffset:r,byteLength:i};return this.byteLength+=gs(i,4),this.json.bufferViews=this.json.bufferViews||[],this.json.bufferViews.push(s),this.json.bufferViews.length-1}addAccessor(e,n){const r={bufferView:e,type:Iv(n.size),componentType:n.componentType,count:n.count,max:n.max,min:n.min};return this.json.accessors=this.json.accessors||[],this.json.accessors.push(r),this.json.accessors.length-1}addBinaryBuffer(e,n={size:3}){const r=this.addBufferView(e);let i={min:n.min,max:n.max};(!i.min||!i.max)&&(i=this._getAccessorMinMax(e,n.size));const s={size:n.size,componentType:Ca(e),count:Math.round(e.length/n.size),min:i.min,max:i.max};return this.addAccessor(r,Object.assign(s,n))}addTexture(e){const{imageIndex:n}=e,r={source:n};return this.json.textures=this.json.textures||[],this.json.textures.push(r),this.json.textures.length-1}addMaterial(e){return this.json.materials=this.json.materials||[],this.json.materials.push(e),this.json.materials.length-1}createBinaryChunk(){const e=this.byteLength,n=new ArrayBuffer(e),r=new Uint8Array(n);let i=0;for(const s of this.sourceBuffers||[])i=L3(s,r,i);this.json?.buffers?.[0]?this.json.buffers[0].byteLength=e:this.json.buffers=[{byteLength:e}],this.gltf.binary=n,this.sourceBuffers=[n],this.gltf.buffers=[{arrayBuffer:n,byteOffset:0,byteLength:n.byteLength}]}_removeStringFromArray(e,n){let r=!0;for(;r;){const i=e.indexOf(n);i>-1?e.splice(i,1):r=!1}}_addAttributes(e={}){const n={};for(const r in e){const i=e[r],s=this._getGltfAttributeName(r),o=this.addBinaryBuffer(i.value,i);n[s]=o}return n}_addIndices(e){return this.addBinaryBuffer(e,{size:1})}_getGltfAttributeName(e){switch(e.toLowerCase()){case"position":case"positions":case"vertices":return"POSITION";case"normal":case"normals":return"NORMAL";case"color":case"colors":return"COLOR_0";case"texcoord":case"texcoords":return"TEXCOORD_0";default:return e}}_getAccessorMinMax(e,n){const r={min:null,max:null};if(e.length<n)return r;r.min=[],r.max=[];const i=e.subarray(0,n);for(const s of i)r.min.push(s),r.max.push(s);for(let s=n;s<e.length;s+=n)for(let o=0;o<n;o++)r.min[0+o]=Math.min(r.min[0+o],e[s+o]),r.max[0+o]=Math.max(r.max[0+o],e[s+o]);return r}}function Op(t){return(t%1+1)%1}const Lv={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16,BOOLEAN:1,STRING:1,ENUM:1},IP={INT8:Int8Array,UINT8:Uint8Array,INT16:Int16Array,UINT16:Uint16Array,INT32:Int32Array,UINT32:Uint32Array,INT64:BigInt64Array,UINT64:BigUint64Array,FLOAT32:Float32Array,FLOAT64:Float64Array},Rv={INT8:1,UINT8:1,INT16:2,UINT16:2,INT32:4,UINT32:4,INT64:8,UINT64:8,FLOAT32:4,FLOAT64:8};function Of(t,e){return Rv[e]*Lv[t]}function La(t,e,n,r){if(n!=="UINT8"&&n!=="UINT16"&&n!=="UINT32"&&n!=="UINT64")return null;const i=t.getTypedArrayForBufferView(e),s=Ra(i,"SCALAR",n,r+1);return s instanceof BigInt64Array||s instanceof BigUint64Array?null:s}function Ra(t,e,n,r=1){const i=Lv[e],s=IP[n],o=Rv[n],a=r*i,c=a*o;let l=t.buffer,u=t.byteOffset;return u%o!==0&&(l=new Uint8Array(l).slice(u,u+c).buffer,u=0),new s(bs(l),u,a)}function Ff(t,e,n){const r=`TEXCOORD_${e.texCoord||0}`,i=n.attributes[r],s=t.getTypedArrayForAccessor(i),o=t.gltf.json,a=e.index,c=o.textures?.[a]?.source;if(typeof c<"u"){const l=o.images?.[c]?.mimeType,u=t.gltf.images?.[c];if(u&&typeof u.width<"u"){const f=[];for(let h=0;h<s.length;h+=2){const d=CP(u,l,s,h,e.channels);f.push(d)}return f}}return[]}function Nv(t,e,n,r,i){if(!n?.length)return;const s=[];for(const u of n){let f=r.findIndex(h=>h===u);f===-1&&(f=r.push(u)-1),s.push(f)}const o=new Uint32Array(s),a=t.gltf.buffers.push({arrayBuffer:o.buffer,byteOffset:o.byteOffset,byteLength:o.byteLength})-1,c=t.addBufferView(o,a,0),l=t.addAccessor(c,{size:1,componentType:Ca(o),count:o.length});i.attributes[e]=l}function CP(t,e,n,r,i=[0]){const s={r:{offset:0,shift:0},g:{offset:1,shift:8},b:{offset:2,shift:16},a:{offset:3,shift:24}},o=n[r],a=n[r+1];let c=1;e&&(e.indexOf("image/jpeg")!==-1||e.indexOf("image/png")!==-1)&&(c=4);const l=LP(o,a,t,c);let u=0;for(const f of i){const h=typeof f=="number"?Object.values(s)[f]:s[f],d=l+h.offset,p=wv(t);if(p.data.length<=d)throw new Error(`${p.data.length} <= ${d}`);const m=p.data[d];u|=m<<h.shift}return u}function LP(t,e,n,r=1){const i=n.width,s=Op(t)*(i-1),o=Math.round(s),a=n.height,c=Op(e)*(a-1),l=Math.round(c),u=n.components?n.components:r;return(l*i+o)*u}function Pv(t,e,n,r,i){const s=[];for(let o=0;o<e;o++){const a=n[o],c=n[o+1]-n[o];if(c+a>r)break;const l=a/i,u=c/i;s.push(t.slice(l,l+u))}return s}function Bv(t,e,n){const r=[];for(let i=0;i<e;i++){const s=i*n;r.push(t.slice(s,s+n))}return r}function Ov(t,e,n,r){if(n)throw new Error("Not implemented - arrayOffsets for strings is specified");if(r){const i=[],s=new TextDecoder("utf8");let o=0;for(let a=0;a<t;a++){const c=r[a+1]-r[a];if(c+o<=e.length){const l=e.subarray(o,c+o),u=s.decode(l);i.push(u),o+=c}}return i}return[]}const Ur="EXT_mesh_features",RP=Ur;async function NP(t,e){const n=new He(t);BP(n,e)}function PP(t,e){const n=new He(t);return FP(n),n.createBinaryChunk(),n.gltf}function BP(t,e){const n=t.gltf.json;if(n.meshes)for(const r of n.meshes)for(const i of r.primitives)OP(t,i,e)}function OP(t,e,n){if(!n?.gltf?.loadBuffers)return;const i=e.extensions?.[Ur]?.featureIds;if(i)for(const s of i){let o;if(typeof s.attribute<"u"){const a=`_FEATURE_ID_${s.attribute}`,c=e.attributes[a];o=t.getTypedArrayForAccessor(c)}else typeof s.texture<"u"&&n?.gltf?.loadImages?o=Ff(t,s.texture,e):o=[];s.data=o}}function FP(t,e){const n=t.gltf.json.meshes;if(n)for(const r of n)for(const i of r.primitives)UP(t,i)}function DP(t,e,n,r){e.extensions||(e.extensions={});let i=e.extensions[Ur];i||(i={featureIds:[]},e.extensions[Ur]=i);const{featureIds:s}=i,o={featureCount:n.length,propertyTable:r,data:n};s.push(o),t.addObjectExtension(e,Ur,i)}function UP(t,e){const n=e.extensions?.[Ur];if(!n)return;const r=n.featureIds;r.forEach((i,s)=>{if(i.data){const{accessorKey:o,index:a}=kP(e.attributes),c=new Uint32Array(i.data);r[s]={featureCount:c.length,propertyTable:i.propertyTable,attribute:a},t.gltf.buffers.push({arrayBuffer:c.buffer,byteOffset:c.byteOffset,byteLength:c.byteLength});const l=t.addBufferView(c),u=t.addAccessor(l,{size:1,componentType:Ca(c),count:c.length});e.attributes[o]=u}})}function kP(t){const e="_FEATURE_ID_",n=Object.keys(t).filter(s=>s.indexOf(e)===0);let r=-1;for(const s of n){const o=Number(s.substring(e.length));o>r&&(r=o)}return r++,{accessorKey:`${e}${r}`,index:r}}const VP=Object.freeze(Object.defineProperty({__proto__:null,createExtMeshFeatures:DP,decode:NP,encode:PP,name:RP},Symbol.toStringTag,{value:"Module"})),zr="EXT_structural_metadata",jP=zr;async function GP(t,e){const n=new He(t);zP(n,e)}function $P(t,e){const n=new He(t);return oB(n),n.createBinaryChunk(),n.gltf}function zP(t,e){if(!e.gltf?.loadBuffers)return;const n=t.getExtension(zr);n&&(e.gltf?.loadImages&&HP(t,n),WP(t,n))}function HP(t,e){const n=e.propertyTextures,r=t.gltf.json;if(n&&r.meshes)for(const i of r.meshes)for(const s of i.primitives)qP(t,n,s,e)}function WP(t,e){const n=e.schema;if(!n)return;const r=n.classes,i=e.propertyTables;if(r&&i)for(const s in r){const o=KP(i,s);o&&YP(t,n,o)}}function KP(t,e){for(const n of t)if(n.class===e)return n;return null}function qP(t,e,n,r){if(!e)return;const s=n.extensions?.[zr]?.propertyTextures;if(s)for(const o of s){const a=e[o];XP(t,a,n,r)}}function XP(t,e,n,r){if(!e.properties)return;r.dataAttributeNames||(r.dataAttributeNames=[]);const i=e.class;for(const s in e.properties){const o=`${i}_${s}`,a=e.properties?.[s];if(!a)continue;a.data||(a.data=[]);const c=a.data,l=Ff(t,a,n);l!==null&&(Nv(t,o,l,c,n),a.data=c,r.dataAttributeNames.push(o))}}function YP(t,e,n){const r=e.classes?.[n.class];if(!r)throw new Error(`Incorrect data in the EXT_structural_metadata extension: no schema class with name ${n.class}`);const i=n.count;for(const s in r.properties){const o=r.properties[s],a=n.properties?.[s];if(a){const c=JP(t,e,o,i,a);a.data=c}}}function JP(t,e,n,r,i){let s=[];const o=i.values,a=t.getTypedArrayForBufferView(o),c=ZP(t,n,i,r),l=QP(t,i,r);switch(n.type){case"SCALAR":case"VEC2":case"VEC3":case"VEC4":case"MAT2":case"MAT3":case"MAT4":{s=eB(n,r,a,c);break}case"BOOLEAN":throw new Error(`Not implemented - classProperty.type=${n.type}`);case"STRING":{s=Ov(r,a,c,l);break}case"ENUM":{s=tB(e,n,r,a,c);break}default:throw new Error(`Unknown classProperty type ${n.type}`)}return s}function ZP(t,e,n,r){return e.array&&typeof e.count>"u"&&typeof n.arrayOffsets<"u"?La(t,n.arrayOffsets,n.arrayOffsetType||"UINT32",r):null}function QP(t,e,n){return typeof e.stringOffsets<"u"?La(t,e.stringOffsets,e.stringOffsetType||"UINT32",n):null}function eB(t,e,n,r){const i=t.array,s=t.count,o=Of(t.type,t.componentType),a=n.byteLength/o;let c;return t.componentType?c=Ra(n,t.type,t.componentType,a):c=n,i?r?Pv(c,e,r,n.length,o):s?Bv(c,e,s):[]:c}function tB(t,e,n,r,i){const s=e.enumType;if(!s)throw new Error("Incorrect data in the EXT_structural_metadata extension: classProperty.enumType is not set for type ENUM");const o=t.enums?.[s];if(!o)throw new Error(`Incorrect data in the EXT_structural_metadata extension: schema.enums does't contain ${s}`);const a=o.valueType||"UINT16",c=Of(e.type,a),l=r.byteLength/c;let u=Ra(r,e.type,a,l);if(u||(u=r),e.array){if(i)return nB({valuesData:u,numberOfElements:n,arrayOffsets:i,valuesDataBytesLength:r.length,elementSize:c,enumEntry:o});const f=e.count;return f?rB(u,n,f,o):[]}return Df(u,0,n,o)}function nB(t){const{valuesData:e,numberOfElements:n,arrayOffsets:r,valuesDataBytesLength:i,elementSize:s,enumEntry:o}=t,a=[];for(let c=0;c<n;c++){const l=r[c],u=r[c+1]-r[c];if(u+l>i)break;const f=l/s,h=u/s,d=Df(e,f,h,o);a.push(d)}return a}function rB(t,e,n,r){const i=[];for(let s=0;s<e;s++){const o=n*s,a=Df(t,o,n,r);i.push(a)}return i}function Df(t,e,n,r){const i=[];for(let s=0;s<n;s++)if(t instanceof BigInt64Array||t instanceof BigUint64Array)i.push("");else{const o=t[e+s],a=iB(r,o);a?i.push(a.name):i.push("")}return i}function iB(t,e){for(const n of t.values)if(n.value===e)return n;return null}const sB="schemaClassId";function oB(t,e){const n=t.getExtension(zr);if(n&&n.propertyTables)for(const r of n.propertyTables){const i=r.class,s=n.schema?.classes?.[i];r.properties&&s&&aB(r,s,t)}}function aB(t,e,n){for(const r in t.properties){const i=t.properties[r].data;if(i){const s=e.properties[r];if(s){const o=fB(i,s,n);t.properties[r]=o}}}}function cB(t,e,n=sB){let r=t.getExtension(zr);r||(r=t.addExtension(zr)),r.schema=lB(e,n,r.schema);const i=uB(e,n,r.schema);return r.propertyTables||(r.propertyTables=[]),r.propertyTables.push(i)-1}function lB(t,e,n){const r=n??{id:"schema_id"},i={properties:{}};for(const s of t){const o={type:s.elementType,componentType:s.componentType};i.properties[s.name]=o}return r.classes={},r.classes[e]=i,r}function uB(t,e,n){const r={class:e,count:0};let i=0;const s=n.classes?.[e];for(const o of t){if(i===0&&(i=o.values.length),i!==o.values.length&&o.values.length)throw new Error("Illegal values in attributes");s?.properties[o.name]&&(r.properties||(r.properties={}),r.properties[o.name]={values:0,data:o.values})}return r.count=i,r}function fB(t,e,n){const r={values:0};if(e.type==="STRING"){const{stringData:i,stringOffsets:s}=pB(t);r.stringOffsets=Oc(s,n),r.values=Oc(i,n)}else if(e.type==="SCALAR"&&e.componentType){const i=dB(t,e.componentType);r.values=Oc(i,n)}return r}const hB={INT8:Int8Array,UINT8:Uint8Array,INT16:Int16Array,UINT16:Uint16Array,INT32:Int32Array,UINT32:Uint32Array,INT64:Int32Array,UINT64:Uint32Array,FLOAT32:Float32Array,FLOAT64:Float64Array};function dB(t,e){const n=[];for(const i of t)n.push(Number(i));const r=hB[e];if(!r)throw new Error("Illegal component type");return new r(n)}function pB(t){const e=new TextEncoder,n=[];let r=0;for(const c of t){const l=e.encode(c);r+=l.length,n.push(l)}const i=new Uint8Array(r),s=[];let o=0;for(const c of n)i.set(c,o),s.push(o),o+=c.length;s.push(o);const a=new Uint32Array(s);return{stringData:i,stringOffsets:a}}function Oc(t,e){return e.gltf.buffers.push({arrayBuffer:bs(t.buffer),byteOffset:t.byteOffset,byteLength:t.byteLength}),e.addBufferView(t)}const mB=Object.freeze(Object.defineProperty({__proto__:null,createExtStructuralMetadata:cB,decode:GP,encode:$P,name:jP},Symbol.toStringTag,{value:"Module"})),Fv="EXT_feature_metadata",gB=Fv;async function bB(t,e){const n=new He(t);yB(n,e)}function yB(t,e){if(!e.gltf?.loadBuffers)return;const n=t.getExtension(Fv);n&&(e.gltf?.loadImages&&vB(t,n),_B(t,n))}function vB(t,e){const n=e.schema;if(!n)return;const r=n.classes,{featureTextures:i}=e;if(r&&i)for(const s in r){const o=r[s],a=wB(i,s);a&&AB(t,a,o)}}function _B(t,e){const n=e.schema;if(!n)return;const r=n.classes,i=e.featureTables;if(r&&i)for(const s in r){const o=xB(i,s);o&&SB(t,n,o)}}function xB(t,e){for(const n in t){const r=t[n];if(r.class===e)return r}return null}function wB(t,e){for(const n in t){const r=t[n];if(r.class===e)return r}return null}function SB(t,e,n){if(!n.class)return;const r=e.classes?.[n.class];if(!r)throw new Error(`Incorrect data in the EXT_structural_metadata extension: no schema class with name ${n.class}`);const i=n.count;for(const s in r.properties){const o=r.properties[s],a=n.properties?.[s];if(a){const c=TB(t,e,o,i,a);a.data=c}}}function AB(t,e,n){const r=e.class;for(const i in n.properties){const s=e?.properties?.[i];if(s){const o=LB(t,s,r);s.data=o}}}function TB(t,e,n,r,i){let s=[];const o=i.bufferView,a=t.getTypedArrayForBufferView(o),c=MB(t,n,i,r),l=EB(t,n,i,r);return n.type==="STRING"||n.componentType==="STRING"?s=Ov(r,a,c,l):IB(n)&&(s=CB(n,r,a,c)),s}function MB(t,e,n,r){return e.type==="ARRAY"&&typeof e.componentCount>"u"&&typeof n.arrayOffsetBufferView<"u"?La(t,n.arrayOffsetBufferView,n.offsetType||"UINT32",r):null}function EB(t,e,n,r){return typeof n.stringOffsetBufferView<"u"?La(t,n.stringOffsetBufferView,n.offsetType||"UINT32",r):null}function IB(t){const e=["UINT8","INT16","UINT16","INT32","UINT32","INT64","UINT64","FLOAT32","FLOAT64"];return e.includes(t.type)||typeof t.componentType<"u"&&e.includes(t.componentType)}function CB(t,e,n,r){const i=t.type==="ARRAY",s=t.componentCount,o="SCALAR",a=t.componentType||t.type,c=Of(o,a),l=n.byteLength/c,u=Ra(n,o,a,l);return i?r?Pv(u,e,r,n.length,c):s?Bv(u,e,s):[]:u}function LB(t,e,n){const r=t.gltf.json;if(!r.meshes)return[];const i=[];for(const s of r.meshes)for(const o of s.primitives)RB(t,n,e,i,o);return i}function RB(t,e,n,r,i){const s={channels:n.channels,...n.texture},o=Ff(t,s,i);o&&Nv(t,e,o,r,i)}const NB=Object.freeze(Object.defineProperty({__proto__:null,decode:bB,name:gB},Symbol.toStringTag,{value:"Module"})),PB="4.5.5",BB="4.5.5",Qo={TRANSCODER:"basis_transcoder.js",TRANSCODER_WASM:"basis_transcoder.wasm",ENCODER:"basis_encoder.js",ENCODER_WASM:"basis_encoder.wasm"};let Fp;async function Dp(t){ev(t.modules);const e=i3("basis");return e||(Fp||=OB(t),await Fp)}async function OB(t){let e=null,n=null;return[e,n]=await Promise.all([await hn(Qo.TRANSCODER,"textures",t),await hn(Qo.TRANSCODER_WASM,"textures",t)]),e=e||globalThis.BASIS,await FB(e,n)}function FB(t,e){const n={};return e&&(n.wasmBinary=e),Sa(()=>t(n),r=>{const{BasisFile:i,initializeBasis:s}=r;return s(),{BasisFile:i}})}let Fc;async function Up(t){const e=t.modules||{};return e.basisEncoder?e.basisEncoder:(Fc=Fc||DB(t),await Fc)}async function DB(t){let e=null,n=null;return[e,n]=await Promise.all([await hn(Qo.ENCODER,"textures",t),await hn(Qo.ENCODER_WASM,"textures",t)]),e=e||globalThis.BASIS,await UB(e,n)}function UB(t,e){const n={};return e&&(n.wasmBinary=e),Sa(()=>t(n),r=>{const{BasisFile:i,KTX2File:s,BasisEncoder:o,initializeBasis:a}=r;return a(),{BasisFile:i,KTX2File:s,BasisEncoder:o}})}const kB=32854,VB=32856,kp=36194,jB=33776,GB=33779,$B=37493,zB=35840,HB=35842,WB=36196,KB=35986,qB=34798,XB=37808,YB=36283,JB=36285,Vp=36492,ZB=["","WEBKIT_","MOZ_"],jp={WEBGL_compressed_texture_s3tc:["bc1-rgb-unorm-webgl","bc1-rgba-unorm","bc2-rgba-unorm","bc3-rgba-unorm"],WEBGL_compressed_texture_s3tc_srgb:["bc1-rgb-unorm-srgb-webgl","bc1-rgba-unorm-srgb","bc2-rgba-unorm-srgb","bc3-rgba-unorm-srgb"],EXT_texture_compression_rgtc:["bc4-r-unorm","bc4-r-snorm","bc5-rg-unorm","bc5-rg-snorm"],EXT_texture_compression_bptc:["bc6h-rgb-ufloat","bc6h-rgb-float","bc7-rgba-unorm","bc7-rgba-unorm-srgb"],WEBGL_compressed_texture_etc1:["etc1-rgb-unorm-webgl"],WEBGL_compressed_texture_etc:["etc2-rgb8unorm","etc2-rgb8unorm-srgb","etc2-rgb8a1unorm","etc2-rgb8a1unorm-srgb","etc2-rgba8unorm","etc2-rgba8unorm-srgb","eac-r11unorm","eac-r11snorm","eac-rg11unorm","eac-rg11snorm"],WEBGL_compressed_texture_pvrtc:["pvrtc-rgb4unorm-webgl","pvrtc-rgba4unorm-webgl","pvrtc-rgb2unorm-webgl","pvrtc-rgba2unorm-webgl"],WEBGL_compressed_texture_atc:["atc-rgb-unorm-webgl","atc-rgba-unorm-webgl","atc-rgbai-unorm-webgl"],WEBGL_compressed_texture_astc:["astc-4x4-unorm","astc-4x4-unorm-srgb","astc-5x4-unorm","astc-5x4-unorm-srgb","astc-5x5-unorm","astc-5x5-unorm-srgb","astc-6x5-unorm","astc-6x5-unorm-srgb","astc-6x6-unorm","astc-6x6-unorm-srgb","astc-8x5-unorm","astc-8x5-unorm-srgb","astc-8x6-unorm","astc-8x6-unorm-srgb","astc-8x8-unorm","astc-8x8-unorm-srgb","astc-10x5-unorm","astc-10x5-unorm-srgb","astc-10x6-unorm","astc-10x6-unorm-srgb","astc-10x8-unorm","astc-10x8-unorm-srgb","astc-10x10-unorm","astc-10x10-unorm-srgb","astc-12x10-unorm","astc-12x10-unorm-srgb","astc-12x12-unorm","astc-12x12-unorm-srgb"]};let no=null;function QB(t){if(!no){t=t||eO()||void 0,no=new Set;for(const e of ZB)for(const n in jp)if(t&&t.getExtension(`${e}${n}`))for(const r of jp[n])no.add(r)}return no}function eO(){try{return document.createElement("canvas").getContext("webgl")}catch{return null}}const St=[171,75,84,88,32,50,48,187,13,10,26,10];function tO(t){const e=new Uint8Array(t);return!(e.byteLength<St.length||e[0]!==St[0]||e[1]!==St[1]||e[2]!==St[2]||e[3]!==St[3]||e[4]!==St[4]||e[5]!==St[5]||e[6]!==St[6]||e[7]!==St[7]||e[8]!==St[8]||e[9]!==St[9]||e[10]!==St[10]||e[11]!==St[11])}let Gp=Promise.resolve();const Dv={etc1:{basisFormat:0,compressed:!0,format:WB,textureFormat:"etc1-rgb-unorm-webgl"},etc2:{basisFormat:1,compressed:!0,format:$B,textureFormat:"etc2-rgba8unorm"},bc1:{basisFormat:2,compressed:!0,format:jB,textureFormat:"bc1-rgb-unorm-webgl"},bc3:{basisFormat:3,compressed:!0,format:GB,textureFormat:"bc3-rgba-unorm"},bc4:{basisFormat:4,compressed:!0,format:YB,textureFormat:"bc4-r-unorm"},bc5:{basisFormat:5,compressed:!0,format:JB,textureFormat:"bc5-rg-unorm"},"bc7-m6-opaque-only":{basisFormat:6,compressed:!0,format:Vp,textureFormat:"bc7-rgba-unorm"},"bc7-m5":{basisFormat:6,compressed:!0,format:Vp,textureFormat:"bc7-rgba-unorm"},"pvrtc1-4-rgb":{basisFormat:8,compressed:!0,format:zB,textureFormat:"pvrtc-rgb4unorm-webgl"},"pvrtc1-4-rgba":{basisFormat:9,compressed:!0,format:HB,textureFormat:"pvrtc-rgba4unorm-webgl"},"astc-4x4":{basisFormat:10,compressed:!0,format:XB,textureFormat:"astc-4x4-unorm"},"atc-rgb":{basisFormat:11,compressed:!0,format:KB,textureFormat:"atc-rgb-unorm-webgl"},"atc-rgba-interpolated-alpha":{basisFormat:12,compressed:!0,format:qB,textureFormat:"atc-rgbai-unorm-webgl"},rgba32:{basisFormat:13,compressed:!1,format:VB,textureFormat:"rgba8unorm"},rgb565:{basisFormat:14,compressed:!1,format:kp,textureFormat:"rgb565unorm-webgl"},bgr565:{basisFormat:15,compressed:!1,format:kp,textureFormat:"rgb565unorm-webgl"},rgba4444:{basisFormat:16,compressed:!1,format:kB,textureFormat:"rgba4unorm-webgl"}};Object.freeze(Object.keys(Dv));async function nO(t){const e=Gp;let n;Gp=new Promise(r=>{n=r}),await e;try{return await t()}finally{n()}}async function rO(t,e={}){const n=iv(e);return await nO(async()=>{if(!e.basis?.containerFormat||e.basis.containerFormat==="auto"){if(tO(t)){const i=await Up(n);return $p(i.KTX2File,t,e)}const{BasisFile:r}=await Dp(n);return Dc(r,t,e)}if(e.basis.module==="encoder"){const r=await Up(n);return e.basis.containerFormat==="ktx2"?$p(r.KTX2File,t,e):Dc(r.BasisFile,t,e)}else{const{BasisFile:i}=await Dp(n);return Dc(i,t,e)}})}function Dc(t,e,n){const r=new t(new Uint8Array(e));try{if(!r.startTranscoding())throw new Error("Failed to start basis transcoding");const i=r.getNumImages(),s=[];for(let o=0;o<i;o++){const a=r.getNumLevels(o),c=[];for(let l=0;l<a;l++)c.push(iO(r,o,l,n));s.push(c)}return s}finally{r.close(),r.delete()}}function iO(t,e,n,r){const i=t.getImageWidth(e,n),s=t.getImageHeight(e,n),o=t.getHasAlpha(),{compressed:a,format:c,basisFormat:l,textureFormat:u}=Uv(r,o),f=t.getImageTranscodedSizeInBytes(e,n,l),h=new Uint8Array(f);if(!t.transcodeImage(h,e,n,l,0,0))throw new Error("failed to start Basis transcoding");return{shape:"texture-level",width:i,height:s,data:h,compressed:a,...c!==void 0?{format:c}:{},...u!==void 0?{textureFormat:u}:{},hasAlpha:o}}function $p(t,e,n){const r=new t(new Uint8Array(e));try{if(!r.startTranscoding())throw new Error("failed to start KTX2 transcoding");const i=r.getLevels(),s=[];for(let o=0;o<i;o++)s.push(sO(r,o,n));return[s]}finally{r.close(),r.delete()}}function sO(t,e,n){const{alphaFlag:r,height:i,width:s}=t.getImageLevelInfo(e,0,0),{compressed:o,format:a,basisFormat:c,textureFormat:l}=Uv(n,r),u=t.getImageTranscodedSizeInBytes(e,0,0,c),f=new Uint8Array(u);if(!t.transcodeImage(f,e,0,0,c,0,-1,-1))throw new Error("Failed to transcode KTX2 image");return{shape:"texture-level",width:s,height:i,data:f,compressed:o,...a!==void 0?{format:a}:{},...l!==void 0?{textureFormat:l}:{},levelSize:u,hasAlpha:r}}function Uv(t,e){let n=t.basis?.format||"auto";n==="auto"&&(n=t.basis?.supportedTextureFormats?$l(t.basis.supportedTextureFormats):$l()),typeof n=="object"&&(n=e?n.alpha:n.noAlpha);const r=n.toLowerCase(),i=Dv[r];if(!i)throw new Error(`Unknown Basis format ${n}`);return i}function $l(t=QB()){const e=new Set(t);return br(e,["astc-4x4-unorm","astc-4x4-unorm-srgb"])?"astc-4x4":br(e,["bc7-rgba-unorm","bc7-rgba-unorm-srgb"])?{alpha:"bc7-m5",noAlpha:"bc7-m6-opaque-only"}:br(e,["bc1-rgb-unorm-webgl","bc1-rgb-unorm-srgb-webgl","bc1-rgba-unorm","bc1-rgba-unorm-srgb","bc2-rgba-unorm","bc2-rgba-unorm-srgb","bc3-rgba-unorm","bc3-rgba-unorm-srgb"])?{alpha:"bc3",noAlpha:"bc1"}:br(e,["pvrtc-rgb4unorm-webgl","pvrtc-rgba4unorm-webgl","pvrtc-rgb2unorm-webgl","pvrtc-rgba2unorm-webgl"])?{alpha:"pvrtc1-4-rgba",noAlpha:"pvrtc1-4-rgb"}:br(e,["etc2-rgb8unorm","etc2-rgb8unorm-srgb","etc2-rgb8a1unorm","etc2-rgb8a1unorm-srgb","etc2-rgba8unorm","etc2-rgba8unorm-srgb","eac-r11unorm","eac-r11snorm","eac-rg11unorm","eac-rg11snorm"])?"etc2":e.has("etc1-rgb-unorm-webgl")?"etc1":br(e,["atc-rgb-unorm-webgl","atc-rgba-unorm-webgl","atc-rgbai-unorm-webgl"])?{alpha:"atc-rgba-interpolated-alpha",noAlpha:"atc-rgb"}:"rgb565"}function br(t,e){return e.some(n=>t.has(n))}const oO={dataType:null,batchType:null,name:"Basis",id:"basis",module:"textures",version:BB,worker:!0,extensions:["basis","ktx2"],mimeTypes:["application/octet-stream","image/ktx2"],tests:["sB"],binary:!0,options:{basis:{format:"auto",containerFormat:"auto",module:"transcoder"}}},aO={...oO,parse:rO},Hr=!0,zp=1735152710,Uf=12,ea=8,cO=1313821514,lO=5130562,uO=0,fO=0,hO=1;function dO(t,e=0){return`${String.fromCharCode(t.getUint8(e+0))}${String.fromCharCode(t.getUint8(e+1))}${String.fromCharCode(t.getUint8(e+2))}${String.fromCharCode(t.getUint8(e+3))}`}function pO(t,e=0,n={}){const r=new DataView(t),{magic:i=zp}=n,s=r.getUint32(e,!1);return s===i||s===zp}function mO(t,e,n=0,r={}){const i=new DataView(e),s=dO(i,n+0),o=i.getUint32(n+4,Hr),a=i.getUint32(n+8,Hr);switch(Object.assign(t,{header:{byteOffset:n,byteLength:a,hasBinChunk:!1},type:s,version:o,json:{},binChunks:[]}),n+=Uf,t.version){case 1:return gO(t,i,n);case 2:return bO(t,i,n,r={});default:throw new Error(`Invalid GLB version ${t.version}. Only supports version 1 and 2.`)}}function gO(t,e,n){yn(t.header.byteLength>Uf+ea);const r=e.getUint32(n+0,Hr),i=e.getUint32(n+4,Hr);return n+=ea,yn(i===uO),zl(t,e,n,r),n+=r,n+=Hl(t,e,n,t.header.byteLength),n}function bO(t,e,n,r){return yn(t.header.byteLength>Uf+ea),yO(t,e,n,r),n+t.header.byteLength}function yO(t,e,n,r){for(;n+8<=t.header.byteLength;){const i=e.getUint32(n+0,Hr),s=e.getUint32(n+4,Hr);switch(n+=ea,s){case cO:zl(t,e,n,i);break;case lO:Hl(t,e,n,i);break;case fO:r.strict||zl(t,e,n,i);break;case hO:r.strict||Hl(t,e,n,i);break}n+=gs(i,4)}return n}function zl(t,e,n,r){const i=new Uint8Array(e.buffer,n,r),o=new TextDecoder("utf8").decode(i);return t.json=JSON.parse(o),gs(r,4)}function Hl(t,e,n,r){return t.header.hasBinChunk=!0,t.binChunks.push({byteOffset:n,byteLength:r,arrayBuffer:e.buffer}),gs(r,4)}function kv(t,e,n){if(t.startsWith("data:")||t.startsWith("http:")||t.startsWith("https:"))return t;const i=n?.baseUrl||vO(e?.core?.baseUrl);if(!i)throw new Error(`'baseUrl' must be provided to resolve relative url ${t}`);return i.endsWith("/")?`${i}${t}`:`${i}/${t}`}function vO(t){if(!t)return;if(t.endsWith("/"))return t;const e=t.lastIndexOf("/");return e>=0?t.slice(0,e+1):""}var Hp=(function(){var t="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),r=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(n)?a(e):a(t),s,o=WebAssembly.instantiate(i,{}).then(function(v){s=v.instance,s.exports.__wasm_call_ctors()});function a(v){for(var y=new Uint8Array(v.length),b=0;b<v.length;++b){var _=v.charCodeAt(b);y[b]=_>96?_-97:_>64?_-39:_+4}for(var x=0,b=0;b<v.length;++b)y[x++]=y[b]<60?r[y[b]]:(y[b]-60)*64+y[++b];return y.buffer.slice(0,x)}function c(v,y,b,_,x,S,I){var L=v.exports.sbrk,N=_+3&-4,P=L(N*x),U=L(S.length),F=new Uint8Array(v.exports.memory.buffer);F.set(S,U);var G=y(P,_,x,U,S.length);if(G==0&&I&&I(P,N,x),b.set(F.subarray(P,P+_*x)),L(P-L(0)),G!=0)throw new Error("Malformed buffer data: "+G)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function d(v){var y={object:new Worker(v),pending:0,requests:{}};return y.object.onmessage=function(b){var _=b.data;y.pending-=_.count,y.requests[_.id][_.action](_.value),delete y.requests[_.id]},y}function p(v){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),b=new Blob([y],{type:"text/javascript"}),_=URL.createObjectURL(b),x=f.length;x<v;++x)f[x]=d(_);for(var x=v;x<f.length;++x)f[x].object.postMessage({});f.length=v,URL.revokeObjectURL(_)}function m(v,y,b,_,x){for(var S=f[0],I=1;I<f.length;++I)f[I].pending<S.pending&&(S=f[I]);return new Promise(function(L,N){var P=new Uint8Array(b),U=++h;S.pending+=v,S.requests[U]={resolve:L,reject:N},S.object.postMessage({id:U,count:v,size:y,source:P,mode:_,filter:x},[P.buffer])})}function g(v){var y=v.data;self.ready.then(function(b){if(!y.id)return self.close();try{var _=new Uint8Array(y.count*y.size);c(b,b.exports[y.mode],_,y.count,y.size,y.source,b.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:_},[_.buffer])}catch(x){self.postMessage({id:y.id,count:y.count,action:"reject",value:x})}})}return{ready:o,supported:!0,useWorkers:function(v){p(v)},decodeVertexBuffer:function(v,y,b,_,x){c(s,s.exports.meshopt_decodeVertexBuffer,v,y,b,_,s.exports[l[x]])},decodeIndexBuffer:function(v,y,b,_){c(s,s.exports.meshopt_decodeIndexBuffer,v,y,b,_)},decodeIndexSequence:function(v,y,b,_){c(s,s.exports.meshopt_decodeIndexSequence,v,y,b,_)},decodeGltfBuffer:function(v,y,b,_,x,S){c(s,s.exports[u[x]],v,y,b,_,s.exports[l[S]])},decodeGltfBufferAsync:function(v,y,b,_,x){return f.length>0?m(v,y,b,u[_],l[x]):o.then(function(){var S=new Uint8Array(v*y);return c(s,s.exports[u[_]],S,v,y,b,s.exports[l[x]]),S})}}})();function _O(t){return typeof t=="string"?t:["NONE","OCTAHEDRAL","QUATERNION","EXPONENTIAL","COLOR"][t]}async function xO(t,e,n,r,i,s="NONE"){await Hp.ready,Hp.decodeGltfBuffer(t,e,n,r,i,_O(s))}async function Vv(t,e,n){if(!e.gltf?.decompressMeshes||!e.gltf.loadBuffers)return;wO(t.json);const r=new He(t),i=t.json.bufferViews||[],s=i.map(o=>SO(r,o,n));await Promise.all(s);for(const o of i)r.removeObjectExtension(o,n);for(const o of t.json.buffers||[])r.removeObjectExtension(o,n);r.removeExtension(n)}function wO(t){const e=t.bufferViews||[];for(let r=0;r<e.length;r++){const i=e[r].extensions;if(i?.KHR_meshopt_compression&&i.EXT_meshopt_compression)throw new Error(`glTF bufferView ${r} cannot use both KHR_meshopt_compression and EXT_meshopt_compression.`)}const n=t.buffers||[];for(let r=0;r<n.length;r++){const i=n[r].extensions;if(i?.KHR_meshopt_compression&&i.EXT_meshopt_compression)throw new Error(`glTF buffer ${r} cannot use both KHR_meshopt_compression and EXT_meshopt_compression.`)}}async function SO(t,e,n){const r=t.getObjectExtension(e,n);if(!r)return;const{byteOffset:i=0,byteLength:s,byteStride:o,count:a,mode:c,filter:l="NONE",buffer:u}=r,f=t.gltf.buffers[u],h=t.gltf.buffers[e.buffer],d=new Uint8Array(f.arrayBuffer,f.byteOffset+i,s),p=new Uint8Array(h.arrayBuffer,h.byteOffset+(e.byteOffset||0),e.byteLength);await xO(p,a,o,d,c,l)}const jv="EXT_meshopt_compression";async function AO(t,e){await Vv(t,e,jv)}const TO=Object.freeze(Object.defineProperty({__proto__:null,decode:AO,name:jv},Symbol.toStringTag,{value:"Module"})),Gv="KHR_meshopt_compression";async function MO(t,e){await Vv(t,e,Gv)}const EO=Object.freeze(Object.defineProperty({__proto__:null,decode:MO,name:Gv},Symbol.toStringTag,{value:"Module"})),Sr="EXT_texture_webp",IO=Sr;function CO(t,e){const n=new He(t);if(!pP("image/webp")){if(n.getRequiredExtensions().includes(Sr))throw new Error(`gltf: Required extension ${Sr} not supported by browser`);return}const{json:r}=n;for(const i of r.textures||[]){const s=n.getObjectExtension(i,Sr);s&&(i.source=s.source),n.removeObjectExtension(i,Sr)}n.removeExtension(Sr)}const LO=Object.freeze(Object.defineProperty({__proto__:null,name:IO,preprocess:CO},Symbol.toStringTag,{value:"Module"})),Ar="EXT_texture_avif",RO=Ar;async function NO(t,e){const n=new He(t);if(!(await hP()).has("image/avif")){if(n.getRequiredExtensions().includes(Ar))throw new Error(`gltf: Required extension ${Ar} not supported by browser`);return}const{json:i}=n;for(const s of i.textures||[]){const o=n.getObjectExtension(s,Ar);o&&(s.source=o.source),n.removeObjectExtension(s,Ar)}n.removeExtension(Ar)}const PO=Object.freeze(Object.defineProperty({__proto__:null,name:RO,preprocess:NO},Symbol.toStringTag,{value:"Module"})),vo="KHR_texture_basisu",BO=vo;function OO(t,e){const n=new He(t),{json:r}=n;for(const i of r.textures||[]){const s=n.getObjectExtension(i,vo);s&&(i.source=s.source,n.removeObjectExtension(i,vo))}n.removeExtension(vo)}const FO=Object.freeze(Object.defineProperty({__proto__:null,name:BO,preprocess:OO},Symbol.toStringTag,{value:"Module"})),DO="1.5.6",UO="1.4.1",Uc=`https://www.gstatic.com/draco/versioned/decoders/${DO}`,Ye={DECODER:"draco_wasm_wrapper.js",DECODER_WASM:"draco_decoder.wasm",FALLBACK_DECODER:"draco_decoder.js",ENCODER:"draco_encoder.js"},Ai={[Ye.DECODER]:`${Uc}/${Ye.DECODER}`,[Ye.DECODER_WASM]:`${Uc}/${Ye.DECODER_WASM}`,[Ye.FALLBACK_DECODER]:`${Uc}/${Ye.FALLBACK_DECODER}`,[Ye.ENCODER]:`https://raw.githubusercontent.com/google/draco/${UO}/javascript/${Ye.ENCODER}`};let kc;async function kO(t={},e){const n=t.modules||{};return n.draco3d?kc||=Sa(()=>n.draco3d.createDecoderModule({}),r=>({draco:r})):kc||=VO(t,e),await kc}function Wp(t,e){if(t&&typeof t=="object"){if(t.default)return t.default;if(t[e])return t[e]}return t}async function VO(t,e){let n,r;switch(e){case"js":n=await hn(Ai[Ye.FALLBACK_DECODER],"draco",t,Ye.FALLBACK_DECODER);break;default:try{[n,r]=await Promise.all([await hn(Ai[Ye.DECODER],"draco",t,Ye.DECODER),await hn(Ai[Ye.DECODER_WASM],"draco",t,Ye.DECODER_WASM)])}catch{n=null,r=null}}return n=Wp(n,"DracoDecoderModule"),n=n||globalThis.DracoDecoderModule,!n&&!Bt&&([n,r]=await Promise.all([await hn(Ai[Ye.DECODER],"draco",{...t,useLocalLibraries:!0},Ye.DECODER),await hn(Ai[Ye.DECODER_WASM],"draco",{...t,useLocalLibraries:!0},Ye.DECODER_WASM)]),n=Wp(n,"DracoDecoderModule"),n=n||globalThis.DracoDecoderModule),await jO(n,r)}function jO(t,e){if(typeof t!="function")throw new Error("DracoDecoderModule could not be loaded");const n={};return e&&(n.wasmBinary=e),Sa(r=>t({...n,onModuleLoaded:r}),r=>({draco:r}))}const GO="4.5.5";function $O(t,e,n){const r=$v(e.metadata),i=[],s=zO(e.attributes);for(const o in t){const a=t[o],c=Kp(o,a,s[o]);i.push(c)}if(n){const o=Kp("indices",n);i.push(o)}return{fields:i,metadata:r}}function zO(t){const e={};for(const n in t){const r=t[n];e[r.name||"undefined"]=r}return e}function Kp(t,e,n){const r=n?$v(n.metadata):void 0;return xv(t,e,r)}function $v(t){Object.entries(t);const e={};for(const n in t)e[`${n}.string`]=JSON.stringify(t[n]);return e}const qp={POSITION:"POSITION",NORMAL:"NORMAL",COLOR:"COLOR_0",TEX_COORD:"TEXCOORD_0"},HO={1:Int8Array,2:Uint8Array,3:Int16Array,4:Uint16Array,5:Int32Array,6:Uint32Array,9:Float32Array},WO=4;class KO{draco;decoder;metadataQuerier;constructor(e){this.draco=e,this.decoder=new this.draco.Decoder,this.metadataQuerier=new this.draco.MetadataQuerier}destroy(){this.draco.destroy(this.decoder),this.draco.destroy(this.metadataQuerier)}parseSync(e,n={}){const r=new this.draco.DecoderBuffer;r.Init(new Int8Array(e),e.byteLength),this._disableAttributeTransforms(n);const i=this.decoder.GetEncodedGeometryType(r),s=i===this.draco.TRIANGULAR_MESH?new this.draco.Mesh:new this.draco.PointCloud;try{let o;switch(i){case this.draco.TRIANGULAR_MESH:o=this.decoder.DecodeBufferToMesh(r,s);break;case this.draco.POINT_CLOUD:o=this.decoder.DecodeBufferToPointCloud(r,s);break;default:throw new Error("DRACO: Unknown geometry type.")}if(!o.ok()||!s.ptr){const h=`DRACO decompression failed: ${o.error_msg()}`;throw new Error(h)}const a=this._getDracoLoaderData(s,i,n),c=this._getMeshData(s,a,n),l=CN(c.attributes),u=$O(c.attributes,a,c.indices);return{loader:"draco",loaderData:a,header:{vertexCount:s.num_points(),boundingBox:l},...c,schema:u}}finally{this.draco.destroy(r),s&&this.draco.destroy(s)}}_getDracoLoaderData(e,n,r){const i=this._getTopLevelMetadata(e),s=this._getDracoAttributes(e,r);return{geometry_type:n,num_attributes:e.num_attributes(),num_points:e.num_points(),num_faces:e instanceof this.draco.Mesh?e.num_faces():0,metadata:i,attributes:s}}_getDracoAttributes(e,n){const r={};for(let i=0;i<e.num_attributes();i++){const s=this.decoder.GetAttribute(e,i),o=this._getAttributeMetadata(e,i);r[s.unique_id()]={unique_id:s.unique_id(),attribute_type:s.attribute_type(),data_type:s.data_type(),num_components:s.num_components(),byte_offset:s.byte_offset(),byte_stride:s.byte_stride(),normalized:s.normalized(),attribute_index:i,metadata:o};const a=this._getQuantizationTransform(s,n);a&&(r[s.unique_id()].quantization_transform=a);const c=this._getOctahedronTransform(s,n);c&&(r[s.unique_id()].octahedron_transform=c)}return r}_getMeshData(e,n,r){const i=this._getMeshAttributes(n,e,r);if(!i.POSITION)throw new Error("DRACO: No position attribute found.");return e instanceof this.draco.Mesh?r.topology==="triangle-strip"?{topology:"triangle-strip",mode:4,attributes:i,indices:{value:this._getTriangleStripIndices(e),size:1}}:{topology:"triangle-list",mode:5,attributes:i,indices:{value:this._getTriangleListIndices(e),size:1}}:{topology:"point-list",mode:0,attributes:i}}_getMeshAttributes(e,n,r){const i={};for(const s of Object.values(e.attributes)){const o=this._deduceAttributeName(s,r);s.name=o;const a=this._getAttributeValues(n,s);if(a){const{value:c,size:l}=a;i[o]={value:c,size:l,byteOffset:s.byte_offset,byteStride:s.byte_stride,normalized:s.normalized}}}return i}_getTriangleListIndices(e){const r=e.num_faces()*3,i=r*WO,s=this.draco._malloc(i);try{return this.decoder.GetTrianglesUInt32Array(e,i,s),new Uint32Array(this.draco.HEAPF32.buffer,s,r).slice()}finally{this.draco._free(s)}}_getTriangleStripIndices(e){const n=new this.draco.DracoInt32Array;try{return this.decoder.GetTriangleStripsFromMesh(e,n),YO(n)}finally{this.draco.destroy(n)}}_getAttributeValues(e,n){const r=HO[n.data_type];if(!r)return console.warn(`DRACO: Unsupported attribute type ${n.data_type}`),null;const i=n.num_components,o=e.num_points()*i,a=o*r.BYTES_PER_ELEMENT,c=qO(this.draco,r);let l;const u=this.draco._malloc(a);try{const f=this.decoder.GetAttribute(e,n.attribute_index);this.decoder.GetAttributeDataArrayForAllPoints(e,f,c,a,u),l=new r(this.draco.HEAPF32.buffer,u,o).slice()}finally{this.draco._free(u)}return{value:l,size:i}}_deduceAttributeName(e,n){const r=e.unique_id;for(const[o,a]of Object.entries(n.extraAttributes||{}))if(a===r)return o;const i=e.attribute_type;for(const o in qp)if(this.draco[o]===i)return qp[o];const s=n.attributeNameEntry||"name";return e.metadata[s]?e.metadata[s].string:`CUSTOM_ATTRIBUTE_${r}`}_getTopLevelMetadata(e){const n=this.decoder.GetMetadata(e);return this._getDracoMetadata(n)}_getAttributeMetadata(e,n){const r=this.decoder.GetAttributeMetadata(e,n);return this._getDracoMetadata(r)}_getDracoMetadata(e){if(!e||!e.ptr)return{};const n={},r=this.metadataQuerier.NumEntries(e);for(let i=0;i<r;i++){const s=this.metadataQuerier.GetEntryName(e,i);n[s]=this._getDracoMetadataField(e,s)}return n}_getDracoMetadataField(e,n){const r=new this.draco.DracoInt32Array;try{this.metadataQuerier.GetIntEntryArray(e,n,r);const i=XO(r);return{int:this.metadataQuerier.GetIntEntry(e,n),string:this.metadataQuerier.GetStringEntry(e,n),double:this.metadataQuerier.GetDoubleEntry(e,n),intArray:i}}finally{this.draco.destroy(r)}}_disableAttributeTransforms(e){const{quantizedAttributes:n=[],octahedronAttributes:r=[]}=e,i=[...n,...r];for(const s of i)this.decoder.SkipAttributeTransform(this.draco[s])}_getQuantizationTransform(e,n){const{quantizedAttributes:r=[]}=n,i=e.attribute_type();if(r.map(o=>this.decoder[o]).includes(i)){const o=new this.draco.AttributeQuantizationTransform;try{if(o.InitFromAttribute(e))return{quantization_bits:o.quantization_bits(),range:o.range(),min_values:new Float32Array([1,2,3]).map(a=>o.min_value(a))}}finally{this.draco.destroy(o)}}return null}_getOctahedronTransform(e,n){const{octahedronAttributes:r=[]}=n,i=e.attribute_type();if(r.map(o=>this.decoder[o]).includes(i)){const o=new this.draco.AttributeQuantizationTransform;try{if(o.InitFromAttribute(e))return{quantization_bits:o.quantization_bits()}}finally{this.draco.destroy(o)}}return null}}function qO(t,e){switch(e){case Float32Array:return t.DT_FLOAT32;case Int8Array:return t.DT_INT8;case Int16Array:return t.DT_INT16;case Int32Array:return t.DT_INT32;case Uint8Array:return t.DT_UINT8;case Uint16Array:return t.DT_UINT16;case Uint32Array:return t.DT_UINT32;default:return t.DT_INVALID}}function XO(t){const e=t.size(),n=new Int32Array(e);for(let r=0;r<e;r++)n[r]=t.GetValue(r);return n}function YO(t){const e=t.size(),n=new Int32Array(e);for(let r=0;r<e;r++)n[r]=t.GetValue(r);return n}const JO={dataType:null,batchType:null,name:"Draco",id:"draco",module:"draco",version:GO,worker:!0,extensions:["drc"],mimeTypes:["application/octet-stream"],binary:!0,tests:["DRACO"],options:{draco:{decoderType:typeof WebAssembly=="object"?"wasm":"js",extraAttributes:{},attributeNameEntry:void 0}}},ZO={...JO,parse:QO};async function QO(t,e){const{draco:n}=await kO(iv(e),e?.draco?.decoderType||"wasm"),r=new KO(n);try{return r.parseSync(t,e?.draco)}finally{r.destroy()}}function eF(t){const e={};for(const n in t){const r=t[n];if(n!=="indices"){const i=zv(r);e[n]=i}}return e}function zv(t){const{buffer:e,size:n,count:r}=tF(t);return{value:e,size:n,byteOffset:0,count:r,type:Iv(n),componentType:Ca(e)}}function tF(t){let e=t,n=1,r=0;return t&&t.value&&(e=t.value,n=t.size||1),e&&(ArrayBuffer.isView(e)||(e=nF(e,Float32Array)),r=e.length/n),{buffer:e,size:n,count:r}}function nF(t,e,n=!1){return t?Array.isArray(t)?new e(t):n&&!(t instanceof e)?new e(t):t:null}const Fn="KHR_draco_mesh_compression",rF=Fn;function iF(t,e,n){const r=new He(t);for(const i of Hv(r))r.getObjectExtension(i,Fn)}async function sF(t,e,n){if(!e?.gltf?.decompressMeshes)return;const r=new He(t),i=[];for(const s of Hv(r))r.getObjectExtension(s,Fn)&&i.push(aF(r,s,e,n));await Promise.all(i),r.removeExtension(Fn)}function oF(t,e={}){const n=new He(t);for(const r of n.json.meshes||[])cF(r),n.addRequiredExtension(Fn)}async function aF(t,e,n,r){const i=t.getObjectExtension(e,Fn);if(!i)return;const s=t.getTypedArrayForBufferView(i.bufferView),o=sv(s.buffer,s.byteOffset),a={...n};delete a["3d-tiles"];const c=await H0(o,ZO,a,r),l=eF(c.attributes);for(const[u,f]of Object.entries(l))if(u in e.attributes){const h=e.attributes[u],d=t.getAccessor(h);d?.min&&d?.max&&(f.min=d.min,f.max=d.max)}e.attributes=l,c.indices&&(e.indices=zv(c.indices)),t.removeObjectExtension(e,Fn),lF(e)}function cF(t,e,n=4,r,i){if(!r.DracoWriter)throw new Error("options.gltf.DracoWriter not provided");const s=r.DracoWriter.encodeSync({attributes:t}),o=i?.parseSync?.({attributes:t}),a=r._addFauxAttributes(o.attributes),c=r.addBufferView(s);return{primitives:[{attributes:a,mode:n,extensions:{[Fn]:{bufferView:c,attributes:a}}}]}}function lF(t){if(!t.attributes&&Object.keys(t.attributes).length>0)throw new Error("glTF: Empty primitive detected: Draco decompression failure?")}function*Hv(t){for(const e of t.json.meshes||[])for(const n of e.primitives)yield n}const uF=Object.freeze(Object.defineProperty({__proto__:null,decode:sF,encode:oF,name:rF,preprocess:iF},Symbol.toStringTag,{value:"Module"})),fF={EPSILON:1e-12,debug:!1,precision:4,printTypes:!1,printDegrees:!1,printRowMajor:!0,_cartographicRadians:!1};globalThis.mathgl=globalThis.mathgl||{config:{...fF}};const Ot=globalThis.mathgl.config;function hF(t,{precision:e=Ot.precision}={}){return t=dF(t),`${parseFloat(t.toPrecision(e))}`}function ta(t){return Array.isArray(t)||ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Wv(t,e,n){const r=Ot.EPSILON;try{if(t===e)return!0;if(ta(t)&&ta(e)){if(t.length!==e.length)return!1;for(let i=0;i<t.length;++i)if(!Wv(t[i],e[i]))return!1;return!0}return t&&t.equals?t.equals(e):e&&e.equals?e.equals(t):typeof t=="number"&&typeof e=="number"?Math.abs(t-e)<=Ot.EPSILON*Math.max(1,Math.abs(t),Math.abs(e)):!1}finally{Ot.EPSILON=r}}function dF(t){return Math.round(t/Ot.EPSILON)*Ot.EPSILON}class Kv extends Array{clone(){return new this.constructor().copy(this)}fromArray(e,n=0){for(let r=0;r<this.ELEMENTS;++r)this[r]=e[r+n];return this.check()}toArray(e=[],n=0){for(let r=0;r<this.ELEMENTS;++r)e[n+r]=this[r];return e}toObject(e){return e}from(e){return Array.isArray(e)?this.copy(e):this.fromObject(e)}to(e){return e===this?this:ta(e)?this.toArray(e):this.toObject(e)}toTarget(e){return e?this.to(e):this}toFloat32Array(){return new Float32Array(this)}toString(){return this.formatString(Ot)}formatString(e){let n="";for(let r=0;r<this.ELEMENTS;++r)n+=(r>0?", ":"")+hF(this[r],e);return`${e.printTypes?this.constructor.name:""}[${n}]`}equals(e){if(!e||this.length!==e.length)return!1;for(let n=0;n<this.ELEMENTS;++n)if(!Wv(this[n],e[n]))return!1;return!0}exactEquals(e){if(!e||this.length!==e.length)return!1;for(let n=0;n<this.ELEMENTS;++n)if(this[n]!==e[n])return!1;return!0}negate(){for(let e=0;e<this.ELEMENTS;++e)this[e]=-this[e];return this.check()}lerp(e,n,r){if(r===void 0)return this.lerp(this,e,n);for(let i=0;i<this.ELEMENTS;++i){const s=e[i],o=typeof n=="number"?n:n[i];this[i]=s+r*(o-s)}return this.check()}min(e){for(let n=0;n<this.ELEMENTS;++n)this[n]=Math.min(e[n],this[n]);return this.check()}max(e){for(let n=0;n<this.ELEMENTS;++n)this[n]=Math.max(e[n],this[n]);return this.check()}clamp(e,n){for(let r=0;r<this.ELEMENTS;++r)this[r]=Math.min(Math.max(this[r],e[r]),n[r]);return this.check()}add(...e){for(const n of e)for(let r=0;r<this.ELEMENTS;++r)this[r]+=n[r];return this.check()}subtract(...e){for(const n of e)for(let r=0;r<this.ELEMENTS;++r)this[r]-=n[r];return this.check()}scale(e){if(typeof e=="number")for(let n=0;n<this.ELEMENTS;++n)this[n]*=e;else for(let n=0;n<this.ELEMENTS&&n<e.length;++n)this[n]*=e[n];return this.check()}multiplyByScalar(e){for(let n=0;n<this.ELEMENTS;++n)this[n]*=e;return this.check()}check(){if(Ot.debug&&!this.validate())throw new Error(`math.gl: ${this.constructor.name} some fields set to invalid numbers'`);return this}validate(){let e=this.length===this.ELEMENTS;for(let n=0;n<this.ELEMENTS;++n)e=e&&Number.isFinite(this[n]);return e}sub(e){return this.subtract(e)}setScalar(e){for(let n=0;n<this.ELEMENTS;++n)this[n]=e;return this.check()}addScalar(e){for(let n=0;n<this.ELEMENTS;++n)this[n]+=e;return this.check()}subScalar(e){return this.addScalar(-e)}multiplyScalar(e){for(let n=0;n<this.ELEMENTS;++n)this[n]*=e;return this.check()}divideScalar(e){return this.multiplyByScalar(1/e)}clampScalar(e,n){for(let r=0;r<this.ELEMENTS;++r)this[r]=Math.min(Math.max(this[r],e),n);return this.check()}get elements(){return this}}function pF(t,e){if(t.length!==e)return!1;for(let n=0;n<t.length;++n)if(!Number.isFinite(t[n]))return!1;return!0}function Tt(t){if(!Number.isFinite(t))throw new Error(`Invalid number ${JSON.stringify(t)}`);return t}function mF(t,e,n=""){if(Ot.debug&&!pF(t,e))throw new Error(`math.gl: ${n} some fields set to invalid numbers'`);return t}function Xp(t,e){if(!t)throw new Error(`math.gl assertion ${e}`)}class gF extends Kv{get x(){return this[0]}set x(e){this[0]=Tt(e)}get y(){return this[1]}set y(e){this[1]=Tt(e)}len(){return Math.sqrt(this.lengthSquared())}magnitude(){return this.len()}lengthSquared(){let e=0;for(let n=0;n<this.ELEMENTS;++n)e+=this[n]*this[n];return e}magnitudeSquared(){return this.lengthSquared()}distance(e){return Math.sqrt(this.distanceSquared(e))}distanceSquared(e){let n=0;for(let r=0;r<this.ELEMENTS;++r){const i=this[r]-e[r];n+=i*i}return Tt(n)}dot(e){let n=0;for(let r=0;r<this.ELEMENTS;++r)n+=this[r]*e[r];return Tt(n)}normalize(){const e=this.magnitude();if(e!==0)for(let n=0;n<this.ELEMENTS;++n)this[n]/=e;return this.check()}multiply(...e){for(const n of e)for(let r=0;r<this.ELEMENTS;++r)this[r]*=n[r];return this.check()}divide(...e){for(const n of e)for(let r=0;r<this.ELEMENTS;++r)this[r]/=n[r];return this.check()}lengthSq(){return this.lengthSquared()}distanceTo(e){return this.distance(e)}distanceToSquared(e){return this.distanceSquared(e)}getComponent(e){return Xp(e>=0&&e<this.ELEMENTS,"index is out of range"),Tt(this[e])}setComponent(e,n){return Xp(e>=0&&e<this.ELEMENTS,"index is out of range"),this[e]=n,this.check()}addVectors(e,n){return this.copy(e).add(n)}subVectors(e,n){return this.copy(e).subtract(n)}multiplyVectors(e,n){return this.copy(e).multiply(n)}addScaledVector(e,n){return this.add(new this.constructor(e).multiplyScalar(n))}}let na=typeof Float32Array<"u"?Float32Array:Array;function bF(){const t=new na(2);return na!=Float32Array&&(t[0]=0,t[1]=0),t}function yF(t,e,n){const r=e[0],i=e[1];return t[0]=n[0]*r+n[3]*i+n[6],t[1]=n[1]*r+n[4]*i+n[7],t}(function(){const t=bF();return function(e,n,r,i,s,o){let a,c;for(n||(n=2),r||(r=0),i?c=Math.min(i*n+r,e.length):c=e.length,a=r;a<c;a+=n)t[0]=e[a],t[1]=e[a+1],s(t,t,o),e[a]=t[0],e[a+1]=t[1];return e}})();function vF(t,e,n){const r=e[0],i=e[1],s=e[2],o=n[3]*r+n[7]*i+n[11]*s||1;return t[0]=(n[0]*r+n[4]*i+n[8]*s)/o,t[1]=(n[1]*r+n[5]*i+n[9]*s)/o,t[2]=(n[2]*r+n[6]*i+n[10]*s)/o,t}function _F(t,e,n){const r=e[0],i=e[1];return t[0]=n[0]*r+n[2]*i,t[1]=n[1]*r+n[3]*i,t[2]=e[2],t}function xF(t,e,n){const r=e[0],i=e[1],s=e[2];return t[0]=n[0]*r+n[3]*i+n[6]*s,t[1]=n[1]*r+n[4]*i+n[7]*s,t[2]=n[2]*r+n[5]*i+n[8]*s,t[3]=e[3],t}function wF(){const t=new na(3);return na!=Float32Array&&(t[0]=0,t[1]=0,t[2]=0),t}function SF(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function AF(t,e,n){const r=e[0],i=e[1],s=e[2],o=n[0],a=n[1],c=n[2];return t[0]=i*c-s*a,t[1]=s*o-r*c,t[2]=r*a-i*o,t}function TF(t,e,n){const r=e[0],i=e[1],s=e[2];let o=n[3]*r+n[7]*i+n[11]*s+n[15];return o=o||1,t[0]=(n[0]*r+n[4]*i+n[8]*s+n[12])/o,t[1]=(n[1]*r+n[5]*i+n[9]*s+n[13])/o,t[2]=(n[2]*r+n[6]*i+n[10]*s+n[14])/o,t}function qv(t,e,n){const r=e[0],i=e[1],s=e[2];return t[0]=r*n[0]+i*n[3]+s*n[6],t[1]=r*n[1]+i*n[4]+s*n[7],t[2]=r*n[2]+i*n[5]+s*n[8],t}function MF(t,e,n){const r=n[0],i=n[1],s=n[2],o=n[3],a=e[0],c=e[1],l=e[2];let u=i*l-s*c,f=s*a-r*l,h=r*c-i*a,d=i*h-s*f,p=s*u-r*h,m=r*f-i*u;const g=o*2;return u*=g,f*=g,h*=g,d*=2,p*=2,m*=2,t[0]=a+u+d,t[1]=c+f+p,t[2]=l+h+m,t}function EF(t,e,n,r){const i=[],s=[];return i[0]=e[0]-n[0],i[1]=e[1]-n[1],i[2]=e[2]-n[2],s[0]=i[0],s[1]=i[1]*Math.cos(r)-i[2]*Math.sin(r),s[2]=i[1]*Math.sin(r)+i[2]*Math.cos(r),t[0]=s[0]+n[0],t[1]=s[1]+n[1],t[2]=s[2]+n[2],t}function IF(t,e,n,r){const i=[],s=[];return i[0]=e[0]-n[0],i[1]=e[1]-n[1],i[2]=e[2]-n[2],s[0]=i[2]*Math.sin(r)+i[0]*Math.cos(r),s[1]=i[1],s[2]=i[2]*Math.cos(r)-i[0]*Math.sin(r),t[0]=s[0]+n[0],t[1]=s[1]+n[1],t[2]=s[2]+n[2],t}function CF(t,e,n,r){const i=[],s=[];return i[0]=e[0]-n[0],i[1]=e[1]-n[1],i[2]=e[2]-n[2],s[0]=i[0]*Math.cos(r)-i[1]*Math.sin(r),s[1]=i[0]*Math.sin(r)+i[1]*Math.cos(r),s[2]=i[2],t[0]=s[0]+n[0],t[1]=s[1]+n[1],t[2]=s[2]+n[2],t}function LF(t,e){const n=t[0],r=t[1],i=t[2],s=e[0],o=e[1],a=e[2],c=Math.sqrt((n*n+r*r+i*i)*(s*s+o*o+a*a)),l=c&&SF(t,e)/c;return Math.acos(Math.min(Math.max(l,-1),1))}(function(){const t=wF();return function(e,n,r,i,s,o){let a,c;for(n||(n=3),r||(r=0),i?c=Math.min(i*n+r,e.length):c=e.length,a=r;a<c;a+=n)t[0]=e[a],t[1]=e[a+1],t[2]=e[a+2],s(t,t,o),e[a]=t[0],e[a+1]=t[1],e[a+2]=t[2];return e}})();const Vc=[0,0,0];let ro;class kf extends gF{static get ZERO(){return ro||(ro=new kf(0,0,0),Object.freeze(ro)),ro}constructor(e=0,n=0,r=0){super(-0,-0,-0),arguments.length===1&&ta(e)?this.copy(e):(Ot.debug&&(Tt(e),Tt(n),Tt(r)),this[0]=e,this[1]=n,this[2]=r)}set(e,n,r){return this[0]=e,this[1]=n,this[2]=r,this.check()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this.check()}fromObject(e){return Ot.debug&&(Tt(e.x),Tt(e.y),Tt(e.z)),this[0]=e.x,this[1]=e.y,this[2]=e.z,this.check()}toObject(e){return e.x=this[0],e.y=this[1],e.z=this[2],e}get ELEMENTS(){return 3}get z(){return this[2]}set z(e){this[2]=Tt(e)}angle(e){return LF(this,e)}cross(e){return AF(this,this,e),this.check()}rotateX({radians:e,origin:n=Vc}){return EF(this,this,n,e),this.check()}rotateY({radians:e,origin:n=Vc}){return IF(this,this,n,e),this.check()}rotateZ({radians:e,origin:n=Vc}){return CF(this,this,n,e),this.check()}transform(e){return this.transformAsPoint(e)}transformAsPoint(e){return TF(this,this,e),this.check()}transformAsVector(e){return vF(this,this,e),this.check()}transformByMatrix3(e){return qv(this,this,e),this.check()}transformByMatrix2(e){return _F(this,this,e),this.check()}transformByQuaternion(e){return MF(this,this,e),this.check()}}class RF extends Kv{toString(){let e="[";if(Ot.printRowMajor){e+="row-major:";for(let n=0;n<this.RANK;++n)for(let r=0;r<this.RANK;++r)e+=` ${this[r*this.RANK+n]}`}else{e+="column-major:";for(let n=0;n<this.ELEMENTS;++n)e+=` ${this[n]}`}return e+="]",e}getElementIndex(e,n){return n*this.RANK+e}getElement(e,n){return this[n*this.RANK+e]}setElement(e,n,r){return this[n*this.RANK+e]=Tt(r),this}getColumn(e,n=new Array(this.RANK).fill(-0)){const r=e*this.RANK;for(let i=0;i<this.RANK;++i)n[i]=this[r+i];return n}setColumn(e,n){const r=e*this.RANK;for(let i=0;i<this.RANK;++i)this[r+i]=n[i];return this}}function NF(t,e){if(t===e){const n=e[1],r=e[2],i=e[5];t[1]=e[3],t[2]=e[6],t[3]=n,t[5]=e[7],t[6]=r,t[7]=i}else t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8];return t}function PF(t,e){const n=e[0],r=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=-u*s+a*c,d=l*s-o*c;let p=n*f+r*h+i*d;return p?(p=1/p,t[0]=f*p,t[1]=(-u*r+i*l)*p,t[2]=(a*r-i*o)*p,t[3]=h*p,t[4]=(u*n-i*c)*p,t[5]=(-a*n+i*s)*p,t[6]=d*p,t[7]=(-l*n+r*c)*p,t[8]=(o*n-r*s)*p,t):null}function BF(t){const e=t[0],n=t[1],r=t[2],i=t[3],s=t[4],o=t[5],a=t[6],c=t[7],l=t[8];return e*(l*s-o*c)+n*(-l*i+o*a)+r*(c*i-s*a)}function Yp(t,e,n){const r=e[0],i=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=n[0],d=n[1],p=n[2],m=n[3],g=n[4],v=n[5],y=n[6],b=n[7],_=n[8];return t[0]=h*r+d*o+p*l,t[1]=h*i+d*a+p*u,t[2]=h*s+d*c+p*f,t[3]=m*r+g*o+v*l,t[4]=m*i+g*a+v*u,t[5]=m*s+g*c+v*f,t[6]=y*r+b*o+_*l,t[7]=y*i+b*a+_*u,t[8]=y*s+b*c+_*f,t}function OF(t,e,n){const r=e[0],i=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=n[0],d=n[1];return t[0]=r,t[1]=i,t[2]=s,t[3]=o,t[4]=a,t[5]=c,t[6]=h*r+d*o+l,t[7]=h*i+d*a+u,t[8]=h*s+d*c+f,t}function FF(t,e,n){const r=e[0],i=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=Math.sin(n),d=Math.cos(n);return t[0]=d*r+h*o,t[1]=d*i+h*a,t[2]=d*s+h*c,t[3]=d*o-h*r,t[4]=d*a-h*i,t[5]=d*c-h*s,t[6]=l,t[7]=u,t[8]=f,t}function Jp(t,e,n){const r=n[0],i=n[1];return t[0]=r*e[0],t[1]=r*e[1],t[2]=r*e[2],t[3]=i*e[3],t[4]=i*e[4],t[5]=i*e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function DF(t,e){const n=e[0],r=e[1],i=e[2],s=e[3],o=n+n,a=r+r,c=i+i,l=n*o,u=r*o,f=r*a,h=i*o,d=i*a,p=i*c,m=s*o,g=s*a,v=s*c;return t[0]=1-f-p,t[3]=u-v,t[6]=h+g,t[1]=u+v,t[4]=1-l-p,t[7]=d-m,t[2]=h-g,t[5]=d+m,t[8]=1-l-f,t}var Wl;(function(t){t[t.COL0ROW0=0]="COL0ROW0",t[t.COL0ROW1=1]="COL0ROW1",t[t.COL0ROW2=2]="COL0ROW2",t[t.COL1ROW0=3]="COL1ROW0",t[t.COL1ROW1=4]="COL1ROW1",t[t.COL1ROW2=5]="COL1ROW2",t[t.COL2ROW0=6]="COL2ROW0",t[t.COL2ROW1=7]="COL2ROW1",t[t.COL2ROW2=8]="COL2ROW2"})(Wl||(Wl={}));const UF=Object.freeze([1,0,0,0,1,0,0,0,1]);class vs extends RF{static get IDENTITY(){return VF()}static get ZERO(){return kF()}get ELEMENTS(){return 9}get RANK(){return 3}get INDICES(){return Wl}constructor(e,...n){super(-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):n.length>0?this.copy([e,...n]):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this.check()}identity(){return this.copy(UF)}fromObject(e){return this.check()}fromQuaternion(e){return DF(this,e),this.check()}set(e,n,r,i,s,o,a,c,l){return this[0]=e,this[1]=n,this[2]=r,this[3]=i,this[4]=s,this[5]=o,this[6]=a,this[7]=c,this[8]=l,this.check()}setRowMajor(e,n,r,i,s,o,a,c,l){return this[0]=e,this[1]=i,this[2]=a,this[3]=n,this[4]=s,this[5]=c,this[6]=r,this[7]=o,this[8]=l,this.check()}determinant(){return BF(this)}transpose(){return NF(this,this),this.check()}invert(){return PF(this,this),this.check()}multiplyLeft(e){return Yp(this,e,this),this.check()}multiplyRight(e){return Yp(this,this,e),this.check()}rotate(e){return FF(this,this,e),this.check()}scale(e){return Array.isArray(e)?Jp(this,this,e):Jp(this,this,[e,e]),this.check()}translate(e){return OF(this,this,e),this.check()}transform(e,n){let r;switch(e.length){case 2:r=yF(n||[-0,-0],e,this);break;case 3:r=qv(n||[-0,-0,-0],e,this);break;case 4:r=xF(n||[-0,-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return mF(r,e.length),r}transformVector(e,n){return this.transform(e,n)}transformVector2(e,n){return this.transform(e,n)}transformVector3(e,n){return this.transform(e,n)}}let io,so=null;function kF(){return io||(io=new vs([0,0,0,0,0,0,0,0,0]),Object.freeze(io)),io}function VF(){return so||(so=new vs,Object.freeze(so)),so}const Wr="KHR_texture_transform",jF=Wr,oo=new kf,GF=new vs,$F=new vs;async function zF(t,e){const n=new He(t);if(!n.hasExtension(Wr)||!e.gltf?.loadBuffers)return;const i=t.json.materials||[];for(let s=0;s<i.length;s++)HF(s,t,n);i.some(s=>Vf(s).length>0)||n.removeExtension(Wr)}function HF(t,e,n){const r=e.json.materials?.[t],i=Vf(r),s=new Map;let o=WF(e);for(const a of i){const c=a.extensions?.[Wr];if(c){const l=c.texCoord??a.texCoord??0,u=KF(l,c);let f=s.get(u);if(!f){if(f={sourceTexCoord:l,texCoord:o,matrix:ZF(c)},!qF(e,t,f))continue;o++,s.set(u,f)}a.texCoord=f.texCoord,n.removeObjectExtension(a,Wr),a.extensions&&Object.keys(a.extensions).length===0&&delete a.extensions}}}function Vf(t){if(!t||typeof t!="object")return[];const e=t,n=[],r=e.extensions;Number.isFinite(e.index)&&r?.[Wr]&&n.push(e);for(const[i,s]of Object.entries(e))i!=="extras"&&n.push(...Vf(s));return n}function WF(t){let e=-1;for(const n of t.json.meshes||[])for(const r of n.primitives)for(const i of Object.keys(r.attributes)){const s=/^TEXCOORD_(\d+)$/.exec(i);s&&(e=Math.max(e,Number(s[1])))}return e+1}function KF(t,e){const{offset:n=[0,0],rotation:r=0,scale:i=[1,1]}=e;return JSON.stringify([t,n,r,i])}function qF(t,e,n){const r=[],i=t.json.meshes||[];for(const s of i)for(const o of s.primitives){const a=o.material;Number.isFinite(a)&&e===a&&r.push(o)}if(r.length===0||r.some(s=>!XF(t,s,n.sourceTexCoord)))return!1;for(const s of r)YF(t,s,n);return!0}function XF(t,e,n){const r=e.attributes[`TEXCOORD_${n}`];if(!Number.isFinite(r))return!1;const i=t.json.accessors?.[r];if(!i||i.bufferView===void 0||i.sparse)return!1;const s=t.json.bufferViews?.[i.bufferView];return!!(s&&t.buffers[s.buffer])}function YF(t,e,n){const{sourceTexCoord:r,texCoord:i,matrix:s}=n,o=e.attributes[`TEXCOORD_${r}`];if(Number.isFinite(o)){const a=t.json.accessors?.[o];if(a&&a.bufferView!==void 0){const c=t.json.bufferViews?.[a.bufferView];if(c){const{arrayBuffer:l,byteOffset:u}=t.buffers[c.buffer],f=(u||0)+(a.byteOffset||0)+(c.byteOffset||0),{ArrayType:h,length:d}=Cv(a,c),p=Ev[a.componentType],m=Mv[a.type],g=c.byteStride||p*m,v=new Float32Array(d);for(let y=0;y<a.count;y++){const b=new h(l,f+y*g,2);oo.set(b[0],b[1],1),oo.transformByMatrix3(s),v.set([oo[0],oo[1]],y*m)}JF(i,a,e,t,v)}}}}function JF(t,e,n,r,i){r.buffers.push({arrayBuffer:bs(i.buffer),byteOffset:0,byteLength:i.buffer.byteLength}),r.json.bufferViews=r.json.bufferViews||[];const s=r.json.bufferViews;s.push({buffer:r.buffers.length-1,byteLength:i.buffer.byteLength,byteOffset:0});const o=r.json.accessors;o&&(o.push({bufferView:s?.length-1,byteOffset:0,componentType:5126,count:e.count,type:"VEC2"}),n.attributes[`TEXCOORD_${t}`]=o.length-1)}function ZF(t){const{offset:e=[0,0],rotation:n=0,scale:r=[1,1]}=t,i=new vs().set(1,0,0,0,1,0,e[0],e[1],1),s=GF.set(Math.cos(n),Math.sin(n),0,-Math.sin(n),Math.cos(n),0,0,0,1),o=$F.set(r[0],0,0,0,r[1],0,0,0,1);return i.multiplyRight(s).multiplyRight(o)}const QF=Object.freeze(Object.defineProperty({__proto__:null,decode:zF,name:jF},Symbol.toStringTag,{value:"Module"})),Zn="KHR_lights_punctual",eD=Zn;async function tD(t){const e=new He(t),{json:n}=e,r=e.getExtension(Zn);r&&(e.json.lights=r.lights,e.removeExtension(Zn));for(const i of n.nodes||[]){const s=e.getObjectExtension(i,Zn);s&&(i.light=s.light),e.removeObjectExtension(i,Zn)}}async function nD(t){const e=new He(t),{json:n}=e;if(n.lights){const r=e.addExtension(Zn);Nt(!r.lights),r.lights=n.lights,delete n.lights}if(e.json.lights){for(const r of e.json.lights){const i=r.node;e.addObjectExtension(i,Zn,r)}delete e.json.lights}}const rD=Object.freeze(Object.defineProperty({__proto__:null,decode:tD,encode:nD,name:eD},Symbol.toStringTag,{value:"Module"})),rs="KHR_materials_unlit",iD=rs;async function sD(t){const e=new He(t),{json:n}=e;for(const r of n.materials||[])r.extensions&&r.extensions.KHR_materials_unlit&&(r.unlit=!0),e.removeObjectExtension(r,rs);e.removeExtension(rs)}function oD(t){const e=new He(t),{json:n}=e;if(e.materials)for(const r of n.materials||[])r.unlit&&(delete r.unlit,e.addObjectExtension(r,rs,{}),e.addExtension(rs))}const aD=Object.freeze(Object.defineProperty({__proto__:null,decode:sD,encode:oD,name:iD},Symbol.toStringTag,{value:"Module"})),Ci="KHR_techniques_webgl",cD=Ci;async function lD(t){const e=new He(t),{json:n}=e,r=e.getExtension(Ci);if(r){const i=fD(r,e);for(const s of n.materials||[]){const o=e.getObjectExtension(s,Ci);o&&(s.technique=Object.assign({},o,i[o.technique]),s.technique.values=hD(s.technique,e)),e.removeObjectExtension(s,Ci)}e.removeExtension(Ci)}}async function uD(t,e){}function fD(t,e){const{programs:n=[],shaders:r=[],techniques:i=[]}=t,s=new TextDecoder;return r.forEach(o=>{if(Number.isFinite(o.bufferView))o.code=s.decode(e.getTypedArrayForBufferView(o.bufferView));else throw new Error("KHR_techniques_webgl: no shader code")}),n.forEach(o=>{o.fragmentShader=r[o.fragmentShader],o.vertexShader=r[o.vertexShader]}),i.forEach(o=>{o.program=n[o.program]}),i}function hD(t,e){const n=Object.assign({},t.values);return Object.keys(t.uniforms||{}).forEach(r=>{t.uniforms[r].value&&!(r in n)&&(n[r]=t.uniforms[r].value)}),Object.keys(n).forEach(r=>{typeof n[r]=="object"&&n[r].index!==void 0&&(n[r].texture=e.getTexture(n[r].index))}),n}const dD=Object.freeze(Object.defineProperty({__proto__:null,decode:lD,encode:uD,name:cD},Symbol.toStringTag,{value:"Module"})),Xv=[mB,VP,EO,TO,PO,LO,FO,uF,rD,aD,dD,QF,NB];async function pD(t,e={},n){const r=Xv.filter(i=>Yv(i.name,e));for(const i of r)await i.preprocess?.(t,e,n)}async function mD(t,e={},n){const r=Xv.filter(i=>Yv(i.name,e));for(const i of r)await i.decode?.(t,e,n)}function Yv(t,e){const n=e?.gltf?.excludeExtensions||{};return!(t in n&&!n[t])}const jc="KHR_binary_glTF";function gD(t){const e=new He(t),{json:n}=e;for(const r of n.images||[]){const i=e.getObjectExtension(r,jc);i&&Object.assign(r,i),e.removeObjectExtension(r,jc)}n.buffers&&n.buffers[0]&&delete n.buffers[0].uri,e.removeExtension(jc)}const Zp={accessors:"accessor",animations:"animation",buffers:"buffer",bufferViews:"bufferView",images:"image",materials:"material",meshes:"mesh",nodes:"node",samplers:"sampler",scenes:"scene",skins:"skin",textures:"texture"},bD={accessor:"accessors",animations:"animation",buffer:"buffers",bufferView:"bufferViews",image:"images",material:"materials",mesh:"meshes",node:"nodes",sampler:"samplers",scene:"scenes",skin:"skins",texture:"textures"};class yD{idToIndexMap={animations:{},accessors:{},buffers:{},bufferViews:{},images:{},materials:{},meshes:{},nodes:{},samplers:{},scenes:{},skins:{},textures:{}};json;normalize(e,n){this.json=e.json;const r=e.json;switch(r.asset&&r.asset.version){case"2.0":return;case void 0:case"1.0":break;default:console.warn(`glTF: Unknown version ${r.asset.version}`);return}if(!n.normalize)throw new Error("glTF v1 is not supported.");console.warn("Converting glTF v1 to glTF v2 format. This is experimental and may fail."),this._addAsset(r),this._convertTopLevelObjectsToArrays(r),gD(e),this._convertObjectIdsToArrayIndices(r),this._updateObjects(r),this._updateMaterial(r)}_addAsset(e){e.asset=e.asset||{},e.asset.version="2.0",e.asset.generator=e.asset.generator||"Normalized to glTF 2.0 by loaders.gl"}_convertTopLevelObjectsToArrays(e){for(const n in Zp)this._convertTopLevelObjectToArray(e,n)}_convertTopLevelObjectToArray(e,n){const r=e[n];if(!(!r||Array.isArray(r))){e[n]=[];for(const i in r){const s=r[i];s.id=s.id||i;const o=e[n].length;e[n].push(s),this.idToIndexMap[n][i]=o}}}_convertObjectIdsToArrayIndices(e){for(const n in Zp)this._convertIdsToIndices(e,n);"scene"in e&&(e.scene=this._convertIdToIndex(e.scene,"scene"));for(const n of e.textures)this._convertTextureIds(n);for(const n of e.meshes)this._convertMeshIds(n);for(const n of e.nodes)this._convertNodeIds(n);for(const n of e.scenes)this._convertSceneIds(n)}_convertTextureIds(e){e.source&&(e.source=this._convertIdToIndex(e.source,"image"))}_convertMeshIds(e){for(const n of e.primitives){const{attributes:r,indices:i,material:s}=n;for(const o in r)r[o]=this._convertIdToIndex(r[o],"accessor");i&&(n.indices=this._convertIdToIndex(i,"accessor")),s&&(n.material=this._convertIdToIndex(s,"material"))}}_convertNodeIds(e){e.children&&(e.children=e.children.map(n=>this._convertIdToIndex(n,"node"))),e.meshes&&(e.meshes=e.meshes.map(n=>this._convertIdToIndex(n,"mesh")))}_convertSceneIds(e){e.nodes&&(e.nodes=e.nodes.map(n=>this._convertIdToIndex(n,"node")))}_convertIdsToIndices(e,n){e[n]||(console.warn(`gltf v1: json doesn't contain attribute ${n}`),e[n]=[]);for(const r of e[n])for(const i in r){const s=r[i],o=this._convertIdToIndex(s,i);r[i]=o}}_convertIdToIndex(e,n){const r=bD[n];if(r in this.idToIndexMap){const i=this.idToIndexMap[r][e];if(!Number.isFinite(i))throw new Error(`gltf v1: failed to resolve ${n} with id ${e}`);return i}return e}_updateObjects(e){for(const n of this.json.buffers)delete n.type}_updateMaterial(e){for(const n of e.materials){n.pbrMetallicRoughness={baseColorFactor:[1,1,1,1],metallicFactor:1,roughnessFactor:1};const r=n.values?.tex||n.values?.texture2d_0||n.values?.diffuseTex,i=e.textures.findIndex(s=>s.id===r);i!==-1&&(n.pbrMetallicRoughness.baseColorTexture={index:i})}}}function vD(t,e={}){return new yD().normalize(t,e)}function _D(t,e){const n=t.basis,r=n?.format;return{...t,core:{...t.core,mimeType:e},basis:{...n,format:r&&r!=="auto"?r:$l(n?.supportedTextureFormats)}}}async function xD(t,e,n=0,r,i){return wD(t,e,n,r),vD(t,{normalize:r?.gltf?.normalize}),await pD(t,r,i),r?.gltf?.loadBuffers&&t.json.buffers&&await SD(t,r,i),r?.gltf?.loadImages&&await AD(t,r,i),await mD(t,r,i),t}function wD(t,e,n,r){if(r.core?.baseUrl&&(t.baseUri=r.core?.baseUrl),e instanceof ArrayBuffer&&!pO(e,n,r.glb)&&(e=new TextDecoder().decode(e)),typeof e=="string")t.json=M3(e);else if(e instanceof ArrayBuffer){const o={};n=mO(o,e,n,r.glb),Nt(o.type==="glTF",`Invalid GLB magic string ${o.type}`),t._glb=o,t.json=o.json}else Nt(!1,"GLTF: must be ArrayBuffer or string");const i=t.json.buffers||[];if(t.buffers=new Array(i.length).fill(null),t._glb&&t._glb.header.hasBinChunk){const{binChunks:o}=t._glb;t.buffers[0]={arrayBuffer:o[0].arrayBuffer,byteOffset:o[0].byteOffset,byteLength:o[0].byteLength}}const s=t.json.images||[];t.images=new Array(s.length).fill({})}async function SD(t,e,n){const r=t.json.buffers||[];for(let i=0;i<r.length;++i){const s=r[i];if(s.uri){const{fetch:o}=n;Nt(o);const a=kv(s.uri,e,n),l=await(await n?.fetch?.(a))?.arrayBuffer?.();t.buffers[i]={arrayBuffer:l,byteOffset:0,byteLength:l.byteLength},delete s.uri}else t.buffers[i]===null&&(t.buffers[i]={arrayBuffer:new ArrayBuffer(s.byteLength),byteOffset:0,byteLength:s.byteLength})}}async function AD(t,e,n){const r=TD(t),i=t.json.images||[],s=[];for(const o of r)s.push(MD(t,i[o],o,e,n));return await Promise.all(s)}function TD(t){const e=new Set,n=t.json.textures||[];for(const r of n)r.source!==void 0&&e.add(r.source);return Array.from(e).sort()}async function MD(t,e,n,r,i){let s;if(e.uri&&!e.hasOwnProperty("bufferView")){const c=kv(e.uri,r,i),{fetch:l}=i;s=await(await l(c)).arrayBuffer(),e.bufferView={data:s}}if(Number.isFinite(e.bufferView)){const c=TP(t.json,t.buffers,e.bufferView);s=sv(c.buffer,c.byteOffset,c.byteLength)}Nt(s,"glTF image has no data");const o=_D(r,e.mimeType);let a=await H0(s,[uP,aO],o,i);a&&a[0]&&(a={compressed:!0,mipmaps:!1,width:a[0].width,height:a[0].height,data:a[0]}),t.images=t.images||[],t.images[n]=a}const Kl={dataType:null,batchType:null,name:"glTF",id:"gltf",module:"gltf",version:PB,extensions:["gltf","glb"],mimeTypes:["model/gltf+json","model/gltf-binary"],text:!0,binary:!0,tests:["glTF"],parse:ED,options:{gltf:{normalize:!0,loadBuffers:!0,loadImages:!0,decompressMeshes:!0}}};async function ED(t,e={},n){const r={...Kl.options,...e};r.gltf={...Kl.options.gltf,...r.gltf};const i=e?.glb?.byteOffset||0;return await xD({},t,i,r,n)}function ID(t){const e=new qM,r=t.extensions?.KHR_xmp_json_ld?.packets||[],i=[["asset",[t.asset]],["scene",t.scenes||[]],["node",t.nodes||[]],["mesh",t.meshes||[]],["material",t.materials||[]],["image",t.images||[]],["animation",t.animations||[]]];for(const[s,o]of i)o.forEach((a,c)=>{const l=a?.extensions?.KHR_xmp_json_ld;if(!l)return;const u=l.packet;if(!Number.isInteger(u)||u<0||u>=r.length)throw new Error(`glTF: invalid XMP packet index ${u}`);const f=r[u];if(!f||typeof f!="object"||Array.isArray(f))throw new Error(`glTF: invalid XMP packet ${u}`);e.set(s,c,f)});return e}const Gc="KHR_physics_rigid_bodies";function yr(t){if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Expected joint object");return t}function ao(t,e){for(const n of Object.keys(t))if(!e.includes(n)&&!["extras","name"].includes(n))throw new Error(`Unsupported joint field: ${n}`)}function It(t){if(t!==void 0){if(typeof t!="number"||!Number.isFinite(t))throw new Error("Expected joint number");return t}}function co(t){if(t===void 0)return[];if(!Array.isArray(t))throw new Error("Expected joint list");return t}function CD(t,e){const n=t.nodes??[],r=yr(t.extensions?.[Gc]??{}),i=co(r.physicsJoints),s=[],o=[];for(const a of e.keys()){const c=n[a].extensions?.[Gc],l=c===void 0?void 0:yr(c).joint;if(l!==void 0)try{const u=yr(l);ao(u,["joint","connectedNode","enableCollision"]);const f=It(u.joint),h=It(u.connectedNode);if(f===void 0||!Number.isInteger(f)||!i[f]||h===void 0)throw new Error("Invalid joint reference");if(u.enableCollision!==void 0&&typeof u.enableCollision!="boolean")throw new Error("Invalid connected collision flag");const d=yr(i[f]);ao(d,["limits","drives"]);const p=e.get(a),m=e.get(h);if(!p||!m)throw new Error("Joint attachment must be in the selected scene");const g=[],v=[];for(const y of co(d.limits)){const b=yr(y);if(ao(b,["linearAxes","angularAxes","min","max","stiffness","damping"]),b.linearAxes===void 0==(b.angularAxes===void 0))throw new Error("A limit needs exactly one axis kind");const _=co(b.linearAxes??b.angularAxes).map(x=>{if(typeof x!="number")throw new Error("Invalid limit axis");return x});g.push({axes:_,angular:b.angularAxes!==void 0,minimum:It(b.min),maximum:It(b.max),stiffness:It(b.stiffness),damping:It(b.damping)})}for(const y of co(d.drives)){const b=yr(y);if(ao(b,["type","mode","axis","maxForce","positionTarget","velocityTarget","stiffness","damping"]),!["linear","angular"].includes(String(b.type))||b.mode!=="force"&&b.mode!=="acceleration")throw new Error("Invalid drive type");if(b.positionTarget===void 0!=(b.stiffness===void 0)||b.velocityTarget===void 0!=(b.damping===void 0))throw new Error("Drive targets require matching response coefficients");const _=It(b.axis);if(_===void 0)throw new Error("Missing drive axis");v.push({angular:b.type==="angular",axis:_,mode:b.mode==="acceleration"?"acceleration":"force",maximumForce:It(b.maxForce),positionTarget:It(b.positionTarget),velocityTarget:It(b.velocityTarget),stiffness:It(b.stiffness),damping:It(b.damping)})}s.push({nodeIndex:a,connectedNodeIndex:h,jointIndex:f,joint:{id:n[a].name??`node-${a}`,first:p,second:m,limits:g,drives:v,collideConnected:u.enableCollision===!0}})}catch(u){o.push({code:"unsupported-or-invalid-joint",path:`/nodes/${a}/extensions/${Gc}/joint`,message:u instanceof Error?u.message:String(u)})}}return{declarations:s,issues:o}}const LD=`
struct VertexInputs {
  @location(0) positions: vec3f,
#ifdef HAS_NORMALS
  @location(1) normals: vec3f,
#endif
#ifdef HAS_TANGENTS
  @location(2) TANGENT: vec4f,
#endif
#ifdef HAS_UV
  @location(3) texCoords: vec2f,
#endif
#ifdef HAS_UV_1
  @location(4) texCoords1: vec2f,
#endif
#ifdef HAS_SKIN
  @location(5) JOINTS_0: vec4u,
  @location(6) WEIGHTS_0: vec4f,
#endif
#ifdef HAS_SKIN_1
  @location(7) JOINTS_1: vec4u,
  @location(8) WEIGHTS_1: vec4f,
#endif
#ifdef HAS_GLTF_INSTANCING
  @location(9) instanceModelMatrixCol0: vec4f,
  @location(10) instanceModelMatrixCol1: vec4f,
  @location(11) instanceModelMatrixCol2: vec4f,
  @location(12) instanceModelMatrixCol3: vec4f,
  @builtin(instance_index) instanceIndex: u32,
#else
#ifdef HAS_INSTANCED_MORPH
  @builtin(instance_index) instanceIndex: u32,
#endif
#endif
#ifdef HAS_GPU_CROWD_ANIMATION
  @location(13) instanceAnimationFrames: vec4f,
  @location(14) instanceAnimationBlend: vec4f,
#endif
#ifdef HAS_INSTANCED_MORPH
  @builtin(vertex_index) vertexIndex: u32,
#endif
};

struct FragmentInputs {
  @builtin(position) position: vec4f,
  @location(0) pbrPosition: vec3f,
  @location(1) pbrUV0: vec2f,
  @location(2) pbrUV1: vec2f,
  @location(3) pbrNormal: vec3f,
#ifdef HAS_TANGENTS
  @location(4) pbrTangent: vec4f,
#endif
};

#ifdef HAS_GLTF_INSTANCING
fn getGLTFInstanceNormalMatrix(matrix: mat3x3f) -> mat3x3f {
  let firstCofactor = cross(matrix[1], matrix[2]);
  let inverseDeterminant = 1.0 / dot(matrix[0], firstCofactor);
  return mat3x3f(
    firstCofactor,
    cross(matrix[2], matrix[0]),
    cross(matrix[0], matrix[1])
  ) * inverseDeterminant;
}
#endif

@vertex
fn vertexMain(inputs: VertexInputs) -> FragmentInputs {
  var outputs: FragmentInputs;
  var position = vec4f(inputs.positions, 1.0);
  var normal = vec3f(0.0, 0.0, 1.0);
  var tangent = vec4f(1.0, 0.0, 0.0, 1.0);
  var uv0 = vec2f(0.0, 0.0);
  var uv1 = vec2f(0.0, 0.0);

#ifdef HAS_NORMALS
  normal = inputs.normals;
#endif
#ifdef HAS_UV
  uv0 = inputs.texCoords;
#endif
#ifdef HAS_UV_1
  uv1 = inputs.texCoords1;
#endif
#ifdef HAS_TANGENTS
  tangent = inputs.TANGENT;
#endif

#ifdef HAS_INSTANCED_MORPH
  var animationFrames = vec4f(0.0);
  var animationBlend = vec4f(0.0);
#ifdef HAS_GPU_CROWD_ANIMATION
  animationFrames = inputs.instanceAnimationFrames;
  animationBlend = inputs.instanceAnimationBlend;
#endif
  position = vec4f(
    position.xyz + getGPUCrowdMorphDelta(
      inputs.instanceIndex,
      inputs.vertexIndex,
      0u,
      u32(CROWD_MORPH_VERTEX_COUNT),
      u32(CROWD_MORPH_TARGET_COUNT),
      u32(CROWD_ANIMATION_JOINT_COUNT),
      animationFrames,
      animationBlend,
      u32(CROWD_ANIMATION_FRAME_STRIDE)
    ),
    1.0
  );
#ifdef HAS_NORMALS
  normal = normalize(normal + getGPUCrowdMorphDelta(
    inputs.instanceIndex,
    inputs.vertexIndex,
    1u,
    u32(CROWD_MORPH_VERTEX_COUNT),
    u32(CROWD_MORPH_TARGET_COUNT),
    u32(CROWD_ANIMATION_JOINT_COUNT),
    animationFrames,
    animationBlend,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  ));
#endif
#ifdef HAS_TANGENTS
  tangent = vec4f(normalize(tangent.xyz + getGPUCrowdMorphDelta(
    inputs.instanceIndex,
    inputs.vertexIndex,
    2u,
    u32(CROWD_MORPH_VERTEX_COUNT),
    u32(CROWD_MORPH_TARGET_COUNT),
    u32(CROWD_ANIMATION_JOINT_COUNT),
    animationFrames,
    animationBlend,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  )), tangent.w);
#endif
#endif

#ifdef HAS_SKIN
#ifdef HAS_GPU_CROWD_ANIMATION
  var skinMatrix = getGPUAnimatedSkinMatrix(
    inputs.WEIGHTS_0,
    inputs.JOINTS_0,
    inputs.instanceAnimationFrames,
    inputs.instanceAnimationBlend,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  );
#else
#ifdef HAS_INSTANCED_SKIN
  var skinMatrix = getInstancedSkinMatrix(
    inputs.WEIGHTS_0,
    inputs.JOINTS_0,
    inputs.instanceIndex,
    u32(CROWD_JOINTS_PER_INSTANCE)
  );
#else
  var skinMatrix = getSkinMatrix(inputs.WEIGHTS_0, inputs.JOINTS_0);
#endif
#endif
#ifdef HAS_SKIN_1
#ifdef HAS_GPU_CROWD_ANIMATION
  skinMatrix += getGPUAnimatedSkinMatrix(
    inputs.WEIGHTS_1,
    inputs.JOINTS_1,
    inputs.instanceAnimationFrames,
    inputs.instanceAnimationBlend,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  );
#else
#ifdef HAS_INSTANCED_SKIN
  skinMatrix += getInstancedSkinMatrix(
    inputs.WEIGHTS_1,
    inputs.JOINTS_1,
    inputs.instanceIndex,
    u32(CROWD_JOINTS_PER_INSTANCE)
  );
#else
  skinMatrix += getSkinMatrix(inputs.WEIGHTS_1, inputs.JOINTS_1);
#endif
#endif
#endif
  position = skinMatrix * position;
  normal = normalize((skinMatrix * vec4f(normal, 0.0)).xyz);
#ifdef HAS_TANGENTS
  tangent = vec4f(normalize((skinMatrix * vec4f(tangent.xyz, 0.0)).xyz), tangent.w);
#endif
#endif

#ifdef HAS_GLTF_INSTANCING
  var instanceMatrix = mat4x4f(
    inputs.instanceModelMatrixCol0,
    inputs.instanceModelMatrixCol1,
    inputs.instanceModelMatrixCol2,
    inputs.instanceModelMatrixCol3
  );
#ifdef HAS_GPU_CROWD_ANIMATION
  instanceMatrix *= sampleGPUAnimationMatrix(
    inputs.instanceAnimationFrames,
    inputs.instanceAnimationBlend,
    0u,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  );
#endif
  position = instanceMatrix * position;
  normal = normalize(getGLTFInstanceNormalMatrix(mat3x3f(
    instanceMatrix[0].xyz,
    instanceMatrix[1].xyz,
    instanceMatrix[2].xyz
  )) * normal);
#ifdef HAS_TANGENTS
  tangent = vec4f(normalize((instanceMatrix * vec4f(tangent.xyz, 0.0)).xyz), tangent.w);
#endif
#endif

  var resolvedModelMatrix = pbrProjection.modelMatrix;
  var resolvedNormalMatrix = pbrProjection.normalMatrix;
#ifdef HAS_PUBLISHED_TRANSFORMS
  if(publishedTransforms.bodyIndex>=0){
    let bodyMatrix=publishedBodyMatrices[u32(publishedTransforms.bodyIndex)];
    resolvedModelMatrix=bodyMatrix*resolvedModelMatrix;
    resolvedNormalMatrix=bodyMatrix*resolvedNormalMatrix;
  }
#endif
  let worldPosition = resolvedModelMatrix * position;

#ifdef HAS_NORMALS
  normal = normalize((resolvedNormalMatrix * vec4f(normal, 0.0)).xyz);
#endif
#ifdef HAS_TANGENTS
  let worldTangent = normalize((resolvedModelMatrix * vec4f(tangent.xyz, 0.0)).xyz);
  outputs.pbrTangent = vec4f(worldTangent, tangent.w);
#endif

  outputs.position = pbrProjection.modelViewProjectionMatrix * position;
#ifdef HAS_PUBLISHED_TRANSFORMS
  if(publishedTransforms.bodyIndex>=0){outputs.position=publishedTransforms.viewProjection*worldPosition;}
#endif
  outputs.pbrPosition = worldPosition.xyz / worldPosition.w;
  outputs.pbrUV0 = uv0;
  outputs.pbrUV1 = uv1;
  outputs.pbrNormal = normal;
  return outputs;
}

@fragment
fn fragmentMain(inputs: FragmentInputs, @builtin(front_facing) frontFacing: bool) -> @location(0) vec4f {
#ifdef DOUBLE_SIDED
  pbr_frontFacing = frontFacing;
#endif
  fragmentInputs.pbr_vPosition = inputs.pbrPosition;
  fragmentInputs.pbr_vUV0 = inputs.pbrUV0;
  fragmentInputs.pbr_vUV1 = inputs.pbrUV1;
  fragmentInputs.pbr_vNormal = inputs.pbrNormal;
#ifdef HAS_TANGENTS
  let tangent = normalize(inputs.pbrTangent.xyz);
  let bitangent = normalize(cross(inputs.pbrNormal, tangent)) * inputs.pbrTangent.w;
  fragmentInputs.pbr_vTBN = mat3x3f(tangent, bitangent, inputs.pbrNormal);
#endif
  return pbr_filterColor(vec4f(1.0));
}
`,RD=`#version 300 es

  // in vec4 POSITION;
  in vec4 positions;

  #ifdef HAS_NORMALS
    // in vec4 NORMAL;
    in vec4 normals;
  #endif

  #ifdef HAS_TANGENTS
    in vec4 TANGENT;
  #endif

  #ifdef HAS_UV
    // in vec2 TEXCOORD_0;
    in vec2 texCoords;
  #endif

  #ifdef HAS_UV_1
    in vec2 texCoords1;
  #endif

  #ifdef HAS_SKIN
    in uvec4 JOINTS_0;
    in vec4 WEIGHTS_0;
  #endif

  #ifdef HAS_SKIN_1
    in uvec4 JOINTS_1;
    in vec4 WEIGHTS_1;
  #endif

  #ifdef HAS_GLTF_INSTANCING
    in vec4 instanceModelMatrixCol0;
    in vec4 instanceModelMatrixCol1;
    in vec4 instanceModelMatrixCol2;
    in vec4 instanceModelMatrixCol3;
  #endif

  #ifdef HAS_GPU_CROWD_ANIMATION
    in vec4 instanceAnimationFrames;
    in vec4 instanceAnimationBlend;
  #endif

  void main(void) {
    vec4 _NORMAL = vec4(0.);
    vec4 _TANGENT = vec4(0.);
    vec2 _TEXCOORD_0 = vec2(0.);
    vec2 _TEXCOORD_1 = vec2(0.);

    #ifdef HAS_NORMALS
      _NORMAL = normals;
    #endif

    #ifdef HAS_TANGENTS
      _TANGENT = TANGENT;
    #endif

    #ifdef HAS_UV
      _TEXCOORD_0 = texCoords;
    #endif

    #ifdef HAS_UV_1
      _TEXCOORD_1 = texCoords1;
    #endif

    vec4 pos = positions;

    #ifdef HAS_INSTANCED_MORPH
      vec4 animationFrames = vec4(0.0);
      vec4 animationBlend = vec4(0.0);
      #ifdef HAS_GPU_CROWD_ANIMATION
        animationFrames = instanceAnimationFrames;
        animationBlend = instanceAnimationBlend;
      #endif
      pos.xyz += getGPUCrowdMorphDelta(
        uint(gl_InstanceID),
        uint(gl_VertexID),
        0u,
        uint(CROWD_MORPH_TARGET_COUNT),
        uint(CROWD_ANIMATION_JOINT_COUNT),
        animationFrames,
        animationBlend
      );
      #ifdef HAS_NORMALS
        _NORMAL.xyz = normalize(_NORMAL.xyz + getGPUCrowdMorphDelta(
          uint(gl_InstanceID),
          uint(gl_VertexID),
          1u,
          uint(CROWD_MORPH_TARGET_COUNT),
          uint(CROWD_ANIMATION_JOINT_COUNT),
          animationFrames,
          animationBlend
        ));
      #endif
      #ifdef HAS_TANGENTS
        _TANGENT.xyz = normalize(_TANGENT.xyz + getGPUCrowdMorphDelta(
          uint(gl_InstanceID),
          uint(gl_VertexID),
          2u,
          uint(CROWD_MORPH_TARGET_COUNT),
          uint(CROWD_ANIMATION_JOINT_COUNT),
          animationFrames,
          animationBlend
        ));
      #endif
    #endif

    #ifdef HAS_SKIN
      #ifdef HAS_GPU_CROWD_ANIMATION
        mat4 skinMat = getGPUAnimatedSkinMatrix(
          WEIGHTS_0,
          JOINTS_0,
          instanceAnimationFrames,
          instanceAnimationBlend
        );
      #else
      #ifdef HAS_INSTANCED_SKIN
        mat4 skinMat = getInstancedSkinMatrix(
          WEIGHTS_0,
          JOINTS_0,
          uint(gl_InstanceID),
          uint(CROWD_JOINTS_PER_INSTANCE)
        );
      #else
      mat4 skinMat = getSkinMatrix(WEIGHTS_0, JOINTS_0);
      #endif
      #endif
      #ifdef HAS_SKIN_1
        #ifdef HAS_GPU_CROWD_ANIMATION
          skinMat += getGPUAnimatedSkinMatrix(
            WEIGHTS_1,
            JOINTS_1,
            instanceAnimationFrames,
            instanceAnimationBlend
          );
        #else
        #ifdef HAS_INSTANCED_SKIN
          skinMat += getInstancedSkinMatrix(
            WEIGHTS_1,
            JOINTS_1,
            uint(gl_InstanceID),
            uint(CROWD_JOINTS_PER_INSTANCE)
          );
        #else
          skinMat += getSkinMatrix(WEIGHTS_1, JOINTS_1);
        #endif
        #endif
      #endif
      pos = skinMat * pos;
      _NORMAL = skinMat * _NORMAL;
      _TANGENT = vec4((skinMat * vec4(_TANGENT.xyz, 0.)).xyz, _TANGENT.w);
    #endif

    #ifdef HAS_GLTF_INSTANCING
      mat4 instanceMatrix = mat4(
        instanceModelMatrixCol0,
        instanceModelMatrixCol1,
        instanceModelMatrixCol2,
        instanceModelMatrixCol3
      );
      #ifdef HAS_GPU_CROWD_ANIMATION
        instanceMatrix *= sampleGPUAnimationMatrix(
          instanceAnimationFrames,
          instanceAnimationBlend,
          0
        );
      #endif
      pos = instanceMatrix * pos;
      _NORMAL = vec4(normalize(transpose(inverse(mat3(instanceMatrix))) * _NORMAL.xyz), 0.0);
      _TANGENT = vec4(normalize(mat3(instanceMatrix) * _TANGENT.xyz), _TANGENT.w);
    #endif

    pbr_setPositionNormalTangentUV(pos, _NORMAL, _TANGENT, _TEXCOORD_0, _TEXCOORD_1);
    gl_Position = pbrProjection.modelViewProjectionMatrix * pos;
  }
`,ND=`#version 300 es
  out vec4 fragmentColor;

  void main(void) {
    vec3 pos = pbr_vPosition;
    fragmentColor = pbr_filterColor(vec4(1.0));
  }
`;function jf(t,e){const n=e.materialFactory||new Ru(t,{modules:[Eu]}),r={...e.parsedPPBRMaterial.uniforms};delete r.camera,delete r.environmentIntensity,delete r.environmentRotation,delete r.environmentMipCount;const i=Object.fromEntries(Object.entries({...r,...e.parsedPPBRMaterial.bindings}).filter(([o,a])=>n.ownsBinding(o)&&BD(a))),s=n.createMaterial({id:e.id,bindings:i});return s.setProps({pbrMaterial:r}),s}function PD(t,e){const{id:n,geometry:r,parsedPPBRMaterial:i,vertexCount:s,modelOptions:o={},instanceMatrices:a,usesLargeSkinPalette:c=!1,morphTargets:l=[]}=e;if(e.publishedTransforms&&t.type!=="webgpu")throw new Error("Published transforms require WebGPU");const u=o.userData?.gltfAnimatedCrowd;if(u&&a)throw new Error("Nested glTF crowd instancing is unsupported");B.info(4,"createGLTFModel defines: ",i.defines)();const f=[],h={depthWriteEnabled:!0,depthCompare:"less",depthFormat:"depth24plus",cullMode:"back"},d={},p=[],m=[],g=[],v=e.scenegraphGPUAnimation,y=v?.layout||u?.gpuAnimation,b=!!y,_=!!(a||u||v);if(_)for(let V=0;V<4;V++){const X=new Float32Array((u?.capacity||a?.length||1)*4);a?.forEach((ce,ue)=>{for(let xe=0;xe<4;xe++)X[ue*4+xe]=ce[V*4+xe]}),v&&(X[V]=1);const oe=`instanceModelMatrixCol${V}`,D=t.createBuffer({id:`${n||"gltf"}-${oe}`,data:X,usage:se.VERTEX|se.COPY_DST});d[oe]=D,p.push({name:oe,format:"float32x4",stepMode:"instance"}),f.push(D),m.push(D),g.push(X)}const x=!!i.defines.HAS_SKIN,S=!!(c&&x&&!u&&!b),I=!!(u&&x&&!b);let L,N;u&&I&&(N=new Float32Array(u.capacity*u.jointsPerInstance*16),L=t.type==="webgpu"?t.createBuffer({id:`${n||"gltf"}-crowd-joint-matrices`,byteLength:N.byteLength,usage:se.STORAGE|se.COPY_DST}):t.createTexture({id:`${n||"gltf"}-crowd-joint-matrices`,format:"rgba32float",width:u.jointsPerInstance*4,height:u.capacity,usage:he.SAMPLE|he.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}}),f.push(L));const P=l.length,U=Math.floor((r.attributes.POSITION?.value.length||0)/3);let F,G,k;if(P>0&&U>0){const V=new Float32Array(P*3*U*4);for(const[X,oe]of l.entries())for(const[D,ce]of["POSITION","NORMAL","TANGENT"].entries()){const ue=oe[ce];if(!ue)continue;const xe=ce==="TANGENT"&&ue.length===U*4?4:3;for(let Ae=0;Ae<U;Ae++){const Te=((X*3+D)*U+Ae)*4,Ee=Ae*xe;V[Te]=ue[Ee]||0,V[Te+1]=ue[Ee+1]||0,V[Te+2]=ue[Ee+2]||0}}if(F=sl(t,`${n||"gltf"}-crowd-morph-targets`,V,U,P*3),f.push(F),!b){const X=Math.ceil(P/4),oe=u?.capacity||1;G=new Float32Array(oe*X*4),k=sl(t,`${n||"gltf"}-crowd-morph-weights`,G,X,oe),f.push(k)}}const T=x&&(v?.jointCount||u?.jointsPerInstance)||0,M=lu(T,P),C=y?new pS(t,y,T,P,u?.capacity||1,n):void 0,R=C?.animationFrames;C&&(Object.assign(d,C.attributes),p.push(...C.bufferLayout),f.push(C));let E=LD;for(const[V,X]of[["CROWD_JOINTS_PER_INSTANCE",u?.jointsPerInstance||0],["CROWD_MORPH_VERTEX_COUNT",U],["CROWD_MORPH_TARGET_COUNT",P],["CROWD_ANIMATION_JOINT_COUNT",T],["CROWD_ANIMATION_FRAME_STRIDE",M]])E=E.replaceAll(`u32(${V})`,`u32(${X})`);const A={id:n,source:E,vs:RD,fs:ND,geometry:r,topology:r.topology,vertexCount:s,modules:[Eu,LT,...C||F?[BT]:[],...e.publishedTransforms?[sE]:[]],...o,..._?{attributes:{...o.attributes,...d},bufferLayout:[...o.bufferLayout||[],...p],instanceCount:v?1:a?.length||0,isInstanced:!0}:{},defines:{...i.defines,...e.publishedTransforms?{HAS_PUBLISHED_TRANSFORMS:!0}:{},...o.defines,..._?{HAS_GLTF_INSTANCING:!0}:{},...I?{HAS_INSTANCED_SKIN:!0,CROWD_JOINTS_PER_INSTANCE:u.jointsPerInstance}:{},...S?{HAS_LARGE_SKIN:!0}:{},...C?.defines,...F?{HAS_INSTANCED_MORPH:!0,CROWD_MORPH_TARGET_COUNT:P}:{},...C||F?{CROWD_ANIMATION_JOINT_COUNT:T}:{}},parameters:{...h,...i.parameters,...o.parameters}},O=e.material||jf(t,{id:n?`${n}-material`:void 0,parsedPPBRMaterial:i});A.material=O;const $=new Ge(t,A),ee={...i.uniforms,...o.uniforms,...i.bindings,...o.bindings},z=OD($.shaderInputs.getModules(),O,ee);$.shaderInputs.setProps(z),e.publishedTransforms&&$.shaderInputs.setProps({publishedTransforms:{publishedBodyMatrices:e.publishedTransforms,bodyIndex:-1}}),L&&$.shaderInputs.setProps({skin:{jointMatrices:[],skinJointMatrices:L}}),(R||F||k)&&$.shaderInputs.setProps({gpuAnimation:{...C?.bindings,...F?{gpuMorphTargets:F}:{},...k?{gpuMorphWeights:k}:{}}});const ae=new mn({gpuAnimation:C,managedResources:f,model:$,bounds:e.bounds,instanceMatrices:a});return ae.userData.gltfLargeSkinPalette=S,G&&k&&!u&&(ae.userData.morphWeightTransport={values:G,data:k,packedTargetCount:Math.ceil(P/4)}),u&&(ae.userData.gltfAnimatedCrowd={transformBuffers:m,transformColumns:g,skinJointMatrices:L,jointMatrices:N,jointsPerInstance:u.jointsPerInstance,morphTargetCount:P,morphTargetData:F,morphWeights:G,morphWeightData:k,animationFrames:R,animationFrameValues:C?.animationFrameValues,animationFrameStride:M,animationJointCount:T,animationParameters:C?.animationParameters,animationParameterBuffer:C?.animationParameterBuffer,animationBlend:C?.animationBlend,animationBlendBuffer:C?.animationBlendBuffer}),ae}function BD(t){return t instanceof se||t instanceof Lu||t instanceof tr||t instanceof he||t instanceof os}function OD(t,e,n){const r=new Map;for(const s of t){for(const o of Object.keys(s.uniformTypes||{}))r.set(o,s.name);for(const o of s.bindingLayout||[])r.set(o.name,s.name)}const i={};for(const[s,o]of Object.entries(n)){if(o===void 0)continue;const a=r.get(s);!a||e.ownsModule(a)||(i[a]||={},i[a][s]=o)}return i}function FD(t,e){const n=e.extensions?.EXT_mesh_gpu_instancing?.attributes;if(!n||typeof n!="object")return null;const r={};let i;for(const[o,a]of Object.entries(n)){const c=typeof a=="number"?t.accessors[a]:a;if(!c||!ArrayBuffer.isView(c.value))throw new Error(`Invalid glTF instance accessor for ${o}`);if(i!==void 0&&c.count!==i)throw new Error("glTF instance attributes must have matching accessor counts");i=c.count,r[o]={value:c.value,size:c.components||DD(c.type),count:c.count,normalized:!!c.normalized}}const s=[];for(let o=0;o<(i||0);o++){const a=$c(r.TRANSLATION,o,[0,0,0]),c=$c(r.ROTATION,o,[0,0,0,1]),l=$c(r.SCALE,o,[1,1,1]),u=Math.hypot(...c);if(u>0)for(let f=0;f<c.length;f++)c[f]/=u;s.push(new ie().translate(a).multiplyRight(new ie().fromQuaternion(c)).scale(l))}return{matrices:s,attributes:r}}function $c(t,e,n){if(!t)return[...n];const r=t.value;return n.map((i,s)=>{const o=r[e*t.size+s];return o===void 0?i:t.normalized?t.value instanceof Int8Array?Math.max(o/127,-1):t.value instanceof Int16Array?Math.max(o/32767,-1):t.value instanceof Uint8Array?o/255:t.value instanceof Uint16Array?o/65535:o:o})}function DD(t){switch(t){case"VEC2":return 2;case"VEC3":return 3;case"VEC4":return 4;default:return 1}}const Gf=[Fe("baseColor","pbr_baseColorSampler","baseColorTexture",["pbrMetallicRoughness","baseColorTexture"]),Fe("metallicRoughness","pbr_metallicRoughnessSampler","metallicRoughnessTexture",["pbrMetallicRoughness","metallicRoughnessTexture"]),Fe("normal","pbr_normalSampler","normalTexture",["normalTexture"]),Fe("occlusion","pbr_occlusionSampler","occlusionTexture",["occlusionTexture"]),Fe("emissive","pbr_emissiveSampler","emissiveTexture",["emissiveTexture"]),Fe("specularColor","pbr_specularColorSampler","KHR_materials_specular.specularColorTexture",["extensions","KHR_materials_specular","specularColorTexture"]),Fe("specularIntensity","pbr_specularIntensitySampler","KHR_materials_specular.specularTexture",["extensions","KHR_materials_specular","specularTexture"]),Fe("transmission","pbr_transmissionSampler","KHR_materials_transmission.transmissionTexture",["extensions","KHR_materials_transmission","transmissionTexture"]),Fe("thickness","pbr_thicknessSampler","KHR_materials_volume.thicknessTexture",["extensions","KHR_materials_volume","thicknessTexture"]),Fe("clearcoat","pbr_clearcoatSampler","KHR_materials_clearcoat.clearcoatTexture",["extensions","KHR_materials_clearcoat","clearcoatTexture"]),Fe("clearcoatRoughness","pbr_clearcoatRoughnessSampler","KHR_materials_clearcoat.clearcoatRoughnessTexture",["extensions","KHR_materials_clearcoat","clearcoatRoughnessTexture"]),Fe("clearcoatNormal","pbr_clearcoatNormalSampler","KHR_materials_clearcoat.clearcoatNormalTexture",["extensions","KHR_materials_clearcoat","clearcoatNormalTexture"]),Fe("sheenColor","pbr_sheenColorSampler","KHR_materials_sheen.sheenColorTexture",["extensions","KHR_materials_sheen","sheenColorTexture"]),Fe("sheenRoughness","pbr_sheenRoughnessSampler","KHR_materials_sheen.sheenRoughnessTexture",["extensions","KHR_materials_sheen","sheenRoughnessTexture"]),Fe("iridescence","pbr_iridescenceSampler","KHR_materials_iridescence.iridescenceTexture",["extensions","KHR_materials_iridescence","iridescenceTexture"]),Fe("iridescenceThickness","pbr_iridescenceThicknessSampler","KHR_materials_iridescence.iridescenceThicknessTexture",["extensions","KHR_materials_iridescence","iridescenceThicknessTexture"]),Fe("anisotropy","pbr_anisotropySampler","KHR_materials_anisotropy.anisotropyTexture",["extensions","KHR_materials_anisotropy","anisotropyTexture"]),Fe("bump","pbr_bumpSampler","EXT_materials_bump.bumpTexture",["extensions","EXT_materials_bump","bumpTexture"]),Fe("diffuseTransmission","pbr_diffuseTransmissionSampler","KHR_materials_diffuse_transmission.diffuseTransmissionTexture",["extensions","KHR_materials_diffuse_transmission","diffuseTransmissionTexture"]),Fe("diffuseTransmissionColor","pbr_diffuseTransmissionColorSampler","KHR_materials_diffuse_transmission.diffuseTransmissionColorTexture",["extensions","KHR_materials_diffuse_transmission","diffuseTransmissionColorTexture"]),Fe("multiscatterColor","pbr_multiscatterColorSampler","KHR_materials_volume_scatter.multiscatterColorTexture",["extensions","KHR_materials_volume_scatter","multiscatterColorTexture"])],UD=new Map(Gf.map(t=>[t.slot,t]));function Fe(t,e,n,r){return{slot:t,binding:e,displayName:n,pathSegments:r,colorSpace:t==="baseColor"||t==="emissive"||t==="specularColor"||t==="sheenColor"||t==="diffuseTransmissionColor"||t==="multiscatterColor"?"srgb":"linear",uvSetUniform:`${t}UVSet`,uvTransformUniform:`${t}UVTransform`}}function kD(){return Gf}function $f(t){const e=UD.get(t);if(!e)throw new Error(`Unknown PBR texture transform slot ${t}`);return e}function Na(t){const e=t?.extensions?.KHR_texture_transform;return{offset:e?.offset?[e.offset[0],e.offset[1]]:[0,0],rotation:e?.rotation??0,scale:e?.scale?[e.scale[0],e.scale[1]]:[1,1]}}function ri(t){return t?.extensions?.KHR_texture_transform?.texCoord??t?.texCoord??0}function VD(t){if(t[0]==="extensions"&&t[1]==="KHR_materials_scatter"){const e=t[2]==="scatterStrengthTexture"?"diffuseTransmission":t[2]==="multiscatterColorTexture"?"multiscatterColor":null;if(e&&t.length===3)return{...$f(e),pathSegments:t}}return Gf.find(e=>e.pathSegments.length===t.length&&e.pathSegments.every((n,r)=>t[r]===n))||null}function jD(t,e){j(t.lightmaps.length>0);const n=new Set;for(const r of t.lightmaps)j(Number.isInteger(r.primitive)&&r.primitive>=0&&r.primitive<e),j(!n.has(r.primitive)),n.add(r.primitive)}function Qp(t,e={}){const n=t.intensity??1,r=e.intensity??1;j(Number.isFinite(n)&&n>=0),j(Number.isFinite(r)&&r>=0);const i=new Yt(jr({offset:e.offset??[0,0],rotation:e.rotation??0,scale:e.scale??[1,1]})),s=jr(Na(t.lightmapTexture));return{textureIndex:t.lightmapTexture.index,texCoord:ri(t.lightmapTexture),transform:i.multiplyRight(s),intensity:n*r}}function GD(t){const e=["_LIGHTMAP_OFFSET","_LIGHTMAP_SCALE","_LIGHTMAP_ROTATION","_LIGHTMAP_INTENSITY"];if(!e.some(r=>t.attributes[r]))return null;const n=[2,2,1,1];for(const[r,i]of e.entries()){const s=t.attributes[i];s&&(j(s.value instanceof Float32Array&&!s.normalized),j(s.size===n[r]),j(s.count===t.matrices.length),j(s.value.length===s.count*s.size),j(s.value.every(o=>Number.isFinite(o)&&(i!=="_LIGHTMAP_INTENSITY"||o>=0))))}return t.matrices.map((r,i)=>{const s=t.attributes._LIGHTMAP_OFFSET?.value,o=t.attributes._LIGHTMAP_SCALE?.value,a=t.attributes._LIGHTMAP_ROTATION?.value,c=t.attributes._LIGHTMAP_INTENSITY?.value;return{offset:s?[s[i*2],s[i*2+1]]:[0,0],scale:o?[o[i*2],o[i*2+1]]:[1,1],rotation:a?.[i]??0,intensity:c?.[i]??1}})}var be;(function(t){t[t.POINTS=0]="POINTS",t[t.LINES=1]="LINES",t[t.LINE_LOOP=2]="LINE_LOOP",t[t.LINE_STRIP=3]="LINE_STRIP",t[t.TRIANGLES=4]="TRIANGLES",t[t.TRIANGLE_STRIP=5]="TRIANGLE_STRIP",t[t.TRIANGLE_FAN=6]="TRIANGLE_FAN",t[t.ONE=1]="ONE",t[t.SRC_ALPHA=770]="SRC_ALPHA",t[t.ONE_MINUS_SRC_ALPHA=771]="ONE_MINUS_SRC_ALPHA",t[t.FUNC_ADD=32774]="FUNC_ADD",t[t.LINEAR=9729]="LINEAR",t[t.NEAREST=9728]="NEAREST",t[t.NEAREST_MIPMAP_NEAREST=9984]="NEAREST_MIPMAP_NEAREST",t[t.LINEAR_MIPMAP_NEAREST=9985]="LINEAR_MIPMAP_NEAREST",t[t.NEAREST_MIPMAP_LINEAR=9986]="NEAREST_MIPMAP_LINEAR",t[t.LINEAR_MIPMAP_LINEAR=9987]="LINEAR_MIPMAP_LINEAR",t[t.TEXTURE_MAG_FILTER=10240]="TEXTURE_MAG_FILTER",t[t.TEXTURE_MIN_FILTER=10241]="TEXTURE_MIN_FILTER",t[t.TEXTURE_WRAP_S=10242]="TEXTURE_WRAP_S",t[t.TEXTURE_WRAP_T=10243]="TEXTURE_WRAP_T",t[t.REPEAT=10497]="REPEAT",t[t.CLAMP_TO_EDGE=33071]="CLAMP_TO_EDGE",t[t.MIRRORED_REPEAT=33648]="MIRRORED_REPEAT",t[t.UNPACK_FLIP_Y_WEBGL=37440]="UNPACK_FLIP_Y_WEBGL"})(be||(be={}));function $D(t){switch(t){case be.POINTS:return"point-list";case be.LINES:return"line-list";case be.LINE_STRIP:return"line-strip";case be.TRIANGLES:return"triangle-list";case be.TRIANGLE_STRIP:return"triangle-strip";default:throw new Error(String(t))}}function zD(t,e,n){if(t!==be.LINE_LOOP&&t!==be.TRIANGLE_FAN)return{topology:$D(t)};const r=e?.length??n,i=t===be.LINE_LOOP?r>=2?r*2:0:r>=3?(r-2)*3:0,s=e instanceof Uint32Array||!e&&n>65536?Uint32Array:Uint16Array,o=new s(i),a=c=>e?.[c]??c;if(t===be.LINE_LOOP){for(let c=0;c<r;c++)o[c*2]=a(c),o[c*2+1]=a((c+1)%r);return{topology:"line-list",indices:o}}for(let c=0;c<r-2;c++)o[c*3]=a(0),o[c*3+1]=a(c+1),o[c*3+2]=a(c+2);return{topology:"triangle-list",indices:o}}function HD(t){const{diffuseTexture:e,specularTexture:n,brdfLUTTexture:r}=t;return j(!e.destroyed&&!n.destroyed&&!r.destroyed&&e.device===n.device&&e.device===r.device&&e.dimension==="cube"&&n.dimension==="cube"&&r.dimension==="2d"),{pbr_diffuseEnvSampler:e,pbr_specularEnvSampler:n,pbr_brdfLUT:r}}function WD(t){return{environmentIntensity:t.intensity??1,environmentRotation:t.rotation??0,environmentMipCount:t.specularTexture.mipLevels}}function KD(t={}){const e=t.wrapS??t.parameters?.[be.TEXTURE_WRAP_S],n=t.wrapT??t.parameters?.[be.TEXTURE_WRAP_T],r=t.magFilter??t.parameters?.[be.TEXTURE_MAG_FILTER],i=t.minFilter??t.parameters?.[be.TEXTURE_MIN_FILTER],s=em(e),o=em(n),a=qD(r);return{...s?{addressModeU:s}:{},...o?{addressModeV:o}:{},...a?{magFilter:a}:{},...XD(i)}}function em(t){switch(t){case be.CLAMP_TO_EDGE:return"clamp-to-edge";case be.REPEAT:return"repeat";case be.MIRRORED_REPEAT:return"mirror-repeat";default:return}}function qD(t){switch(t){case be.NEAREST:return"nearest";case be.LINEAR:return"linear";default:return}}function XD(t){switch(t){case be.NEAREST:return{minFilter:"nearest"};case be.LINEAR:return{minFilter:"linear"};case be.NEAREST_MIPMAP_NEAREST:return{minFilter:"nearest",mipmapFilter:"nearest"};case be.LINEAR_MIPMAP_NEAREST:return{minFilter:"linear",mipmapFilter:"nearest"};case be.NEAREST_MIPMAP_LINEAR:return{minFilter:"nearest",mipmapFilter:"linear"};case be.LINEAR_MIPMAP_LINEAR:return{minFilter:"linear",mipmapFilter:"linear"};default:return{}}}const YD={NORMAL:["NORMAL","normals"],TANGENT:["TANGENT"],TEXCOORD_0:["TEXCOORD_0","texCoords"],TEXCOORD_1:["TEXCOORD_1","texCoords1"],JOINTS_0:["JOINTS_0"],WEIGHTS_0:["WEIGHTS_0"],JOINTS_1:["JOINTS_1"],WEIGHTS_1:["WEIGHTS_1"],COLOR_0:["COLOR_0","colors"]};function JD(t){return"specularTexture"in t}function ZD(t,e,n,r){const i={defines:{MANUAL_SRGB:!0},bindings:{},uniforms:{camera:[0,0,0],metallicRoughnessValues:[1,1]},parameters:{},glParameters:{},generatedTextures:[]};i.defines.USE_TEX_LOD=!0;const{imageBasedLightingEnvironment:s}=r;if(s&&(JD(s)?(Object.assign(i.bindings,HD(s)),Object.assign(i.uniforms,WD(s)),i.defines.USE_SCENE_ENVIRONMENT=!0):(i.bindings.pbr_diffuseEnvSampler=s.diffuseEnvSampler.texture,i.bindings.pbr_specularEnvSampler=s.specularEnvSampler.texture,i.bindings.pbr_brdfLUT=s.brdfLutTexture.texture),i.uniforms.IBLenabled=!0,i.uniforms.scaleIBLAmbient=[1,1]),r?.pbrDebug&&(i.defines.PBR_DEBUG=!0,i.uniforms.scaleDiffBaseMR=[0,0,0,0],i.uniforms.scaleFGDSpec=[0,0,0,0]),gt(n,"NORMAL")&&(i.defines.HAS_NORMALS=!0),gt(n,"TANGENT")&&r?.useTangents&&(i.defines.HAS_TANGENTS=!0),gt(n,"TEXCOORD_0")&&(i.defines.HAS_UV=!0),gt(n,"TEXCOORD_1")&&(i.defines.HAS_UV_1=!0),gt(n,"JOINTS_0")&&gt(n,"WEIGHTS_0")&&(i.defines.HAS_SKIN=!0),i.defines.HAS_SKIN&&gt(n,"JOINTS_1")&&gt(n,"WEIGHTS_1")&&(i.defines.HAS_SKIN_1=!0),gt(n,"COLOR_0")&&(i.defines.HAS_COLORS=!0),r?.imageBasedLightingEnvironment&&(i.defines.USE_IBL=!0),r?.lights&&(i.defines.USE_LIGHTS=!0),e){if(r.validateAttributes!==!1){QD(e,n);const o=e.extensions?.KHR_lightmap;if(o&&r.validateLightmapAttributes!==!1){const a=ri(o.lightmapTexture);j((a===0||a===1)&&gt(n,a===0?"TEXCOORD_0":"TEXCOORD_1"))}}tU(t,e,i,n,r.gltf,r.materialResourcesOnly)}return i}function QD(t,e){const n=tm(t,0);n.length>0&&!gt(e,"TEXCOORD_0")&&B.warn(`glTF material uses ${n.join(", ")} but primitive is missing TEXCOORD_0; textured shading will sample the default UV coordinates`)();const r=tm(t,1);if(r.length>0&&!gt(e,"TEXCOORD_1")&&B.warn(`glTF material uses ${r.join(", ")} with TEXCOORD_1 but primitive is missing TEXCOORD_1; those textures will be skipped`)(),!!(t.unlit||t.extensions?.KHR_materials_unlit)||gt(e,"NORMAL"))return;const s=t.normalTexture?"lit PBR shading with normalTexture":"lit PBR shading";B.warn(`glTF primitive is missing NORMAL while using ${s}; shading will fall back to geometric normals`)()}function tm(t,e){const n=[];for(const r of kD()){const i=eU(t,r.pathSegments);i&&ri(i)===e&&n.push(r.displayName)}return n}function gt(t,e){return YD[e].some(n=>!!t[n])}function eU(t,e){let n=t;for(const r of e)if(n=n?.[r],!n)return null;return n}function tU(t,e,n,r,i,s=!1){if(n.parameters.cullMode=e.doubleSided?"none":"back",n.defines.DOUBLE_SIDED=!!e.doubleSided,n.uniforms.unlit=!!(e.unlit||e.extensions?.KHR_materials_unlit),e.pbrMetallicRoughness&&iU(t,e.pbrMetallicRoughness,n,r,i),e.normalTexture){Oe(t,e.normalTexture,"pbr_normalSampler",n,{featureOptions:{define:"HAS_NORMALMAP",enabledUniformName:"normalMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"normal"});const{scale:o=1}=e.normalTexture;n.uniforms.normalScale=o}if(e.occlusionTexture){Oe(t,e.occlusionTexture,"pbr_occlusionSampler",n,{featureOptions:{define:"HAS_OCCLUSIONMAP",enabledUniformName:"occlusionMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"occlusion"});const{strength:o=1}=e.occlusionTexture;n.uniforms.occlusionStrength=o}switch(n.uniforms.emissiveFactor=e.emissiveFactor||[0,0,0],e.emissiveTexture&&Oe(t,e.emissiveTexture,"pbr_emissiveSampler",n,{featureOptions:{define:"HAS_EMISSIVEMAP",enabledUniformName:"emissiveMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"emissive"}),sU(t,e.extensions,n,i,r,s),e.alphaMode||"OPAQUE"){case"OPAQUE":break;case"MASK":{const{alphaCutoff:o=.5}=e;n.defines.ALPHA_CUTOFF=!0,n.uniforms.alphaCutoffEnabled=!0,n.uniforms.alphaCutoff=o;break}case"BLEND":B.warn("glTF BLEND alphaMode might not work well because it requires mesh sorting")(),nU(n);break}}function nU(t){t.parameters.blend=!0,t.parameters.blendColorOperation="add",t.parameters.blendColorSrcFactor="src-alpha",t.parameters.blendColorDstFactor="one-minus-src-alpha",t.parameters.blendAlphaOperation="add",t.parameters.blendAlphaSrcFactor="one",t.parameters.blendAlphaDstFactor="one-minus-src-alpha",t.glParameters.blend=!0,t.glParameters.blendEquation=be.FUNC_ADD,t.glParameters.blendFunc=[be.SRC_ALPHA,be.ONE_MINUS_SRC_ALPHA,be.ONE,be.ONE_MINUS_SRC_ALPHA]}function rU(t){t.parameters.blend=!0,t.parameters.depthWriteEnabled=!1,t.parameters.blendColorOperation="add",t.parameters.blendColorSrcFactor="one",t.parameters.blendColorDstFactor="one-minus-src-alpha",t.parameters.blendAlphaOperation="add",t.parameters.blendAlphaSrcFactor="one",t.parameters.blendAlphaDstFactor="one-minus-src-alpha",t.glParameters.blend=!0,t.glParameters.depthMask=!1,t.glParameters.blendEquation=be.FUNC_ADD,t.glParameters.blendFunc=[be.ONE,be.ONE_MINUS_SRC_ALPHA,be.ONE,be.ONE_MINUS_SRC_ALPHA]}function iU(t,e,n,r,i){e.baseColorTexture&&Oe(t,e.baseColorTexture,"pbr_baseColorSampler",n,{featureOptions:{define:"HAS_BASECOLORMAP",enabledUniformName:"baseColorMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"baseColor"}),n.uniforms.baseColorFactor=e.baseColorFactor||[1,1,1,1],e.metallicRoughnessTexture&&Oe(t,e.metallicRoughnessTexture,"pbr_metallicRoughnessSampler",n,{featureOptions:{define:"HAS_METALROUGHNESSMAP",enabledUniformName:"metallicRoughnessMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"metallicRoughness"});const{metallicFactor:s=1,roughnessFactor:o=1}=e;n.uniforms.metallicRoughnessValues=[s,o]}function sU(t,e,n,r,i={},s=!1){if(!e)return;const o=e.KHR_lightmap;if(o){const c=o.intensity??1;j(Number.isFinite(c)&&c>=0),n.uniforms.lightmapIntensity=c,n.uniforms.lightmapUVSet=ri(o.lightmapTexture),n.uniforms.lightmapUVTransform=new Yt(jr(Na(o.lightmapTexture))),!s&&Object.keys(i).length>0&&Oe(t,o.lightmapTexture,"pbr_lightmapSampler",n,{gltf:r,attributes:i,featureOptions:{define:"HAS_LIGHTMAP",enabledUniformName:"lightmapMapEnabled"}})}oU(e)&&(n.defines.USE_MATERIAL_EXTENSIONS=!0),aU(t,e.KHR_materials_specular,n,r,i),cU(e.KHR_materials_ior,n),uU(t,e.EXT_materials_bump,n,r,i),lU(t,e.KHR_materials_transmission,n,r,i),nm(t,e.KHR_materials_diffuse_transmission,n,r,i),fU(t,e.KHR_materials_volume,n,r,i),rm(t,e.KHR_materials_volume_scatter,e.KHR_materials_volume,n,r,i);const a=e.KHR_materials_scatter;if(a&&e.KHR_materials_transmission){j(!e.KHR_materials_volume?.thicknessFactor),a.scatterStrengthTexture&&nm(t,{diffuseTransmissionTexture:a.scatterStrengthTexture},n,r,i),j(!e.KHR_materials_unlit&&!e.KHR_materials_diffuse_transmission&&!e.KHR_materials_pbrSpecularGlossiness);const c=a.scatterStrengthFactor??0,l=a.scatterAnisotropy??0;j(Number.isFinite(c)&&c>=0&&c<=1),j(Number.isFinite(l)&&l>-1&&l<1),n.defines.HAS_MATERIAL_SCATTER=!0,n.uniforms.scatterStrengthFactor=c,rm(t,a,{},n,r,i),n.uniforms.scatterAnisotropy=l,n.uniforms.multiscatterColorFactor=a.multiscatterColorFactor??a.multiscatterColor??[1,1,1]}hU(e.KHR_materials_dispersion,n),dU(t,e.KHR_materials_clearcoat,n,r,i),pU(t,e.KHR_materials_sheen,n,r,i),mU(t,e.KHR_materials_iridescence,n,r,i),gU(t,e.KHR_materials_anisotropy,n,r,i),bU(e.KHR_materials_emissive_strength,n)}function oU(t){return!!(t.KHR_materials_specular||t.KHR_materials_ior||t.EXT_materials_bump||t.KHR_materials_transmission||t.KHR_materials_diffuse_transmission||t.KHR_materials_volume||t.KHR_materials_volume_scatter||t.KHR_materials_dispersion||t.KHR_materials_clearcoat||t.KHR_materials_sheen||t.KHR_materials_iridescence||t.KHR_materials_anisotropy)}function aU(t,e,n,r,i={}){e&&(e.specularColorFactor&&(n.uniforms.specularColorFactor=e.specularColorFactor),e.specularFactor!==void 0&&(n.uniforms.specularIntensityFactor=e.specularFactor),e.specularColorTexture&&Oe(t,e.specularColorTexture,"pbr_specularColorSampler",n,{featureOptions:{define:"HAS_SPECULARCOLORMAP",enabledUniformName:"specularColorMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"specularColor"}),e.specularTexture&&Oe(t,e.specularTexture,"pbr_specularIntensitySampler",n,{featureOptions:{define:"HAS_SPECULARINTENSITYMAP",enabledUniformName:"specularIntensityMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"specularIntensity"}))}function cU(t,e){t?.ior!==void 0&&(e.uniforms.ior=t.ior)}function lU(t,e,n,r,i={}){e&&(e.transmissionFactor!==void 0&&(n.uniforms.transmissionFactor=e.transmissionFactor),e.transmissionTexture&&Oe(t,e.transmissionTexture,"pbr_transmissionSampler",n,{featureOptions:{define:"HAS_TRANSMISSIONMAP",enabledUniformName:"transmissionMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"transmission"}),((e.transmissionFactor??0)>0||e.transmissionTexture)&&(B.warn("KHR_materials_transmission uses a premultiplied-alpha blending approximation and may require mesh sorting")(),rU(n)))}function uU(t,e,n,r,i={}){e&&(n.uniforms.bumpFactor=Math.max(e.bumpFactor??1,0),e.bumpTexture&&Oe(t,e.bumpTexture,"pbr_bumpSampler",n,{featureOptions:{define:"HAS_BUMPMAP",enabledUniformName:"bumpMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"bump"}))}function nm(t,e,n,r,i={}){e&&(n.uniforms.diffuseTransmissionFactor=Math.min(Math.max(e.diffuseTransmissionFactor??0,0),1),n.uniforms.diffuseTransmissionColorFactor=e.diffuseTransmissionColorFactor||[1,1,1],e.diffuseTransmissionTexture&&Oe(t,e.diffuseTransmissionTexture,"pbr_diffuseTransmissionSampler",n,{featureOptions:{define:"HAS_DIFFUSETRANSMISSIONMAP",enabledUniformName:"diffuseTransmissionMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"diffuseTransmission"}),e.diffuseTransmissionColorTexture&&Oe(t,e.diffuseTransmissionColorTexture,"pbr_diffuseTransmissionColorSampler",n,{featureOptions:{define:"HAS_DIFFUSETRANSMISSIONCOLORMAP",enabledUniformName:"diffuseTransmissionColorMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"diffuseTransmissionColor"}))}function fU(t,e,n,r,i={}){e&&(e.thicknessFactor!==void 0&&(n.uniforms.thicknessFactor=e.thicknessFactor),e.thicknessTexture&&Oe(t,e.thicknessTexture,"pbr_thicknessSampler",n,{featureOptions:{define:"HAS_THICKNESSMAP"},gltf:r,attributes:i,textureTransformSlot:"thickness"}),e.attenuationDistance!==void 0&&(n.uniforms.attenuationDistance=e.attenuationDistance),e.attenuationColor&&(n.uniforms.attenuationColor=e.attenuationColor))}function rm(t,e,n,r,i,s={}){!e||!n||(r.uniforms.multiscatterColorFactor=e.multiscatterColorFactor||e.multiscatterColor||[0,0,0],r.uniforms.scatterAnisotropy=Math.min(Math.max(e.scatterAnisotropy??0,-.999),.999),e.multiscatterColorTexture&&Oe(t,e.multiscatterColorTexture,"pbr_multiscatterColorSampler",r,{featureOptions:{define:"HAS_MULTISCATTERCOLORMAP",enabledUniformName:"multiscatterColorMapEnabled"},gltf:i,attributes:s,textureTransformSlot:"multiscatterColor"}))}function hU(t,e){t?.dispersion!==void 0&&(e.uniforms.dispersion=Math.max(t.dispersion,0))}function dU(t,e,n,r,i={}){e&&(e.clearcoatFactor!==void 0&&(n.uniforms.clearcoatFactor=e.clearcoatFactor),e.clearcoatRoughnessFactor!==void 0&&(n.uniforms.clearcoatRoughnessFactor=e.clearcoatRoughnessFactor),e.clearcoatTexture&&Oe(t,e.clearcoatTexture,"pbr_clearcoatSampler",n,{featureOptions:{define:"HAS_CLEARCOATMAP",enabledUniformName:"clearcoatMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"clearcoat"}),e.clearcoatRoughnessTexture&&Oe(t,e.clearcoatRoughnessTexture,"pbr_clearcoatRoughnessSampler",n,{featureOptions:{define:"HAS_CLEARCOATROUGHNESSMAP",enabledUniformName:"clearcoatRoughnessMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"clearcoatRoughness"}),e.clearcoatNormalTexture&&Oe(t,e.clearcoatNormalTexture,"pbr_clearcoatNormalSampler",n,{featureOptions:{define:"HAS_CLEARCOATNORMALMAP"},gltf:r,attributes:i,textureTransformSlot:"clearcoatNormal"}))}function pU(t,e,n,r,i={}){e&&(e.sheenColorFactor&&(n.uniforms.sheenColorFactor=e.sheenColorFactor),e.sheenRoughnessFactor!==void 0&&(n.uniforms.sheenRoughnessFactor=e.sheenRoughnessFactor),e.sheenColorTexture&&Oe(t,e.sheenColorTexture,"pbr_sheenColorSampler",n,{featureOptions:{define:"HAS_SHEENCOLORMAP",enabledUniformName:"sheenColorMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"sheenColor"}),e.sheenRoughnessTexture&&Oe(t,e.sheenRoughnessTexture,"pbr_sheenRoughnessSampler",n,{featureOptions:{define:"HAS_SHEENROUGHNESSMAP",enabledUniformName:"sheenRoughnessMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"sheenRoughness"}))}function mU(t,e,n,r,i={}){e&&(e.iridescenceFactor!==void 0&&(n.uniforms.iridescenceFactor=e.iridescenceFactor),e.iridescenceIor!==void 0&&(n.uniforms.iridescenceIor=e.iridescenceIor),(e.iridescenceThicknessMinimum!==void 0||e.iridescenceThicknessMaximum!==void 0)&&(n.uniforms.iridescenceThicknessRange=[e.iridescenceThicknessMinimum??100,e.iridescenceThicknessMaximum??400]),e.iridescenceTexture&&Oe(t,e.iridescenceTexture,"pbr_iridescenceSampler",n,{featureOptions:{define:"HAS_IRIDESCENCEMAP",enabledUniformName:"iridescenceMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"iridescence"}),e.iridescenceThicknessTexture&&Oe(t,e.iridescenceThicknessTexture,"pbr_iridescenceThicknessSampler",n,{featureOptions:{define:"HAS_IRIDESCENCETHICKNESSMAP"},gltf:r,attributes:i,textureTransformSlot:"iridescenceThickness"}))}function gU(t,e,n,r,i={}){e&&(e.anisotropyStrength!==void 0&&(n.uniforms.anisotropyStrength=e.anisotropyStrength),e.anisotropyRotation!==void 0&&(n.uniforms.anisotropyRotation=e.anisotropyRotation),e.anisotropyTexture&&Oe(t,e.anisotropyTexture,"pbr_anisotropySampler",n,{featureOptions:{define:"HAS_ANISOTROPYMAP",enabledUniformName:"anisotropyMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"anisotropy"}))}function bU(t,e){t?.emissiveStrength!==void 0&&(e.uniforms.emissiveStrength=t.emissiveStrength)}function Oe(t,e,n,r,i={}){const{featureOptions:s={},gltf:o,attributes:a={},textureTransformSlot:c}=i,{define:l,enabledUniformName:u}=s,f=ri(e);if(f>1){B.warn(`Skipping ${String(n)} because ${f} is not supported; only TEXCOORD_0 and TEXCOORD_1 are currently available`)();return}if(f===1&&!gt(a,"TEXCOORD_1")){B.warn(`Skipping ${String(n)} because it requires TEXCOORD_1 but the primitive does not provide TEXCOORD_1`)();return}const h=vU(e,o),d=h.texture?.source?.image;if(!d){B.warn(`Skipping unresolved glTF texture for ${String(n)}`)();return}const p={id:h.uniformName||h.id,sampler:{addressModeU:"repeat",addressModeV:"repeat",minFilter:"linear",magFilter:"linear",...KD(h.texture.sampler)}},m=yU(t,d,p);if(r.bindings[n]=m,l&&(r.defines[l]=!0),u&&(r.uniforms[u]=!0),c){const g=$f(c);r.uniforms[g.uvSetUniform]=f,r.uniforms[g.uvTransformUniform]=jr(Na(e))}r.generatedTextures.push(m)}function yU(t,e,n){if("compressed"in e)return xU(t,e,{id:n.id,sampler:n.sampler});const r=n.width!==void 0&&n.height!==void 0?{width:n.width,height:n.height}:t.getExternalImageSize(e),i=n.sampler.mipmapFilter==="nearest"||n.sampler.mipmapFilter==="linear",s=i?t.getMipLevelCount(r.width,r.height):1,o=t.createTexture({id:n.id,sampler:n.sampler,width:r.width,height:r.height,mipLevels:s,...i?{usage:he.SAMPLE|he.RENDER|he.COPY_DST|he.COPY_SRC}:{},...n.colorSpace?{format:n.colorSpace==="srgb"?"rgba8unorm-srgb":"rgba8unorm"}:{},data:e});return s>1&&(t.type==="webgl"?o.generateMipmapsWebGL():t.type==="webgpu"&&t.generateMipmapsWebGPU(o)),o}function vU(t,e){if(t.texture||t.index===void 0||!e?.textures)return t;const n=e.textures[t.index];return n?"texture"in n&&n.texture?{...n,...t,texture:n.texture}:"source"in n?{...t,texture:n}:t:t}function lo(t,e){return t.createTexture({...e,format:"rgba8unorm",width:1,height:1,mipLevels:1})}function im(t){return t.textureFormat}function _U(t,e,n){const{blockWidth:r=1,blockHeight:i=1}=Zt.getInfo(n);let s=1;for(let o=1;;o++){const a=Math.max(1,t>>o),c=Math.max(1,e>>o);if(a<r||c<i)break;s++}return s}function xU(t,e,n){let r;if(Array.isArray(e.data)&&e.data[0]?.data?r=e.data:"mipmaps"in e&&Array.isArray(e.mipmaps)?r=e.mipmaps:r=[],r.length===0||!r[0]?.data)return B.warn("createCompressedTexture: compressed image has no valid mip levels, creating fallback")(),lo(t,n);const i=r[0],s=i.width??e.width??0,o=i.height??e.height??0;if(s<=0||o<=0)return B.warn("createCompressedTexture: base level has invalid dimensions, creating fallback")(),lo(t,n);const a=im(i);if(!a)return B.warn("createCompressedTexture: compressed image has no textureFormat, creating fallback")(),lo(t,n);if(!t.isTextureFormatSupported(a))return B.warn(`createCompressedTexture: ${t.type} device does not support '${a}', creating fallback`)(),lo(t,n);const c=_U(s,o,a),l=Math.min(r.length,c);let u=1;for(let h=1;h<l;h++){const d=r[h];if(!d.data||d.width<=0||d.height<=0){B.warn(`createCompressedTexture: mip level ${h} has invalid data/dimensions, truncating`)();break}const p=im(d);if(p&&p!==a){B.warn(`createCompressedTexture: mip level ${h} format '${p}' differs from base '${a}', truncating`)();break}const m=Math.max(1,s>>h),g=Math.max(1,o>>h);if(d.width!==m||d.height!==g){B.warn(`createCompressedTexture: mip level ${h} dimensions ${d.width}x${d.height} don't match expected ${m}x${g}, truncating`)();break}u++}const f=t.createTexture({...n,format:a,usage:he.TEXTURE|he.COPY_DST,width:s,height:o,mipLevels:u,data:i.data});for(let h=1;h<u;h++)f.writeData(r[h].data,{width:r[h].width,height:r[h].height,mipLevel:h});return f}const wU={properties:null,billboards:null,publishedTransforms:null,storageSkinPalettes:!1,modelOptions:{},scenegraphGPUAnimation:null,pbrDebug:!1,imageBasedLightingEnvironment:void 0,lights:!0,useTangents:!1,useByteColors:!0,strictExtensions:!1,excludeGaussianSplatPrimitives:!1};function SU(t,e,n={}){const r=new Set,i=new Map,s={...wU,...n,generatedTextures:r,materialInstances:i},o=new Ru(t,{modules:[Eu]}),a=(e.materials||[]).map((g,v)=>jf(t,{id:LU(g,v),parsedPPBRMaterial:ql(t,g,{TEXCOORD_1:!0},{...s,gltf:e,validateAttributes:!1,materialResourcesOnly:!0}),materialFactory:o})),c=new Map;(e.materials||[]).forEach((g,v)=>{c.set(g.id,a[v])});const l=new Map;e.meshes.forEach((g,v)=>{const y=_o(t,g,e,c,{...s,validateLightmapAttributes:!1});l.set(g.id,y)});const u=new Map,f=new Map,h=new Set,d=new Set,p=new Set;return e.nodes.forEach((g,v)=>{const y=AU(t,g);u.set(v,y),f.set(g.id,y)}),e.nodes.forEach((g,v)=>{if(u.get(v).add((g.children??[]).map(({id:y})=>{const b=f.get(y);if(!b)throw new Error(`Cannot find child ${y} of node ${v}`);return b})),g.mesh){const y=g.mesh,b=FD(e,g),_=g.extensions?.KHR_lightmap;_&&jD(_,y.primitives.length);for(const[U,F]of y.primitives.entries()){const G=_?.lightmaps.find(k=>k.primitive===U)||F.material?.extensions?.KHR_lightmap;if(G){const k=ri(G.lightmapTexture);j((k===0||k===1)&&!!F.attributes[`TEXCOORD_${k}`])}}const x=y.primitives.some(U=>!!U.targets?.length),S=_||b||s.publishedTransforms&&d.has(y.id)||x&&h.has(y.id)?_o(t,y,e,c,s,b||void 0,_):l.get(y.id);if(!S)throw new Error(`Cannot find mesh child ${g.mesh.id} of node ${v}`);const I=u.get(v),L=l.get(y.id),P=d.has(y.id)&&(s.scenegraphGPUAnimation||g.skin!==void 0||p.has(y.id))&&S===L?_o(t,y,e,c,s):S;if(I.add(P),I.userData.gltfMesh=P,d.add(y.id),g.skin!==void 0&&p.add(y.id),x){h.add(y.id);const U=y.primitives.find(G=>G.targets?.length)?.targets?.length||0,F=g.weights||y.weights||new Array(U).fill(0);I.userData.morphMeshes=[P],s.scenegraphGPUAnimation||s.modelOptions?.userData?.gltfAnimatedCrowd?I.userData.morphWeights=[...F]:cg(I,F)}}}),{scenes:e.scenes.map(g=>{const v=(g.nodes||[]).map(({id:y})=>{const b=f.get(y);if(!b)throw new Error(`Cannot find child ${y} of scene ${g.name||g.id}`);return b});return new Ne({id:g.name||g.id,children:v})}),materials:a,gltfMeshIdToNodeMap:l,gltfNodeIdToNodeMap:f,gltfNodeIndexToNodeMap:u,generatedTextures:r,materialInstances:i}}function ql(t,e,n,r){const i=ZD(t,e,n,r);for(const s of i.generatedTextures)r.generatedTextures.add(s);return i}function AU(t,e,n){return new Ne({id:e.name||e.id,children:[],matrix:e.matrix,display:e.extensions?.KHR_node_visibility?.visible!==!1,selectable:e.extensions?.KHR_node_selectability?.selectable!==!1,hoverable:e.extensions?.KHR_node_hoverability?.hoverable!==!1,position:e.translation,rotation:e.rotation,scale:e.scale})}function _o(t,e,n,r,i,s,o,a){const c=e.primitives||[],l=s&&GD(s);if(l)return j(!!o?.lightmaps.length||c.some(h=>h.material?.extensions?.KHR_lightmap)),new Ne({id:e.name||e.id,children:l.map((h,d)=>new Ne({matrix:s.matrices[d],children:[_o(t,e,n,r,i,void 0,o,h)]}))});const u=c.flatMap((h,d)=>i.excludeGaussianSplatPrimitives&&h.extensions?.KHR_gaussian_splatting?[]:[TU({device:t,gltfPrimitive:h,primitiveIndex:d,gltfMesh:e,gltf:n,gltfMaterialIdToMaterialMap:r,options:i,instancing:s,nodeLightmap:o,lightmapInstance:a})]);return new Ne({id:e.name||e.id,children:u})}function TU({device:t,gltfPrimitive:e,primitiveIndex:n,gltfMesh:r,gltf:i,gltfMaterialIdToMaterialMap:s,options:o,instancing:a,nodeLightmap:c,lightmapInstance:l}){const u=e.name||`${r.name||r.id}-primitive-${n}`,f=IU(e.attributes),h=zD(e.mode??4,e.indices?.value,f),d=CU(u,e,h),p=d.vertexCount,m=EU(e,i,d),g=c?.lightmaps.find(x=>x.primitive===n),v=g?{...e.material,extensions:{...e.material?.extensions,KHR_lightmap:g}}:e.material,y=ql(t,v,d.attributes,{...o,gltf:i});if(l&&v?.extensions?.KHR_lightmap){const x=Qp(v.extensions.KHR_lightmap,l);y.uniforms.lightmapUVTransform=x.transform,y.uniforms.lightmapIntensity=x.intensity}const b=PD(t,{id:u,geometry:d,material:!v?.extensions?.KHR_lightmap&&e.material&&s.get(e.material.id)||null,parsedPPBRMaterial:y,modelOptions:o.modelOptions,scenegraphGPUAnimation:o.scenegraphGPUAnimation??void 0,publishedTransforms:o.publishedTransforms??void 0,vertexCount:p,bounds:[e.attributes.POSITION.min,e.attributes.POSITION.max],instanceMatrices:a?.matrices,usesLargeSkinPalette:o.storageSkinPalettes&&t.type==="webgpu"||MU(e.attributes.JOINTS_0,e.attributes.JOINTS_1),morphTargets:m?.targets});if(e.material&&b.model.material){const x=i.materials.findIndex(S=>S.id===e.material.id);sm(o.materialInstances,x,b.model.material)}a&&(b.userData.gltfInstancing=a);const _=e.extensions?.KHR_materials_variants?.mappings||[];if(_.length){const x=new Map;for(const S of _){const I=typeof S.material=="number"?i.materials[S.material]:S.material,L=g?{...I,extensions:{...I?.extensions,KHR_lightmap:g}}:I;let N=L&&s.get(L.id);if(!N)continue;const P=ql(t,L,d.attributes,{...o,gltf:i});if(L.extensions?.KHR_lightmap){if(l){const U=Qp(L.extensions.KHR_lightmap,l);P.uniforms.lightmapUVTransform=U.transform,P.uniforms.lightmapIntensity=U.intensity}N=jf(t,{parsedPPBRMaterial:P})}sm(o.materialInstances,i.materials.indexOf(I),N);for(const U of S.variants||[])x.set(U,{material:N,parameters:{...b.model.parameters,...P.parameters,depthWriteEnabled:L.alphaMode!=="BLEND",cullMode:L.doubleSided?"none":"back"}})}b.userData.gltfMaterialVariants={defaultMaterial:b.model.material,defaultParameters:{...b.model.parameters},mappings:x}}return m&&(b.userData.morphTargets=m),b}function MU(...t){for(const e of t)if(e){if(e.max?.some(n=>n>=dn))return!0;for(let n=0;n<(e.value?.length||0);n++)if(e.value[n]>=dn)return!0}return!1}function EU(t,e,n){if(!t.targets?.length)return;const r={};for(const s of["POSITION","NORMAL","TANGENT"]){const o=n.attributes[s]?.value;o instanceof Float32Array&&(r[s]=new Float32Array(o))}const i=t.targets.map(s=>{const o={};for(const a of["POSITION","NORMAL","TANGENT"]){const c=s[a],l=typeof c=="number"?e.accessors[c]:c;l?.value&&ArrayBuffer.isView(l.value)&&(o[a]=fu(l))}return o});return{geometry:n,baseAttributes:r,targets:i}}function IU(t){let e=1/0;for(const n of Object.values(t))if(n){const{value:r,size:i,components:s}=n,o=i??s;r?.length!==void 0&&o>=1&&(e=Math.min(e,r.length/o))}if(!Number.isFinite(e))throw new Error("Could not determine vertex count from attributes");return e}function CU(t,e,n){const r={};for(const[i,s]of Object.entries(e.attributes)){const{components:o,size:a,value:c,normalized:l}=s,u=i==="POSITION"||i==="NORMAL"||i==="TANGENT",f=!!(e.targets?.length&&u);r[i]={size:a??o,value:f?fu({value:c,normalized:l}):c,normalized:f?!1:l}}return new uu({id:t,topology:n.topology,indices:n.indices??e.indices?.value,attributes:r})}function LU(t,e){return t.name||t.id||`material-${e}`}function sm(t,e,n){if(e<0)return;const r=t.get(e)||[];r.includes(n)||r.push(n),t.set(e,r)}function RU(t,e,n){if(!n.length)return[];const r=PU(t),i=[];for(const s of t){const o=NU(s),a=o===void 0?void 0:n[o];if(!a)continue;const c=[];let l=s;for(;l&&c.length<t.length;){const u=e.get(l.id);if(!u)break;c.push(u),l=r.get(l.id)}l||i.push({path:c.reverse(),definition:a})}return i}function NU(t){return t.light??t.extensions?.KHR_lights_punctual?.light}function PU(t){const e=new Map;for(const n of t)for(const r of n.children||[])e.set(r.id,n);return e}class BU extends aE{animation;sourceClip;gltfNodeIdToNodeMap;materials;materialTextureTransformState;constructor(e){const n=new Map,r=e.animation.name||"unnamed",i=new au({name:r,tracks:e.animation.channels.map(s=>OU(s,e,n))});super(e.evaluateNodeTransforms===!1?mS(i):i,e.mixer),this.sourceClip=i,this.animation=e.animation,this.gltfNodeIdToNodeMap=e.gltfNodeIdToNodeMap,this.materials=e.materials||[],this.materialTextureTransformState=n}}function OU(t,e,n){const r=UU(t.sampler.interpolation);if(t.type==="property"){if(!e.properties)throw new Error(`Missing runtime property adapter for ${t.pointer}`);return new Mi({name:t.pointer,times:t.sampler.input,values:t.sampler.output,interpolation:r,valueType:t.pointer.endsWith("/inertiaOrientation")?"quaternion":"vector",binding:yE(e.properties,t.pointer)})}if(t.type==="node")return new Mi({name:`${t.targetNodeId}.${t.path}`,times:t.sampler.input,values:t.sampler.output,interpolation:r,valueType:t.path==="rotation"?"quaternion":"vector",binding:lg(FU(e.gltfNodeIdToNodeMap,t.targetNodeId),t.path,{id:`node:${t.targetNodeId}:${t.path}`,onVisibilityChange:e.onVisibilityChange})});if(t.type==="camera"||t.type==="light"){const s=t.type==="camera"?(e.cameras||[])[t.targetCameraIndex]?.[t.projection]:(e.lightDefinitions||[])[t.targetLightIndex];if(!s)throw new Error(`Cannot find animation target ${t.pointer}`);let o=s;return t.type==="light"&&(t.property==="innerConeAngle"||t.property==="outerConeAngle")&&(s.spot||={},o=s.spot),new Mi({name:t.pointer,times:t.sampler.input,values:t.sampler.output,interpolation:r,binding:fE(o,t.property,{id:t.pointer,component:t.type==="light"?t.component:void 0,onChange:t.type==="light"?e.onLightChange:void 0})})}const i=(e.materials||[])[t.targetMaterialIndex];if(!i)throw new Error(`Cannot find animation target material ${t.targetMaterialIndex} for ${t.pointer}`);return new Mi({name:t.pointer,times:t.sampler.input,values:t.sampler.output,interpolation:r,binding:t.type==="material"?lE([...new Set([i,...e.materialInstances?.get(t.targetMaterialIndex)||[]])],t,t.pointer):uE([...new Set([i,...e.materialInstances?.get(t.targetMaterialIndex)||[]])],{...t,uniform:$f(t.textureSlot).uvTransformUniform},n,t.pointer)})}function FU(t,e){const n=t.get(e);if(!n)throw new Error(`Cannot find animation target node ${e}`);return n}class DU extends oE{constructor(e){const n=new cu;super(e.animations.map((r,i)=>{const s=r.name||`Animation-${i}`;return new BU({properties:e.properties,gltfNodeIdToNodeMap:e.gltfNodeIdToNodeMap,onVisibilityChange:e.onVisibilityChange,cameras:e.cameras,lightDefinitions:e.lightDefinitions,onLightChange:e.onLightChange,materials:e.materials,materialInstances:e.materialInstances,evaluateNodeTransforms:e.evaluateNodeTransforms,mixer:n,animation:{name:s,channels:r.channels}})}),n,e)}}function UU(t){switch(t){case"STEP":case"LINEAR":case"CUBICSPLINE":return t;default:throw new Error(`Unsupported animation interpolation: ${t}`)}}function kU(t){return{scenes:t.scenes,bindings:VU(t)}}function VU(t){const{gltf:e,gltfNodeIndexToNodeMap:n}=t,r=[],i=e.skins||[],s=new Set;for(const o of t.scenes)o.preorderTraversal(a=>{a instanceof Ne&&s.add(a)});for(const[o,a]of e.nodes.entries()){const c=a.skin;if(c===void 0||!a.mesh)continue;const l=jU(e,c),u=i[l],f=n.get(o);if(!u||!f||!s.has(f))continue;const h=u.joints.flatMap(x=>{const S=n.get(x);return S?[S]:[]});if(h.length!==u.joints.length)continue;const d=a.mesh,p=f.userData.gltfMesh,m=p instanceof Ne?p:f.children.find(x=>x instanceof Ne&&x.id===(d.name||d.id));if(!(m instanceof Ne))continue;const g=[];m.preorderTraversal(x=>{x instanceof mn&&g.push(x)});const v=u.inverseBindMatrices?.value,y=new Float32Array(h.length*16),b=g.some(x=>x.userData.gltfLargeSkinPalette===!0)&&(t.device.type==="webgpu"||h.length>dn);let _;b&&(_=YM(t.device,f.id,y)),r.push({node:f,joints:h,...v instanceof Float32Array?{inverseBindMatrices:v}:{},jointMatrices:y,..._?{skinJointMatrices:_}:{},models:g})}return r}function jU(t,e){return typeof e=="number"?e:(t.skins||[]).findIndex(n=>{if(n===e||e.id&&n.id===e.id)return!0;if(n.joints.length!==e.joints?.length||!n.joints.every((r,i)=>r===e.joints?.[i]))return!1;if(typeof e.inverseBindMatrices=="number"){const r=t.accessors[e.inverseBindMatrices];return!n.inverseBindMatrices||n.inverseBindMatrices===r}return!0})}function Jv(t){const e=/^(.*)\/(0|[1-9]\d*)$/.exec(t);if(e){const n=/\/(centerOfMass|inertiaDiagonal|linearVelocity|angularVelocity|size)$/.test(e[1])?3:/\/inertiaOrientation$/.test(e[1])?4:0;if(Number(e[2])<n)return Jv(e[1])}return/^(?:\/extensions\/KHR_implicit_shapes)?\/shapes\/\d+\/(sphere\/radius|box\/size|(?:capsule|cylinder)\/(height|radiusBottom|radiusTop)|plane\/(sizeX|sizeZ|doubleSided))$/.test(t)||/^\/nodes\/\d+\/extensions\/KHR_physics_rigid_bodies\/(motion\/(isKinematic|mass|centerOfMass|inertiaDiagonal|inertiaOrientation|linearVelocity|angularVelocity|gravityFactor)|joint\/enableCollision)$/.test(t)||/^\/extensions\/KHR_physics_rigid_bodies\/physicsMaterials\/\d+\/(staticFriction|dynamicFriction|restitution)$/.test(t)||/^\/extensions\/KHR_physics_rigid_bodies\/physicsJoints\/\d+\/(limits\/\d+\/(min|max|stiffness|damping)|drives\/\d+\/(maxForce|positionTarget|velocityTarget|stiffness|damping))$/.test(t)}const GU={supportLevel:"none",standardStatus:"unknown",comment:"Not currently listed in the luma.gl glTF extension support registry."},Zv={KHR_physics_rigid_bodies:{supportLevel:"none",standardStatus:"draft",comment:"The optional @luma.gl/engine/gltf-physics adapter validates a pinned subset; ordinary scenegraph loading does not execute physics."},KHR_implicit_shapes:{supportLevel:"none",standardStatus:"draft",comment:"The optional physics adapter supports sphere/box colliders; shapes alone do not define rendering or simulation."},EXT_lights_area:{supportLevel:"loader-only",standardStatus:"draft",comment:"Opt-in AreaLightController feeds the shared Light API. PBR supports four rect/disk lights with LTC diffuse, isotropic GGX and clearcoat; disks use a 32-gon and other lobes retain numerical integration. No shadows or indirect light; strict loading does not claim full draft conformance."},KHR_lightmap:{supportLevel:"loader-only",standardStatus:"draft",comment:"Draft irradiance rendering supports UV0/UV1, node overrides and atlas instances through individual draws. Strict required-extension loading does not claim full draft conformance."},KHR_billboard:{supportLevel:"loader-only",standardStatus:"draft",comment:"Optional BillboardController supports an explicit full-axis profile. Constrained-axis semantics remain ambiguous; strict required-extension loading does not claim full support."},KHR_audio_emitter:{supportLevel:"parsed-and-wired",standardStatus:"draft",comment:"Opt-in AudioController provides Web Audio playback; the application owns context activation and listener updates."},KHR_audio_environment:{supportLevel:"loader-only",standardStatus:"draft",comment:"Opt-in listener selection, environment zones, emitter sends and impulse-response or approximate parametric reverb. Doppler, air absorption and listener graph hooks remain unsupported."},KHR_audio_graph:{supportLevel:"loader-only",standardStatus:"draft",comment:"Opt-in AudioController implements a processing and scheduled-source profile; animation pointers and general pulse-width synthesis remain unsupported."},KHR_draco_mesh_compression:{supportLevel:"built-in",standardStatus:"ratified",comment:"Decoded by loaders.gl before luma.gl builds the scenegraph."},EXT_meshopt_compression:{supportLevel:"built-in",standardStatus:"ratified",comment:"EXT meshopt-compressed buffer views are decoded by loaders.gl before rendering."},KHR_meshopt_compression:{supportLevel:"built-in",standardStatus:"release-candidate",comment:"Decoded by loaders.gl v5 before luma.gl builds the scenegraph."},KHR_mesh_quantization:{supportLevel:"built-in",standardStatus:"ratified",comment:"Loader-materialized quantized accessors retain their typed values and normalization."},EXT_mesh_features:{supportLevel:"loader-only",standardStatus:"unknown",comment:"Feature identifiers are decoded by loaders.gl; automatic rendering and picking are application-owned."},EXT_structural_metadata:{supportLevel:"loader-only",standardStatus:"unknown",comment:"Structural metadata is decoded by loaders.gl; automatic rendering and querying are application-owned."},KHR_gaussian_splatting:{supportLevel:"none",standardStatus:"ratified",comment:"A splat adapter exists, but ordinary glTF scene creation does not integrate it."},KHR_interactivity:{supportLevel:"none",standardStatus:"ratified",comment:"The subset interpreter is not integrated into ordinary glTF scene creation."},KHR_node_selectability:{supportLevel:"none",standardStatus:"ratified",comment:"Authored selection semantics are not wired into scene picking."},KHR_node_hoverability:{supportLevel:"none",standardStatus:"ratified",comment:"Authored hover semantics are not wired into pointer dispatch."},KHR_lights_punctual:{supportLevel:"built-in",standardStatus:"ratified",comment:"Parsed into luma.gl Light objects."},KHR_materials_unlit:{supportLevel:"built-in",standardStatus:"ratified",comment:"Unlit materials bypass the default lighting path."},KHR_materials_emissive_strength:{supportLevel:"built-in",standardStatus:"ratified",comment:"Applied by the stock PBR shader."},KHR_texture_basisu:{supportLevel:"built-in",standardStatus:"ratified",comment:"BasisU / KTX2 textures pass through when the device supports them."},KHR_texture_transform:{supportLevel:"built-in",standardStatus:"ratified",comment:"Per-slot UV transforms and animated pointers are applied at runtime; avoid duplicate legacy loader-side baking."},EXT_texture_webp:{supportLevel:"loader-only",standardStatus:"ratified",comment:"Texture source is resolved during load; final support depends on browser and device decode support."},EXT_texture_avif:{supportLevel:"none",standardStatus:"unknown",comment:"Source selection depends on the loaders.gl version and decoder; luma.gl does not independently resolve AVIF sources."},KHR_materials_specular:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now applies specular factors and textures to the dielectric F0 term."},KHR_materials_ior:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now drives dielectric reflectance from the glTF IOR value."},KHR_materials_transmission:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now applies transmission to the base layer and exposes transparency through alpha, without a scene-color refraction buffer."},KHR_materials_volume:{supportLevel:"built-in",standardStatus:"ratified",comment:"Thickness and attenuation now tint transmitted light in the stock shader."},KHR_materials_clearcoat:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now adds a secondary clearcoat specular lobe."},KHR_materials_sheen:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now adds a sheen lobe for cloth-like materials."},KHR_materials_iridescence:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now tints specular response with a view-dependent thin-film iridescence approximation."},KHR_materials_anisotropy:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now shapes highlights and IBL response with an anisotropy-direction approximation."},KHR_materials_pbrSpecularGlossiness:{supportLevel:"loader-only",standardStatus:"archived",comment:"Extension data can be loaded, but it is not translated into the default metallic-roughness material path."},KHR_materials_variants:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Primitive material variants can be selected and restored on the generated scenegraph."},EXT_mesh_gpu_instancing:{supportLevel:"built-in",standardStatus:"ratified",comment:"Accessor-backed instance transforms use one instanced draw per source primitive."},KHR_node_visibility:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Recursive node visibility controls rendered geometry, punctual lights, and animation."},KHR_animation_pointer:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Node transforms, morph weights and visibility, material factors, texture transforms, camera projections, and punctual lights are wired to runtime updates."},EXT_materials_bump:{supportLevel:"built-in",standardStatus:"draft",comment:"The experimental bump-map draft perturbs the canonical surface normal from a linear height texture."},KHR_materials_diffuse_transmission:{supportLevel:"built-in",standardStatus:"release-candidate",comment:"The Khronos release candidate adds energy-conserving back-lit diffuse transmission and independent color/factor textures."},KHR_materials_dispersion:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"The canonical PBR shader separates red, green, and blue transmission using wavelength-dependent refraction."},KHR_materials_scatter:{supportLevel:"loader-only",standardStatus:"draft",comment:"Thin-wall rendering supports transmission-gated forward/backward diffuse scattering, alpha strength textures and sRGB scatter color. Volumetric mode is rejected; strict required-extension loading does not claim full draft conformance."},KHR_materials_volume_scatter:{supportLevel:"parsed-and-wired",standardStatus:"draft",comment:"The unratified volume-scattering draft is approximated per surface; random-walk and screen-space diffusion are not implemented."},KHR_xmp:{supportLevel:"none",standardStatus:"archived",comment:"Metadata payloads remain in the loaded glTF, but luma.gl does not interpret them."},KHR_xmp_json_ld:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"XMP packet references are available through scene metadata."},EXT_lights_image_based:{supportLevel:"none",standardStatus:"multi-vendor",comment:"Use loadPBREnvironment() or custom environment setup instead."},EXT_texture_video:{supportLevel:"none",standardStatus:"multi-vendor",comment:"Video textures are not created automatically by the stock pipeline."},MSFT_lod:{supportLevel:"parsed-and-wired",standardStatus:"vendor",comment:"Node levels are parsed and selected by opt-in animated crowds; material LOD and GPU-driven selection are not implemented."}};function Qv(t,e){const n=Array.from(KU(t)).sort(),r=new Set(t.extensionsRequired||[]),i=n.map(s=>{const o=Zv[s]||GU,a=HU(s,o,t,e);return[s,{extensionName:s,required:r.has(s),supported:qU(a.supportLevel),supportLevel:a.supportLevel,standardStatus:o.standardStatus,comment:a.comment}]});return new Map(i)}function $U(t,e){return Array.from(Qv(t,e).values()).filter(n=>n.required&&!n.supported)}function zU(t,e){const n=$U(t,e);if(n.length)throw new Error(`Unsupported required glTF extensions: ${n.map(r=>r.extensionName).join(", ")}. ${n.map(r=>`${r.extensionName}: ${r.comment}`).join(" ")}`)}function HU(t,e,n,r){if(t!=="KHR_texture_basisu"||!r)return e;const s=WU(n).find(o=>o===null||!r.isTextureFormatSupported(o));return s===void 0?e:{supportLevel:"none",comment:s===null?`The ${r.type} device cannot use a BasisU texture whose transcoded GPU format is missing.`:`The ${r.type} device does not support the transcoded BasisU texture format '${s}'.`}}function WU(t){const e=[];for(const n of t.textures||[]){const r=n?.source?.image;if(!r?.compressed)continue;const i=Array.isArray(r.data)?r.data[0]:Array.isArray(r.mipmaps)?r.mipmaps[0]:void 0;e.push(i?.textureFormat??null)}return e}function e_(t){return Zv[t]||null}function KU(t){const e=t,n=new Set;return uo(n,t.extensionsUsed),uo(n,t.extensionsRequired),uo(n,e.extensionsRemoved),uo(n,Object.keys(t.extensions||{})),(e.lights?.length||(t.nodes||[]).some(r=>"light"in r))&&n.add("KHR_lights_punctual"),(t.materials||[]).some(r=>{const i=r;return i.unlit||i.extensions?.KHR_materials_unlit})&&n.add("KHR_materials_unlit"),n}function uo(t,e=[]){for(const n of e)t.add(n)}function qU(t){return t==="built-in"||t==="parsed-and-wired"}function XU(t){const e=t.animations||[],n=new Map,r=new Map;return e.flatMap((i,s)=>{const o=i.name||`Animation-${s}`,a=new Map,c=i.channels.flatMap(({sampler:l,target:u})=>{const f=tk(t,u),h=`${l}:${f??0}`;let d=a.get(h);if(!d){const m=i.samplers[l];if(!m)throw new Error(`Cannot find animation sampler ${l}`);const{input:g,interpolation:v="LINEAR",output:y}=m,b=lk(t.accessors[g],n),_=uk(t.accessors[y],r);d={input:b,interpolation:v,output:f!==void 0?nk(_,b.length,v,f):_},a.set(h,d)}const p=YU(t,u,d);return p?[p]:[]});return c.length?[{name:o,channels:c}]:[]})}function YU(t,e,n){if(e.path==="pointer")return JU(t,e,n);const r=t_(e.path);if(!r)return null;const i=t.nodes[e.node??0];if(!i)throw new Error(`Cannot find animation target ${e.node}`);return{type:"node",sampler:n,targetNodeId:i.id,path:r}}function JU(t,e,n){const r=e.extensions?.KHR_animation_pointer?.pointer;if(typeof r!="string"||!r.startsWith("/"))return B.warn("KHR_animation_pointer channel is missing a valid JSON pointer and will be skipped")(),null;if(Jv(r)){if(/(isKinematic|enableCollision)$/.test(r)&&n.interpolation!=="STEP")throw new Error("Boolean physics channels require STEP interpolation");return{type:"property",pointer:r,sampler:n}}const i=ak(r);switch(i[0]){case"nodes":return ek(t,i,n,r);case"materials":return rk(t,i,n,r);case"cameras":return ZU(t,i,n,r);case"extensions":if(i[1]==="KHR_lights_punctual")return QU(t,i,n,r);break}return Pn(r,`top-level target "${i[0]}" has no runtime animation mapping`),null}function ZU(t,e,n,r){const i=Number(e[1]),s=t.cameras?.[i],o=e[2],a=e[3],c=["aspectRatio","yfov","znear","zfar"],l=["xmag","ymag","znear","zfar"];return e.length!==4||!Number.isInteger(i)||!s||o!=="perspective"&&o!=="orthographic"||s.type!==o||!(o==="perspective"?c:l).includes(a)?(Pn(r,"camera pointers must target a supported projection property"),null):{type:"camera",sampler:n,pointer:r,targetCameraIndex:i,projection:o,property:a}}function QU(t,e,n,r){const i=Number(e[3]),s=t.lights||t.extensions?.KHR_lights_punctual?.lights,o=e[4]==="spot",a=o?e[5]:e[4],c=!o&&a==="color"?e[5]:void 0,l=["color","intensity","range","innerConeAngle","outerConeAngle"],u=o||c!==void 0?6:5;return e[2]!=="lights"||e.length!==u||!Number.isInteger(i)||!Array.isArray(s)||!s[i]||!l.includes(a)||o&&a!=="innerConeAngle"&&a!=="outerConeAngle"||c!==void 0&&(!/^[0-2]$/.test(c)||a!=="color")?(Pn(r,"punctual-light pointers must target supported typed light properties"),null):{type:"light",sampler:n,pointer:r,targetLightIndex:i,property:a,...c===void 0?{}:{component:Number(c)}}}function ek(t,e,n,r){const i=e.length===5&&e[2]==="extensions"&&e[3]==="KHR_node_visibility"&&e[4]==="visible",s=e.length===5&&e[2]==="extensions"&&e[3]==="KHR_node_selectability"&&e[4]==="selectable",o=e.length===5&&e[2]==="extensions"&&e[3]==="KHR_node_hoverability"&&e[4]==="hoverable",a=i||s||o;if(e.length!==3&&!a)return Pn(r,"node pointers must target transforms, morph weights, visibility, selectability, or hoverability"),null;const c=Number(e[1]),l=t.nodes[c];if(!Number.isInteger(c)||!l)return B.warn(`KHR_animation_pointer target ${r} references a missing node and will be skipped`)(),null;if(a&&n.interpolation!=="STEP")return Pn(r,"boolean node animation requires STEP interpolation"),null;const u=i?"visibility":s?"selectable":o?"hoverable":t_(e[2]);return u?{type:"node",sampler:n,targetNodeId:l.id,path:u}:(Pn(r,`node property "${e[2]}" has no runtime animation mapping`),null)}function tk(t,e){let n;if(e.path==="weights")n=e.node;else if(e.path==="pointer"){const s=e.extensions?.KHR_animation_pointer?.pointer,o=typeof s=="string"?/^\/nodes\/(\d+)\/weights$/.exec(s):null;if(!o)return;n=Number(o[1])}else return;const r=t.nodes[n??0],i=typeof r?.mesh=="number"?t.meshes[r.mesh]:r?.mesh;return r?.weights?.length||i?.weights?.length||i?.primitives?.[0]?.targets?.length||1}function nk(t,e,n,r){const i=n==="CUBICSPLINE"?3:1,s=t.length/(Math.max(e,1)*i),o=r>1?r:Number.isInteger(s)&&s>1?s:r;if(o<=1)return t;const a=t.flat(),c=[];for(let l=0;l<a.length;l+=o)c.push(a.slice(l,l+o));return c}function rk(t,e,n,r){if(e.length<3)return Pn(r,"material pointers must include a material index and target property path"),null;const i=Number(e[1]),s=t.materials[i];if(!Number.isInteger(i)||!s)return B.warn(`KHR_animation_pointer target ${r} references a missing material and will be skipped`)(),null;const o=ik(s,e.slice(2));return"reason"in o?(Pn(r,o.reason),null):{sampler:n,pointer:r,targetMaterialIndex:i,...o}}function t_(t){switch(t){case"translation":case"rotation":case"scale":case"weights":return t;default:return null}}function ik(t,e){const n=sk(t,e);if(!("reason"in n)||n.reason!=="not-a-texture-transform-target")return n;switch(e.join("/")){case"pbrMetallicRoughness/baseColorFactor":return t.pbrMetallicRoughness?{type:"material",property:"baseColorFactor"}:{reason:ve(e)};case"pbrMetallicRoughness/metallicFactor":return t.pbrMetallicRoughness?{type:"material",property:"metallicRoughnessValues",component:0}:{reason:ve(e)};case"pbrMetallicRoughness/roughnessFactor":return t.pbrMetallicRoughness?{type:"material",property:"metallicRoughnessValues",component:1}:{reason:ve(e)};case"normalTexture/scale":return t.normalTexture?{type:"material",property:"normalScale"}:{reason:ve(e)};case"occlusionTexture/strength":return t.occlusionTexture?{type:"material",property:"occlusionStrength"}:{reason:ve(e)};case"emissiveFactor":return{type:"material",property:"emissiveFactor"};case"alphaCutoff":return{type:"material",property:"alphaCutoff"};case"extensions/KHR_materials_specular/specularFactor":return t.extensions?.KHR_materials_specular?{type:"material",property:"specularIntensityFactor"}:{reason:ve(e)};case"extensions/KHR_materials_specular/specularColorFactor":return t.extensions?.KHR_materials_specular?{type:"material",property:"specularColorFactor"}:{reason:ve(e)};case"extensions/KHR_materials_ior/ior":return t.extensions?.KHR_materials_ior?{type:"material",property:"ior"}:{reason:ve(e)};case"extensions/EXT_materials_bump/bumpFactor":return t.extensions?.EXT_materials_bump?{type:"material",property:"bumpFactor"}:{reason:ve(e)};case"extensions/KHR_materials_diffuse_transmission/diffuseTransmissionFactor":return t.extensions?.KHR_materials_diffuse_transmission?{type:"material",property:"diffuseTransmissionFactor"}:{reason:ve(e)};case"extensions/KHR_materials_diffuse_transmission/diffuseTransmissionColorFactor":return t.extensions?.KHR_materials_diffuse_transmission?{type:"material",property:"diffuseTransmissionColorFactor"}:{reason:ve(e)};case"extensions/KHR_materials_scatter/scatterStrengthFactor":return t.extensions?.KHR_materials_scatter?{type:"material",property:"scatterStrengthFactor"}:{reason:ve(e)};case"extensions/KHR_materials_scatter/multiscatterColorFactor":case"extensions/KHR_materials_scatter/multiscatterColor":return t.extensions?.KHR_materials_scatter?{type:"material",property:"multiscatterColorFactor"}:{reason:ve(e)};case"extensions/KHR_materials_scatter/scatterAnisotropy":return t.extensions?.KHR_materials_scatter?{type:"material",property:"scatterAnisotropy"}:{reason:ve(e)};case"extensions/KHR_materials_volume_scatter/multiscatterColorFactor":case"extensions/KHR_materials_volume_scatter/multiscatterColor":return t.extensions?.KHR_materials_volume_scatter?{type:"material",property:"multiscatterColorFactor"}:{reason:ve(e)};case"extensions/KHR_materials_volume_scatter/scatterAnisotropy":return t.extensions?.KHR_materials_volume_scatter?{type:"material",property:"scatterAnisotropy"}:{reason:ve(e)};case"extensions/KHR_materials_dispersion/dispersion":return t.extensions?.KHR_materials_dispersion?{type:"material",property:"dispersion"}:{reason:ve(e)};case"extensions/KHR_materials_transmission/transmissionFactor":return t.extensions?.KHR_materials_transmission?{type:"material",property:"transmissionFactor"}:{reason:ve(e)};case"extensions/KHR_materials_volume/thicknessFactor":return t.extensions?.KHR_materials_volume?{type:"material",property:"thicknessFactor"}:{reason:ve(e)};case"extensions/KHR_materials_volume/attenuationDistance":return t.extensions?.KHR_materials_volume?{type:"material",property:"attenuationDistance"}:{reason:ve(e)};case"extensions/KHR_materials_volume/attenuationColor":return t.extensions?.KHR_materials_volume?{type:"material",property:"attenuationColor"}:{reason:ve(e)};case"extensions/KHR_materials_clearcoat/clearcoatFactor":return t.extensions?.KHR_materials_clearcoat?{type:"material",property:"clearcoatFactor"}:{reason:ve(e)};case"extensions/KHR_materials_clearcoat/clearcoatRoughnessFactor":return t.extensions?.KHR_materials_clearcoat?{type:"material",property:"clearcoatRoughnessFactor"}:{reason:ve(e)};case"extensions/KHR_materials_sheen/sheenColorFactor":return t.extensions?.KHR_materials_sheen?{type:"material",property:"sheenColorFactor"}:{reason:ve(e)};case"extensions/KHR_materials_sheen/sheenRoughnessFactor":return t.extensions?.KHR_materials_sheen?{type:"material",property:"sheenRoughnessFactor"}:{reason:ve(e)};case"extensions/KHR_materials_iridescence/iridescenceFactor":return t.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceFactor"}:{reason:ve(e)};case"extensions/KHR_materials_iridescence/iridescenceIor":return t.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceIor"}:{reason:ve(e)};case"extensions/KHR_materials_iridescence/iridescenceThicknessMinimum":return t.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceThicknessRange",component:0}:{reason:ve(e)};case"extensions/KHR_materials_iridescence/iridescenceThicknessMaximum":return t.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceThicknessRange",component:1}:{reason:ve(e)};case"extensions/KHR_materials_anisotropy/anisotropyStrength":return t.extensions?.KHR_materials_anisotropy?{type:"material",property:"anisotropyStrength"}:{reason:ve(e)};case"extensions/KHR_materials_anisotropy/anisotropyRotation":return t.extensions?.KHR_materials_anisotropy?{type:"material",property:"anisotropyRotation"}:{reason:ve(e)};case"extensions/KHR_materials_emissive_strength/emissiveStrength":return t.extensions?.KHR_materials_emissive_strength?{type:"material",property:"emissiveStrength"}:{reason:ve(e)};default:return{reason:ve(e)}}}function sk(t,e){const n=e.lastIndexOf("extensions");if(n<0||e[n+1]!=="KHR_texture_transform"||n<1)return{reason:"not-a-texture-transform-target"};const r=VD(e.slice(0,n));if(!r)return{reason:ck(e.slice(0,n))};const i=ok(t,r.pathSegments);if(!i)return{reason:`texture-transform target "${e.slice(0,n).join("/")}" does not exist on the referenced material`};const s=e[n+2];if(s==="texCoord")return{reason:"animated KHR_texture_transform.texCoord is unsupported because texCoord selection is structural, not a runtime float/vector update"};if(s!=="offset"&&s!=="rotation"&&s!=="scale")return{reason:`KHR_texture_transform property "${s}" is not animatable; supported properties are offset, rotation, and scale`};const o=e[n+3];if(e.length>n+4)return{reason:`KHR_texture_transform.${s} does not support nested property paths`};let a;if(o!==void 0){if(a=Number(o),s==="rotation")return{reason:"KHR_texture_transform.rotation does not support component indices"};if(!Number.isInteger(a)||a<0||a>1)return{reason:`KHR_texture_transform.${s} component index "${o}" is invalid; only 0 and 1 are supported`}}return{type:"textureTransform",textureSlot:r.slot,path:s,component:a,baseTransform:Na(i)}}function ok(t,e){let n=t;for(const r of e)if(n=n?.[r],!n)return null;return n}function ak(t){return t.slice(1).split("/").map(e=>e.replace(/~1/g,"/").replace(/~0/g,"~"))}function ve(t){const e=n_(t);if(e){const n=e_(e);if(n?.supportLevel==="none")return`${e} is referenced by this pointer, but ${n.comment.charAt(0).toLowerCase()}${n.comment.slice(1)}`}return`no runtime target exists for material property "${t.join("/")}"`}function ck(t){const e=n_(t);if(e){const n=e_(e);if(n?.supportLevel==="none")return`${e} is referenced by this pointer, but ${n.comment.charAt(0).toLowerCase()}${n.comment.slice(1)}`}return`texture-transform target "${t.join("/")}" has no runtime texture-slot mapping`}function n_(t){const e=t.indexOf("extensions"),n=t[e+1];return e>=0&&n?n:null}function Pn(t,e){B.warn(`KHR_animation_pointer target ${t} will be skipped because ${e}`)()}function lk(t,e){if(e.has(t))return e.get(t);const{value:n,components:r}=r_(t);ki(r===1,"accessorToJsArray1D must have exactly 1 component");const i=Array.from(n);return e.set(t,i),i}function uk(t,e){if(e.has(t))return e.get(t);const{value:n,components:r}=r_(t);ki(r>=1,"accessorToJsArray2D must have at least 1 component");const i=[];for(let s=0;s<n.length;s+=r)i.push(Array.from(n.slice(s,s+r)));return e.set(t,i),i}function r_(t){if(t.value)return ki(!(t.value instanceof BigInt64Array)&&!(t.value instanceof BigUint64Array),"glTF animation accessors cannot use BigInt component arrays"),{value:t.value,components:t.components};const e=t.bufferView?.data;ki(e!==void 0),ki(t.componentType===5126);const n=t.type==="SCALAR"?1:Number(t.type.slice(3));return{value:new Float32Array(e.buffer,e.byteOffset+(t.byteOffset||0),t.count*n),components:n}}function ki(t,e){if(!t)throw new Error(e)}function fk(t,e,n){if(e.enabled===!1||!t.animations?.length)return Ph([],[],e,n);const r=t.animations.map((a,c)=>{let l=0;for(const u of a.samplers||[])for(const f of t.accessors[u.input]?.value||[]){const h=Number(f);if(!Number.isFinite(h)||h<0)return{name:a.name||`Animation-${c}`,duration:NaN};l=Math.max(l,h)}return{name:a.name||`Animation-${c}`,duration:l}}),i=Math.max(0,...(t.skins||[]).map(a=>a.joints.length)),s=new Map;for(const a of t.nodes)a.mesh&&s.set(a.mesh.id,(s.get(a.mesh.id)||0)+1);const o=t.meshes.flatMap(a=>a.primitives.map(c=>({jointCount:c.attributes.JOINTS_0&&c.attributes.WEIGHTS_0?i:0,morphTargetCount:c.targets?.length||0,count:Math.max(1,s.get(a.id)||0)})));return Ph(r,o,e,n)}function hk(t,e){const n=new Map,r=new Set;for(const i of t.nodes){if(i.extensions?.EXT_mesh_gpu_instancing||i.scale?.some(s=>s===0)||i.matrix&&new ie(i.matrix).determinant()===0)return!1;(i.camera||typeof i.light=="number"||i.extensions?.KHR_lights_punctual)&&r.add(i.id);for(const s of i.children||[]){const o=n.get(s.id)||[];o.push(i.id),n.set(s.id,o)}}for(const i of r)for(const s of n.get(i)||[])r.add(s);return!e.some(i=>i.channels.some(s=>s.type==="node"&&s.path!=="weights"&&s.path!=="visibility"&&r.has(s.targetNodeId)))}function dk(t,e){const n=new Set;for(const a of t.scenes)a.preorderTraversal(c=>{c instanceof Ne&&n.add(c)});const r=[...n].flatMap(a=>{const c=a.userData.gltfMesh;return c instanceof Ne?c.children.flatMap(l=>l instanceof mn&&l.gpuAnimation?[{node:a,resources:l.gpuAnimation,relativeToBindPose:!0}]:[]):[]}),{animator:i}=t,s=gS({scenes:t.scenes,clips:i.getAnimations().map(a=>a.sourceClip),skins:t.skins.bindings,layout:e,targets:r}),o=()=>s(i);o(),i.setUpdateHandler(o)}function pk(t,e){const r=(t.extensions?.KHR_materials_variants?.variants||[]).map((o,a)=>({name:o.name||`Variant-${a}`,index:a})),i=new Set,s=[];for(const o of e)o.preorderTraversal(a=>{if(!(a instanceof mn)||i.has(a))return;const c=a.userData.gltfMaterialVariants;c&&(i.add(a),s.push({modelNode:a,...c}))});return{variants:r,bindings:s}}function om(t){const e=[];return t.gltf.nodes.forEach((n,r)=>{const i=n.extensions?.KHR_billboard;if(!i)return;const s=t.gltfNodeIndexToNodeMap.get(r);j(s);const o=i.rotationAxis||["X","Y","Z"];j(o==="y"?t.allowLegacyYAxis===!0:o.length===3&&new Set(o).size===3&&o.every(a=>["X","Y","Z"].includes(a))),e.push({node:s,definition:{...i,...i.viewDirection?{viewDirection:[...i.viewDirection]}:{},...i.up?{up:[...i.up]}:{},rotationAxis:i.rotationAxis==="y"?"y":"all"},matrixAuthored:!!n.matrix})}),{scenes:t.scenes,bindings:e}}function mk(t,e,n){const r=ID(e);n?.strictExtensions&&zU(e,t);for(const A of e.nodes)if(A.boundingVolume&&!e.shapes?.[A.boundingVolume.shape])throw new Error("glTF boundingVolume refers to a missing shape");if(n?.billboards){const A=new Map;e.nodes.forEach(($,ee)=>{$.extensions?.KHR_billboard&&A.set(ee,new Ne)}),new _d(om({gltf:e,scenes:[],gltfNodeIndexToNodeMap:A,allowLegacyYAxis:n.billboards.allowLegacyYAxis})).destroy()}const i=XU(e),s=n?.gpuAnimation?fk(e,n.gpuAnimation,t):null;s?.layout&&(!hk(e,i)||s.layout.clips.length!==i.length||new Set(i.map(A=>A.name)).size!==i.length)&&(s.layout=null,s.fallbackReason="unsupported-scene");const o=s?.layout,a=o?{...n,scenegraphGPUAnimation:{layout:o,jointCount:Math.max(0,...(e.skins||[]).map(A=>A.joints.length))}}:n,{scenes:c,materials:l,gltfMeshIdToNodeMap:u,gltfNodeIdToNodeMap:f,gltfNodeIndexToNodeMap:h,generatedTextures:d,materialInstances:p}=SU(t,e,a),m=n?.billboards?new _d(om({gltf:e,scenes:c,gltfNodeIndexToNodeMap:h,allowLegacyYAxis:n.billboards.allowLegacyYAxis})):null;c.forEach((A,O)=>{const $=r.get("scene",O);$&&(A.metadata.xmp=$);const ee=e.scenes[O]?.extensions?.FB_geometry_metadata;ee&&(A.metadata["fb:geometry"]=ee)});const g=new Map;e.meshes.forEach((A,O)=>{const $=r.get("mesh",O);if(!$)return;g.set(A.id,$);const ee=u.get(A.id);ee&&(ee.metadata.xmp=$)}),h.forEach((A,O)=>{const $=r.get("node",O);$&&(A.metadata.xmp=$);const ee=e.nodes[O]?.boundingVolume;if(ee){const X=e.shapes[ee.shape];A.metadata.boundingVolume=structuredClone({volume:ee,shape:X})}if(!g.size)return;const z=e.nodes[O]?.mesh,ae=z&&g.get(z.id),V=A.userData.gltfMesh;ae&&V instanceof Ne&&(V.metadata.xmp=ae)}),l.forEach((A,O)=>{const $=r.get("material",O);if($){A.metadata.xmp=$;for(const ee of p.get(O)||[])ee.metadata.xmp=$}});const v=CD(e,h),y=new iE(v.declarations.map(A=>A.joint)),_=(e.lights||e.extensions?.KHR_lights_punctual?.lights||[]).map(A=>({...A,...Array.isArray(A.color)?{color:[...A.color]}:{},...A.spot?{spot:{...A.spot}}:{}})),x=(e.cameras||[]).map(A=>{const O={...A};return A.perspective&&(O.perspective={...A.perspective}),A.orthographic&&(O.orthographic={...A.orthographic}),O}),S=RU(e.nodes,f,_),I=new ZM(S,n?.useByteColors??!0),L=I.lights,N=()=>I.update(),P=new DU({onVisibilityChange:N,onLightChange:N,properties:n?.properties??void 0,cameras:x,lightDefinitions:_,animations:i,gltfNodeIdToNodeMap:f,materials:l,materialInstances:p,...o?{autoplay:"first",evaluateNodeTransforms:!1}:{}}),U=new JM(pk(e,c)),F=Qv(e,t),G=c.map(A=>i_(A.getBounds())),k=gk(G),T=new XM(kU({device:t,gltf:e,scenes:c,gltfNodeIndexToNodeMap:h}));P.setUpdateHandler(()=>{T.update(),S.length&&N()});let M=!1;const C=()=>{if(M)return;M=!0,T.destroy(),m?.destroy();const A=new Set([...c,...u.values(),...f.values()]),O=new Set,$=new Set(l);for(const ee of A)ee.preorderTraversal(z=>{if(z instanceof mn){O.add(z);const ae=z.userData.gltfMaterialVariants;ae?.defaultMaterial&&$.add(ae.defaultMaterial);for(const V of ae?.mappings.values()||[])$.add(V.material);z.model?.material&&$.add(z.model.material)}});for(const ee of O)ee.destroy();for(const ee of A)ee.destroy();for(const ee of $)ee.destroy();for(const ee of d)ee.destroy();d.clear()},R=new Set;for(const A of c)A.preorderTraversal(O=>{O instanceof mn&&O.userData.morphTargets&&R.add(O)});const E={metadata:r,scenes:c,materials:l,billboards:m,variants:U,joints:y,jointIssues:v.issues,cameras:x,animator:P,animations:i,animationStats:{mode:o?"gpu":"cpu",...o?{sampleRate:o.sampleRate}:{},frameCount:o?.frameCount||0,clipCount:o?.clips.length||0,morphGroupCount:R.size,estimatedByteLength:s?.estimatedByteLength||0,...s?.fallbackReason?{fallbackReason:s.fallbackReason}:{}},lights:L,punctualLights:I,extensionSupport:F,sceneBounds:G,modelBounds:k,gltfMeshIdToNodeMap:u,gltfNodeIdToNodeMap:f,gltfNodeIndexToNodeMap:h,skins:T,gltf:e,destroy:C};if(o)try{dk(E,o)}catch(A){throw C(),A}return E}function i_(t){if(!t)return{bounds:null,center:[0,0,0],size:[0,0,0],radius:.5,recommendedOrbitDistance:1};const e=[[t[0][0],t[0][1],t[0][2]],[t[1][0],t[1][1],t[1][2]]],n=[e[1][0]-e[0][0],e[1][1]-e[0][1],e[1][2]-e[0][2]],r=[e[0][0]+n[0]*.5,e[0][1]+n[1]*.5,e[0][2]+n[2]*.5],i=Math.max(n[0],n[1],n[2])*.5,s=Math.max(.5*Math.hypot(n[0],n[1],n[2]),.001);return{bounds:e,center:r,size:n,radius:s,recommendedOrbitDistance:Math.max(Math.max(i,.001)/Math.tan(Math.PI/6)*1.15,s*1.1)}}function gk(t){let e=null;for(const n of t)if(n.bounds){if(!e){e=[[...n.bounds[0]],[...n.bounds[1]]];continue}for(let r=0;r<3;r++)e[0][r]=Math.min(e[0][r],n.bounds[0][r]),e[1][r]=Math.max(e[1][r],n.bounds[1][r])}return i_(e)}const bk={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5124:Int32Array,5125:Uint32Array,5126:Float32Array,5130:Float64Array,5131:km(),5134:BigInt64Array,5135:BigUint64Array};function s_(t,e){const n=bk[t.componentType];j(n);const r=t.count*t.components*n.BYTES_PER_ELEMENT;return j(r>=0&&r<=e.byteLength),{ArrayType:n,byteLength:r}}function yk(t,e,n){return new Uint8Array(t,e,n).slice().buffer}function am(t,e,n=t.byteOffset||0,r=t.count){const{ArrayType:i}=s_(t,e),o={MAT2:2,MAT3:3,MAT4:4}[t.type],a=o||1,c=t.components/a*t.bytesPerComponent,l=o?Math.ceil(c/4)*4:c,u=e.byteStride||a*l,f=r>0?(r-1)*u+(a-1)*l+c:0;j(n>=0&&n+f<=e.byteLength);const h=e.buffer,d=e.byteOffset||0;j(d>=0&&d+e.byteLength<=h.byteLength);const p=new Uint8Array(h.arrayBuffer,h.byteOffset+d+n,f),m=new Uint8Array(r*t.bytesPerElement);for(let g=0;g<r;g++)for(let v=0;v<a;v++){const y=g*u+v*l,b=g*t.bytesPerElement+v*c;m.set(p.subarray(y,y+c),b)}return new i(m.buffer)}const vk={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_k={5120:1,5121:1,5122:2,5123:2,5124:4,5125:4,5126:4,5130:8,5131:2,5134:8,5135:8},Ct={TEXTURE_MAG_FILTER:10240,TEXTURE_MIN_FILTER:10241,TEXTURE_WRAP_S:10242,TEXTURE_WRAP_T:10243,REPEAT:10497,LINEAR:9729,NEAREST_MIPMAP_LINEAR:9986},cm={magFilter:Ct.TEXTURE_MAG_FILTER,minFilter:Ct.TEXTURE_MIN_FILTER,wrapS:Ct.TEXTURE_WRAP_S,wrapT:Ct.TEXTURE_WRAP_T},xk={[Ct.TEXTURE_MAG_FILTER]:Ct.LINEAR,[Ct.TEXTURE_MIN_FILTER]:Ct.NEAREST_MIPMAP_LINEAR,[Ct.TEXTURE_WRAP_S]:Ct.REPEAT,[Ct.TEXTURE_WRAP_T]:Ct.REPEAT};function wk(){return{id:"default-sampler",parameters:xk}}function lm(t){return _k[t]}function um(t){return vk[t]}class Sk{json;buffers=[];images=[];postProcess(e){const{json:n,buffers:r=[],images:i=[]}=e;j(n);const s=Math.max(n.buffers?.length||0,r.length);return this.buffers=Array.from({length:s},(o,a)=>({...n.buffers?.[a]||{},...r[a]||{}})),this.images=i,this.json=this._resolveTree(e.json),this.json.buffers=this.buffers,this.json.gaussianSplatPrimitives=e.gaussianSplatPrimitives,this.json}_resolveTree(e){const n={...e,accessors:e.accessors??[],animations:e.animations??[],buffers:e.buffers??[],bufferViews:e.bufferViews??[],cameras:e.cameras??[],images:e.images??[],materials:e.materials??[],meshes:e.meshes??[],nodes:e.nodes??[],samplers:e.samplers??[],scenes:e.scenes??[],skins:e.skins??[],textures:e.textures??[],extensionsUsed:e.extensionsUsed??[],extensionsRequired:e.extensionsRequired??[]};return this.json=n,e.bufferViews&&(n.bufferViews=e.bufferViews.map((r,i)=>this._resolveBufferView(r,i))),e.cameras&&(n.cameras=e.cameras.map((r,i)=>this._resolveCamera(r,i))),e.images&&(n.images=e.images.map((r,i)=>this._resolveImage(r,i))),n.asset=this._resolveAsset(e.asset),e.samplers&&(n.samplers=e.samplers.map((r,i)=>this._resolveSampler(r,i))),e.textures&&(n.textures=e.textures.map((r,i)=>this._resolveTexture(r,i))),e.accessors&&(n.accessors=e.accessors.map((r,i)=>this._resolveAccessor(r,i))),e.materials&&(n.materials=e.materials.map((r,i)=>this._resolveMaterial(r,i))),e.meshes&&(n.meshes=e.meshes.map((r,i)=>this._resolveMesh(r,i))),e.nodes&&(n.nodes=e.nodes.map((r,i)=>this._resolveNode(r,i)),n.nodes=n.nodes.map(r=>this._resolveNodeChildren(r))),e.skins&&(n.skins=e.skins.map((r,i)=>this._resolveSkin(r,i)),e.nodes?.forEach((r,i)=>{r.skin!==void 0&&(n.nodes[i].skin=this.getSkin(r.skin))})),e.scenes&&(n.scenes=e.scenes.map((r,i)=>this._resolveScene(r,i))),typeof this.json.scene=="number"&&n.scenes&&(n.scene=n.scenes[this.json.scene]),n}getScene(e){return this._get(this.json.scenes,e)}getNode(e){return this._get(this.json.nodes,e)}getSkin(e){return this._get(this.json.skins,e)}getMesh(e){return this._get(this.json.meshes,e)}getMaterial(e){return this._get(this.json.materials,e)}getAccessor(e){const n=this._get(this.json.accessors,e);if(typeof e=="object"){const r=um(n.type),i=lm(n.componentType);return{...n,components:r,bytesPerComponent:i,bytesPerElement:r*i}}return n}getCamera(e){return this._get(this.json.cameras,e)}getTexture(e){return this._get(this.json.textures,e)}getSampler(e){return this._get(this.json.samplers,e)}getImage(e){return this._get(this.json.images,e)}getBufferView(e){return this._get(this.json.bufferViews,e)}getBuffer(e){return this._get(this.json.buffers,e)}_get(e,n){if(typeof n=="object")return n;const r=e&&e[n];return j(r),r}_resolveAsset(e){return{...e,thumbnail:e.thumbnail!==void 0?this.getImage(e.thumbnail):void 0}}_resolveScene(e,n){return{...e,id:e.id||`scene-${n}`,nodes:(e.nodes||[]).map(r=>this.getNode(r))}}_resolveNode(e,n){const r={...e,id:e?.id||`node-${n}`};return e.mesh!==void 0&&(r.mesh=this.getMesh(e.mesh)),e.camera!==void 0&&(r.camera=this.getCamera(e.camera)),e.skin!==void 0&&(r.skin=this.getSkin(e.skin)),r}_resolveNodeChildren(e){return e.children&&(e.children=e.children.map(n=>this.getNode(n))),e}_resolveSkin(e,n){const r=typeof e.inverseBindMatrices=="number"?this.getAccessor(e.inverseBindMatrices):void 0;return{...e,id:e.id||`skin-${n}`,inverseBindMatrices:r}}_resolveMesh(e,n){const r={...e,id:e.id||`mesh-${n}`,primitives:[]};return e.primitives&&(r.primitives=e.primitives.map((i,s)=>{const o={...i,attributes:{},indices:void 0,material:void 0},a=i.attributes;for(const c in a)o.attributes[c]=this.getAccessor(a[c]);return i.indices!==void 0&&(o.indices=this.getAccessor(i.indices)),i.material!==void 0&&(o.material=this.getMaterial(i.material)),Ak(o,r.id,s)})),r}_resolveMaterial(e,n){const r={...e,id:e.id||`material-${n}`};if(r.normalTexture&&(r.normalTexture={...r.normalTexture},r.normalTexture.texture=this.getTexture(r.normalTexture.index)),r.occlusionTexture&&(r.occlusionTexture={...r.occlusionTexture},r.occlusionTexture.texture=this.getTexture(r.occlusionTexture.index)),r.emissiveTexture&&(r.emissiveTexture={...r.emissiveTexture},r.emissiveTexture.texture=this.getTexture(r.emissiveTexture.index)),r.emissiveFactor||(r.emissiveFactor=[0,0,0]),r.pbrMetallicRoughness){r.pbrMetallicRoughness={...r.pbrMetallicRoughness};const i=r.pbrMetallicRoughness;i.baseColorTexture&&(i.baseColorTexture={...i.baseColorTexture},i.baseColorTexture.texture=this.getTexture(i.baseColorTexture.index)),i.metallicRoughnessTexture&&(i.metallicRoughnessTexture={...i.metallicRoughnessTexture},i.metallicRoughnessTexture.texture=this.getTexture(i.metallicRoughnessTexture.index))}return r}_resolveAccessor(e,n){const r=lm(e.componentType),i=um(e.type),s=r*i,o={...e,id:e.id||`accessor-${n}`,bytesPerComponent:r,components:i,bytesPerElement:s,value:void 0,bufferView:void 0,sparse:void 0};if(e.bufferView!==void 0&&(o.bufferView=this.getBufferView(e.bufferView)),e.value)j(e.value.length===o.count*o.components),o.value=e.sparse?Uint8Array.prototype.slice.call(e.value):e.value;else if(o.bufferView)o.value=am(o,o.bufferView);else{const{ArrayType:a}=s_(o,{byteLength:o.count*o.bytesPerElement});o.value=new a(o.count*o.components)}return e.sparse&&this._applySparseAccessor(o,e.sparse),o}_applySparseAccessor(e,n){const r=Tk(n.indices.componentType),i=this._getTypedArrayFromBufferView(r,this.getBufferView(n.indices.bufferView),n.indices.byteOffset||0,n.count),s=am({...e,count:n.count},this.getBufferView(n.values.bufferView),n.values.byteOffset||0,n.count);for(let o=0;o<n.count;o++){const a=Number(i[o]);j(Number.isInteger(a)&&a>=0&&a<e.count);for(let c=0;c<e.components;c++){const l=a*e.components+c,u=o*e.components+c;Reflect.set(e.value,l,s[u])}}}_getTypedArrayFromBufferView(e,n,r,i){const s=i*e.BYTES_PER_ELEMENT;j(r>=0&&s>=0&&r+s<=n.byteLength);const o=n.buffer,a=o.byteOffset+(n.byteOffset||0)+r,c=yk(o.arrayBuffer,a,s);return new e(c)}_resolveTexture(e,n){return{...e,id:e.id||`texture-${n}`,sampler:typeof e.sampler=="number"?this.getSampler(e.sampler):wk(),source:typeof e.source=="number"?this.getImage(e.source):void 0}}_resolveSampler(e,n){const r={id:e.id||`sampler-${n}`,...e,parameters:{}};for(const i of Object.keys(cm)){const s=e[i];s!==void 0&&(r.parameters[cm[i]]=s)}return r}_resolveImage(e,n){return{...e,id:e.id||`image-${n}`,image:this.images[n]??null,bufferView:e.bufferView!==void 0?this.getBufferView(e.bufferView):void 0}}_resolveBufferView(e,n){const r=e.buffer,i=this.buffers[r];j(i),j(i.byteOffset>=0&&i.byteLength>=0&&i.byteOffset+i.byteLength<=i.arrayBuffer.byteLength);const s=e.byteOffset||0;j(s>=0&&e.byteLength>=0&&s+e.byteLength<=i.byteLength);const o=i.byteOffset+s;return{id:`bufferView-${n}`,...e,buffer:this.buffers[r],data:new Uint8Array(i.arrayBuffer,o,e.byteLength)}}_resolveCamera(e,n){return{...e,id:e.id||`camera-${n}`}}}function Ak(t,e,n){if(t.mode!==2&&t.mode!==6)return t;const r=t.indices?.value,i=t.indices?.count??Mk(t),s=Ek(r,i),o=s<=65535?Uint16Array:Uint32Array,a=t.mode===2?Ck(r,i,o):Lk(r,i,o);return t.mode=t.mode===2?1:4,t.indices={id:`${e}-primitive-${n}-portable-indices`,components:1,bytesPerComponent:o.BYTES_PER_ELEMENT,bytesPerElement:o.BYTES_PER_ELEMENT,componentType:o===Uint16Array?5123:5125,normalized:!1,count:a.length,type:"SCALAR",min:a.length?[Ik(a)]:void 0,max:a.length?[s]:void 0,value:a},t}function Tk(t){switch(t){case 5121:return Uint8Array;case 5123:return Uint16Array;case 5125:return Uint32Array;default:throw new Error(`Invalid glTF sparse index component type ${t}`)}}function Mk(t){const e=Object.values(t.attributes)[0];return j(e),e.count}function Ek(t,e){if(!t)return Math.max(0,e-1);let n=0;for(let r=0;r<e;r++)n=Math.max(n,Number(t[r]));return n}function Ik(t){let e=1/0;for(const n of t)e=Math.min(e,n);return e}function Vi(t,e){return t?Number(t[e]):e}function Ck(t,e,n){if(e<2)return new n(0);const r=new n(e*2);for(let i=0;i<e;i++)r[i*2]=Vi(t,i),r[i*2+1]=Vi(t,(i+1)%e);return r}function Lk(t,e,n){const r=Math.max(0,e-2),i=new n(r*3);for(let s=0;s<r;s++)i[s*3]=Vi(t,0),i[s*3+1]=Vi(t,s+1),i[s*3+2]=Vi(t,s+2);return i}function Rk(t){return new Sk().postProcess(t)}function Nk(t){const e=[],n=[],r=[];for(const{positions:i,indices:s,color:o}of t.primitives){const a=Math.floor(i.length/3),c=s?.length??a;if(!c)continue;if(c%3!==0)throw new Error("[l7] model 三角形索引数量必须是 3 的倍数");const l=Float32Array.from(i).subarray(0,a*3),u=[1/0,1/0,1/0],f=[-1/0,-1/0,-1/0];for(let m=0;m<l.length;m++){const g=m%3;u[g]=Math.min(u[g],l[m]),f[g]=Math.max(f[g],l[m])}const h=e.push({type:"VEC3",componentType:5126,count:a,value:l,min:u,max:f})-1,d=n.push({doubleSided:!0,pbrMetallicRoughness:{baseColorFactor:tn(o??"#b8c2d1"),metallicFactor:0}})-1,p={attributes:{POSITION:h},material:d};s&&(p.indices=e.push({type:"SCALAR",componentType:5125,count:c,value:Uint32Array.from(s)})-1),r.push(p)}return{buffers:[],json:{asset:{version:"2.0"},accessors:e,materials:n,meshes:[{primitives:r}],nodes:[{mesh:0}],scenes:[{nodes:[0]}],scene:0}}}async function Pk(t,e,n,r){const i=typeof e=="string"?await NN(e,Kl,{core:{fetch:{signal:r}}}):Nk(e);r?.throwIfAborted();const s=Rk(i),{animation:o}=n;if(o&&!s.animations.some(({name:S})=>S===o))throw new Error(`[l7] glTF 动画不存在：${o}`);const{scenes:a,animator:c,destroy:l}=mk(t,s,{modelOptions:{parameters:{...at,depthFormat:"depth24plus-stencil8"}}}),u=a[i.json.scene??0];o&&c.selectClip(o);const f=performance.now(),[h,d,p]=n.coordinates,[m,g]=Nn([h,Math.max(-Tr,Math.min(Tr,d))]),[v,y,b]=n.rotation,_=new ie().rotateX(Math.PI/2).rotateZ(b).rotateY(y).rotateX(v).scale(n.scale),x=new Set;u.traverse(S=>{S instanceof mn&&(S.model.material&&x.add(S.model.material),S.model.shaderInputs.setProps({lighting:{useByteColors:!1,lights:[{type:"ambient",color:[1,1,1],intensity:.55},{type:"directional",color:[1,1,1],direction:[.45,-.65,-1],intensity:1}]}}))});for(const S of x){const I=S.shaderInputs.getUniformValues().pbrMaterial?.baseColorFactor??[1,1,1,1];S.setProps({pbrMaterial:{baseColorFactor:I.map((L,N)=>L*n.color[N])}})}return{draw(S,I){o&&c.setTime(performance.now()-f);const L=I.unitsPerMeter,N=m-Math.round((m-I.centerWorld[0])/512)*512,P=new ie(I.viewProjectionMatrix);if(I.projection==="globe"){const[k,T,M]=mo([h,d]),C=h*Math.PI/180,R=-Math.sin(C),E=Math.cos(C),A=1+p*L;P.translate([k*A,T*A,M*A]).multiplyRight([R,E,0,0,-M*E,M*R,k*E-T*R,0,k,T,M,0,0,0,0,1])}else{const k=I.projection==="simple"?[h,d,p]:[N,g,p*L];P.translate(k)}P.scale(L);const U=P.clone().invert(),F=I.projection?U.transform([0,0,-1,1]):U.transform([0,0,1,0]),G=[F[0]/F[3],F[1]/F[3],F[2]/F[3]];u.traverse((k,{worldMatrix:T})=>{if(!(k instanceof mn))return;const M=T.clone().multiplyRight(k.matrix);k.model.shaderInputs.setProps({pbrProjection:{modelMatrix:M,modelViewProjectionMatrix:P.clone().multiplyRight(M),normalMatrix:M.clone().invert().transpose(),camera:G}}),k.draw(S)},{worldMatrix:_})},destroy:l}}class Bk{constructor(e){this.pickable=!1,this.needsRedraw=!1,this.scene=null,this.id=$e(e,"model-layer"),this.visible=ze(e),this.input=e.data;const[n,r,i=0]=e.coordinates;if(![n,r,i].every(Number.isFinite))throw new Error("[l7] model.coordinates 必须是有限经纬度与高程");const s=e.scale??1,o=typeof s=="number"?[s,s,s]:[...s];if(!o.every(Number.isFinite))throw new Error("[l7] model.scale 只能包含有限数字");const[a,c,l,u]=tn(e.color??"#ffffff");this.placement={coordinates:[n,r,i],scale:o,rotation:(e.rotation??[0,0,0]).map(f=>f*Math.PI/180),color:[a,c,l,u*Qe(e)],animation:typeof e.data=="string"?e.animation:void 0}}async build(e,n){this.destroy(),this.scene=await Pk(e,this.input,this.placement,n),this.needsRedraw=this.visible&&!!this.placement.animation}draw(e,n){this.scene&&(this.scene.draw(e,n),this.needsRedraw=!!this.placement.animation)}pick(){return null}destroy(){this.scene?.destroy(),this.scene=null,this.needsRedraw=!1}}const Ok=`#version 300 es
in vec3 a_position;
in vec4 a_color;
uniform vec3 u_anchor;
uniform float u_point_size;
out vec4 v_color;
${xt}
void main(void) {
  gl_Position = projectOffset(u_anchor.xy, a_position + vec3(0.0, 0.0, u_anchor.z));
  gl_PointSize = u_point_size * u_dpr;
  v_color = a_color;
}
`,Fk=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  float distanceToCenter = length(gl_PointCoord - 0.5);
  if (distanceToCenter > 0.5) discard;
  float edge = 1.0 - smoothstep(0.38, 0.5, distanceToCenter);
  fragColor = vec4(v_color.rgb, v_color.a * edge);
}
`;class Dk{constructor(e){this.pickable=!1,this.resources=new Ze,this.chunks=[],this.id=$e(e,"point-cloud-layer"),this.visible=ze(e);const[n,r,i=0]=e.coordinates;if(![n,r,i].every(Number.isFinite))throw new Error("[l7] point-cloud.coordinates 必须是有限经纬度与高程");this.anchor=[n,r,i],this.pointSize=e.pointSize??2,this.input=e.data,this.color=e.color??"#61dafb",this.opacity=Qe(e),this.lod=e.lod??!1}async build(e,n){this.resources.destroy();const r=typeof this.input=="string"?await _L(this.input,n):this.input;n?.throwIfAborted();const i=xL(r,this.color,this.opacity);this.chunks.length=0;for(const[s,o]of bL(i,this.lod).entries()){if(o.counts[2]===0)continue;const a=this.resources.add(new Ge(e,{id:`${this.id}-${s}`,vs:Ok,fs:Fk,topology:"point-list",bufferLayout:[{name:"a_position",stepMode:"vertex",format:"float32x3"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:o.counts[2],attributes:{a_position:this.resources.add(e.createBuffer({data:o.positions})),a_color:this.resources.add(e.createBuffer({data:o.colors}))},parameters:{...at,depthWriteEnabled:!0,depthCompare:"less-equal"}}));this.chunks.push({model:a,center:o.center,counts:o.counts})}}draw(e,n){const r={...ht(n),u_anchor:this.anchor,u_point_size:this.pointSize},i=l=>n.project(n.projection==="simple"?[this.anchor[0]+l[0],this.anchor[1]+l[1]]:vL(this.anchor,l)),s=i([0,0,0]),o=i([100,0,0]),a=Math.hypot(o[0]-s[0],o[1]-s[1])/100,c=Math.hypot(n.width,n.height);for(const l of this.chunks){const u=i(l.center);if(u[0]<-64||u[0]>n.width+64||u[1]<-64||u[1]>n.height+64)continue;const f=Math.hypot(u[0]-n.width/2,u[1]-n.height/2)/c,h=l.model;h.props.uniforms=r,h.setVertexCount(this.lod?yL(l.counts,a,f):l.counts[2]),h.draw(e)}}pick(){return null}destroy(){this.resources.destroy(),this.chunks.length=0}}async function fm(t){if(typeof t.id!="string"||t.id.trim().length===0)throw new Error("[l7] 配置式图层必须提供非空 id");switch(t.type){case"point":return new O0(await mt(t.data),t);case"line":return new _f(await mt(t.data),t);case"arc":return new IL(await mt(t.data),t);case"polygon":return new D0(await mt(t.data),t);case"heatmap":return new FL(await mt(t.data),t);case"wind":return new jL(await mt(t.data),t);case"grid":return new zL(await mt(t.data),t);case"hexagon":return new qL(await mt(t.data),t);case"cluster":return new QL(await mt(t.data),t);case"bitmap":return new eR(t);case"icon":return new iR(await mt(t.data),t);case"text":return new dR(await mt(t.data),t);case"mask":return new yR(await mt(t.data),t);case"raster-tile":return new _R(t);case"mvt":return new TR(t);case"cog":return new MR(t);case"trips":return new LR(await mt(t.data),t);case"column":return new PR(await mt(t.data),t);case"terrain":return new FR(t);case"model":return new Bk(t);case"point-cloud":return new Dk(t)}throw new Error(`[l7] 不支持的 layer.type：${String(t.type)}`)}let Uk=class{constructor(e){this.layers=[],this.detach=[],this.components=new globalThis.Map,this.provider=null,this.ownsProvider=!0,this.basemapInstance=null,this.renderer=null,this.viewport=null,this.globeSurface=null,this.resizeObserver=null,this.hovered=null,this.destroyed=!1,this.dpr=1,this.layerQueue=Promise.resolve(),this.layerBuilds=new Set,this.dirty=!0,this.frameId=0,this.onCameraChange=()=>{this.dirty=!1,!(!this.renderer||!this.provider)&&this.render()},this.render=()=>{const o=this.renderer,[a,c]=this.canvasSize();o.device.getCanvasContext().setDrawingBufferSize(a,c);const l=this.provider.createViewport?this.provider.createViewport(a,c,this.dpr):new ra(this.provider.getCameraState(),a,c,this.dpr);this.viewport=l;const u=this.visibleLayers(l.zoom);for(const f of this.components.values())f.refresh(l);if(o.render(f=>{l instanceof Jl&&(this.globeSurface??=new xE(o.device),this.globeSurface.draw(f,l));const h=u.filter(d=>d.maskTargets&&d.drawMask);for(const d of u){if(d.maskTargets&&d.drawMask){d.draw(f,l);continue}const p=h.find(m=>m.maskTargets?.includes(d.id));if(!p){d.draw(f,l);continue}f.setParameters({stencilReference:1}),p.drawMask(f,l),f.setParameters({stencilReference:p.maskMode==="outside"?0:1}),d.draw(f,l),f.setParameters({stencilReference:0}),p.drawMask(f,l)}}),this.hovered&&!u.includes(this.hovered.layer)){const{layer:f}=this.hovered;this.hovered=null,f.onHover?.(null)}},this.loop=()=>{if(this.frameId=requestAnimationFrame(this.loop),!this.renderer||!this.provider)return;let o=!1;for(const{layer:a}of this.layers)a.needsRedraw&&(a.needsRedraw=!1,o=!0);!this.dirty&&!o&&this.dpr===(window.devicePixelRatio||1)||(this.dirty=!1,this.render())},this.mapInput=e.map;const n=e.map?ml(e.map):!1;let r;if(n){if(r=e.map.getContainer(),!(r instanceof HTMLElement))throw new Error("[l7] 底图实例的容器不可用")}else r=XE(e.container);this.container=r,getComputedStyle(r).position==="static"&&(r.style.position="relative");const i=document.createElement("canvas");i.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;",r.appendChild(i),this.canvas=i,this.attachEvents();const s=this.init();s.catch(o=>console.error("[l7] Map init failed:",o)),this.readyPromise=s}get ready(){return this.readyPromise}get instance(){return this.basemapInstance}getContainer(){return this.container}async exportImage(){if(await this.layerQueue,await this.readyPromise,!this.provider)throw new Error("[l7] Map 已销毁，不能导出图片");const e=this.provider.getCanvas?.();if(this.basemapInstance&&(!e?.width||!e.height))throw new Error("[l7] 底图画布不可用，不能导出图片");this.render();const n=document.createElement("canvas");n.width=this.canvas.width,n.height=this.canvas.height;const r=n.getContext("2d");if(!r)throw new Error("[l7] 无法创建图片导出画布");return e&&r.drawImage(e,0,0,n.width,n.height),r.drawImage(this.canvas,0,0),new Promise((i,s)=>{n.toBlob(o=>{o?i(o):s(new Error("[l7] 无法编码 PNG 图片"))},"image/png")})}canSetCamera(){return!!this.provider?.setCameraState}async addComponent(e){if(await this.readyPromise,this.destroyed)throw new Error("[l7] Map 已销毁，不能添加组件");if(e.type!=="control"&&e.type!=="popup"&&e.type!=="scale")throw new Error(`[l7] 不支持的组件类型：${e.type}`);if(this.components.has(e.id))throw new Error(`[l7] component.id 重复：${e.id}`);this.controlOverlay??=$E(this.container);const n=e.type==="control"?new WE(this,this.controlOverlay,e,this.initialCamera):e.type==="popup"?new KE(this,this.controlOverlay,e):new qE(this.controlOverlay,e,this.viewport);return this.components.set(n.id,n),n}getComponent(e){return this.components.get(e)}async updateComponent(e,n){await this.readyPromise;const r=this.components.get(e);if(!r)throw new Error(`[l7] 组件不存在：${e}`);return r.update(n),r}removeComponent(e){const n=this.components.get(e);return n?(this.components.delete(e),n.destroy(),!0):!1}getCamera(){if(!this.provider)throw new Error("[l7] 相机尚不可用，请等待 map.ready");return this.provider.getCameraState()}setCamera(e){const n=this.provider;if(!n)throw new Error("[l7] 相机尚不可用，请等待 map.ready");if(!n.setCameraState)throw new Error("[l7] 当前相机提供者不支持设置相机");const r=this.viewport;n.setCameraState(e),r===this.viewport&&this.onCameraChange()}getCenter(){const{longitude:e,latitude:n}=this.getCamera();return[e,n]}setCenter([e,n]){this.setCamera({longitude:e,latitude:n})}getZoom(){return this.getCamera().zoom}setZoom(e){this.setCamera({zoom:e})}getBearing(){return this.getCamera().bearing}setBearing(e){this.setCamera({bearing:e})}getPitch(){return this.getCamera().pitch}setPitch(e){this.setCamera({pitch:e})}fitBounds(e,{padding:n=0}={}){if(!this.viewport)throw new Error("[l7] 视口尚不可用，请等待 map.ready");this.setCamera(JC(e,this.viewport,n))}project(e){const n=this.viewport;if(!n||(n.projectDepth?.(e)??0)>1)return null;const[r,i]=n.project(e);return[r/n.dpr,i/n.dpr]}unproject([e,n]){const r=this.viewport;if(!r)return null;const i=r.unproject([e*r.dpr,n*r.dpr]);return Number.isFinite(i[0])&&Number.isFinite(i[1])?i:null}canvasSize(){return this.dpr=window.devicePixelRatio||1,[Math.max(1,Math.round(this.canvas.clientWidth*this.dpr)),Math.max(1,Math.round(this.canvas.clientHeight*this.dpr))]}async init(){const e=await jE(this.container,this.mapInput);if(this.destroyed){e.ownsProvider&&e.provider.destroy?.();return}[this.canvas.width,this.canvas.height]=this.canvasSize();const n=await Pu.create(this.canvas);if(this.destroyed){n.device.destroy(),e.ownsProvider&&e.provider.destroy?.();return}this.provider=e.provider,this.initialCamera={...e.provider.getCameraState()},this.ownsProvider=e.ownsProvider,this.basemapInstance=e.instance,this.renderer=n,this.provider.onCameraChange(this.onCameraChange),this.render(),e.ownsProvider&&e.instance===null&&this.attachNavigation(),this.resizeObserver=new ResizeObserver(()=>{this.dirty=!0}),this.resizeObserver.observe(this.canvas),this.frameId=requestAnimationFrame(this.loop)}visibleLayers(e){return this.layers.filter(({layer:n,display:r})=>n.visible&&e>=(r.minVisibleZoom??-1/0)&&e<=(r.maxVisibleZoom??1/0)).sort((n,r)=>(n.display.zIndex??0)-(r.display.zIndex??0)).map(({layer:n})=>n)}addLayer(e,n={}){const r=this.layerQueue.then(async()=>{if(await this.readyPromise,this.destroyed)throw new Error("[l7] Map 已销毁，不能添加图层");if(this.getLayer(e.id))throw new Error(`[l7] layer.id 重复：${e.id}`);const i=Wd(e)?e:await fm(e);if(this.destroyed)throw i.destroy(),new Error("[l7] Map 已销毁，不能添加图层");const s=new AbortController;this.layerBuilds.add(s);try{await i.build(this.renderer.device,s.signal,this.viewport)}catch(u){throw i.destroy(),u}finally{this.layerBuilds.delete(s)}if(this.destroyed)throw i.destroy(),new Error("[l7] Map 已销毁，不能添加图层");const o=Wd(e)?void 0:{...e},{zIndex:a,minVisibleZoom:c,maxVisibleZoom:l}={...o,...n};return this.layers.push({layer:i,config:o,display:{zIndex:a,minVisibleZoom:c,maxVisibleZoom:l}}),this.dirty=!0,i});return this.layerQueue=r.then(()=>{},()=>{}),r}getLayer(e){return this.layers.find(({layer:n})=>n.id===e)?.layer}updateLayer(e,n){const r=this.layerQueue.then(async()=>{if(await this.readyPromise,this.destroyed)throw new Error("[l7] Map 已销毁，不能更新图层");const i=this.layers.find(({layer:m})=>m.id===e);if(!i)throw new Error(`[l7] 图层不存在：${e}`);const{layer:s,config:o,display:a}=i,c=Object.keys(n);if(c.length&&c.every(m=>m==="zIndex"||m==="minVisibleZoom"||m==="maxVisibleZoom"))return i.display={...a,...n},this.dirty=!0,s;if(!o)throw new Error("[l7] 类式图层不支持 updateLayer，请移除后重新添加");const l={...o,...a,...n,id:o.id,type:o.type},u=await fm(l);if(this.destroyed)throw u.destroy(),new Error("[l7] Map 已销毁，不能更新图层");const f=new AbortController;this.layerBuilds.add(f);try{await u.build(this.renderer.device,f.signal,this.viewport)}catch(m){throw u.destroy(),m}finally{this.layerBuilds.delete(f)}if(this.destroyed||!this.layers.includes(i))throw u.destroy(),new Error("[l7] 图层更新完成前已被移除");this.hovered?.layer===s&&(s.onHover?.(null),this.hovered=null);const{zIndex:h,minVisibleZoom:d,maxVisibleZoom:p}=l;return i.layer=u,i.config=l,i.display={zIndex:h,minVisibleZoom:d,maxVisibleZoom:p},s.destroy(),this.dirty=!0,u});return this.layerQueue=r.then(()=>{},()=>{}),r}setData(e,n){return this.updateLayer(e,{data:n})}removeLayer(e){const n=this.layers.findIndex(({layer:i})=>i.id===e);if(n<0)return!1;const[{layer:r}]=this.layers.splice(n,1);return this.hovered?.layer===r&&(r.onHover?.(null),this.hovered=null),r.destroy(),this.dirty=!0,!0}pick(e){if(!this.viewport)return null;const n=this.visibleLayers(this.viewport.zoom),r=n.filter(i=>i.maskTargets&&i.containsMaskPoint);for(let i=n.length-1;i>=0;i--){const s=n[i];if(!s.pickable)continue;const o=r.find(c=>c.maskTargets?.includes(s.id));if(o){const c=o.containsMaskPoint(e,this.viewport);if(o.maskMode==="outside"&&c||o.maskMode!=="outside"&&!c)continue}const a=s.pick(e,this.viewport);if(a!==null)return{layer:s,featureIndex:a,x:e[0],y:e[1],properties:s.getFeatureProperties?s.getFeatureProperties(a):s.data?ps(s.data,a):null}}return null}destroy(){if(!this.destroyed){this.destroyed=!0;for(const e of this.components.values())e.destroy();this.components.clear(),this.controlOverlay?.remove(),this.controlOverlay=void 0,cancelAnimationFrame(this.frameId),this.resizeObserver?.disconnect();for(const e of this.layerBuilds)e.abort();this.layerBuilds.clear();for(const e of this.detach)e();this.detach.length=0,this.provider?.offCameraChange(this.onCameraChange),this.ownsProvider&&this.provider?.destroy?.(),this.provider=null,this.viewport=null;for(const{layer:e}of this.layers)e.destroy();this.layers.length=0,this.globeSurface?.destroy(),this.renderer?.device.destroy(),this.canvas.remove()}}attachNavigation(){const e=this.container,n=e.style.touchAction;e.style.touchAction="none";let r=null;const i=c=>{c.button!==0||r||(r={id:c.pointerId,pixel:Ws(c,e,this.canvas)},e.setPointerCapture(c.pointerId))},s=c=>{const l=this.viewport;if(!l||r?.id!==c.pointerId)return;const u=Ws(c,e,this.canvas),[f,h]=l.unproject(r.pixel),[d,p]=l.unproject(u);if(r.pixel=u,!Number.isFinite(f)||!Number.isFinite(d))return;const[m,g]=this.getCenter();let v=f-d;l.projection==="globe"&&(v-=360*Math.round(v/360)),this.setCenter([m+v,g+h-p])},o=c=>{r?.id===c.pointerId&&(r=null)},a=c=>{c.preventDefault();const l=c.deltaMode===1?16:c.deltaMode===2?e.clientHeight:1,u=c.deltaY*l;this.setZoom(Math.max(-10,Math.min(24,this.getZoom()-u*.002)))};e.addEventListener("pointerdown",i),e.addEventListener("pointermove",s),e.addEventListener("lostpointercapture",o),e.addEventListener("wheel",a,{passive:!1}),this.detach.push(()=>{r&&e.releasePointerCapture(r.id),e.removeEventListener("pointerdown",i),e.removeEventListener("pointermove",s),e.removeEventListener("lostpointercapture",o),e.removeEventListener("wheel",a),e.style.touchAction=n})}attachEvents(){const e=i=>{if(i.target instanceof Node&&this.controlOverlay?.contains(i.target)){r();return}const s=this.pick(Ws(i,this.container,this.canvas));if(!(s?.layer!==this.hovered?.layer||s?.featureIndex!==this.hovered?.featureIndex))return;const a=this.hovered;this.hovered=s,a?.layer.onHover?.(null),s?.layer.onHover?.(s)},n=i=>{const s=this.pick(Ws(i,this.container,this.canvas));s&&s.layer.onClick?.(s)},r=()=>{const i=this.hovered;this.hovered=null,i?.layer.onHover?.(null)};this.container.addEventListener("mousemove",e),this.container.addEventListener("click",n),this.container.addEventListener("mouseleave",r),this.detach.push(()=>this.container.removeEventListener("mousemove",e)),this.detach.push(()=>this.container.removeEventListener("click",n)),this.detach.push(()=>this.container.removeEventListener("mouseleave",r))}};const kk={type:"FeatureCollection",features:o_.map(([t,e])=>({geometry:{type:"LineString",coordinates:[zc[t],zc[e]]}}))},Vk={type:"FeatureCollection",features:zc.map(t=>({geometry:{type:"Point",coordinates:t}}))};function hm(t){const{clientWidth:e,clientHeight:n}=t,r=Math.min(Math.max(e*.95,620),n*2.1);return Math.log2(r/512)}async function jk(t){const e=new Uk({container:t,map:{type:"none",center:[5,22],zoom:hm(t),wrapLongitude:!1}});try{await e.addLayer({id:"hero-land",type:"polygon",data:"/world-land.geojson",getFillColor:"#28292a"}),await e.addLayer({id:"hero-routes",type:"arc",data:kk,getColor:"#86cabb",getWidth:1.1,opacity:.63}),await e.addLayer({id:"hero-cities",type:"point",data:Vk,getFillColor:"#c1f2e4",getRadius:2.7}),await e.addComponent({id:"hero-control",type:"control",position:"bottom-right",offsetX:-20,offsetY:-20,buttons:["zoom-in","zoom-out","reset-view"]}),await e.addComponent({id:"hero-scale",type:"scale",position:"bottom-left",offsetX:20,offsetY:-20})}catch(i){throw e.destroy(),i}const n=i=>i.stopImmediatePropagation();t.addEventListener("wheel",n,{capture:!0,passive:!0}),t.style.touchAction="pan-y pinch-zoom";const r=new ResizeObserver(()=>e.setZoom(hm(t)));r.observe(t),window.addEventListener("pagehide",i=>{i.persisted||(t.removeEventListener("wheel",n,!0),r.disconnect(),e.destroy())})}const UV=Object.freeze(Object.defineProperty({__proto__:null,mountHeroMap:jk},Symbol.toStringTag,{value:"Module"}));export{Ep as $,aV as A,se as B,MV as C,rt as D,m3 as E,h3 as F,ms as G,Rf as H,MN as I,eo as J,Z3 as K,Ta as L,TN as M,wN as N,oN as O,BV as P,R3 as Q,fn as R,su as S,he as T,Zo as U,vv as V,Rn as W,bs as X,I3 as Y,Lf as Z,B3 as _,jx as a,yt as a$,F3 as a0,PV as a1,yn as a2,SV as a3,EV as a4,LV as a5,wV as a6,J0 as a7,Mf as a8,Z0 as a9,cI as aA,mV as aB,pV as aC,dV as aD,hV as aE,fV as aF,uV as aG,lV as aH,bl as aI,ha as aJ,Nb as aK,aI as aL,Rb as aM,Lb as aN,Cb as aO,Ib as aP,Du as aQ,Fu as aR,Eb as aS,Mb as aT,yl as aU,Rd as aV,Xi as aW,Ut as aX,fe as aY,OV as aZ,nt as a_,ZR as aa,vp as ab,Ef as ac,jn as ad,AV as ae,TV as af,NN as ag,kl as ah,NV as ai,_V as aj,RV as ak,CV as al,xV as am,FV as an,CN as ao,Re as ap,Ce as aq,Mt as ar,ir as as,gn as at,xl as au,Bd as av,vV as aw,yV as ax,bV as ay,gV as az,Zk as b,IV as b0,UV as b1,eV as c,tV as d,Qk as e,j as f,tr as g,nV as h,ia as i,os as j,z1 as k,B as l,Vm as m,Kk as n,B1 as o,iV as p,Iw as q,Eo as r,zw as s,Zt as t,er as u,sV as v,rV as w,Gi as x,Mo as y,cV as z};
