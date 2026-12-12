const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/webgl-device-DU2Sdknc.js","assets/preload-helper-DoTW1_Or.js","assets/preload-helper-DKK49osA.css","assets/shell-_4khto5Q.js","assets/header-C6gmSd1x.js"])))=>i.map(i=>d[i]);
import{_ as yu}from"./preload-helper-DoTW1_Or.js";import"./shell-_4khto5Q.js";const Ea=[[121.47,31.23],[139.69,35.69],[103.82,1.35],[151.21,-33.87],[55.27,25.2],[-.13,51.51],[13.4,52.52],[28.05,-26.2],[-74.01,40.71],[-122.42,37.77],[-46.63,-23.55],[-99.13,19.43],[77.21,28.61],[106.85,-6.21],[-58.38,-34.6],[31.24,30.04]],ub=[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,12],[2,3],[2,7],[2,13],[4,7],[4,15],[5,8],[5,10],[5,15],[8,9],[8,10],[8,11],[9,11],[10,14],[11,14]],fb=["getCenter","getZoom","getBearing","getPitch","getContainer","on","off"],hb=["getCenter","getZoom","getRotation","getPitch","getContainer","on","off"];function Cr(t,e){if(typeof t!="object"||t===null)return!1;const n=t;return e.every(i=>typeof n[i]=="function")}function hd(t){return Cr(t,fb)}function dd(t){return Cr(t,hb)}function pd(t){return Cr(t,["getContainer","getCenter","getZoom","getHeading","getTilt","setCenter","setZoom","setHeading","setTilt","addEventListener","removeEventListener"])}function db(t){return dd(t)&&Cr(t,["projectToContainer","setCenter","setZoom","setRotation","setPitch"])}function Pc(t){return Cr(t,["getDiv","getCenter","getZoom","getHeading","getTilt","moveCamera","addListener"])}function La(t){return hd(t)||dd(t)||pd(t)||Pc(t)}function pb(t){return Pc(t)?t.getDiv():t.getContainer()}const mb={EPSILON:1e-12,debug:!1,precision:4,printTypes:!1,printDegrees:!1,printRowMajor:!0,_cartographicRadians:!1};globalThis.mathgl=globalThis.mathgl||{config:{...mb}};const Pt=globalThis.mathgl.config;function gb(t,{precision:e=Pt.precision}={}){return t=bb(t),`${parseFloat(t.toPrecision(e))}`}function Es(t){return Array.isArray(t)||ArrayBuffer.isView(t)&&!(t instanceof DataView)}function md(t,e,n){const i=Pt.EPSILON;try{if(t===e)return!0;if(Es(t)&&Es(e)){if(t.length!==e.length)return!1;for(let r=0;r<t.length;++r)if(!md(t[r],e[r]))return!1;return!0}return t&&t.equals?t.equals(e):e&&e.equals?e.equals(t):typeof t=="number"&&typeof e=="number"?Math.abs(t-e)<=Pt.EPSILON*Math.max(1,Math.abs(t),Math.abs(e)):!1}finally{Pt.EPSILON=i}}function bb(t){return Math.round(t/Pt.EPSILON)*Pt.EPSILON}class Bc extends Array{clone(){return new this.constructor().copy(this)}fromArray(e,n=0){for(let i=0;i<this.ELEMENTS;++i)this[i]=e[i+n];return this.check()}toArray(e=[],n=0){for(let i=0;i<this.ELEMENTS;++i)e[n+i]=this[i];return e}toObject(e){return e}from(e){return Array.isArray(e)?this.copy(e):this.fromObject(e)}to(e){return e===this?this:Es(e)?this.toArray(e):this.toObject(e)}toTarget(e){return e?this.to(e):this}toString(){return this.formatString(Pt)}formatString(e){let n="";for(let i=0;i<this.ELEMENTS;++i)n+=(i>0?", ":"")+gb(this[i],e);return`${e.printTypes?this.constructor.name:""}[${n}]`}equals(e){if(!e||this.length!==e.length)return!1;for(let n=0;n<this.ELEMENTS;++n)if(!md(this[n],e[n]))return!1;return!0}exactEquals(e){if(!e||this.length!==e.length)return!1;for(let n=0;n<this.ELEMENTS;++n)if(this[n]!==e[n])return!1;return!0}negate(){for(let e=0;e<this.ELEMENTS;++e)this[e]=-this[e];return this.check()}lerp(e,n,i){if(i===void 0)return this.lerp(this,e,n);for(let r=0;r<this.ELEMENTS;++r){const s=e[r],o=typeof n=="number"?n:n[r];this[r]=s+i*(o-s)}return this.check()}min(e){for(let n=0;n<this.ELEMENTS;++n)this[n]=Math.min(e[n],this[n]);return this.check()}max(e){for(let n=0;n<this.ELEMENTS;++n)this[n]=Math.max(e[n],this[n]);return this.check()}clamp(e,n){for(let i=0;i<this.ELEMENTS;++i)this[i]=Math.min(Math.max(this[i],e[i]),n[i]);return this.check()}add(...e){for(const n of e)for(let i=0;i<this.ELEMENTS;++i)this[i]+=n[i];return this.check()}subtract(...e){for(const n of e)for(let i=0;i<this.ELEMENTS;++i)this[i]-=n[i];return this.check()}scale(e){if(typeof e=="number")for(let n=0;n<this.ELEMENTS;++n)this[n]*=e;else for(let n=0;n<this.ELEMENTS&&n<e.length;++n)this[n]*=e[n];return this.check()}multiplyByScalar(e){for(let n=0;n<this.ELEMENTS;++n)this[n]*=e;return this.check()}check(){if(Pt.debug&&!this.validate())throw new Error(`math.gl: ${this.constructor.name} some fields set to invalid numbers'`);return this}validate(){let e=this.length===this.ELEMENTS;for(let n=0;n<this.ELEMENTS;++n)e=e&&Number.isFinite(this[n]);return e}}function yb(t,e){if(t.length!==e)return!1;for(let n=0;n<t.length;++n)if(!Number.isFinite(t[n]))return!1;return!0}function it(t){if(!Number.isFinite(t))throw new Error(`Invalid number ${JSON.stringify(t)}`);return t}function xs(t,e,n=""){if(Pt.debug&&!yb(t,e))throw new Error(`math.gl: ${n} some fields set to invalid numbers'`);return t}class gd extends Bc{toString(){let e="[";if(Pt.printRowMajor){e+="row-major:";for(let n=0;n<this.RANK;++n)for(let i=0;i<this.RANK;++i)e+=` ${this[i*this.RANK+n]}`}else{e+="column-major:";for(let n=0;n<this.ELEMENTS;++n)e+=` ${this[n]}`}return e+="]",e}getElementIndex(e,n){return n*this.RANK+e}getElement(e,n){return this[n*this.RANK+e]}setElement(e,n,i){return this[n*this.RANK+e]=it(i),this}getColumn(e,n=new Array(this.RANK).fill(-0)){const i=e*this.RANK;for(let r=0;r<this.RANK;++r)n[r]=this[i+r];return n}setColumn(e,n){const i=e*this.RANK;for(let r=0;r<this.RANK;++r)this[i+r]=n[r];return this}}function vu(t,e){if(!t)throw new Error(`math.gl assertion ${e}`)}let vb=class extends Bc{get x(){return this[0]}set x(e){this[0]=it(e)}get y(){return this[1]}set y(e){this[1]=it(e)}len(){return Math.sqrt(this.lengthSquared())}magnitude(){return this.len()}lengthSquared(){let e=0;for(let n=0;n<this.ELEMENTS;++n)e+=this[n]*this[n];return e}magnitudeSquared(){return this.lengthSquared()}distance(e){return Math.sqrt(this.distanceSquared(e))}distanceSquared(e){let n=0;for(let i=0;i<this.ELEMENTS;++i){const r=this[i]-e[i];n+=r*r}return it(n)}dot(e){let n=0;for(let i=0;i<this.ELEMENTS;++i)n+=this[i]*e[i];return it(n)}normalize(){const e=this.magnitude();if(e!==0)for(let n=0;n<this.ELEMENTS;++n)this[n]/=e;return this.check()}multiply(...e){for(const n of e)for(let i=0;i<this.ELEMENTS;++i)this[i]*=n[i];return this.check()}divide(...e){for(const n of e)for(let i=0;i<this.ELEMENTS;++i)this[i]/=n[i];return this.check()}lengthSq(){return this.lengthSquared()}distanceTo(e){return this.distance(e)}distanceToSquared(e){return this.distanceSquared(e)}getComponent(e){return vu(e>=0&&e<this.ELEMENTS,"index is out of range"),it(this[e])}setComponent(e,n){return vu(e>=0&&e<this.ELEMENTS,"index is out of range"),this[e]=n,this.check()}addVectors(e,n){return this.copy(e).add(n)}subVectors(e,n){return this.copy(e).subtract(n)}multiplyVectors(e,n){return this.copy(e).multiply(n)}addScaledVector(e,n){for(let i=0;i<this.ELEMENTS;++i)this[i]+=e[i]*n;return this.check()}};const Ve=1e-6;let Ra=typeof Float32Array<"u"?Float32Array:Array;function _u(t,e,n){return t[0]=e[0]+n[0],t[1]=e[1]+n[1],t}function _b(t,e){return t[0]=-e[0],t[1]=-e[1],t}function bd(t,e,n,i){const r=e[0],s=e[1];return t[0]=r+i*(n[0]-r),t[1]=s+i*(n[1]-s),t}function xb(t,e,n){const i=e[0],r=e[1];return t[0]=n[0]*i+n[3]*r+n[6],t[1]=n[1]*i+n[4]*r+n[7],t}function Sb(t,e,n){const i=e[0],r=e[1];return t[0]=n[0]*i+n[4]*r+n[12],t[1]=n[1]*i+n[5]*r+n[13],t}function wb(t,e,n){const i=e[0],r=e[1],s=n[3]*i+n[7]*r||1;return t[0]=(n[0]*i+n[4]*r)/s,t[1]=(n[1]*i+n[5]*r)/s,t}function yd(t,e,n){const i=e[0],r=e[1],s=e[2],o=n[3]*i+n[7]*r+n[11]*s||1;return t[0]=(n[0]*i+n[4]*r+n[8]*s)/o,t[1]=(n[1]*i+n[5]*r+n[9]*s)/o,t[2]=(n[2]*i+n[6]*r+n[10]*s)/o,t}function Mb(t,e,n){const i=e[0],r=e[1];return t[0]=n[0]*i+n[2]*r,t[1]=n[1]*i+n[3]*r,t[2]=e[2],t}function Tb(t,e,n){const i=e[0],r=e[1],s=e[2];return t[0]=n[0]*i+n[3]*r+n[6]*s,t[1]=n[1]*i+n[4]*r+n[7]*s,t[2]=n[2]*i+n[5]*r+n[8]*s,t[3]=e[3],t}function Ab(){const t=new Ra(3);return Ra!==Float32Array&&(t[0]=0,t[1]=0,t[2]=0),t}function Cb(t){const e=t[0],n=t[1],i=t[2];return Math.sqrt(e*e+n*n+i*i)}function xu(t,e,n){const i=new Ra(3);return i[0]=t,i[1]=e,i[2]=n,i}function Ib(t,e,n){return t[0]=e[0]+n[0],t[1]=e[1]+n[1],t[2]=e[2]+n[2],t}function Eb(t,e,n){return t[0]=e[0]*n[0],t[1]=e[1]*n[1],t[2]=e[2]*n[2],t}function Lb(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t}function Rb(t,e){const n=e[0],i=e[1],r=e[2];let s=n*n+i*i+r*r;return s>0&&(s=1/Math.sqrt(s)),t[0]=e[0]*s,t[1]=e[1]*s,t[2]=e[2]*s,t}function vd(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function Ss(t,e,n){const i=e[0],r=e[1],s=e[2],o=n[0],a=n[1],c=n[2];return t[0]=r*c-s*a,t[1]=s*o-i*c,t[2]=i*a-r*o,t}function _d(t,e,n){const i=e[0],r=e[1],s=e[2];let o=n[3]*i+n[7]*r+n[11]*s+n[15];return o=o||1,t[0]=(n[0]*i+n[4]*r+n[8]*s+n[12])/o,t[1]=(n[1]*i+n[5]*r+n[9]*s+n[13])/o,t[2]=(n[2]*i+n[6]*r+n[10]*s+n[14])/o,t}function xd(t,e,n){const i=e[0],r=e[1],s=e[2];return t[0]=i*n[0]+r*n[3]+s*n[6],t[1]=i*n[1]+r*n[4]+s*n[7],t[2]=i*n[2]+r*n[5]+s*n[8],t}function Nb(t,e,n){const i=n[0],r=n[1],s=n[2],o=n[3],a=e[0],c=e[1],l=e[2];let u=r*l-s*c,f=s*a-i*l,h=i*c-r*a,d=r*h-s*f,p=s*u-i*h,m=i*f-r*u;const g=o*2;return u*=g,f*=g,h*=g,d*=2,p*=2,m*=2,t[0]=a+u+d,t[1]=c+f+p,t[2]=l+h+m,t}function Pb(t,e,n,i){const r=[],s=[];return r[0]=e[0]-n[0],r[1]=e[1]-n[1],r[2]=e[2]-n[2],s[0]=r[0],s[1]=r[1]*Math.cos(i)-r[2]*Math.sin(i),s[2]=r[1]*Math.sin(i)+r[2]*Math.cos(i),t[0]=s[0]+n[0],t[1]=s[1]+n[1],t[2]=s[2]+n[2],t}function Bb(t,e,n,i){const r=[],s=[];return r[0]=e[0]-n[0],r[1]=e[1]-n[1],r[2]=e[2]-n[2],s[0]=r[2]*Math.sin(i)+r[0]*Math.cos(i),s[1]=r[1],s[2]=r[2]*Math.cos(i)-r[0]*Math.sin(i),t[0]=s[0]+n[0],t[1]=s[1]+n[1],t[2]=s[2]+n[2],t}function Ob(t,e,n,i){const r=[],s=[];return r[0]=e[0]-n[0],r[1]=e[1]-n[1],r[2]=e[2]-n[2],s[0]=r[0]*Math.cos(i)-r[1]*Math.sin(i),s[1]=r[0]*Math.sin(i)+r[1]*Math.cos(i),s[2]=r[2],t[0]=s[0]+n[0],t[1]=s[1]+n[1],t[2]=s[2]+n[2],t}function Db(t,e){const n=t[0],i=t[1],r=t[2],s=e[0],o=e[1],a=e[2],c=Math.sqrt((n*n+i*i+r*r)*(s*s+o*o+a*a)),l=c&&vd(t,e)/c;return Math.acos(Math.min(Math.max(l,-1),1))}const Fb=Eb,Ub=Cb,Do=[0,0,0];let qr;class ve extends vb{static get ZERO(){return qr||(qr=new ve(0,0,0),Object.freeze(qr)),qr}constructor(e=0,n=0,i=0){super(-0,-0,-0),arguments.length===1&&Es(e)?this.copy(e):(Pt.debug&&(it(e),it(n),it(i)),this[0]=e,this[1]=n,this[2]=i)}set(e,n,i){return this[0]=e,this[1]=n,this[2]=i,this.check()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this.check()}fromObject(e){return Pt.debug&&(it(e.x),it(e.y),it(e.z)),this[0]=e.x,this[1]=e.y,this[2]=e.z,this.check()}toObject(e){return e.x=this[0],e.y=this[1],e.z=this[2],e}get ELEMENTS(){return 3}get z(){return this[2]}set z(e){this[2]=it(e)}angle(e){return Db(this,e)}cross(e){return Ss(this,this,e),this.check()}rotateX({radians:e,origin:n=Do}){return Pb(this,this,n,e),this.check()}rotateY({radians:e,origin:n=Do}){return Bb(this,this,n,e),this.check()}rotateZ({radians:e,origin:n=Do}){return Ob(this,this,n,e),this.check()}transform(e){return this.transformAsPoint(e)}transformAsPoint(e){return _d(this,this,e),this.check()}transformAsVector(e){return yd(this,this,e),this.check()}transformByMatrix3(e){return xd(this,this,e),this.check()}transformByMatrix2(e){return Mb(this,this,e),this.check()}transformByQuaternion(e){return Nb(this,this,e),this.check()}}function Vb(t,e){if(t===e){const n=e[1],i=e[2],r=e[5];t[1]=e[3],t[2]=e[6],t[3]=n,t[5]=e[7],t[6]=i,t[7]=r}else t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8];return t}function kb(t,e){const n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=-u*s+a*c,d=l*s-o*c;let p=n*f+i*h+r*d;return p?(p=1/p,t[0]=f*p,t[1]=(-u*i+r*l)*p,t[2]=(a*i-r*o)*p,t[3]=h*p,t[4]=(u*n-r*c)*p,t[5]=(-a*n+r*s)*p,t[6]=d*p,t[7]=(-l*n+i*c)*p,t[8]=(o*n-i*s)*p,t):null}function $b(t){const e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],o=t[5],a=t[6],c=t[7],l=t[8];return e*(l*s-o*c)+n*(-l*r+o*a)+i*(c*r-s*a)}function Su(t,e,n){const i=e[0],r=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=n[0],d=n[1],p=n[2],m=n[3],g=n[4],y=n[5],v=n[6],b=n[7],x=n[8];return t[0]=h*i+d*o+p*l,t[1]=h*r+d*a+p*u,t[2]=h*s+d*c+p*f,t[3]=m*i+g*o+y*l,t[4]=m*r+g*a+y*u,t[5]=m*s+g*c+y*f,t[6]=v*i+b*o+x*l,t[7]=v*r+b*a+x*u,t[8]=v*s+b*c+x*f,t}function Gb(t,e,n){const i=e[0],r=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=n[0],d=n[1];return t[0]=i,t[1]=r,t[2]=s,t[3]=o,t[4]=a,t[5]=c,t[6]=h*i+d*o+l,t[7]=h*r+d*a+u,t[8]=h*s+d*c+f,t}function zb(t,e,n){const i=e[0],r=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=Math.sin(n),d=Math.cos(n);return t[0]=d*i+h*o,t[1]=d*r+h*a,t[2]=d*s+h*c,t[3]=d*o-h*i,t[4]=d*a-h*r,t[5]=d*c-h*s,t[6]=l,t[7]=u,t[8]=f,t}function wu(t,e,n){const i=n[0],r=n[1];return t[0]=i*e[0],t[1]=i*e[1],t[2]=i*e[2],t[3]=r*e[3],t[4]=r*e[4],t[5]=r*e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function Hb(t,e){const n=e[0],i=e[1],r=e[2],s=e[3],o=n+n,a=i+i,c=r+r,l=n*o,u=i*o,f=i*a,h=r*o,d=r*a,p=r*c,m=s*o,g=s*a,y=s*c;return t[0]=1-f-p,t[3]=u-y,t[6]=h+g,t[1]=u+y,t[4]=1-l-p,t[7]=d-m,t[2]=h-g,t[5]=d+m,t[8]=1-l-f,t}const jb=Object.freeze([1,0,0,0,1,0,0,0,1]);class Vn extends gd{static get IDENTITY(){return Kb()}static get ZERO(){return Wb()}get ELEMENTS(){return 9}get RANK(){return 3}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this.check()}identity(){return this.copy(jb)}fromObject(e){return this.check()}fromQuaternion(e){return Hb(this,e),this.check()}fromMatrix4(e){return this.set(e[0],e[1],e[2],e[4],e[5],e[6],e[8],e[9],e[10])}set(e,n,i,r,s,o,a,c,l){return this[0]=e,this[1]=n,this[2]=i,this[3]=r,this[4]=s,this[5]=o,this[6]=a,this[7]=c,this[8]=l,this.check()}setRowMajor(e,n,i,r,s,o,a,c,l){return this[0]=e,this[1]=r,this[2]=a,this[3]=n,this[4]=s,this[5]=c,this[6]=i,this[7]=o,this[8]=l,this.check()}determinant(){return $b(this)}transpose(){return Vb(this,this),this.check()}invert(){return kb(this,this),this.check()}multiplyLeft(e){return Su(this,e,this),this.check()}multiplyRight(e){return Su(this,this,e),this.check()}rotate(e){return zb(this,this,e),this.check()}scale(e){return Array.isArray(e)?wu(this,this,e):wu(this,this,[e,e]),this.check()}translate(e){return Gb(this,this,e),this.check()}transform(e,n){let i;switch(e.length){case 2:i=xb(n||[-0,-0],e,this);break;case 3:i=xd(n||[-0,-0,-0],e,this);break;case 4:i=Tb(n||[-0,-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return xs(i,e.length),i}}let Xr,Yr=null;function Wb(){return Xr||(Xr=new Vn([0,0,0,0,0,0,0,0,0]),Object.freeze(Xr)),Xr}function Kb(){return Yr||(Yr=new Vn,Object.freeze(Yr)),Yr}function qb(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function Xb(t,e){if(t===e){const n=e[1],i=e[2],r=e[3],s=e[6],o=e[7],a=e[11];t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=n,t[6]=e[9],t[7]=e[13],t[8]=i,t[9]=s,t[11]=e[14],t[12]=r,t[13]=o,t[14]=a}else t[0]=e[0],t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=e[1],t[5]=e[5],t[6]=e[9],t[7]=e[13],t[8]=e[2],t[9]=e[6],t[10]=e[10],t[11]=e[14],t[12]=e[3],t[13]=e[7],t[14]=e[11],t[15]=e[15];return t}function Sd(t,e){const n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],m=e[13],g=e[14],y=e[15],v=n*a-i*o,b=n*c-r*o,x=n*l-s*o,_=i*c-r*a,w=i*l-s*a,I=r*l-s*c,L=u*m-f*p,R=u*g-h*p,P=u*y-d*p,D=f*g-h*m,B=f*y-d*m,U=h*y-d*g;let k=v*U-b*B+x*D+_*P-w*R+I*L;return k?(k=1/k,t[0]=(a*U-c*B+l*D)*k,t[1]=(r*B-i*U-s*D)*k,t[2]=(m*I-g*w+y*_)*k,t[3]=(h*w-f*I-d*_)*k,t[4]=(c*P-o*U-l*R)*k,t[5]=(n*U-r*P+s*R)*k,t[6]=(g*x-p*I-y*b)*k,t[7]=(u*I-h*x+d*b)*k,t[8]=(o*B-a*P+l*L)*k,t[9]=(i*P-n*B-s*L)*k,t[10]=(p*w-m*x+y*v)*k,t[11]=(f*x-u*w-d*v)*k,t[12]=(a*R-o*D-c*L)*k,t[13]=(n*D-i*R+r*L)*k,t[14]=(m*b-p*_-g*v)*k,t[15]=(u*_-f*b+h*v)*k,t):null}function Yb(t){const e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],o=t[5],a=t[6],c=t[7],l=t[8],u=t[9],f=t[10],h=t[11],d=t[12],p=t[13],m=t[14],g=t[15],y=e*o-n*s,v=e*a-i*s,b=n*a-i*o,x=l*p-u*d,_=l*m-f*d,w=u*m-f*p,I=e*w-n*_+i*x,L=s*w-o*_+a*x,R=l*b-u*v+f*y,P=d*b-p*v+m*y;return c*I-r*L+g*R-h*P}function ir(t,e,n){const i=e[0],r=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=e[9],d=e[10],p=e[11],m=e[12],g=e[13],y=e[14],v=e[15];let b=n[0],x=n[1],_=n[2],w=n[3];return t[0]=b*i+x*a+_*f+w*m,t[1]=b*r+x*c+_*h+w*g,t[2]=b*s+x*l+_*d+w*y,t[3]=b*o+x*u+_*p+w*v,b=n[4],x=n[5],_=n[6],w=n[7],t[4]=b*i+x*a+_*f+w*m,t[5]=b*r+x*c+_*h+w*g,t[6]=b*s+x*l+_*d+w*y,t[7]=b*o+x*u+_*p+w*v,b=n[8],x=n[9],_=n[10],w=n[11],t[8]=b*i+x*a+_*f+w*m,t[9]=b*r+x*c+_*h+w*g,t[10]=b*s+x*l+_*d+w*y,t[11]=b*o+x*u+_*p+w*v,b=n[12],x=n[13],_=n[14],w=n[15],t[12]=b*i+x*a+_*f+w*m,t[13]=b*r+x*c+_*h+w*g,t[14]=b*s+x*l+_*d+w*y,t[15]=b*o+x*u+_*p+w*v,t}function Ls(t,e,n){const i=n[0],r=n[1],s=n[2];let o,a,c,l,u,f,h,d,p,m,g,y;return e===t?(t[12]=e[0]*i+e[4]*r+e[8]*s+e[12],t[13]=e[1]*i+e[5]*r+e[9]*s+e[13],t[14]=e[2]*i+e[6]*r+e[10]*s+e[14],t[15]=e[3]*i+e[7]*r+e[11]*s+e[15]):(o=e[0],a=e[1],c=e[2],l=e[3],u=e[4],f=e[5],h=e[6],d=e[7],p=e[8],m=e[9],g=e[10],y=e[11],t[0]=o,t[1]=a,t[2]=c,t[3]=l,t[4]=u,t[5]=f,t[6]=h,t[7]=d,t[8]=p,t[9]=m,t[10]=g,t[11]=y,t[12]=o*i+u*r+p*s+e[12],t[13]=a*i+f*r+m*s+e[13],t[14]=c*i+h*r+g*s+e[14],t[15]=l*i+d*r+y*s+e[15]),t}function Oc(t,e,n){const i=n[0],r=n[1],s=n[2];return t[0]=e[0]*i,t[1]=e[1]*i,t[2]=e[2]*i,t[3]=e[3]*i,t[4]=e[4]*r,t[5]=e[5]*r,t[6]=e[6]*r,t[7]=e[7]*r,t[8]=e[8]*s,t[9]=e[9]*s,t[10]=e[10]*s,t[11]=e[11]*s,t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}function Zb(t,e,n,i){let r=i[0],s=i[1],o=i[2],a=Math.sqrt(r*r+s*s+o*o),c,l,u,f,h,d,p,m,g,y,v,b,x,_,w,I,L,R,P,D,B,U,k,T;return a<Ve?null:(a=1/a,r*=a,s*=a,o*=a,l=Math.sin(n),c=Math.cos(n),u=1-c,f=e[0],h=e[1],d=e[2],p=e[3],m=e[4],g=e[5],y=e[6],v=e[7],b=e[8],x=e[9],_=e[10],w=e[11],I=r*r*u+c,L=s*r*u+o*l,R=o*r*u-s*l,P=r*s*u-o*l,D=s*s*u+c,B=o*s*u+r*l,U=r*o*u+s*l,k=s*o*u-r*l,T=o*o*u+c,t[0]=f*I+m*L+b*R,t[1]=h*I+g*L+x*R,t[2]=d*I+y*L+_*R,t[3]=p*I+v*L+w*R,t[4]=f*P+m*D+b*B,t[5]=h*P+g*D+x*B,t[6]=d*P+y*D+_*B,t[7]=p*P+v*D+w*B,t[8]=f*U+m*k+b*T,t[9]=h*U+g*k+x*T,t[10]=d*U+y*k+_*T,t[11]=p*U+v*k+w*T,e!==t&&(t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t)}function wd(t,e,n){const i=Math.sin(n),r=Math.cos(n),s=e[4],o=e[5],a=e[6],c=e[7],l=e[8],u=e[9],f=e[10],h=e[11];return e!==t&&(t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[4]=s*r+l*i,t[5]=o*r+u*i,t[6]=a*r+f*i,t[7]=c*r+h*i,t[8]=l*r-s*i,t[9]=u*r-o*i,t[10]=f*r-a*i,t[11]=h*r-c*i,t}function Jb(t,e,n){const i=Math.sin(n),r=Math.cos(n),s=e[0],o=e[1],a=e[2],c=e[3],l=e[8],u=e[9],f=e[10],h=e[11];return e!==t&&(t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*r-l*i,t[1]=o*r-u*i,t[2]=a*r-f*i,t[3]=c*r-h*i,t[8]=s*i+l*r,t[9]=o*i+u*r,t[10]=a*i+f*r,t[11]=c*i+h*r,t}function Md(t,e,n){const i=Math.sin(n),r=Math.cos(n),s=e[0],o=e[1],a=e[2],c=e[3],l=e[4],u=e[5],f=e[6],h=e[7];return e!==t&&(t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*r+l*i,t[1]=o*r+u*i,t[2]=a*r+f*i,t[3]=c*r+h*i,t[4]=l*r-s*i,t[5]=u*r-o*i,t[6]=f*r-a*i,t[7]=h*r-c*i,t}function Qb(t,e){const n=e[0],i=e[1],r=e[2],s=e[3],o=n+n,a=i+i,c=r+r,l=n*o,u=i*o,f=i*a,h=r*o,d=r*a,p=r*c,m=s*o,g=s*a,y=s*c;return t[0]=1-f-p,t[1]=u+y,t[2]=h-g,t[3]=0,t[4]=u-y,t[5]=1-l-p,t[6]=d+m,t[7]=0,t[8]=h+g,t[9]=d-m,t[10]=1-l-f,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function ey(t,e,n,i,r,s,o){const a=1/(n-e),c=1/(r-i),l=1/(s-o);return t[0]=s*2*a,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s*2*c,t[6]=0,t[7]=0,t[8]=(n+e)*a,t[9]=(r+i)*c,t[10]=(o+s)*l,t[11]=-1,t[12]=0,t[13]=0,t[14]=o*s*2*l,t[15]=0,t}function ty(t,e,n,i,r){const s=1/Math.tan(e/2);if(t[0]=s/n,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=-1,t[12]=0,t[13]=0,t[15]=0,r!=null&&r!==1/0){const o=1/(i-r);t[10]=(r+i)*o,t[14]=2*r*i*o}else t[10]=-1,t[14]=-2*i;return t}const Td=ty;function ny(t,e,n,i,r,s,o){const a=1/(e-n),c=1/(i-r),l=1/(s-o);return t[0]=-2*a,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=-2*c,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=2*l,t[11]=0,t[12]=(e+n)*a,t[13]=(r+i)*c,t[14]=(o+s)*l,t[15]=1,t}const iy=ny;function ry(t,e,n,i,r,s,o,a,c,l){if(!r&&!s&&!o||!e&&!n&&!i)return Gi(t,0,0,0);if((n*o-i*s!==0||i*r-e*o!==0||e*s-n*r!==0)&&(Gi(t,n*l-i*c,i*a-e*l,e*c-n*a),t[0]||t[1]||t[2]))return t;const u=Math.abs(a),f=Math.abs(c),h=Math.abs(l),d=u>=f&&u>=h?Math.sign(e)*Math.sign(a):f>=h?Math.sign(n)*Math.sign(c):Math.sign(i)*Math.sign(l);return h<=u&&h<=f?Gi(t,d*c,-d*a,0):u<=f?Gi(t,0,d*l,-d*c):Gi(t,-d*l,0,d*a)}function Gi(t,e,n,i){let r=e*e+n*n+i*i;if(r===0||r===1/0){const s=Math.max(Math.abs(e),Math.abs(n),Math.abs(i));!s||s===1/0?r=0:(e/=s,n/=s,i/=s,r=e*e+n*n+i*i)}return r>0?(r=1/Math.sqrt(r),t[0]=e*r,t[1]=n*r,t[2]=i*r):(t[0]=0,t[1]=0,t[2]=0),t}const sy=[0,0,0];function oy(t,e,n,i){let r,s,o,a,c,l,u,f,h,d;const p=e[0],m=e[1],g=e[2],y=i[0],v=i[1],b=i[2],x=n[0],_=n[1],w=n[2];if(Math.abs(p-x)<Ve&&Math.abs(m-_)<Ve&&Math.abs(g-w)<Ve)return qb(t);f=p-x,h=m-_,d=g-w;const I=f,L=h,R=d;return r=1/Math.sqrt(f*f+h*h+d*d),f*=r,h*=r,d*=r,[s,o,a]=ry(sy,y,v,b,I,L,R,f,h,d),c=h*a-d*o,l=d*s-f*a,u=f*o-h*s,r=Math.sqrt(c*c+l*l+u*u),r?(r=1/r,c*=r,l*=r,u*=r):(c=0,l=0,u=0),t[0]=s,t[1]=c,t[2]=f,t[3]=0,t[4]=o,t[5]=l,t[6]=h,t[7]=0,t[8]=a,t[9]=u,t[10]=d,t[11]=0,t[12]=-(s*p+o*m+a*g),t[13]=-(c*p+l*m+u*g),t[14]=-(f*p+h*m+d*g),t[15]=1,t}function Mu(t,e){const n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],m=t[13],g=t[14],y=t[15],v=e[0],b=e[1],x=e[2],_=e[3],w=e[4],I=e[5],L=e[6],R=e[7],P=e[8],D=e[9],B=e[10],U=e[11],k=e[12],T=e[13],C=e[14],E=e[15];return Math.abs(n-v)<=Ve*Math.max(1,Math.abs(n),Math.abs(v))&&Math.abs(i-b)<=Ve*Math.max(1,Math.abs(i),Math.abs(b))&&Math.abs(r-x)<=Ve*Math.max(1,Math.abs(r),Math.abs(x))&&Math.abs(s-_)<=Ve*Math.max(1,Math.abs(s),Math.abs(_))&&Math.abs(o-w)<=Ve*Math.max(1,Math.abs(o),Math.abs(w))&&Math.abs(a-I)<=Ve*Math.max(1,Math.abs(a),Math.abs(I))&&Math.abs(c-L)<=Ve*Math.max(1,Math.abs(c),Math.abs(L))&&Math.abs(l-R)<=Ve*Math.max(1,Math.abs(l),Math.abs(R))&&Math.abs(u-P)<=Ve*Math.max(1,Math.abs(u),Math.abs(P))&&Math.abs(f-D)<=Ve*Math.max(1,Math.abs(f),Math.abs(D))&&Math.abs(h-B)<=Ve*Math.max(1,Math.abs(h),Math.abs(B))&&Math.abs(d-U)<=Ve*Math.max(1,Math.abs(d),Math.abs(U))&&Math.abs(p-k)<=Ve*Math.max(1,Math.abs(p),Math.abs(k))&&Math.abs(m-T)<=Ve*Math.max(1,Math.abs(m),Math.abs(T))&&Math.abs(g-C)<=Ve*Math.max(1,Math.abs(g),Math.abs(C))&&Math.abs(y-E)<=Ve*Math.max(1,Math.abs(y),Math.abs(E))}function Tu(t){if(t.length!==16||Array.from(t).some(r=>!Number.isFinite(r))||t[3]!==0||t[7]!==0||t[11]!==0||t[15]!==1)throw new RangeError("Expected a finite affine matrix");const e=[Math.hypot(t[0],t[1],t[2]),Math.hypot(t[4],t[5],t[6]),Math.hypot(t[8],t[9],t[10])];if(e.some(r=>r===0||!Number.isFinite(r)))throw new RangeError("Singular transform");const n=Array.from({length:9},(r,s)=>t[Math.floor(s/3)*4+s%3]/e[Math.floor(s/3)]);for(const[r,s]of[[0,3],[0,6],[3,6]])if(Math.abs(n[r]*n[s]+n[r+1]*n[s+1]+n[r+2]*n[s+2])>1e-7)throw new RangeError("Sheared transforms do not have a TRS decomposition");if(n[0]*(n[4]*n[8]-n[5]*n[7])-n[3]*(n[1]*n[8]-n[2]*n[7])+n[6]*(n[1]*n[5]-n[2]*n[4])<0){e[0]=-e[0];for(let r=0;r<3;r++)n[r]=-n[r]}return{rotation:n,scale:e,translation:[t[12],t[13],t[14]]}}function ay(t,e,n){return t[0]=e[0]+n[0],t[1]=e[1]+n[1],t[2]=e[2]+n[2],t[3]=e[3]+n[3],t}function Ad(t,e,n){return t[0]=e[0]*n,t[1]=e[1]*n,t[2]=e[2]*n,t[3]=e[3]*n,t}function cy(t){const e=t[0],n=t[1],i=t[2],r=t[3];return Math.sqrt(e*e+n*n+i*i+r*r)}function ly(t){const e=t[0],n=t[1],i=t[2],r=t[3];return e*e+n*n+i*i+r*r}function uy(t,e){const n=e[0],i=e[1],r=e[2],s=e[3];let o=n*n+i*i+r*r+s*s;return o>0&&(o=1/Math.sqrt(o)),t[0]=n*o,t[1]=i*o,t[2]=r*o,t[3]=s*o,t}function fy(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]+t[3]*e[3]}function hy(t,e,n,i){const r=e[0],s=e[1],o=e[2],a=e[3];return t[0]=r+i*(n[0]-r),t[1]=s+i*(n[1]-s),t[2]=o+i*(n[2]-o),t[3]=a+i*(n[3]-a),t}function Cd(t,e,n){const i=e[0],r=e[1],s=e[2],o=e[3];return t[0]=n[0]*i+n[4]*r+n[8]*s+n[12]*o,t[1]=n[1]*i+n[5]*r+n[9]*s+n[13]*o,t[2]=n[2]*i+n[6]*r+n[10]*s+n[14]*o,t[3]=n[3]*i+n[7]*r+n[11]*s+n[15]*o,t}const dy=45*Math.PI/180,py=1,Fo=.1,Uo=500,my=Object.freeze([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);class J extends gd{static get IDENTITY(){return by()}static get ZERO(){return gy()}get ELEMENTS(){return 16}get RANK(){return 4}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this[9]=e[9],this[10]=e[10],this[11]=e[11],this[12]=e[12],this[13]=e[13],this[14]=e[14],this[15]=e[15],this.check()}set(e,n,i,r,s,o,a,c,l,u,f,h,d,p,m,g){return this[0]=e,this[1]=n,this[2]=i,this[3]=r,this[4]=s,this[5]=o,this[6]=a,this[7]=c,this[8]=l,this[9]=u,this[10]=f,this[11]=h,this[12]=d,this[13]=p,this[14]=m,this[15]=g,this.check()}setRowMajor(e,n,i,r,s,o,a,c,l,u,f,h,d,p,m,g){return this[0]=e,this[1]=s,this[2]=l,this[3]=d,this[4]=n,this[5]=o,this[6]=u,this[7]=p,this[8]=i,this[9]=a,this[10]=f,this[11]=m,this[12]=r,this[13]=c,this[14]=h,this[15]=g,this.check()}toRowMajor(e){return e[0]=this[0],e[1]=this[4],e[2]=this[8],e[3]=this[12],e[4]=this[1],e[5]=this[5],e[6]=this[9],e[7]=this[13],e[8]=this[2],e[9]=this[6],e[10]=this[10],e[11]=this[14],e[12]=this[3],e[13]=this[7],e[14]=this[11],e[15]=this[15],e}identity(){return this.copy(my)}fromObject(e){return this.check()}fromQuaternion(e){return Qb(this,e),this.check()}fromMatrix3(e){return this.set(e[0],e[1],e[2],0,e[3],e[4],e[5],0,e[6],e[7],e[8],0,0,0,0,1)}frustum(e){const{left:n,right:i,bottom:r,top:s,near:o=Fo,far:a=Uo}=e;return a===1/0?yy(this,n,i,r,s,o):ey(this,n,i,r,s,o,a),this.check()}lookAt(e){const{eye:n,center:i=[0,0,0],up:r=[0,1,0]}=e;return oy(this,n,i,r),this.check()}ortho(e){const{left:n,right:i,bottom:r,top:s,near:o=Fo,far:a=Uo}=e;return iy(this,n,i,r,s,o,a),this.check()}orthographic(e){const{fovy:n=dy,aspect:i=py,focalDistance:r=1,near:s=Fo,far:o=Uo}=e;Au(n);const a=n/2,c=r*Math.tan(a),l=c*i;return this.ortho({left:-l,right:l,bottom:-c,top:c,near:s,far:o})}perspective(e){const{fovy:n=45*Math.PI/180,aspect:i=1,near:r=.1,far:s=500}=e;return Au(n),Td(this,n,i,r,s),this.check()}determinant(){return Yb(this)}getScale(e=[-0,-0,-0]){return e[0]=Math.sqrt(this[0]*this[0]+this[1]*this[1]+this[2]*this[2]),e[1]=Math.sqrt(this[4]*this[4]+this[5]*this[5]+this[6]*this[6]),e[2]=Math.sqrt(this[8]*this[8]+this[9]*this[9]+this[10]*this[10]),e}getTranslation(e=[-0,-0,-0]){return e[0]=this[12],e[1]=this[13],e[2]=this[14],e}getRotation(e,n){const{rotation:i,scale:r}=Tu(this);if(e=e||new Array(16),n)for(let s=0;s<3;s++)n[s]=r[s];for(let s=0;s<16;s++)e[s]=0;for(let s=0;s<9;s++)e[Math.floor(s/3)*4+s%3]=i[s];return e[15]=1,e}getRotationMatrix3(e,n){const{rotation:i,scale:r}=Tu(this);if(e=e||new Array(9),n)for(let s=0;s<3;s++)n[s]=r[s];for(let s=0;s<9;s++)e[s]=i[s];return e}transpose(){return Xb(this,this),this.check()}invert(){return Sd(this,this),this.check()}multiplyLeft(e){return ir(this,e,this),this.check()}multiplyRight(e){return ir(this,this,e),this.check()}rotateX(e){return wd(this,this,e),this.check()}rotateY(e){return Jb(this,this,e),this.check()}rotateZ(e){return Md(this,this,e),this.check()}rotateXYZ(e){return this.rotateX(e[0]).rotateY(e[1]).rotateZ(e[2])}rotateAxis(e,n){return Zb(this,this,e,n),this.check()}scale(e){return Oc(this,this,Array.isArray(e)?e:[e,e,e]),this.check()}translate(e){return Ls(this,this,e),this.check()}transform(e,n){return e.length===4?(n=Cd(n||[-0,-0,-0,-0],e,this),xs(n,4),n):this.transformAsPoint(e,n)}transformAsPoint(e,n){const{length:i}=e;let r;switch(i){case 2:r=Sb(n||[-0,-0],e,this);break;case 3:r=_d(n||[-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return xs(r,e.length),r}transformAsVector(e,n){let i;switch(e.length){case 2:i=wb(n||[-0,-0],e,this);break;case 3:i=yd(n||[-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return xs(i,e.length),i}makeRotationX(e){return this.identity().rotateX(e)}makeTranslation(e,n,i){return this.identity().translate([e,n,i])}}let Zr,Jr;function gy(){return Zr||(Zr=new J([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),Object.freeze(Zr)),Zr}function by(){return Jr||(Jr=new J,Object.freeze(Jr)),Jr}function Au(t){if(t>Math.PI*2)throw Error("expected radians")}function yy(t,e,n,i,r,s){const o=2*s/(n-e),a=2*s/(r-i),c=(n+e)/(n-e),l=(r+i)/(r-i),u=-1,f=-1,h=-2*s;return t[0]=o,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=a,t[6]=0,t[7]=0,t[8]=c,t[9]=l,t[10]=u,t[11]=f,t[12]=0,t[13]=0,t[14]=h,t[15]=0,t}function vy(t){return t[0]=0,t[1]=0,t[2]=0,t[3]=1,t}function Id(t,e,n){n=n*.5;const i=Math.sin(n);return t[0]=i*e[0],t[1]=i*e[1],t[2]=i*e[2],t[3]=Math.cos(n),t}function Cu(t,e,n){const i=e[0],r=e[1],s=e[2],o=e[3],a=n[0],c=n[1],l=n[2],u=n[3];return t[0]=i*u+o*a+r*l-s*c,t[1]=r*u+o*c+s*a-i*l,t[2]=s*u+o*l+i*c-r*a,t[3]=o*u-i*a-r*c-s*l,t}function _y(t,e,n){n*=.5;const i=e[0],r=e[1],s=e[2],o=e[3],a=Math.sin(n),c=Math.cos(n);return t[0]=i*c+o*a,t[1]=r*c+s*a,t[2]=s*c-r*a,t[3]=o*c-i*a,t}function xy(t,e,n){n*=.5;const i=e[0],r=e[1],s=e[2],o=e[3],a=Math.sin(n),c=Math.cos(n);return t[0]=i*c-s*a,t[1]=r*c+o*a,t[2]=s*c+i*a,t[3]=o*c-r*a,t}function Sy(t,e,n){n*=.5;const i=e[0],r=e[1],s=e[2],o=e[3],a=Math.sin(n),c=Math.cos(n);return t[0]=i*c+r*a,t[1]=r*c-i*a,t[2]=s*c+o*a,t[3]=o*c-s*a,t}function wy(t,e){const n=e[0],i=e[1],r=e[2];return t[0]=n,t[1]=i,t[2]=r,t[3]=Math.sqrt(Math.abs(1-n*n-i*i-r*r)),t}function Ed(t,e,n,i){const r=e[0],s=e[1],o=e[2],a=e[3];let c=n[0],l=n[1],u=n[2],f=n[3],h,d,p,m,g;return h=r*c+s*l+o*u+a*f,h<0&&(h=-h,c=-c,l=-l,u=-u,f=-f),1-h>Ve?(d=Math.acos(h),g=Math.sin(d),p=Math.sin((1-i)*d)/g,m=Math.sin(i*d)/g):(p=1-i,m=i),t[0]=p*r+m*c,t[1]=p*s+m*l,t[2]=p*o+m*u,t[3]=p*a+m*f,t}function My(t,e){const n=e[0],i=e[1],r=e[2],s=e[3],o=n*n+i*i+r*r+s*s,a=o?1/o:0;return t[0]=-n*a,t[1]=-i*a,t[2]=-r*a,t[3]=s*a,t}function Ty(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t[3]=e[3],t}function Ay(t,e){const n=e[0]+e[4]+e[8];let i;if(n>0)i=Math.sqrt(n+1),t[3]=.5*i,i=.5/i,t[0]=(e[5]-e[7])*i,t[1]=(e[6]-e[2])*i,t[2]=(e[1]-e[3])*i;else{let r=0;e[4]>e[0]&&(r=1),e[8]>e[r*3+r]&&(r=2);const s=(r+1)%3,o=(r+2)%3;i=Math.sqrt(e[r*3+r]-e[s*3+s]-e[o*3+o]+1),t[r]=.5*i,i=.5/i,t[3]=(e[s*3+o]-e[o*3+s])*i,t[s]=(e[s*3+r]+e[r*3+s])*i,t[o]=(e[o*3+r]+e[r*3+o])*i}return t}const Cy=ay,Iy=Ad,Ey=fy,Ly=hy,Ry=cy,Ny=ly,Py=uy,By=(function(){const t=Ab(),e=xu(1,0,0),n=xu(0,1,0);return function(i,r,s){const o=vd(r,s);return o<-.999999?(Ss(t,e,r),Ub(t)<1e-6&&Ss(t,n,r),Rb(t,t),Id(i,t,Math.PI),i):o>.999999?(i[0]=0,i[1]=0,i[2]=0,i[3]=1,i):(Ss(t,r,s),i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=1+o,Py(i,i))}})();function Oy(t,e,n,i){if(e.length!==4||n.length!==4||[...Array.from(e),...Array.from(n),i].some(h=>!Number.isFinite(h)))throw new RangeError("Expected finite quaternions and step");if(e.length!==4||i<0)throw new RangeError("Expected quaternions and a nonnegative step");const r=Math.max(...Array.from(e,Math.abs)),s=Math.max(...Array.from(n,Math.abs));if(!r||!s)throw new RangeError("Zero quaternion");const o=Array.from(e,h=>h/r),a=Array.from(n,h=>h/s),c=Math.hypot(...o),l=Math.hypot(...a);for(let h=0;h<4;h++)o[h]/=c,a[h]/=l;const u=o.reduce((h,d,p)=>h+d*a[p],0),f=2*Math.acos(Math.min(1,Math.abs(u)));if(t.length<4)throw new RangeError("Result buffer is too short");return Ed(t,o,a,f===0?0:Math.min(1,i/f)),t}class Dy extends Bc{constructor(e=0,n=0,i=0,r=1){super(-0,-0,-0,-0),Array.isArray(e)&&arguments.length===1?this.copy(e):this.set(e,n,i,r)}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this.check()}set(e,n,i,r){return this[0]=e,this[1]=n,this[2]=i,this[3]=r,this.check()}fromObject(e){return this[0]=e.x,this[1]=e.y,this[2]=e.z,this[3]=e.w,this.check()}fromMatrix3(e){return Ay(this,e),this.check()}fromEuler(e){switch(this.identity(),e.order){case"xyz":return this.rotateX(e.x).rotateY(e.y).rotateZ(e.z);case"yxz":return this.rotateY(e.y).rotateX(e.x).rotateZ(e.z);case"zxy":return this.rotateZ(e.z).rotateX(e.x).rotateY(e.y);case"zyx":return this.rotateZ(e.z).rotateY(e.y).rotateX(e.x);case"yzx":return this.rotateY(e.y).rotateZ(e.z).rotateX(e.x);case"xzy":return this.rotateX(e.x).rotateZ(e.z).rotateY(e.y);default:throw new Error("Unknown Euler angle order")}}fromAxisRotation(e,n){return Id(this,e,n),this.check()}rotateTowards(e,n){return Oy(this,this,e,n)}identity(){return vy(this),this.check()}setAxisAngle(e,n){return this.fromAxisRotation(e,n)}get ELEMENTS(){return 4}get x(){return this[0]}set x(e){this[0]=it(e)}get y(){return this[1]}set y(e){this[1]=it(e)}get z(){return this[2]}set z(e){this[2]=it(e)}get w(){return this[3]}set w(e){this[3]=it(e)}len(){return Ry(this)}lengthSquared(){return Ny(this)}dot(e){return Ey(this,e)}rotationTo(e,n){return By(this,e,n),this.check()}add(e){return Cy(this,this,e),this.check()}calculateW(){return wy(this,this),this.check()}conjugate(){return Ty(this,this),this.check()}invert(){return My(this,this),this.check()}lerp(e,n,i){return i===void 0?this.lerp(this,e,n):(Ly(this,e,n,i),this.check())}multiplyRight(e){return Cu(this,this,e),this.check()}multiplyLeft(e){return Cu(this,e,this),this.check()}normalize(){const e=this.len(),n=e>0?1/e:0;return this[0]=this[0]*n,this[1]=this[1]*n,this[2]=this[2]*n,this[3]=this[3]*n,e===0&&(this[3]=1),this.check()}rotateX(e){return _y(this,this,e),this.check()}rotateY(e){return xy(this,this,e),this.check()}rotateZ(e){return Sy(this,this,e),this.check()}scale(e){return Iy(this,this,e),this.check()}slerp(e,n,i){let r,s,o;return arguments.length===2?(r=this,s=e,o=n):(r=e,s=n,o=i),Ed(this,r,s,o),this.check()}lengthSq(){return this.lengthSquared()}setFromAxisAngle(e,n){return this.setAxisAngle(e,n)}premultiply(e){return this.multiplyLeft(e)}multiply(e){return this.multiplyRight(e)}}function ws(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function ci(t,e){const n=Cd([],e,t);return Ad(n,n,1/n[3]),n}function Na(t,e,n){return t<e?e:t>n?n:t}function Fy(t){return Math.log(t)*Math.LOG2E}const Uy=Math.log2||Fy;function Tn(t,e){if(!t)throw new Error(e||"@math.gl/geospatial/web-mercator: assertion failed.")}const Vt=Math.PI,Ld=Vt/4,Xt=Vt/180,Pa=180/Vt,dr=512,Iu=4003e4,wn=85.051129,Rd=1.5;function Vy(t){return Math.pow(2,t)}function Lt(t){const[e,n]=t;Tn(Number.isFinite(e)),Tn(Number.isFinite(n)&&n>=-90&&n<=90,"invalid latitude");const i=e*Xt,r=n*Xt,s=dr*(i+Vt)/(2*Vt),o=dr*(Vt+Math.log(Math.tan(Ld+r*.5)))/(2*Vt);return[s,o]}function kn(t){const[e,n]=t,i=e/dr*(2*Vt)-Vt,r=2*(Math.atan(Math.exp(n/dr*(2*Vt)-Vt))-Ld);return[i*Pa,r*Pa]}function Nd(t){const{latitude:e,longitude:n,highPrecision:i=!1}=t;Tn(Number.isFinite(e)&&Number.isFinite(n));const r=dr,s=Math.cos(e*Xt),o=r/360,a=o/s,c=r/Iu/s,l={unitsPerMeter:[c,c,c],metersPerUnit:[1/c,1/c,1/c],unitsPerDegree:[o,a,c],degreesPerUnit:[1/o,1/a,1/c]};if(i){const u=Xt*Math.tan(e*Xt)/s,f=o*u/2,h=r/Iu*u,d=h/a*c;l.unitsPerDegree2=[0,f,h],l.unitsPerMeter2=[d,0,d]}return l}function ky(t,e){const[n,i,r]=t,[s,o,a]=e,{unitsPerMeter:c,unitsPerMeter2:l}=Nd({longitude:n,latitude:i,highPrecision:!0}),u=Lt(t);u[0]+=s*(c[0]+l[0]*o),u[1]+=o*(c[1]+l[1]*o);const f=kn(u),h=(r||0)+(a||0);return Number.isFinite(r)||Number.isFinite(a)?[f[0],f[1],h]:f}function $y(t){const{height:e,pitch:n,bearing:i,altitude:r,scale:s,center:o}=t,a=ws();Ls(a,a,[0,0,-r]),wd(a,a,-n*Xt),Md(a,a,i*Xt);const c=s/e;return Oc(a,a,[c,c,c]),o&&Ls(a,a,Lb([],o)),a}function Gy(t){const{width:e,height:n,altitude:i,pitch:r=0,offset:s,center:o,scale:a,nearZMultiplier:c=1,farZMultiplier:l=1}=t;let{fovy:u=Rs(Rd)}=t;i!==void 0&&(u=Rs(i));const f=u*Xt,h=r*Xt,d=Pd(u);let p=d;o&&(p+=o[2]*a/Math.cos(h)/n);const m=f*(.5+(s?s[1]:0)/n),g=Math.sin(m)*p/Math.sin(Na(Math.PI/2-h-m,.01,Math.PI-.01)),y=Math.sin(h)*g+p,v=p*10,b=Math.min(y*l,v);return{fov:f,aspect:e/n,focalDistance:d,near:c,far:b}}function zy(t){const{fov:e,aspect:n,near:i,far:r}=Gy(t);return Td([],e,n,i,r)}function Rs(t){return 2*Math.atan(.5/t)*Pa}function Pd(t){return .5/Math.tan(.5*t*Xt)}function Hy(t,e){const[n,i,r=0]=t;return Tn(Number.isFinite(n)&&Number.isFinite(i)&&Number.isFinite(r)),ci(e,[n,i,r,1])}function Eu(t,e,n=0){const[i,r,s]=t;if(Tn(Number.isFinite(i)&&Number.isFinite(r),"invalid pixel coordinate"),Number.isFinite(s))return ci(e,[i,r,s,1]);const o=ci(e,[i,r,0,1]),a=ci(e,[i,r,1,1]),c=o[2],l=a[2],u=c===l?0:((n||0)-c)/(l-c);return bd([],o,a,u)}function jy(t){const{width:e,height:n,bounds:i,minExtent:r=0,maxZoom:s=24,offset:o=[0,0]}=t,[[a,c],[l,u]]=i,f=Wy(t.padding),h=Lt([a,Na(u,-wn,wn)]),d=Lt([l,Na(c,-wn,wn)]),p=[Math.max(Math.abs(d[0]-h[0]),r),Math.max(Math.abs(d[1]-h[1]),r)],m=[e-f.left-f.right-Math.abs(o[0])*2,n-f.top-f.bottom-Math.abs(o[1])*2];Tn(m[0]>0&&m[1]>0);const g=m[0]/p[0],y=m[1]/p[1],v=Math.min(s,Uy(Math.abs(Math.min(g,y))));Tn(Number.isFinite(v));const b=2**v,x=(f.left-f.right)/2+o[0],_=(f.top-f.bottom)/2+o[1],w=kn([(d[0]+h[0])/2-x/b,(d[1]+h[1])/2+_/b]);return{longitude:w[0],latitude:w[1],zoom:v}}function Wy(t=0){return typeof t=="number"?{top:t,bottom:t,left:t,right:t}:(Tn(Number.isFinite(t.top)&&Number.isFinite(t.bottom)&&Number.isFinite(t.left)&&Number.isFinite(t.right)),t)}const Lu=Math.PI/180;function Ky(t,e=0){const{width:n,height:i,unproject:r}=t,s={targetZ:e},o=r([0,i],s),a=r([n,i],s);let c,l;const u=t.fovy?.5*t.fovy*Lu:Math.atan(.5/t.altitude),f=(90-t.pitch)*Lu;return u>f-.01?(c=Ru(t,0,e),l=Ru(t,n,e)):(c=r([0,0],s),l=r([n,0],s)),[o,a,l,c]}function Ru(t,e,n){const{pixelUnprojectionMatrix:i}=t,r=ci(i,[e,0,1,1]),s=ci(i,[e,t.height,1,1]),a=(n*t.distanceScales.unitsPerMeter[2]-r[2])/(s[2]-r[2]),c=bd([],r,s,a),l=kn(c);return l.push(n),l}let Ba=class Oa{constructor(e={width:1,height:1}){this.equals=y=>y instanceof Oa?y.width===this.width&&y.height===this.height&&Mu(y.projectionMatrix,this.projectionMatrix)&&Mu(y.viewMatrix,this.viewMatrix):!1,this.project=(y,v={})=>{const{topLeft:b=!0}=v,x=this.projectPosition(y),_=Hy(x,this.pixelProjectionMatrix),[w,I]=_,L=b?I:this.height-I;return y.length===2?[w,L]:[w,L,_[2]]},this.unproject=(y,v={})=>{const{topLeft:b=!0,targetZ:x=void 0}=v,[_,w,I]=y,L=b?w:this.height-w,R=x&&x*this.distanceScales.unitsPerMeter[2],P=Eu([_,L,I],this.pixelUnprojectionMatrix,R),[D,B,U]=this.unprojectPosition(P);return Number.isFinite(I)?[D,B,U]:Number.isFinite(x)?[D,B,x]:[D,B]},this.projectPosition=y=>{const[v,b]=Lt(y),x=(y[2]||0)*this.distanceScales.unitsPerMeter[2];return[v,b,x]},this.unprojectPosition=y=>{const[v,b]=kn(y),x=(y[2]||0)*this.distanceScales.metersPerUnit[2];return[v,b,x]};let{width:n,height:i,altitude:r=null,fovy:s=null}=e;const{latitude:o=0,longitude:a=0,zoom:c=0,pitch:l=0,bearing:u=0,position:f=null,nearZMultiplier:h=.02,farZMultiplier:d=1.01}=e;n=n||1,i=i||1,s===null&&r===null?(r=Rd,s=Rs(r)):s===null?s=Rs(r):r===null&&(r=Pd(s));const p=Vy(c);r=Math.max(.75,r);const m=Nd({longitude:a,latitude:o}),g=Lt([a,o]);g.push(0),f&&Ib(g,g,Fb([],f,m.unitsPerMeter)),this.projectionMatrix=zy({width:n,height:i,scale:p,center:g,pitch:l,fovy:s,nearZMultiplier:h,farZMultiplier:d}),this.viewMatrix=$y({height:i,scale:p,center:g,pitch:l,bearing:u,altitude:r}),this.width=n,this.height=i,this.scale=p,this.latitude=o,this.longitude=a,this.zoom=c,this.pitch=l,this.bearing=u,this.altitude=r,this.fovy=s,this.center=g,this.meterOffset=f||[0,0,0],this.distanceScales=m,this._initMatrices(),Object.freeze(this)}_initMatrices(){const{width:e,height:n,projectionMatrix:i,viewMatrix:r}=this,s=ws();ir(s,s,i),ir(s,s,r),this.viewProjectionMatrix=s;const o=ws();Oc(o,o,[e/2,-n/2,1]),Ls(o,o,[1,-1,0]),ir(o,o,s);const a=Sd(ws(),o);if(!a)throw new Error("Pixel project matrix not invertible");this.pixelProjectionMatrix=o,this.pixelUnprojectionMatrix=a}projectFlat(e){return Lt(e)}unprojectFlat(e){return kn(e)}getMapCenterByLngLatPosition({lngLat:e,pos:n}){const i=Eu(n,this.pixelUnprojectionMatrix),r=Lt(e),s=_u([],r,_b([],i)),o=_u([],this.center,s);return kn(o)}fitBounds(e,n={}){const{width:i,height:r}=this,{longitude:s,latitude:o,zoom:a}=jy(Object.assign({width:i,height:r,bounds:e},n));return new Oa({width:i,height:r,longitude:s,latitude:o,zoom:a})}getBounds(e){const n=this.getBoundingRegion(e),i=Math.min(...n.map(a=>a[0])),r=Math.max(...n.map(a=>a[0])),s=Math.min(...n.map(a=>a[1])),o=Math.max(...n.map(a=>a[1]));return[[i,s],[r,o]]}getBoundingRegion(e={}){return Ky(this,e.z||0)}};const Nu=512,Qr=85.05112878;class fn{constructor(e,n,i,r=1,s=!0,o){this.wrapLongitude=s,this.camera=e,this.width=n,this.height=i,this.dpr=r,this.viewport=new Ba({width:n,height:i,longitude:e.longitude,latitude:Math.max(-Qr,Math.min(Qr,e.latitude)),zoom:e.zoom+Math.log2(r),bearing:e.bearing,pitch:e.pitch,fovy:o})}get worldSize(){return Nu*2**this.camera.zoom*this.dpr}get centerPixels(){const[e,n]=this.viewport.center;return[e*2**this.camera.zoom*this.dpr,(Nu-n)*2**this.camera.zoom*this.dpr]}get bearing(){return this.camera.bearing}get zoom(){return this.camera.zoom}get pitch(){return this.camera.pitch}get viewProjectionMatrix(){return this.viewport.viewProjectionMatrix}terrainViewProjectionMatrix(){const{longitude:e,latitude:n,zoom:i,bearing:r,pitch:s,fovy:o}=this.viewport;return new Ba({width:this.width,height:this.height,longitude:e,latitude:n,zoom:i,bearing:r,pitch:s,fovy:o,farZMultiplier:10}).viewProjectionMatrix}get centerWorld(){return this.viewport.center}get unitsPerMeter(){return this.viewport.distanceScales.unitsPerMeter[2]}project(e,n=0){const i=this.wrapLongitude?e[0]-Math.round((e[0]-this.camera.longitude)/360)*360:e[0],[r,s]=this.viewport.project([i,Math.max(-Qr,Math.min(Qr,e[1])),n]);return[r,s]}unproject(e){const[n,i]=this.viewport.unproject(e,{targetZ:0});return[n,i]}}function Ms([t,e]){const n=t*Math.PI/180,i=e*Math.PI/180;return[Math.cos(i)*Math.cos(n),Math.cos(i)*Math.sin(n),Math.sin(i)]}function Da(t,e,n,i){const[r,s]=t.transformAsPoint(e);return[(r+1)*n/2,(1-s)*i/2]}function Fa(t,[e,n],i,r,s){return Array.from(t.transformAsPoint([2*e/r-1,1-2*n/s,i]))}class qy{constructor(e,n,i,r){this.width=n,this.height=i,this.dpr=r,this.projection="simple",this.unitsPerMeter=1,this.zoom=e.zoom,this.centerWorld=[e.longitude,e.latitude,0];const s=2**e.zoom*r;this.viewProjectionMatrix=new J().scale([2*s/n,2*s/i,-1/1e7]).rotateX(-e.pitch*Math.PI/180).rotateZ(e.bearing*Math.PI/180).translate([-e.longitude,-e.latitude,0]),this.inverse=this.viewProjectionMatrix.clone().invert()}project(e){return Da(this.viewProjectionMatrix,[...e,0],this.width,this.height)}unproject(e){const n=Fa(this.inverse,e,0,this.width,this.height),i=Fa(this.inverse,e,1,this.width,this.height),r=-n[2]/(i[2]-n[2]);return[n[0]+(i[0]-n[0])*r,n[1]+(i[1]-n[1])*r]}}class xi{constructor(e,n,i,r){this.width=n,this.height=i,this.dpr=r,this.projection="globe",this.unitsPerMeter=1/63710088e-1,this.zoom=e.zoom,this.radius=Math.min(n,i)*.45*2**e.zoom;const s=e.longitude*Math.PI/180,o=e.latitude*Math.PI/180,a=Math.cos(s),c=Math.sin(s),l=Math.cos(o),u=Math.sin(o),f=new J().rotateX(-e.pitch*Math.PI/180).rotateZ(e.bearing*Math.PI/180).multiplyRight([-c,-a*u,a*l,0,a,-c*u,c*l,0,0,l,u,0,0,0,-1,1]);this.normal=[f[2],f[6],f[10]],f[14]=0,this.viewProjectionMatrix=new J().translate([0,0,1]).scale([2*this.radius/n,2*this.radius/i,-1]).multiplyRight(f),this.inverse=this.viewProjectionMatrix.clone().invert(),this.centerWorld=Ms([e.longitude,e.latitude])}get centerPixel(){return Da(this.viewProjectionMatrix,[0,0,0],this.width,this.height)}project(e){return Da(this.viewProjectionMatrix,Ms(e),this.width,this.height)}projectDepth(e){const[n,i,r]=Ms(e);return 1-(n*this.normal[0]+i*this.normal[1]+r*this.normal[2])}unproject(e){const[n,i,r]=Fa(this.inverse,e,1,this.width,this.height),s=1-(n*n+i*i+r*r);if(s<-1e-12)return[NaN,NaN];const o=Math.sqrt(Math.max(0,s)),a=Math.atan2(i+o*this.normal[1],n+o*this.normal[0]),c=Math.asin(Math.max(-1,Math.min(1,r+o*this.normal[2])));return[a*180/Math.PI,c*180/Math.PI]}}const Vo=globalThis,Pu=globalThis.process||{},KL=globalThis.navigator||{};function Xy(t){if(typeof window<"u"&&window.process?.type==="renderer"||typeof process<"u"&&process.versions?.electron)return!0;const n=typeof navigator<"u"&&navigator.userAgent;return!!(n&&n.indexOf("Electron")>=0)}function io(){return!(typeof process=="object"&&String(process)==="[object process]"&&!process?.browser)||Xy()}const Bd="5.0.0";function Dc(t,e){if(!t)throw new Error("Assertion failed")}function Od(t){if(!t)return 0;let e;switch(typeof t){case"number":e=t;break;case"object":e=t.logLevel||t.priority||0;break;default:return 0}return Dc(Number.isFinite(e)&&e>=0),e}function Yy(t){const{logLevel:e,message:n}=t;t.logLevel=Od(e);const i=t.args?Array.from(t.args):[];for(;i.length&&i.shift()!==n;);switch(typeof e){case"string":case"function":n!==void 0&&i.unshift(n),t.message=e;break;case"object":Object.assign(t,e);break}typeof t.message=="function"&&(t.message=t.message());const r=typeof t.message;return Dc(r==="string"||r==="object"),Object.assign(t,{args:i},t.opts)}const si=()=>{};class Zy{constructor({level:e=0}={}){this.userData={},this._onceCache=new Set,this._level=e}set level(e){this.setLevel(e)}get level(){return this.getLevel()}setLevel(e){return this._level=e,this}getLevel(){return this._level}warn(e,...n){return this._log("warn",0,e,n,{once:!0})}error(e,...n){return this._log("error",0,e,n)}log(e,n,...i){return this._log("log",e,n,i)}info(e,n,...i){return this._log("info",e,n,i)}once(e,n,...i){return this._log("once",e,n,i,{once:!0})}_log(e,n,i,r,s={}){const o=Yy({logLevel:n,message:i,args:this._buildArgs(n,i,r),opts:s});return this._createLogFunction(e,o,s)}_buildArgs(e,n,i){return[e,n,...i]}_createLogFunction(e,n,i){if(!this._shouldLog(n.logLevel))return si;const r=this._getOnceTag(i.tag??n.tag??n.message);if((i.once||n.once)&&r!==void 0){if(this._onceCache.has(r))return si;this._onceCache.add(r)}return this._emit(e,n)}_shouldLog(e){return this.getLevel()>=Od(e)}_getOnceTag(e){if(e!==void 0)try{return typeof e=="string"?e:String(e)}catch{return}}}function Jy(t){try{const e=window[t],n="__storage_test__";return e.setItem(n,n),e.removeItem(n),e}catch{return null}}class Qy{constructor(e,n,i="sessionStorage"){this.storage=Jy(i),this.id=e,this.config=n,this._loadConfiguration()}getConfiguration(){return this.config}setConfiguration(e){if(Object.assign(this.config,e),this.storage){const n=JSON.stringify(this.config);this.storage.setItem(this.id,n)}}_loadConfiguration(){let e={};if(this.storage){const n=this.storage.getItem(this.id);e=n?JSON.parse(n):{}}return Object.assign(this.config,e),this}}function ev(t){let e;return t<10?e=`${t.toFixed(2)}ms`:t<100?e=`${t.toFixed(1)}ms`:t<1e3?e=`${t.toFixed(0)}ms`:e=`${(t/1e3).toFixed(2)}s`,e}function tv(t,e=8){const n=Math.max(e-t.length,0);return`${" ".repeat(n)}${t}`}var Ns;(function(t){t[t.BLACK=30]="BLACK",t[t.RED=31]="RED",t[t.GREEN=32]="GREEN",t[t.YELLOW=33]="YELLOW",t[t.BLUE=34]="BLUE",t[t.MAGENTA=35]="MAGENTA",t[t.CYAN=36]="CYAN",t[t.WHITE=37]="WHITE",t[t.BRIGHT_BLACK=90]="BRIGHT_BLACK",t[t.BRIGHT_RED=91]="BRIGHT_RED",t[t.BRIGHT_GREEN=92]="BRIGHT_GREEN",t[t.BRIGHT_YELLOW=93]="BRIGHT_YELLOW",t[t.BRIGHT_BLUE=94]="BRIGHT_BLUE",t[t.BRIGHT_MAGENTA=95]="BRIGHT_MAGENTA",t[t.BRIGHT_CYAN=96]="BRIGHT_CYAN",t[t.BRIGHT_WHITE=97]="BRIGHT_WHITE"})(Ns||(Ns={}));const nv=10;function Bu(t){return typeof t!="string"?t:(t=t.toUpperCase(),Ns[t]||Ns.WHITE)}function iv(t,e,n){return!io&&typeof t=="string"&&(e&&(t=`\x1B[${Bu(e)}m${t}\x1B[39m`),n&&(t=`\x1B[${Bu(n)+nv}m${t}\x1B[49m`)),t}function rv(t,e=["constructor"]){const n=Object.getPrototypeOf(t),i=Object.getOwnPropertyNames(n),r=t;for(const s of i){const o=r[s];typeof o=="function"&&(e.find(a=>s===a)||(r[s]=o.bind(t)))}}class Dd{getHighResolutionTimer(){let e;if(io()&&Vo.performance)e=Vo?.performance?.now?.();else if("hrtime"in Pu){const n=Pu?.hrtime?.();e=n[0]*1e3+n[1]/1e6}else e=Date.now();return e}getMemoryUsageMB(){const n=Vo?.performance?.memory?.usedJSHeapSize;return n==null?null:Math.trunc(n/1024/1024)}}const xn=new Dd;globalThis.Probe=Dd;globalThis.probe=xn;const Yn={debug:io()&&console.debug||console.log,log:console.log,info:console.info,warn:console.warn,error:console.error},ko={enabled:!0,level:0};class Fc extends Zy{constructor({id:e}={id:""}){super({level:0}),this.VERSION=Bd,this._startTs=xn.getHighResolutionTimer(),this._deltaTs=xn.getHighResolutionTimer(),this.userData={},this.LOG_THROTTLE_TIMEOUT=0,this.id=e,this.userData={},this._storage=new Qy(`__probe-${this.id}__`,{[this.id]:ko}),this.timeStamp(`${this.id} started`),rv(this),Object.seal(this)}isEnabled(){return this._getConfiguration().enabled}getLevel(){return this._getConfiguration().level}getTotal(){return Number((xn.getHighResolutionTimer()-this._startTs).toPrecision(10))}getDelta(){return Number((xn.getHighResolutionTimer()-this._deltaTs).toPrecision(10))}set priority(e){this.level=e}get priority(){return this.level}getPriority(){return this.level}enable(e=!0){return this._updateConfiguration({enabled:e}),this}setLevel(e){return this._updateConfiguration({level:e}),this}get(e){return this._getConfiguration()[e]}set(e,n){this._updateConfiguration({[e]:n})}settings(){console.table?console.table(this._storage.config):console.log(this._storage.config)}assert(e,n){if(!e)throw new Error(n||"Assertion failed")}warn(e,...n){return this._log("warn",0,e,n,{method:Yn.warn,once:!0})}error(e,...n){return this._log("error",0,e,n,{method:Yn.error})}deprecated(e,n){return this.warn(`\`${e}\` is deprecated and will be removed in a later version. Use \`${n}\` instead`)}removed(e,n){return this.error(`\`${e}\` has been removed. Use \`${n}\` instead`)}probe(e,n,...i){const r=xn.getMemoryUsageMB();if(r!==null){const s=`${r}MB `;typeof n=="function"?n=()=>`${s}${n()}`:typeof n=="string"&&(n=`${s}${n}`)}return this._log("log",e,n,i,{method:Yn.log,time:!0,once:!0})}log(e,n,...i){return this._log("log",e,n,i,{method:Yn.debug})}info(e,n,...i){return this._log("info",e,n,i,{method:console.info})}once(e,n,...i){return this._log("once",e,n,i,{method:Yn.debug||Yn.info,once:!0})}table(e,n,i){return n?this._log("table",e,n,i&&[i]||[],{method:console.table||si,tag:ov(n)}):si}time(e,n){return this._log("time",e,n,[],{method:console.time?console.time:console.info})}timeEnd(e,n){return this._log("time",e,n,[],{method:console.timeEnd?console.timeEnd:console.info})}timeStamp(e,n){return this._log("time",e,n,[],{method:console.timeStamp||si})}group(e,n,i={collapsed:!1}){const r=(i.collapsed?console.groupCollapsed:console.group)||console.info;return this._log("group",e,n,[],{method:r})}groupCollapsed(e,n,i={}){return this.group(e,n,Object.assign({},i,{collapsed:!0}))}groupEnd(e){return this._log("groupEnd",e,"",[],{method:console.groupEnd||si})}withGroup(e,n,i){this.group(e,n)();try{i()}finally{this.groupEnd(e)()}}trace(){console.trace&&console.trace()}_shouldLog(e){return this.isEnabled()&&super._shouldLog(e)}_emit(e,n){const i=n.method;Dc(i),n.total=this.getTotal(),n.delta=this.getDelta(),this._deltaTs=xn.getHighResolutionTimer();const r=sv(this.id,n.message,n);return i.bind(console,r,...n.args)}_getConfiguration(){return this._storage.config[this.id]||this._updateConfiguration(ko),this._storage.config[this.id]}_updateConfiguration(e){const n=this._storage.config[this.id]||{...ko};this._storage.setConfiguration({[this.id]:{...n,...e}})}}Fc.VERSION=Bd;function sv(t,e,n){if(typeof e=="string"){const i=n.time?tv(ev(n.total)):"";e=n.time?`${t}: ${i}  ${e}`:`${t}: ${e}`,e=iv(e,n.color,n.background)}return e}function ov(t){for(const e in t)for(const n in t[e])return n||"untitled";return"empty"}globalThis.probe||(globalThis.probe=xn);new Fc({id:"@probe.gl/log"});const O=new Fc({id:"luma.gl"}),Fd={id:null,powerPreference:"default",failIfMajorPerformanceCaveat:!1,featureLevel:void 0,optionalFeatures:[],requiredFeatures:[],xrCompatible:!1,requiredLimits:void 0,createCanvasContext:void 0,webgl:{},onError:(t,e)=>{},onResize:(t,e)=>{const[n,i]=t.getDevicePixelSize();O.log(1,`${t} resized => ${n}x${i}px`)()},onPositionChange:(t,e)=>{const[n,i]=t.getPosition();O.log(1,`${t} repositioned => ${n},${i}`)()},onVisibilityChange:t=>O.log(1,`${t} Visibility changed ${t.isVisible}`)(),onDevicePixelRatioChange:(t,e)=>O.log(1,`${t} DPR changed ${e.oldRatio} => ${t.devicePixelRatio}`)(),debug:cv(),debugShaders:O.get("debug-shaders")||void 0,debugFramebuffers:!!O.get("debug-framebuffers"),debugFactories:!!O.get("debug-factories"),debugWebGL:!!O.get("debug-webgl"),debugSpectorJS:void 0,debugSpectorJSUrl:void 0,ownsHandle:void 0,_reuseDevices:!1,_cacheShaders:!0,_destroyShaders:!1,_cachePipelines:!0,_sharePipelines:!0,_destroyPipelines:!1,_initializeFeatures:!0,_disabledFeatures:{"compilation-status-async-webgl":!0},_handle:void 0};function av(t,e,n){return n&&new URLSearchParams(n).has("debug")?!0:t!=null?!!t:e!==void 0?e!=="production":!1}function cv(){return av(O.get("debug"),uv(),lv())}function lv(){return typeof location>"u"?void 0:location.search}function uv(){const t=globalThis.process;if(t?.env)return t.env.NODE_ENV}const fv="LUMA_WEBGPU_ADAPTER_UNAVAILABLE",hv="LUMA_WEBGPU_STARTUP_LOSS";class dv{get pageLoaded(){return gv()}}const pv=io()&&typeof document<"u",mv=()=>pv&&document.readyState==="complete";let es=null;function gv(){return es||(mv()||typeof window>"u"?es=Promise.resolve():es=new Promise(t=>window.addEventListener("load",()=>t()))),es}function Ou(){let t;if(typeof window<"u"&&window.performance)t=window.performance.now();else if(typeof process<"u"&&process.hrtime){const e=process.hrtime();t=e[0]*1e3+e[1]/1e6}else t=Date.now();return t}class Du{constructor(e,n){this.sampleSize=1,this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this.name=e,this.type=n,this.reset()}reset(){return this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this}setSampleSize(e){return this.sampleSize=e,this}incrementCount(){return this.addCount(1),this}decrementCount(){return this.subtractCount(1),this}addCount(e){return this._count+=e,this._samples++,this._checkSampling(),this}subtractCount(e){return this._count-=e,this._samples++,this._checkSampling(),this}addTime(e){return this._time+=e,this.lastTiming=e,this._samples++,this._checkSampling(),this}timeStart(){return this._startTime=Ou(),this._timerPending=!0,this}timeEnd(){return this._timerPending?(this.addTime(Ou()-this._startTime),this._timerPending=!1,this._checkSampling(),this):this}getSampleAverageCount(){return this.sampleSize>0?this.lastSampleCount/this.sampleSize:0}getSampleAverageTime(){return this.sampleSize>0?this.lastSampleTime/this.sampleSize:0}getSampleHz(){return this.lastSampleTime>0?this.sampleSize/(this.lastSampleTime/1e3):0}getAverageCount(){return this.samples>0?this.count/this.samples:0}getAverageTime(){return this.samples>0?this.time/this.samples:0}getHz(){return this.time>0?this.samples/(this.time/1e3):0}_checkSampling(){this._samples===this.sampleSize&&(this.lastSampleTime=this._time,this.lastSampleCount=this._count,this.count+=this._count,this.time+=this._time,this.samples+=this._samples,this._time=0,this._count=0,this._samples=0)}}class bv{constructor(e){this.stats={},this.id=e.id,this.stats={},this._initializeStats(e.stats),Object.seal(this)}get(e,n="count"){return this._getOrCreate({name:e,type:n})}get size(){return Object.keys(this.stats).length}reset(){for(const e of Object.values(this.stats))e.reset();return this}forEach(e){for(const n of Object.values(this.stats))e(n)}getTable(){const e={};return this.forEach(n=>{e[n.name]={time:n.time||0,count:n.count||0,average:n.getAverageTime()||0,hz:n.getHz()||0}}),e}_initializeStats(e=[]){e.forEach(n=>this._getOrCreate(n))}_getOrCreate(e){const{name:n,type:i}=e;let r=this.stats[n];return r||(e instanceof Du?r=e:r=new Du(n,i),this.stats[n]=r),r}}const yv="GPU Time and Memory",vv=["Adapter","GPU","GPU Type","GPU Backend","Frame Rate","CPU Time","GPU Time","GPU Memory","Buffer Memory","Texture Memory","External Buffer Memory","External Texture Memory","Swap Chain Texture"],Fu=new WeakMap,Uu=new WeakMap;class _v{stats=new Map;getStats(e){return this.get(e)}get(e){this.stats.has(e)||this.stats.set(e,new bv({id:e}));const n=this.stats.get(e);return e===yv&&xv(n,vv),n}}const Ud=new _v;function xv(t,e){const n=t.stats;let i=!1;for(const c of e)n[c]||(t.get(c),i=!0);const r=Object.keys(n).length,s=Fu.get(t);if(!i&&s?.orderedStatNames===e&&s.statCount===r)return;const o={};let a=Uu.get(e);a||(a=new Set(e),Uu.set(e,a));for(const c of e)n[c]&&(o[c]=n[c]);for(const[c,l]of Object.entries(n))a.has(c)||(o[c]=l);for(const c of Object.keys(n))delete n[c];Object.assign(n,o),Fu.set(t,{orderedStatNames:e,statCount:r})}const Sv="set luma.log.level=1 (or higher) to trace rendering",Vu="No matching device found. Ensure `@luma.gl/core/webgl` and/or `@luma.gl/core/webgpu` modules are imported.";class Ps{static defaultProps={...Fd,type:"best-available",adapters:void 0,waitForPageLoad:!0};stats=Ud;log=O;VERSION="10.0.4";spector;preregisteredAdapters=new Map;constructor(){if(globalThis.luma){if(globalThis.luma.VERSION!==this.VERSION)throw O.error(`Found luma.gl ${globalThis.luma.VERSION} while initialzing ${this.VERSION}`)(),O.error("'yarn why @luma.gl/core' can help identify the source of the conflict")(),new Error("luma.gl - multiple versions detected: see console log");O.error("This version of luma.gl has already been initialized")()}O.log(1,`${this.VERSION} - ${Sv}`)(),globalThis.luma=this}async createDevice(e={}){const n={...Ps.defaultProps,...e};try{const i=this.selectAdapter(n.type,n.adapters);if(!i)throw new Error(Vu);return n.waitForPageLoad&&await i.pageLoaded,await i.create(n).catch(r=>{if(n.type==="best-available"&&i.type==="webgpu"&&(r?.code===fv||r?.code===hv&&!Object.keys(n.requiredLimits??{}).length)){const s=this.selectAdapter("webgl",n.adapters);if(s?.isSupported())return s.create(n)}throw r})}catch(i){throw n.debug&&wv(i),i}}async attachDevice(e,n){const i=this._getTypeFromHandle(e,n.adapters),r=i&&this.selectAdapter(i,n.adapters);if(!r)throw new Error(Vu);return await r?.attach?.(e,n)}registerAdapters(e){for(const n of e)this.preregisteredAdapters.set(n.type,n)}getSupportedAdapters(e=[]){const n=this._getAdapterMap(e);return Array.from(n).map(([,i])=>i).filter(i=>i.isSupported?.()).map(i=>i.type)}getBestAvailableAdapterType(e=[]){const n=["webgpu","webgl","null"],i=this._getAdapterMap(e);for(const r of n)if(i.get(r)?.isSupported?.())return r;return null}selectAdapter(e,n=[]){let i=e;e==="best-available"&&(i=this.getBestAvailableAdapterType(n));const r=this._getAdapterMap(n);return i&&r.get(i)||null}enforceWebGL2(e=!0,n=[]){const r=this._getAdapterMap(n).get("webgl");r||O.warn("enforceWebGL2: webgl adapter not found")(),r?.enforceWebGL2?.(e)}setDefaultDeviceProps(e){Object.assign(Ps.defaultProps,e)}_getAdapterMap(e=[]){const n=new Map(this.preregisteredAdapters);for(const i of e)n.set(i.type,i);return n}_getTypeFromHandle(e,n=[]){return e instanceof WebGL2RenderingContext?"webgl":typeof GPUDevice<"u"&&e instanceof GPUDevice||e?.queue?"webgpu":e===null?"null":(e instanceof WebGLRenderingContext?O.warn("WebGL1 is not supported",e)():O.warn("Unknown handle type",e)(),null)}}function wv(t){typeof alert>"u"||alert(t instanceof Error?t.message:String(t))}const Mv=new Ps,Vd=Symbol.dispose??Symbol(),Tv=Symbol.asyncDispose??Symbol(),$o={};function ro(t="id"){$o[t]=$o[t]||1;const e=$o[t]++;return`${t}-${e}`}function G(t,e){if(!t){const n=new Error(e??"luma.gl assertion failed.");throw Error.captureStackTrace?.(n,G),n}}function qL(t,e){return G(t,e),t}class ft{_owner;_ownedResources=new Set;_state="live";constructor(e={}){e.owner!==void 0&&this.transferOwnershipTo(e.owner)}get owner(){return this._owner}_initializeOwner(e){if(e!==void 0)try{this.transferOwnershipTo(e)}catch(n){throw this.destroy(),n}return this}get ownedResources(){return Array.from(this._ownedResources)}get destroyed(){return this._state==="destroyed"}adopt(e){return G(!e.destroyed),e.owner===void 0&&e.transferOwnershipTo(this),e}takeOwnershipOf(e){return e.transferOwnershipTo(this),e}releaseOwnershipOf(e){return G(e.owner===this),e.transferOwnershipTo(null),e}destroyResourceIfOwned(e){e.owner===this&&e.destroy()}transferOwnershipTo(e){G(this._state==="live"),G(!this._owner||this._owner.canChangeOwnership()),G(!e||e.canChangeOwnership());for(let n=e;n;n=n._owner)G(n!==this);return e!==this._owner&&(this._owner?._ownedResources.delete(this),this._owner=e,e?._ownedResources.add(this)),this}[Vd](){this.destroy()}destroy(){if(this._state!=="live")return;this._state="destroying",this._owner?._ownedResources.delete(this),this._owner=null;const e=[];try{try{this.onBeforeDestroy()}catch(n){e.push(n)}this.destroyChildren(e);try{this.onDestroy()}catch(n){e.push(n)}}finally{this._state="destroyed"}if(e.length)throw new AggregateError(e,"Resource cleanup failed")}onBeforeDestroy(){}onDestroy(){}canChangeOwnership(){return this._state==="live"}destroyChildren(e){try{for(const n of this._ownedResources)try{n.destroy()}catch(i){e.push(i)}}finally{this._ownedResources.clear()}}}const Av="cpu-hotspot-profiler",ku="GPU Resource Counts",$u="Resource Counts",Gu="GPU Time and Memory",Cv=["Resources","Buffers","Textures","Samplers","TextureViews","Framebuffers","QuerySets","Shaders","RenderPipelines","ComputePipelines","PipelineLayouts","VertexArrays","RenderPasss","RenderBundleEncoders","RenderBundles","ComputePasss","CommandEncoders","CommandBuffers"],Iv=["Resources","Buffers","Textures","Samplers","TextureViews","Framebuffers","QuerySets","Shaders","RenderPipelines","SharedRenderPipelines","ComputePipelines","PipelineLayouts","VertexArrays","RenderPasss","RenderBundleEncoders","RenderBundles","ComputePasss","CommandEncoders","CommandBuffers"],Ev=Cv.flatMap(t=>[`${t} Created`,`${t} Active`]),Lv=Iv.flatMap(t=>[`${t} Created`,`${t} Active`]),zu=new WeakMap,Hu=new WeakMap;class st extends ft{static defaultProps={id:"undefined",handle:void 0,_isHandleBorrowed:!1,userData:void 0};toString(){return`${this[Symbol.toStringTag]||this.constructor.name}:"${this.id}"`}toJSON(){return this.toString()}id;props;userData={};_device;allocatedBytes=0;allocatedBytesName=null;get ownsHandle(){return(this.props.handle===void 0||this.props.handle===null)&&!this.isHandleBorrowed}get isHandleBorrowed(){return!!this.props._isHandleBorrowed}constructor(e,n,i){if(super(),!e)throw new Error("no device");this._device=e,this.props=Rv(n,i);const r=this.props.id!=="undefined"?this.props.id:ro(this[Symbol.toStringTag]);this.props.id=r,this.id=r,this.userData=this.props.userData||{},this.addStats()}getProps(){return this.props}destroyHandle(){}onDestroy(){try{this.destroyHandle()}finally{this.trackDeallocatedMemory(),this.removeStats()}}removeStats(){const e=er(this._device),n=e?vn():0,i=[this._device.statsManager.getStats(ku),this._device.statsManager.getStats($u)],r=Wu(this._device);for(const o of i)ju(o,r);const s=this.getStatsName();for(const o of i)o.get("Resources Active").decrementCount(),o.get(`${s}s Active`).decrementCount();e&&(e.statsBookkeepingCalls=(e.statsBookkeepingCalls||0)+1,e.statsBookkeepingTimeMs=(e.statsBookkeepingTimeMs||0)+(vn()-n))}trackAllocatedMemory(e,n=this.getStatsName()){const i=er(this._device),r=i?vn():0,s=this._device.statsManager.getStats(Gu);this.allocatedBytes>0&&this.allocatedBytesName&&(s.get("GPU Memory").subtractCount(this.allocatedBytes),s.get(`${this.allocatedBytesName} Memory`).subtractCount(this.allocatedBytes)),s.get("GPU Memory").addCount(e),s.get(`${n} Memory`).addCount(e),i&&(i.statsBookkeepingCalls=(i.statsBookkeepingCalls||0)+1,i.statsBookkeepingTimeMs=(i.statsBookkeepingTimeMs||0)+(vn()-r)),this.allocatedBytes=e,this.allocatedBytesName=n}trackReferencedMemory(e,n=this.getStatsName()){this.trackAllocatedMemory(e,`External ${n}`)}trackDeallocatedMemory(e=this.getStatsName()){if(this.allocatedBytes===0){this.allocatedBytesName=null;return}const n=er(this._device),i=n?vn():0,r=this._device.statsManager.getStats(Gu);r.get("GPU Memory").subtractCount(this.allocatedBytes),r.get(`${this.allocatedBytesName||e} Memory`).subtractCount(this.allocatedBytes),n&&(n.statsBookkeepingCalls=(n.statsBookkeepingCalls||0)+1,n.statsBookkeepingTimeMs=(n.statsBookkeepingTimeMs||0)+(vn()-i)),this.allocatedBytes=0,this.allocatedBytesName=null}trackDeallocatedReferencedMemory(e=this.getStatsName()){this.trackDeallocatedMemory(`Referenced ${e}`)}addStats(){const e=this.getStatsName(),n=er(this._device),i=n?vn():0,r=[this._device.statsManager.getStats(ku),this._device.statsManager.getStats($u)],s=Wu(this._device);for(const o of r)ju(o,s);for(const o of r)o.get("Resources Created").incrementCount(),o.get("Resources Active").incrementCount(),o.get(`${e}s Created`).incrementCount(),o.get(`${e}s Active`).incrementCount();n&&(n.statsBookkeepingCalls=(n.statsBookkeepingCalls||0)+1,n.statsBookkeepingTimeMs=(n.statsBookkeepingTimeMs||0)+(vn()-i)),Nv(this._device,e)}getStatsName(){return Pv(this)}}function Rv(t,e){const n={...e};for(const i in t)t[i]!==void 0&&(n[i]=t[i]);return n}function ju(t,e){const n=t.stats;let i=!1;for(const c of e)n[c]||(t.get(c),i=!0);const r=Object.keys(n).length,s=zu.get(t);if(!i&&s?.orderedStatNames===e&&s.statCount===r)return;const o={};let a=Hu.get(e);a||(a=new Set(e),Hu.set(e,a));for(const c of e)n[c]&&(o[c]=n[c]);for(const[c,l]of Object.entries(n))a.has(c)||(o[c]=l);for(const c of Object.keys(n))delete n[c];Object.assign(n,o),zu.set(t,{orderedStatNames:e,statCount:r})}function Wu(t){return t.type==="webgl"?Lv:Ev}function er(t){const e=t.userData[Av];return e?.enabled?e:null}function vn(){return globalThis.performance?.now?.()??Date.now()}function Nv(t,e){const n=er(t);if(!(!n||!n.activeDefaultFramebufferAcquireDepth))switch(n.transientCanvasResourceCreates=(n.transientCanvasResourceCreates||0)+1,e){case"Texture":n.transientCanvasTextureCreates=(n.transientCanvasTextureCreates||0)+1;break;case"TextureView":n.transientCanvasTextureViewCreates=(n.transientCanvasTextureViewCreates||0)+1;break;case"Sampler":n.transientCanvasSamplerCreates=(n.transientCanvasSamplerCreates||0)+1;break;case"Framebuffer":n.transientCanvasFramebufferCreates=(n.transientCanvasFramebufferCreates||0)+1;break}}function Pv(t){let e=Object.getPrototypeOf(t);for(;e;){const n=Object.getPrototypeOf(e);if(!n||n===st.prototype)return Bv(e)||t[Symbol.toStringTag]||t.constructor.name;e=n}return t[Symbol.toStringTag]||t.constructor.name}function Bv(t){const e=Object.getOwnPropertyDescriptor(t,Symbol.toStringTag);return typeof e?.get=="function"?e.get.call(t):typeof e?.value=="string"?e.value:null}class j extends st{static INDEX=16;static VERTEX=32;static UNIFORM=64;static STORAGE=128;static INDIRECT=256;static QUERY_RESOLVE=512;static MAP_READ=1;static MAP_WRITE=2;static COPY_SRC=4;static COPY_DST=8;get[Symbol.toStringTag](){return"Buffer"}usage;indexType;updateTimestamp;constructor(e,n){const i={...n};(n.usage||0)&j.INDEX&&!n.indexType&&(n.data instanceof Uint32Array?i.indexType="uint32":n.data instanceof Uint16Array?i.indexType="uint16":n.data instanceof Uint8Array&&(i.indexType="uint8")),delete i.data,super(e,i,j.defaultProps),this.usage=i.usage||0,this.indexType=i.indexType,this.updateTimestamp=e.incrementTimestamp()}delete(){return this.destroy(),this}clone(e){return this.device.createBuffer({...this.props,...e})}static DEBUG_DATA_MAX_LENGTH=32;debugData=new ArrayBuffer(0);_setDebugData(e,n,i){if(!this.device.props.debug)return;let r=null,s;ArrayBuffer.isView(e)?(r=e,s=e.buffer):s=e;const o=Math.min(e?e.byteLength:i,j.DEBUG_DATA_MAX_LENGTH);if(s===null)this.debugData=new ArrayBuffer(o);else{const a=Math.min(r?.byteOffset||0,s.byteLength),c=Math.max(0,s.byteLength-a),l=Math.min(o,c);this.debugData=new Uint8Array(s,a,l).slice().buffer}}static defaultProps={...st.defaultProps,handle:void 0,usage:0,byteLength:0,byteOffset:0,data:null,indexType:"uint16",onMapped:void 0}}const Ua=globalThis.Float16Array;function kd(){return Ua??Uint16Array}function Ov(t){return!!(Ua&&t===Ua)}function $d(t){const e=Uc(t),n=zd[e];if(!n)throw new Error(`Unsupported variable shader type: ${t}`);return n}const Ku=new Map;function Dv(t){const e=Gd(t),n=Ku.get(e);if(n)return n;const i=kv[e];if(!i)throw new Error(`Unsupported attribute shader type: ${t}`);const[r,s]=i,o=r==="i32"||r==="u32",a=r!=="u32",c=Vv[r]*s,l=Object.freeze({primitiveType:r,components:s,byteLength:c,integer:o,signed:a});return Ku.set(e,l),l}class Fv{getVariableShaderTypeInfo(e){return $d(e)}getAttributeShaderTypeInfo(e){return Dv(e)}makeShaderAttributeType(e,n){return Uv(e,n)}resolveAttributeShaderTypeAlias(e){return Gd(e)}resolveVariableShaderTypeAlias(e){return Uc(e)}}function Uv(t,e){return e===1?t:`vec${e}<${t}>`}function Gd(t){return $v[t]||t}function Uc(t){return Gv[t]||t}const Si=new Fv,Vv={f32:4,f16:2,i32:4,u32:4},kv={f32:["f32",1],"vec2<f32>":["f32",2],"vec3<f32>":["f32",3],"vec4<f32>":["f32",4],f16:["f16",1],"vec2<f16>":["f16",2],"vec3<f16>":["f16",3],"vec4<f16>":["f16",4],i32:["i32",1],"vec2<i32>":["i32",2],"vec3<i32>":["i32",3],"vec4<i32>":["i32",4],u32:["u32",1],"vec2<u32>":["u32",2],"vec3<u32>":["u32",3],"vec4<u32>":["u32",4]},zd={f32:{type:"f32",components:1},f16:{type:"f16",components:1},i32:{type:"i32",components:1},u32:{type:"u32",components:1},"vec2<f32>":{type:"f32",components:2},"vec3<f32>":{type:"f32",components:3},"vec4<f32>":{type:"f32",components:4},"vec2<f16>":{type:"f16",components:2},"vec3<f16>":{type:"f16",components:3},"vec4<f16>":{type:"f16",components:4},"vec2<i32>":{type:"i32",components:2},"vec3<i32>":{type:"i32",components:3},"vec4<i32>":{type:"i32",components:4},"vec2<u32>":{type:"u32",components:2},"vec3<u32>":{type:"u32",components:3},"vec4<u32>":{type:"u32",components:4},"mat2x2<f32>":{type:"f32",components:4},"mat2x3<f32>":{type:"f32",components:6},"mat2x4<f32>":{type:"f32",components:8},"mat3x2<f32>":{type:"f32",components:6},"mat3x3<f32>":{type:"f32",components:9},"mat3x4<f32>":{type:"f32",components:12},"mat4x2<f32>":{type:"f32",components:8},"mat4x3<f32>":{type:"f32",components:12},"mat4x4<f32>":{type:"f32",components:16},"mat2x2<f16>":{type:"f16",components:4},"mat2x3<f16>":{type:"f16",components:6},"mat2x4<f16>":{type:"f16",components:8},"mat3x2<f16>":{type:"f16",components:6},"mat3x3<f16>":{type:"f16",components:9},"mat3x4<f16>":{type:"f16",components:12},"mat4x2<f16>":{type:"f16",components:8},"mat4x3<f16>":{type:"f16",components:12},"mat4x4<f16>":{type:"f16",components:16},"mat2x2<i32>":{type:"i32",components:4},"mat2x3<i32>":{type:"i32",components:6},"mat2x4<i32>":{type:"i32",components:8},"mat3x2<i32>":{type:"i32",components:6},"mat3x3<i32>":{type:"i32",components:9},"mat3x4<i32>":{type:"i32",components:12},"mat4x2<i32>":{type:"i32",components:8},"mat4x3<i32>":{type:"i32",components:12},"mat4x4<i32>":{type:"i32",components:16},"mat2x2<u32>":{type:"u32",components:4},"mat2x3<u32>":{type:"u32",components:6},"mat2x4<u32>":{type:"u32",components:8},"mat3x2<u32>":{type:"u32",components:6},"mat3x3<u32>":{type:"u32",components:9},"mat3x4<u32>":{type:"u32",components:12},"mat4x2<u32>":{type:"u32",components:8},"mat4x3<u32>":{type:"u32",components:12},"mat4x4<u32>":{type:"u32",components:16}};for(const t of Object.values(zd))Object.freeze(t);const $v={vec2i:"vec2<i32>",vec3i:"vec3<i32>",vec4i:"vec4<i32>",vec2u:"vec2<u32>",vec3u:"vec3<u32>",vec4u:"vec4<u32>",vec2f:"vec2<f32>",vec3f:"vec3<f32>",vec4f:"vec4<f32>",vec2h:"vec2<f16>",vec3h:"vec3<f16>",vec4h:"vec4<f16>"},Gv={vec2i:"vec2<i32>",vec3i:"vec3<i32>",vec4i:"vec4<i32>",vec2u:"vec2<u32>",vec3u:"vec3<u32>",vec4u:"vec4<u32>",vec2f:"vec2<f32>",vec3f:"vec3<f32>",vec4f:"vec4<f32>",vec2h:"vec2<f16>",vec3h:"vec3<f16>",vec4h:"vec4<f16>",mat2x2f:"mat2x2<f32>",mat2x3f:"mat2x3<f32>",mat2x4f:"mat2x4<f32>",mat3x2f:"mat3x2<f32>",mat3x3f:"mat3x3<f32>",mat3x4f:"mat3x4<f32>",mat4x2f:"mat4x2<f32>",mat4x3f:"mat4x3<f32>",mat4x4f:"mat4x4<f32>",mat2x2i:"mat2x2<i32>",mat2x3i:"mat2x3<i32>",mat2x4i:"mat2x4<i32>",mat3x2i:"mat3x2<i32>",mat3x3i:"mat3x3<i32>",mat3x4i:"mat3x4<i32>",mat4x2i:"mat4x2<i32>",mat4x3i:"mat4x3<i32>",mat4x4i:"mat4x4<i32>",mat2x2u:"mat2x2<u32>",mat2x3u:"mat2x3<u32>",mat2x4u:"mat2x4<u32>",mat3x2u:"mat3x2<u32>",mat3x3u:"mat3x3<u32>",mat3x4u:"mat3x4<u32>",mat4x2u:"mat4x2<u32>",mat4x3u:"mat4x3<u32>",mat4x4u:"mat4x4<u32>",mat2x2h:"mat2x2<f16>",mat2x3h:"mat2x3<f16>",mat2x4h:"mat2x4<f16>",mat3x2h:"mat3x2<f16>",mat3x3h:"mat3x3<f16>",mat3x4h:"mat3x4<f16>",mat4x2h:"mat4x2<f16>",mat4x3h:"mat4x3<f16>",mat4x4h:"mat4x4<f16>"};function qt(t,e){switch(e){case 1:return t;case 2:return t+t%2;default:return t+(4-t%4)%4}}function zv(t,e={}){const n={...t},i=e.layout??"std140",r={};let s=0;for(const[o,a]of Object.entries(n))s=Va(r,o,a,s,i);return s=qt(s,An(n,i)),{layout:i,byteLength:s*4,uniformTypes:n,fields:r}}function so(t,e){const n=Uc(t),i=$d(n),r=/^mat(\d)x(\d)<.+>$/.exec(n);if(r){const o=Number(r[1]),a=Number(r[2]),c=qu(a,n,i.type),l=jv(c.size,c.alignment,e);return{alignment:c.alignment,size:o*l,components:o*a,columns:o,rows:a,columnStride:l,shaderType:n,type:i.type}}const s=/^vec(\d)<.+>$/.exec(n);return s?qu(Number(s[1]),n,i.type):{alignment:1,size:1,components:1,columns:1,rows:1,columnStride:1,shaderType:n,type:i.type}}function Hd(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function Va(t,e,n,i,r){if(typeof n=="string"){const s=so(n,r),o=qt(i,s.alignment);return t[e]={offset:o,...s},o+s.size}if(Array.isArray(n)){if(Array.isArray(n[0]))throw new Error(`Nested arrays are not supported for ${e}`);const s=n[0],o=n[1],a=Wd(s,r),c=qt(i,An(n,r));for(let l=0;l<o;l++)Va(t,`${e}[${l}]`,s,c+l*a,r);return c+a*o}if(Hd(n)){const s=An(n,r);let o=qt(i,s);for(const[a,c]of Object.entries(n))o=Va(t,`${e}.${a}`,c,o,r);return qt(o,s)}throw new Error(`Unsupported CompositeShaderType for ${e}`)}function jd(t,e){if(typeof t=="string")return so(t,e).size;if(Array.isArray(t)){const i=t[0],r=t[1];if(Array.isArray(i))throw new Error("Nested arrays are not supported");return Wd(i,e)*r}let n=0;for(const i of Object.values(t)){const r=i;n=qt(n,An(r,e)),n+=jd(r,e)}return qt(n,An(t,e))}function An(t,e){if(typeof t=="string")return so(t,e).alignment;if(Array.isArray(t)){const i=t[0],r=An(i,e);return Kd(e)?Math.max(r,4):r}let n=1;for(const i of Object.values(t)){const r=An(i,e);n=Math.max(n,r)}return Wv(e)?Math.max(n,4):n}function qu(t,e,n,i){return{alignment:t===2?2:4,size:t===3?3:t,components:t,columns:1,rows:t,columnStride:t===3?3:t,shaderType:e,type:n}}function Wd(t,e){const n=jd(t,e),i=An(t,e);return Hv(n,i,e)}function Hv(t,e,n){return qt(t,Kd(n)?4:e)}function jv(t,e,n){return n==="std140"?4:qt(t,e)}function Kd(t){return t==="std140"||t==="wgsl-uniform"}function Wv(t){return t==="std140"||t==="wgsl-uniform"}const Xu=new Map;function Kv(t){const e=Xu.get(t);if(e)return e;const n=Object.freeze(qv(t));return Object.hasOwn(oo,t)&&Xu.set(t,n),n}function qv(t){const e=t.includes("norm"),n=!e&&!t.startsWith("float"),i=t.startsWith("s"),r=oo[t],[s,o,a]=r||["uint8 ","i32",1];return{signedType:s,primitiveType:o,byteLength:a,normalized:e,integer:n,signed:i}}function Xv(t){const e=t;switch(e){case"uint8":return"unorm8";case"sint8":return"snorm8";case"uint16":return"unorm16";case"sint16":return"snorm16";default:return e}}function Yv(t){const e=ArrayBuffer.isView(t)?t.constructor:t;if(Ov(e))return"float16";if(e===Uint8ClampedArray)return"uint8";const n=Object.values(oo).find(i=>e===i[4]);if(!n)throw new Error(e.name);return n[0]}function Zv(t){return Yv(t)}function Jv(t){if(t==="float16")return kd();const e=oo[t];if(!e)throw new Error(t);const[,,,,n]=e;return n}function Qv(t){return Jv(t)}const oo={uint8:["uint8","u32",1,!1,Uint8Array],sint8:["sint8","i32",1,!1,Int8Array],unorm8:["uint8","f32",1,!0,Uint8Array],snorm8:["sint8","f32",1,!0,Int8Array],uint16:["uint16","u32",2,!1,Uint16Array],sint16:["sint16","i32",2,!1,Int16Array],unorm16:["uint16","u32",2,!0,Uint16Array],snorm16:["sint16","i32",2,!0,Int16Array],float16:["float16","f16",2,!1,Uint16Array],float32:["float32","f32",4,!1,Float32Array],uint32:["uint32","u32",4,!1,Uint32Array],sint32:["sint32","i32",4,!1,Int32Array]};class e_{getDataTypeInfo(e){return Kv(e)}getNormalizedDataType(e){return Xv(e)}alignTo(e,n){return qt(e,n)}getDataType(e){return Zv(e)}getTypedArrayConstructor(e){return Qv(e)}}const gi=new e_,Yu=new Map;class t_{getVertexFormatInfo(e){let n=Yu.get(e);return n||(n=Object.freeze(this._decodeVertexFormatInfo(e)),Yu.set(e,n)),n}_decodeVertexFormatInfo(e){const n=e==="snorm10-10-10-2";if(n||e==="unorm10-10-10-2")return{type:n?"snorm8":"unorm8",components:4,byteLength:4,integer:!1,signed:n,normalized:!0};let i=e==="unorm8x4-bgra"?"unorm8x4":e,r;i.endsWith("-webgl")&&(i=i.slice(0,-6),r=!0);const s=i.split("x");if(s.length>2)throw new Error(`Unsupported vertex format: ${e}`);const[o,a]=s,c=o,l=i_(e,a),u=n_(e,c);let f;try{f=r?r_(e,c,l):this.makeVertexFormat(u.signedType,l,u.normalized)}catch{throw new Error(`Unsupported vertex format: ${e}`)}if(f!==(r?e:i))throw new Error(`Unsupported vertex format: ${e}`);const h={type:c,components:l,byteLength:u.byteLength*l,integer:u.integer,signed:u.signed,normalized:u.normalized};return r&&(h.webglOnly=!0),h}makeVertexFormat(e,n,i){const r=i?gi.getNormalizedDataType(e):e;switch(r){case"uint8":case"sint8":case"unorm8":case"snorm8":case"uint16":case"sint16":case"unorm16":case"snorm16":return n===3?`${r}x3-webgl`:n===1?r:`${r}x${n}`;case"float16":if(n===3)throw new Error(`size: ${n}`);return n===1?r:`${r}x${n}`;default:return n===1?r:`${r}x${n}`}}getVertexFormatFromAttribute(e,n,i){if(!n||n>4)throw new Error(`size ${n}`);const r=n,s=gi.getDataType(e);return this.makeVertexFormat(s,r,i)}getCompatibleVertexFormat(e){let n;switch(e.primitiveType){case"f32":n="float32";break;case"i32":n="sint32";break;case"u32":n="uint32";break;case"f16":return e.components<=2?"float16x2":"float16x4"}return e.components===1?n:`${n}x${e.components}`}}const At=new t_;function n_(t,e){try{return gi.getDataTypeInfo(e)}catch{throw new Error(`Unsupported vertex format: ${t}`)}}function i_(t,e){if(!e)return 1;const n=Number(e);if(n===2||n===3||n===4)return n;throw new Error(`Unsupported vertex format: ${t}`)}function r_(t,e,n){if(n!==3)throw new Error(`Unsupported vertex format: ${t}`);switch(e){case"uint8":case"sint8":case"unorm8":case"snorm8":case"uint16":case"sint16":case"unorm16":case"snorm16":return`${e}x3-webgl`;default:throw new Error(`Unsupported vertex format: ${t}`)}}const ot="texture-compression-bc",Ae="texture-compression-astc",zt="texture-compression-etc2",Zu="texture-compression-etc1-webgl",ts="texture-compression-pvrtc-webgl",Go="texture-compression-atc-webgl",ns="float32-renderable-webgl",zo="float16-renderable-webgl",s_="rgb9e5ufloat-renderable-webgl",Ho="snorm8-renderable-webgl",_n="norm16-webgl",jo="norm16-renderable-webgl",Wo="snorm16-renderable-webgl",is="float32-filterable",Ju="float16-filterable-webgl",Ir=1,Er=2,Vc=4,kc=8,wi=16,ao=5,qd=10,Je=Ir|Er,rs=Ir|Vc,rn=Ir|Er|Vc|kc,Ht=Ir|Er|wi,o_=Ir|Vc|wi,ka=rn|wi,Qu=(Er|kc|wi)<<ao,a_=(Er|kc)<<ao,lt=wi<<ao,Zn=ka<<ao,c_=rn<<qd,Ko=wi<<qd;function $c(t){const e=Xd[t];if(!e)throw new Error(`Unsupported texture format ${t}`);return e}function l_(){return Xd}const u_={r8unorm:{webgpu:rn|lt},rg8unorm:{webgpu:rn|lt},"rgb8unorm-webgl":{},rgba8unorm:{webgpu:ka},"rgba8unorm-srgb":{webgpu:rn},r8snorm:{render:Ho,webgpu:rs|Qu},rg8snorm:{render:Ho,webgpu:rs|Qu},"rgb8snorm-webgl":{},rgba8snorm:{render:Ho,webgpu:o_|a_},r8uint:{webgpu:Je|lt},rg8uint:{webgpu:Je|lt},rgba8uint:{webgpu:Ht},r8sint:{webgpu:Je|lt},rg8sint:{webgpu:Je|lt},rgba8sint:{webgpu:Ht},bgra8unorm:{webgpu:rn},"bgra8unorm-srgb":{webgpu:c_},r16unorm:{f:_n,render:jo,webgpu:Zn},rg16unorm:{f:_n,render:jo,webgpu:Zn},"rgb16unorm-webgl":{f:_n,render:!1},rgba16unorm:{f:_n,render:jo,webgpu:Zn},r16snorm:{f:_n,render:Wo,webgpu:Zn},rg16snorm:{f:_n,render:Wo,webgpu:Zn},"rgb16snorm-webgl":{f:_n,render:!1},rgba16snorm:{f:_n,render:Wo,webgpu:Zn},r16uint:{webgpu:Je|lt},rg16uint:{webgpu:Je|lt},rgba16uint:{webgpu:Ht},r16sint:{webgpu:Je|lt},rg16sint:{webgpu:Je|lt},rgba16sint:{webgpu:Ht},r16float:{render:zo,filter:"float16-filterable-webgl",webgpu:rn|lt},rg16float:{render:zo,filter:Ju,webgpu:rn|lt},rgba16float:{render:zo,filter:Ju,webgpu:ka},r32uint:{webgpu:Ht},rg32uint:{webgpu:Je|Ko},rgba32uint:{webgpu:Ht},r32sint:{webgpu:Ht},rg32sint:{webgpu:Je|Ko},rgba32sint:{webgpu:Ht},r32float:{render:ns,filter:is,webgpu:Ht},rg32float:{render:!1,filter:is,webgpu:Je|Ko},"rgb32float-webgl":{render:ns,filter:is},rgba32float:{render:ns,filter:is,webgpu:Ht},"rgba4unorm-webgl":{channels:"rgba",bitsPerChannel:[4,4,4,4],packed:!0},"rgb565unorm-webgl":{channels:"rgb",bitsPerChannel:[5,6,5,0],packed:!0},"rgb5a1unorm-webgl":{channels:"rgba",bitsPerChannel:[5,5,5,1],packed:!0},rgb9e5ufloat:{channels:"rgb",packed:!0,render:s_,webgpu:rs},rg11b10ufloat:{channels:"rgb",bitsPerChannel:[11,11,10,0],packed:!0,p:1,render:ns,webgpu:rs|lt},rgb10a2unorm:{channels:"rgba",bitsPerChannel:[10,10,10,2],packed:!0,p:1,webgpu:rn|lt},rgb10a2uint:{channels:"rgba",bitsPerChannel:[10,10,10,2],packed:!0,p:1,webgpu:Je|lt},stencil8:{attachment:"stencil",bitsPerChannel:[8,0,0,0],dataType:"uint8",webgpu:Je},depth16unorm:{attachment:"depth",bitsPerChannel:[16,0,0,0],dataType:"uint16",webgpu:Je},depth24plus:{attachment:"depth",bitsPerChannel:[24,0,0,0],dataType:"uint32",webgpu:Je},depth32float:{attachment:"depth",bitsPerChannel:[32,0,0,0],dataType:"float32",webgpu:Je},"depth24plus-stencil8":{attachment:"depth-stencil",bitsPerChannel:[24,8,0,0],packed:!0,webgpu:Je},"depth32float-stencil8":{attachment:"depth-stencil",bitsPerChannel:[32,8,0,0],packed:!0,f:"depth32float-stencil8",webgpu:Je}},f_={"bc1-rgb-unorm-webgl":{f:ot},"bc1-rgb-unorm-srgb-webgl":{f:ot},"bc1-rgba-unorm":{f:ot},"bc1-rgba-unorm-srgb":{f:ot},"bc2-rgba-unorm":{f:ot},"bc2-rgba-unorm-srgb":{f:ot},"bc3-rgba-unorm":{f:ot},"bc3-rgba-unorm-srgb":{f:ot},"bc4-r-unorm":{f:ot},"bc4-r-snorm":{f:ot},"bc5-rg-unorm":{f:ot},"bc5-rg-snorm":{f:ot},"bc6h-rgb-ufloat":{f:ot},"bc6h-rgb-float":{f:ot},"bc7-rgba-unorm":{f:ot},"bc7-rgba-unorm-srgb":{f:ot},"etc2-rgb8unorm":{f:zt},"etc2-rgb8unorm-srgb":{f:zt},"etc2-rgb8a1unorm":{f:zt},"etc2-rgb8a1unorm-srgb":{f:zt},"etc2-rgba8unorm":{f:zt},"etc2-rgba8unorm-srgb":{f:zt},"eac-r11unorm":{f:zt},"eac-r11snorm":{f:zt},"eac-rg11unorm":{f:zt},"eac-rg11snorm":{f:zt},"astc-4x4-unorm":{f:Ae},"astc-4x4-unorm-srgb":{f:Ae},"astc-5x4-unorm":{f:Ae},"astc-5x4-unorm-srgb":{f:Ae},"astc-5x5-unorm":{f:Ae},"astc-5x5-unorm-srgb":{f:Ae},"astc-6x5-unorm":{f:Ae},"astc-6x5-unorm-srgb":{f:Ae},"astc-6x6-unorm":{f:Ae},"astc-6x6-unorm-srgb":{f:Ae},"astc-8x5-unorm":{f:Ae},"astc-8x5-unorm-srgb":{f:Ae},"astc-8x6-unorm":{f:Ae},"astc-8x6-unorm-srgb":{f:Ae},"astc-8x8-unorm":{f:Ae},"astc-8x8-unorm-srgb":{f:Ae},"astc-10x5-unorm":{f:Ae},"astc-10x5-unorm-srgb":{f:Ae},"astc-10x6-unorm":{f:Ae},"astc-10x6-unorm-srgb":{f:Ae},"astc-10x8-unorm":{f:Ae},"astc-10x8-unorm-srgb":{f:Ae},"astc-10x10-unorm":{f:Ae},"astc-10x10-unorm-srgb":{f:Ae},"astc-12x10-unorm":{f:Ae},"astc-12x10-unorm-srgb":{f:Ae},"astc-12x12-unorm":{f:Ae},"astc-12x12-unorm-srgb":{f:Ae},"pvrtc-rgb4unorm-webgl":{f:ts},"pvrtc-rgba4unorm-webgl":{f:ts},"pvrtc-rgb2unorm-webgl":{f:ts},"pvrtc-rgba2unorm-webgl":{f:ts},"etc1-rgb-unorm-webgl":{f:Zu},"etc1-rbg-unorm-webgl":{f:Zu},"atc-rgb-unorm-webgl":{f:Go},"atc-rgba-unorm-webgl":{f:Go},"atc-rgbai-unorm-webgl":{f:Go}},Xd={...u_,...f_},h_=/^(r|rg|rgb|rgba|bgra)([0-9]*)([a-z]*)(-srgb)?(-webgl)?$/,d_=["rgb","rgba","bgra"],p_=["depth","stencil"],m_=5,g_=["bc1","bc2","bc3","bc4","bc5","bc6","bc7","etc1","etc2","eac","atc","astc","pvrtc"];class b_{isColor(e){return d_.some(n=>e.startsWith(n))}isDepthStencil(e){return p_.some(n=>e.startsWith(n))}isCompressed(e){return g_.some(n=>e.startsWith(n))}getInfo(e){return Yd(e)}getCapabilities(e){return v_(e)}getWebGPUCapabilities(e){const n=$c(e);return n.webgpu!==void 0?n.webgpu:this.isCompressed(e)&&!e.endsWith("-webgl")?m_:0}computeMemoryLayout(e,n){return y_(e,n)}}const Yt=new b_;function y_({format:t,width:e,height:n,depth:i,byteAlignment:r},s={}){const o=Yt.getInfo(t),{bytesPerPixel:a,blockHeight:c=1,compressed:l=!1}=o,u=$a(o,e,r),f=l?Math.ceil(n/c):n;return s.bytesPerPixel=a,s.bytesPerRow=u,s.rowsPerImage=f,s.depthOrArrayLayers=i,s.bytesPerImage=u*f,s.byteLength=s.bytesPerImage*i,s}function $a(t,e,n){const{bytesPerPixel:i,bytesPerBlock:r=i,blockWidth:s=1,compressed:o=!1}=t,a=o?Math.ceil(e/s):e;return Math.ceil(a*r/n)*n}function v_(t){const e=$c(t),n={format:t,create:e.f??!0,render:e.render??!0,filter:e.filter??!0,blend:e.blend??!0,store:e.store??!0},i=Yd(t),r=t.startsWith("depth")||t.startsWith("stencil"),s=i?.signed,o=i?.integer,a=i?.webgl,c=!!i?.compressed;return n.render&&=!r&&!c,n.filter&&=!r&&!s&&!o&&!a,n}const ef=new Map;function Yd(t){let e=ef.get(t);if(!e){const n=__(t);n.bitsPerChannel=Object.freeze([...n.bitsPerChannel]),e=Object.freeze(n),ef.set(t,e)}return e}function __(t){let e=x_(t);if(Yt.isCompressed(t)){e.channels="rgb",e.components=3,e.bytesPerPixel=1,e.srgb=!1,e.compressed=!0,e.bytesPerBlock=w_(t);const i=S_(t);i&&(e.blockWidth=i.blockWidth,e.blockHeight=i.blockHeight)}const n=e.packed?null:h_.exec(t);if(n){const[,i,r,s,o,a]=n,c=`${s}${r}`,l=gi.getDataTypeInfo(c),u=l.byteLength*8,f=i?.length??1,h=[u,f>=2?u:0,f>=3?u:0,f>=4?u:0];e={format:t,attachment:e.attachment,dataType:l.signedType,components:f,channels:i,integer:l.integer,signed:l.signed,normalized:l.normalized,bitsPerChannel:h,bytesPerPixel:l.byteLength*f,packed:e.packed,srgb:e.srgb},a==="-webgl"&&(e.webgl=!0),o==="-srgb"&&(e.srgb=!0)}return t.endsWith("-webgl")&&(e.webgl=!0),t.endsWith("-srgb")&&(e.srgb=!0),e}function x_(t){const e={...$c(t)},n=e.bytesPerPixel||1,i=e.bitsPerChannel||[8,8,8,8];return delete e.bitsPerChannel,delete e.bytesPerPixel,delete e.f,delete e.render,delete e.filter,delete e.blend,delete e.store,delete e.webgpu,{...e,format:t,attachment:e.attachment||"color",channels:e.channels||"r",components:e.components||e.channels?.length||1,bytesPerPixel:n,bitsPerChannel:i,dataType:e.dataType||"uint8",srgb:e.srgb??!1,packed:e.packed??!1,webgl:e.webgl??!1,integer:e.integer??!1,signed:e.signed??!1,normalized:e.normalized??!1,compressed:e.compressed??!1}}function S_(t){const n=/.*-(\d+)x(\d+)-.*/.exec(t);if(n){const[,i,r]=n;return{blockWidth:Number(i),blockHeight:Number(r)}}return t.startsWith("bc")||t.startsWith("etc1")||t.startsWith("etc2")||t.startsWith("eac")||t.startsWith("atc")?{blockWidth:4,blockHeight:4}:t.startsWith("pvrtc-rgb4")||t.startsWith("pvrtc-rgba4")?{blockWidth:4,blockHeight:4}:t.startsWith("pvrtc-rgb2")||t.startsWith("pvrtc-rgba2")?{blockWidth:8,blockHeight:4}:null}function w_(t){return t.startsWith("bc1")||t.startsWith("bc4")||t.startsWith("etc1")||t.startsWith("etc2-rgb8")||t.startsWith("etc2-rgb8a1")||t.startsWith("eac-r11")||t==="atc-rgb-unorm-webgl"?8:t.startsWith("bc2")||t.startsWith("bc3")||t.startsWith("bc5")||t.startsWith("bc6h")||t.startsWith("bc7")||t.startsWith("etc2-rgba8")||t.startsWith("eac-rg11")||t.startsWith("astc")||t==="atc-rgba-unorm-webgl"||t==="atc-rgbai-unorm-webgl"?16:t.startsWith("pvrtc")?8:16}function Gc(t){return typeof ImageData<"u"&&t instanceof ImageData||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement||typeof VideoFrame<"u"&&t instanceof VideoFrame||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&t instanceof OffscreenCanvas}function Zd(t){if(typeof ImageData<"u"&&t instanceof ImageData||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&t instanceof OffscreenCanvas)return{width:t.width,height:t.height};if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement)return{width:t.naturalWidth,height:t.naturalHeight};if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)return{width:t.videoWidth,height:t.videoHeight};if(typeof VideoFrame<"u"&&t instanceof VideoFrame)return{width:t.displayWidth,height:t.displayHeight};throw new Error("Unknown image type")}class XL{}function M_(t,e){const n=Ga(t),i=e.map(Ga).filter(r=>r!==void 0);return[n,...i].filter(r=>r!==void 0)}function Ga(t){if(t!==void 0){if(t===null||typeof t=="string"||typeof t=="number"||typeof t=="boolean")return t;if(t instanceof Error)return t.message;if(Array.isArray(t))return t.map(Ga);if(typeof t=="object"){if(T_(t)){const e=String(t);if(e!=="[object Object]")return e}return A_(t)?C_(t):t.constructor?.name||"Object"}return String(t)}}function T_(t){return"toString"in t&&typeof t.toString=="function"&&t.toString!==Object.prototype.toString}function A_(t){return"message"in t&&"type"in t}function C_(t){const e=typeof t.type=="string"?t.type:"message",n=typeof t.message=="string"?t.message:"",i=typeof t.lineNum=="number"?t.lineNum:null,r=typeof t.linePos=="number"?t.linePos:null,s=i!==null&&r!==null?` @ ${i}:${r}`:i!==null?` @ ${i}`:"";return`${e}${s}: ${n}`.trim()}class YL{features;disabledFeatures;constructor(e=[],n){this.features=new Set(e),this.disabledFeatures=n||{}}*[Symbol.iterator](){yield*this.features}has(e){return!this.disabledFeatures?.[e]&&this.features.has(e)}}function ZL(){if(typeof HTMLCanvasElement>"u")return!1;const t=HTMLCanvasElement.prototype;return"layoutSubtree"in t&&typeof t.requestPaint=="function"}class Bs{get ownsHandle(){return this.props.ownsHandle??!this.props._handle}static defaultProps={...Fd};get[Symbol.toStringTag](){return"Device"}toString(){return`Device(${this.id})`}toJSON(){return this.toString()}id;props;userData={};statsManager=Ud;_factories={};timestamp=0;_reused=!1;_moduleData={};wgslLanguageFeatures=new Set;_textureCaps={};disposalPromise;constructor(e){this.props={...Bs.defaultProps,...e},this.id=this.props.id||ro(this[Symbol.toStringTag].toLowerCase())}[Vd](){this.destroy()}[Tv](){return this.disposalPromise??=this.disposeAsync().finally(()=>{this.isLost||(this.disposalPromise=void 0)}),this.disposalPromise}waitForSubmittedWork(){return Promise.resolve()}async disposeAsync(){try{this.isLost||await this.waitForSubmittedWork()}finally{this.destroy()}}getVertexFormatInfo(e){return At.getVertexFormatInfo(e)}isVertexFormatSupported(e){return!0}getTextureFormatInfo(e){return Yt.getInfo(e)}getTextureFormatCapabilities(e){let n=this._textureCaps[e];if(!n){const i=this._getDeviceTextureFormatCapabilities(e);n=this._getDeviceSpecificTextureFormatCapabilities(i),this._textureCaps[e]=n}return n}getMipLevelCount(e,n,i=1){const r=Math.max(e,n,i);return 1+Math.floor(Math.log2(r))}isExternalImage(e){return Gc(e)}getExternalImageSize(e){return Zd(e)}isTextureFormatSupported(e){return this.getTextureFormatCapabilities(e).create}isTextureFormatFilterable(e){return this.getTextureFormatCapabilities(e).filter}isTextureFormatRenderable(e){return this.getTextureFormatCapabilities(e).render}isTextureFormatCompressed(e){return Yt.isCompressed(e)}getSupportedCompressedTextureFormats(){const e=[];for(const n of Object.keys(l_()))this.isTextureFormatCompressed(n)&&this.isTextureFormatSupported(n)&&e.push(n);return e}pushDebugGroup(e){this.commandEncoder.pushDebugGroup(e)}popDebugGroup(){this.commandEncoder?.popDebugGroup()}insertDebugMarker(e){this.commandEncoder?.insertDebugMarker(e)}loseDevice(){return!1}incrementTimestamp(){return this.timestamp++}reportError(e,n,...i){if(!this.props.onError(e,n)){const s=M_(n,i);return O.error(this.type==="webgl"?"%cWebGL":"%cWebGPU","color: white; background: red; padding: 2px 6px; border-radius: 3px;",e.message,...s)}return()=>{}}debug(){if(this.props.debug)debugger;else O.once(0,`'Type luma.log.set({debug: true}) in console to enable debug breakpoints',
or create a device with the 'debug: true' prop.`)()}getDefaultCanvasContext(){if(!this.canvasContext)throw new Error("Device has no default CanvasContext. See props.createCanvasContext");return this.canvasContext}async createRenderPipelineAsync(e){return this.createRenderPipeline(e)}async createComputePipelineAsync(e){return this.createComputePipeline(e)}createFence(){throw new Error("createFence() not implemented")}beginRenderPass(e){return this.commandEncoder.beginRenderPass(e)}beginComputePass(e){return this.commandEncoder.beginComputePass(e)}writeBufferViaCommandEncoder(e,n,i,r=0){throw new Error("writeBufferViaCommandEncoder() not implemented")}generateMipmapsWebGPU(e){throw new Error("not implemented")}_createSharedRenderPipelineWebGL(e){throw new Error("_createSharedRenderPipelineWebGL() not implemented")}_createBindGroupLayoutWebGPU(e,n){throw new Error("_createBindGroupLayoutWebGPU() not implemented")}_createBindGroupWebGPU(e,n,i,r,s){throw new Error("_createBindGroupWebGPU() not implemented")}getCanvasContext(){return this.getDefaultCanvasContext()}readPixelsToArrayWebGL(e,n){throw new Error("not implemented")}readPixelsToBufferWebGL(e,n){throw new Error("not implemented")}setParametersWebGL(e){throw new Error("not implemented")}getParametersWebGL(e){throw new Error("not implemented")}withParametersWebGL(e,n){throw new Error("not implemented")}clearWebGL(e){throw new Error("not implemented")}resetWebGL(){throw new Error("not implemented")}getModuleData(e){return this._moduleData[e]||={},this._moduleData[e]}static _getCanvasContextProps(e){return e.createCanvasContext===!0?{}:e.createCanvasContext}_getDeviceTextureFormatCapabilities(e){const n=Yt.getCapabilities(e),i=s=>(typeof s=="string"?this.features.has(s):s)??!0,r=i(n.create);return{format:e,create:r,render:r&&i(n.render),filter:r&&i(n.filter),blend:r&&i(n.blend),store:r&&i(n.store)}}_normalizeBufferProps(e){(e instanceof ArrayBuffer||ArrayBuffer.isView(e))&&(e={data:e});const n={...e};if((e.usage||0)&j.INDEX&&(e.indexType||(e.data instanceof Uint32Array?n.indexType="uint32":e.data instanceof Uint16Array?n.indexType="uint16":e.data instanceof Uint8Array&&(n.data=new Uint16Array(e.data),n.indexType="uint16")),!n.indexType))throw new Error("indices buffer content must be of type uint16 or uint32");return n}}class bi extends st{static defaultProps={...st.defaultProps,type:"color-sampler",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge",magFilter:"nearest",minFilter:"nearest",mipmapFilter:"none",lodMinClamp:0,lodMaxClamp:32,compare:"less-equal",maxAnisotropy:1};get[Symbol.toStringTag](){return"Sampler"}constructor(e,n){n=bi.normalizeProps(e,n),super(e,n,bi.defaultProps)}static normalizeProps(e,n){return n}}function Jd(t,e){const n=e instanceof bi?e:t.device.createSampler(e);if(e instanceof bi||t.adopt(n),n===t.sampler)return;const i=t.sampler;t.sampler=n,i?.owner===t&&i.destroy()}const tf=[],I_=Object.freeze({}),E_={"1d":"1d","2d":"2d","2d-array":"2d",cube:"2d","cube-array":"2d","3d":"3d"};class fe extends st{static SAMPLE=4;static STORAGE=8;static RENDER=16;static COPY_SRC=1;static COPY_DST=2;static TEXTURE=4;static RENDER_ATTACHMENT=16;dimension;baseDimension;format;width;height;depth;mipLevels;samples;byteAlignment;ready=Promise.resolve(this);isReady=!0;updateTimestamp;get[Symbol.toStringTag](){return"Texture"}toString(){return`Texture(${this.id},${this.format},${this.width}x${this.height})`}constructor(e,n,i){if(n=fe.normalizeProps(e,n),super(e,n,fe.defaultProps),this.dimension=this.props.dimension,this.baseDimension=E_[this.dimension],this.format=this.props.format,this.width=this.props.width,this.height=this.props.height,this.depth=this.props.depth,this.mipLevels=this.props.mipLevels,this.samples=this.props.samples||1,this.dimension==="cube"&&(this.depth=6),this.props.width===void 0||this.props.height===void 0)if(e.isExternalImage(n.data)){const r=e.getExternalImageSize(n.data);this.width=r?.width||1,this.height=r?.height||1}else this.width=1,this.height=1,(this.props.width===void 0||this.props.height===void 0)&&O.warn(`${this} created with undefined width or height. This is deprecated. Use DynamicTexture instead.`)();this.byteAlignment=i?.byteAlignment||1,this.updateTimestamp=e.incrementTimestamp()}clone(e){const n=this.sampler;return this.device.createTexture({...this.props,sampler:n?.owner===this?n.props:n,...e})}_initializeOwner(e){super._initializeOwner(e);try{return this.sampler&&this.adopt(this.sampler),this}catch(n){throw this.destroy(),n}}setSampler(e){Jd(this,e)}copyImageData(e){const{data:n,depth:i,...r}=e;this.writeData(n,{...r,depthOrArrayLayers:r.depthOrArrayLayers??i})}computeMemoryLayout(e=I_,n){const i=tf.pop()||{readOptions:{},layoutOptions:{}};try{const r=this._normalizeTextureReadOptions(e,i.readOptions),s=i.layoutOptions;return s.format=this.format,s.width=r.width,s.height=r.height,s.depth=r.depthOrArrayLayers,s.byteAlignment=this.byteAlignment,Yt.computeMemoryLayout(s,n)}finally{tf.push(i)}}readBuffer(e,n){throw new Error("readBuffer not implemented")}readDataAsync(e){throw new Error("readBuffer not implemented")}writeBuffer(e,n){throw new Error("readBuffer not implemented")}writeData(e,n){throw new Error("readBuffer not implemented")}readDataSyncWebGL(e){throw new Error("readDataSyncWebGL not available")}generateMipmapsWebGL(){throw new Error("generateMipmapsWebGL not available")}static normalizeProps(e,n){const i={...n},{width:r,height:s}=i;return typeof r=="number"&&(i.width=Math.max(1,Math.ceil(r))),typeof s=="number"&&(i.height=Math.max(1,Math.ceil(s))),i}_initializeData(e){this.device.isExternalImage(e)?this.copyExternalImage({image:e,width:this.width,height:this.height,depth:this.depth,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1}):e&&this.copyImageData({data:e,mipLevel:0,x:0,y:0,z:0,aspect:"all"})}_normalizeCopyImageDataOptions(e,n={}){const{data:i,depth:r,depthOrArrayLayers:s}=e;if(this._normalizeTextureWriteOptions(e,n),s===void 0&&r!==void 0){const o=this.dimension==="3d"?Math.max(1,this.depth>>n.mipLevel):this.depth;n.depthOrArrayLayers=Math.min(r,o-n.z)}return n.data=i,n.depth=n.depthOrArrayLayers,n}_normalizeCopyExternalImageOptions(e,n={}){const{width:i,height:r}=e,s=this.device.getExternalImageSize(e.image),o=fe._normalizeOptions(e,fe.defaultCopyExternalImageOptions,n),a=Math.max(1,this.width>>o.mipLevel),c=this.baseDimension==="1d"?1:Math.max(1,this.height>>o.mipLevel),l=this.dimension==="3d"?Math.max(1,this.depth>>o.mipLevel):this.depth;return o.width=Math.min(i??s.width,a-o.x),o.height=Math.min(r??s.height,c-o.y),o.depth=Math.min(o.depth,l-o.z),o}_normalizeCopyElementImageOptions(e,n={}){const i=fe._normalizeOptions(e,fe.defaultCopyElementImageOptions,n),r=Math.max(1,this.width>>i.mipLevel),s=this.baseDimension==="1d"?1:Math.max(1,this.height>>i.mipLevel),o=this.dimension==="3d"?Math.max(1,this.depth>>i.mipLevel):this.depth;return i.width=Math.min(i.width??r,r-i.x),i.height=Math.min(i.height??s,s-i.y),i.depth=Math.min(i.depth,o-i.z),i}_normalizeTextureReadOptions(e,n={}){const{depthOrArrayLayers:i}=e,r=fe._normalizeOptions(e,fe.defaultTextureReadOptions,n),s=Math.max(1,this.width>>r.mipLevel),o=this.baseDimension==="1d"?1:Math.max(1,this.height>>r.mipLevel),a=this.dimension==="3d"?Math.max(1,this.depth>>r.mipLevel):this.depth;return r.width=Math.min(r.width??s,s-r.x),r.height=Math.min(r.height??o,o-r.y),r.depthOrArrayLayers=Math.min(i??a,a-r.z),r}_getSupportedColorReadOptions(e){const n=this._normalizeTextureReadOptions(e),i=Yt.getInfo(this.format);switch(this._validateColorReadAspect(n),this._validateColorReadFormat(i),this.dimension){case"2d":case"cube":case"cube-array":case"2d-array":case"3d":return n;default:throw new Error(`${this} color readback does not support ${this.dimension} textures`)}}_validateColorReadAspect(e){if(e.aspect!=="all")throw new Error(`${this} color readback only supports aspect 'all'`)}_validateColorReadFormat(e){if(e.compressed)throw new Error(`${this} color readback does not support compressed formats (${this.format})`);switch(e.attachment){case"color":return;case"depth":throw new Error(`${this} color readback does not support depth formats (${this.format})`);case"stencil":throw new Error(`${this} color readback does not support stencil formats (${this.format})`);case"depth-stencil":throw new Error(`${this} color readback does not support depth-stencil formats (${this.format})`);default:throw new Error(`${this} color readback does not support format ${this.format}`)}}_normalizeTextureWriteOptions(e,n={}){const{byteOffset:i=0,bytesPerRow:r,rowsPerImage:s}=e;this._normalizeTextureReadOptions(e,n);const o=n;o.byteOffset=i;const a=this.device.getTextureFormatInfo(this.format),c=$a(a,o.width,1),l=Math.ceil(o.height/(a.blockHeight??1));if(o.bytesPerRow=r??$a(a,o.width,this.byteAlignment),o.rowsPerImage=s??l,o.bytesPerRow<c)throw new Error(`bytesPerRow must be at least ${c}`);if(o.rowsPerImage<l)throw new Error(`rowsPerImage must be at least ${l}`);const{bytesPerPixel:u}=a;if(u&&o.bytesPerRow%u!==0)throw new Error(`bytesPerRow (${o.bytesPerRow}) must be a multiple of bytesPerPixel (${u}) for ${this.format}`);return o}_getMipLevelSize(e){const n=Math.max(1,this.width>>e),i=this.baseDimension==="1d"?1:Math.max(1,this.height>>e),r=this.dimension==="3d"?Math.max(1,this.depth>>e):this.depth;return{width:n,height:i,depthOrArrayLayers:r}}getAllocatedByteLength(){let e=0;for(let n=0;n<this.mipLevels;n++){const{width:i,height:r,depthOrArrayLayers:s}=this._getMipLevelSize(n);e+=Yt.computeMemoryLayout({format:this.format,width:i,height:r,depth:s,byteAlignment:1}).byteLength}return e*this.samples}static _normalizeOptions(e,n,i){for(const r in n)i[r]=e[r]===void 0?n[r]:e[r];return i}static defaultProps={...st.defaultProps,data:null,dimension:"2d",format:"rgba8unorm",usage:fe.SAMPLE|fe.RENDER|fe.COPY_DST,width:void 0,height:void 0,depth:1,mipLevels:1,samples:void 0,sampler:{},view:void 0};static defaultCopyDataOptions={data:void 0,byteOffset:0,bytesPerRow:void 0,rowsPerImage:void 0,width:void 0,height:void 0,depthOrArrayLayers:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all"};static defaultCopyExternalImageOptions={image:void 0,sourceX:0,sourceY:0,width:void 0,height:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1};static defaultCopyElementImageOptions={element:void 0,width:void 0,height:void 0,sourceX:0,sourceY:0,sourceWidth:void 0,sourceHeight:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1};static defaultTextureReadOptions={x:0,y:0,z:0,width:void 0,height:void 0,depthOrArrayLayers:1,mipLevel:0,aspect:"all"}}class Lr extends st{get[Symbol.toStringTag](){return"TextureView"}constructor(e,n){super(e,n,Lr.defaultProps)}static defaultProps={...st.defaultProps,format:void 0,dimension:void 0,aspect:"all",swizzle:void 0,baseMipLevel:0,mipLevelCount:void 0,baseArrayLayer:0,arrayLayerCount:void 0}}class co extends st{width;height;setSampler(e){return Jd(this,e),this}updateTimestamp;get[Symbol.toStringTag](){return"ExternalTexture"}constructor(e,n){super(e,n,co.defaultProps);const i=this.props.source?e.getExternalImageSize(this.props.source):null;this.width=this.props.width||i?.width||0,this.height=this.props.height||i?.height||0,this.updateTimestamp=e.incrementTimestamp()}static defaultProps={...st.defaultProps,source:void 0,width:0,height:0,colorSpace:"srgb",sampler:{}}}function L_(t,e,n){let i="";const r=e.split(/\r?\n/),s=t.slice().sort((o,a)=>o.lineNum-a.lineNum);switch(n?.showSourceCode||"no"){case"all":let o=0;for(let a=1;a<=r.length;a++){const c=r[a-1],l=s[o];for(c&&l&&(i+=Qd(c,a,n));s.length>o&&l.lineNum===a;){const u=s[o++];u&&(i+=qo(u,r,u.lineNum,{...n,inlineSource:!1}))}}for(;s.length>o;){const a=s[o++];a&&(i+=qo(a,[],0,{...n,inlineSource:!1}))}return i;case"issues":case"no":for(const a of t)i+=qo(a,r,a.lineNum,{inlineSource:n?.showSourceCode!=="no"});return i}}function qo(t,e,n,i){if(i?.inlineSource){const s=R_(e,n),o=t.linePos>0?`${" ".repeat(t.linePos+5)}^^^
`:"";return`
${s}${o}${t.type.toUpperCase()}: ${t.message}

`}const r=t.type==="error"?"red":"orange";return i?.html?`<div class='luma-compiler-log-${t.type}' style="color:${r};"><b> ${t.type.toUpperCase()}: ${t.message}</b></div>`:`${t.type.toUpperCase()}: ${t.message}`}function R_(t,e,n){let i="";for(let r=e-2;r<=e;r++){const s=t[r-1];s!==void 0&&(i+=Qd(s,e,n))}return i}function Qd(t,e,n){const i=n?.html?P_(t):t;return`${N_(String(e),4)}: ${i}${n?.html?"<br/>":`
`}`}function N_(t,e){let n="";for(let i=t.length;i<e;++i)n+=" ";return n+t}function P_(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}class zc extends st{get[Symbol.toStringTag](){return"Shader"}stage;source;compilationStatus="pending";constructor(e,n){n={...n,debugShaders:n.debugShaders||e.props.debugShaders||"errors"},super(e,{id:B_(n),...n},zc.defaultProps),this.stage=this.props.stage,this.source=this.props.source}getCompilationInfoSync(){return null}getTranslatedSource(){return null}async debugShader(){const e=this.props.debugShaders;switch(e){case"never":return;case"errors":if(this.compilationStatus==="success")return;break}try{const n=await this.getCompilationInfo();if(e==="warnings"&&n?.length===0)return;this._displayShaderLog(n,this.id)}catch(n){O.warn(`Shader ${this.id}: failed to fetch compilation info during debug logging`,n)()}}_displayShaderLog(e,n){if(typeof document>"u"||!document?.createElement)return;const i=n,r=`${this.stage} shader "${i}"`,s=L_(e,this.source,{showSourceCode:"all",html:!0}),o=this.getTranslatedSource(),a=document.createElement("div");a.innerHTML=`<h1>Compilation error in ${r}</h1>
<div style="display:flex;position:fixed;top:10px;right:20px;gap:2px;">
<button id="copy">Copy source</button><br/>
<button id="close">Close</button>
</div>
<code><pre>${s}</pre></code>`,o&&(a.innerHTML+=`<br /><h1>Translated Source</h1><br /><br /><code><pre>${o}</pre></code>`),a.style.top="0",a.style.left="0",a.style.background="white",a.style.position="fixed",a.style.zIndex="9999",a.style.maxWidth="100vw",a.style.maxHeight="100vh",a.style.overflowY="auto",document.body.appendChild(a),a.querySelector(".luma-compiler-log-error")?.scrollIntoView(),a.querySelector("button#close").onclick=()=>{a.remove()},a.querySelector("button#copy").onclick=()=>{navigator.clipboard.writeText(this.source)}}static defaultProps={...st.defaultProps,language:"auto",stage:void 0,source:"",sourceMap:null,entryPoint:"main",debugShaders:void 0}}function B_(t){return O_(t.source)||t.id||ro(`unnamed ${t.stage}-shader`)}function O_(t,e="unnamed"){return/#define[\s*]SHADER_NAME[\s*]([A-Za-z0-9_-]+)[\s*]/.exec(t)?.[1]??e}function D_(t,e){const n=e.parameters,i=n&&(nf(n,n.stencilFront)||nf(n,n.stencilBack)),r=i?e.depthStencilAttachmentFormat??n?.depthFormat??"depth24plus-stencil8":n?.depthFormat??e.depthStencilAttachmentFormat;if(r&&i){const o=Yt.getInfo(r).attachment;if(o!=="stencil"&&o!=="depth-stencil")throw new Error("Active stencil state requires a stencil attachment format.")}const s=t.preferredDepthFormat;return r??(n?.depthWriteEnabled?s==="depth16"?"depth16unorm":s:void 0)}function nf(t,e){return(e?.compare??t.stencilCompare??"always")!=="always"||(e?.failOp??t.stencilFailOperation??"keep")!=="keep"||(e?.depthFailOp??t.stencilDepthFailOperation??"keep")!=="keep"||(e?.passOp??t.stencilPassOperation??"keep")!=="keep"}class Ft extends st{get[Symbol.toStringTag](){return"RenderPipeline"}shaderLayout;bufferLayout;linkStatus="pending";hash="";sharedRenderPipeline=null;get isPending(){return this.linkStatus==="pending"||this.vs.compilationStatus==="pending"||this.fs?.compilationStatus==="pending"}get isErrored(){return this.linkStatus==="error"||this.vs.compilationStatus==="error"||this.fs?.compilationStatus==="error"}constructor(e,n){super(e,n,Ft.defaultProps),this.shaderLayout=this.props.shaderLayout,this.bufferLayout=this.props.bufferLayout||[],this.sharedRenderPipeline=this.props._sharedRenderPipeline||null}static defaultProps={...st.defaultProps,vs:null,vertexEntryPoint:"vertexMain",vsConstants:{},fs:null,fragmentEntryPoint:"fragmentMain",fsConstants:{},shaderLayout:null,bufferLayout:[],topology:"triangle-list",colorAttachmentFormats:void 0,depthStencilAttachmentFormat:void 0,parameters:{},varyings:void 0,bufferMode:void 0,disableWarnings:!1,_sharedRenderPipeline:void 0,_uniformBlockLayouts:[],bindings:void 0,bindGroups:void 0}}class rr extends st{get[Symbol.toStringTag](){return"ComputePipeline"}hash="";shaderLayout;constructor(e,n){super(e,n,rr.defaultProps),this.shaderLayout=n.shaderLayout}static defaultProps={...st.defaultProps,shader:void 0,entryPoint:void 0,constants:{},shaderLayout:void 0}}const F_="cullMode frontFace unclippedDepth depthWriteEnabled depthCompare depthBias depthBiasSlopeScale depthBiasClamp stencilReadMask stencilWriteMask stencilCompare stencilPassOperation stencilFailOperation stencilDepthFailOperation".split(" "),U_="blend blendColorOperation blendColorSrcFactor blendColorDstFactor blendAlphaOperation blendAlphaSrcFactor blendAlphaDstFactor".split(" "),V_=["colorMask",...U_],k_=["sampleCount","sampleMask","sampleAlphaToCoverageEnabled"],$_="clearDepth provokingVertex polygonMode polygonOffsetLine clipDistance0 clipDistance1 clipDistance2 clipDistance3 clipDistance4 clipDistance5 clipDistance6 clipDistance7".split(" "),ep=F_.concat(k_,V_,$_),Mi=Object.create(null);for(const[t,e]of ep.entries())Mi[e]=t;const G_=Mi.clearDepth,z_=Mi.sampleCount,rf=Mi.colorMask,H_=Mi.blend;function sf(t,e,n){if(!t)return"//";let i=0,r=0;for(const o in t){const a=Mi[o];if(a!==void 0){if(e){if(a>=z_&&a<rf)continue}else if(a>=G_||!n&&a>=rf||t.blend===!1&&a>=H_)continue;a<32?i|=1<<a:r|=1<<a-32}}return`${of(t,i,0)+of(t,r,32)}/${af(t.stencilFront)}/${af(t.stencilBack)}`}function of(t,e,n){let i="";for(;e;e&=e-1){const r=n+31-Math.clz32(e&-e),s=t[ep[r]];s!==void 0&&(i+=typeof s=="string"?`${r}=${s.length}:${s};`:`${r}=${s};`)}return i}function af(t){return t?`${t.compare}:${t.failOp}:${t.depthFailOp}:${t.passOp}`:""}const zi=new WeakMap;class Sn{static defaultProps={...Ft.defaultProps};static getDefaultPipelineFactory(e){const n=e.getModuleData("@luma.gl/core");return n.defaultPipelineFactory||=new Sn(e),n.defaultPipelineFactory}static beginAsyncCompilation(e){if(zi.has(e))throw new Error("An asynchronous pipeline compilation scope is already active");const n=[];return zi.set(e,n),n}static getAsyncCompilation(e){return zi.get(e)}static endAsyncCompilation(e,n){if(zi.get(e)!==n)throw new Error("The asynchronous pipeline compilation scope is not active");zi.delete(e)}device;_hashCounter=1;_hashes=Object.create(null);_renderPipelineCache={};_computePipelineCache={};_pendingRenderPipelineCache={};_pendingComputePipelineCache={};_sharedRenderPipelineCache={};get[Symbol.toStringTag](){return"PipelineFactory"}toString(){return`PipelineFactory(${this.device.id})`}constructor(e){this.device=e}createRenderPipeline(e){if(!this.device.props._cachePipelines)return this.device.createRenderPipeline(e);const n=this._renderPipelineCache,i=this._hashRenderPipeline(e);let r=n[i]?.resource;return r?(n[i].useCount++,this.device.props.debugFactories&&O.log(3,`${this}: ${n[i].resource} reused, count=${n[i].useCount}, (id=${e.id})`)()):(r=this.device.createRenderPipeline(this._getCachedRenderPipelineProps(e)),r.hash=i,n[i]={resource:r,useCount:1},this.device.props.debugFactories&&O.log(3,`${this}: ${r} created, count=${n[i].useCount}`)()),r}async createRenderPipelineAsync(e){if(!this.device.props._cachePipelines)return await this.device.createRenderPipelineAsync(e);const n=this._hashRenderPipeline(e);return await this._createPipelineAsync(this._renderPipelineCache,this._pendingRenderPipelineCache,n,()=>this.device.createRenderPipelineAsync(this._getCachedRenderPipelineProps(e)))}createComputePipeline(e){if(!this.device.props._cachePipelines)return this.device.createComputePipeline(e);const n={...rr.defaultProps,...e},i=this._computePipelineCache,r=this._hashComputePipeline(n);let s=i[r]?.resource;return s?(i[r].useCount++,this.device.props.debugFactories&&O.log(3,`${this}: ${i[r].resource} reused, count=${i[r].useCount}, (id=${e.id})`)()):(s=this.device.createComputePipeline({...n,id:n.id?`${n.id}-cached`:void 0}),s.hash=r,i[r]={resource:s,useCount:1},this.device.props.debugFactories&&O.log(3,`${this}: ${s} created, count=${i[r].useCount}`)()),s}async createComputePipelineAsync(e){if(!this.device.props._cachePipelines)return await this.device.createComputePipelineAsync(e);const n={...rr.defaultProps,...e},i=this._hashComputePipeline(n);return await this._createPipelineAsync(this._computePipelineCache,this._pendingComputePipelineCache,i,()=>this.device.createComputePipelineAsync({...n,id:n.id?`${n.id}-cached`:void 0}))}release(e){if(!this.device.props._cachePipelines){e.destroy();return}const n=this._getCache(e),i=e.hash;n[i].useCount--,n[i].useCount===0?(this._destroyPipeline(e),this.device.props.debugFactories&&O.log(3,`${this}: ${e} released and destroyed`)()):n[i].useCount<0?(O.error(`${this}: ${e} released, useCount < 0, resetting`)(),n[i].useCount=0):this.device.props.debugFactories&&O.log(3,`${this}: ${e} released, count=${n[i].useCount}`)()}createSharedRenderPipeline(e){const n=this._hashSharedRenderPipeline(e);let i=this._sharedRenderPipelineCache[n];return i||(i={resource:this.device._createSharedRenderPipelineWebGL(e),useCount:0},this._sharedRenderPipelineCache[n]=i),i.useCount++,i.resource}releaseSharedRenderPipeline(e){if(!e.sharedRenderPipeline)return;const n=this._hashSharedRenderPipeline(e.sharedRenderPipeline.props),i=this._sharedRenderPipelineCache[n];i&&(i.useCount--,i.useCount===0&&(i.resource.destroy(),delete this._sharedRenderPipelineCache[n]))}async _createPipelineAsync(e,n,i,r){const s=e[i];if(s)return s.useCount++,s.resource;const o=n[i];if(o)return o.useCount++,await o.promise;const a={promise:void 0,useCount:1};return a.promise=r().then(c=>{delete n[i];const l=e[i];return l?(l.useCount+=a.useCount,c.destroy(),c instanceof Ft&&this.releaseSharedRenderPipeline(c),l.resource):(c.hash=i,e[i]={resource:c,useCount:a.useCount},c)}).catch(c=>{throw delete n[i],c}),n[i]=a,await a.promise}_destroyPipeline(e){const n=this._getCache(e);return this.device.props._destroyPipelines?(delete n[e.hash],e.destroy(),e instanceof Ft&&this.releaseSharedRenderPipeline(e),!0):!1}_getCache(e){let n;if(e instanceof rr&&(n=this._computePipelineCache),e instanceof Ft&&(n=this._renderPipelineCache),!n)throw new Error(`${this}`);if(!n[e.hash])throw new Error(`${this}: ${e} matched incorrect entry`);return n}_hashComputePipeline(e){const n=this._getHash(e.shader.source),i=this._getHash(JSON.stringify([e.shaderLayout,e.entryPoint??"main",e.constants]));return`${n}/${i}`}_getCachedRenderPipelineProps(e){const n=Object.hasOwn(e,"id")?e.id:Ft.defaultProps.id,i=this.device.type==="webgl"&&this.device.props._sharePipelines?this.createSharedRenderPipeline(e):void 0;return{...e,id:n?`${n}-cached`:ro("unnamed-cached"),_sharedRenderPipeline:i}}_hashRenderPipeline(e){const n=e.vs?this._getHash(e.vs.source):0,i=e.fs?this._getHash(e.fs.source):0,r=this._getHash(JSON.stringify(e.shaderLayout??null)),s=this._getHash(JSON.stringify(e.bufferLayout)??"[]"),o=e.topology??Ft.defaultProps.topology;if(this.device.type==="webgl"){const m=this._getWebGLVaryingHash(e),g=this._getHash(JSON.stringify(e._uniformBlockLayouts)??"[]"),y=this._getHash(sf(e.parameters,!0,!0));return`webgl/R/${n}/${i}V${m}T${o}P${y}SL${r}UBL${g}BL${s}`}const a=(e.vertexEntryPoint??Ft.defaultProps.vertexEntryPoint)||"main",c=(e.fragmentEntryPoint??Ft.defaultProps.fragmentEntryPoint)||"main",l=this._getHash(`${a.length}:${a}${c}`),u=e.colorAttachmentFormats,f=!!(e.fs&&(u?u[0]:this.device.preferredColorFormat)),h=this._getHash(sf(e.parameters,!1,f)),d=o==="line-strip"||o==="triangle-strip"?e.parameters?.stripIndexFormat??"":"",p=this._getWebGPUAttachmentHash(e);return`webgpu/R/${n}/${i}T${o}I${d}EP${l}P${h}SL${r}BL${s}A${p}`}_hashSharedRenderPipeline(e){const n=e.vs?this._getHash(e.vs.source):0,i=e.fs?this._getHash(e.fs.source):0,r=this._getWebGLVaryingHash(e);return`webgl/S/${n}/${i}V${r}`}_getHash(e){return this._hashes[e]===void 0&&(this._hashes[e]=this._hashCounter++),this._hashes[e]}_getWebGLVaryingHash(e){return this._getHash(`${JSON.stringify(e.varyings)??"[]"}/${e.bufferMode??""}`)}_getWebGPUAttachmentHash(e){const n=e.colorAttachmentFormats?JSON.stringify(e.colorAttachmentFormats):`["${this.device.preferredColorFormat}"]`,i=D_(this.device,e);return this._getHash(`${n}/${i??""}`)}}class Hc{static defaultProps={...zc.defaultProps};static getDefaultShaderFactory(e){const n=e.getModuleData("@luma.gl/core");return n.defaultShaderFactory||=new Hc(e),n.defaultShaderFactory}device;_cache={};get[Symbol.toStringTag](){return"ShaderFactory"}toString(){return`${this[Symbol.toStringTag]}(${this.device.id})`}constructor(e){this.device=e}createShader(e){if(!this.device.props._cacheShaders)return this.device.createShader(e);const n=this._hashShader(e);let i=this._cache[n];if(i)i.useCount++,this.device.props.debugFactories&&O.log(3,`${this}: Reusing shader ${i.resource.id} count=${i.useCount}`)();else{const r=this.device.createShader({...e,id:e.id?`${e.id}-cached`:void 0});this._cache[n]=i={resource:r,useCount:1},this.device.props.debugFactories&&O.log(3,`${this}: Created new shader ${r.id}`)()}return i.resource}release(e){if(!this.device.props._cacheShaders){e.destroy();return}const n=this._hashShader(e),i=this._cache[n];if(i)if(i.useCount--,i.useCount===0)this.device.props._destroyShaders&&(delete this._cache[n],i.resource.destroy(),this.device.props.debugFactories&&O.log(3,`${this}: Releasing shader ${e.id}, destroyed`)());else{if(i.useCount<0)throw new Error(`ShaderFactory: Shader ${e.id} released too many times`);this.device.props.debugFactories&&O.log(3,`${this}: Releasing shader ${e.id} count=${i.useCount}`)()}}_hashShader(e){return`${e.stage}:${e.source}`}}const cf="uniforms";function tp(t,e,n){const i=e.toLowerCase(),r=i.endsWith(cf)?i.slice(0,-cf.length):void 0,s=t.bindings.find(o=>o.name===e||r!==void 0&&o.name.toLowerCase()===r);return!s&&!n?.ignoreWarnings&&O.warn(`Binding ${e} not set: Not found in shader layout.`)(),s||null}function j_(t,e){if(!e)return{};if(W_(e))return Object.fromEntries(Object.entries(e).map(([r,s])=>[Number(r),{...s}]));const n={};for(const[i,r]of Object.entries(e)){const o=tp(t,i)?.group??0;n[o]||={},n[o][i]=r}return n}function JL(t){const e={};for(const n of Object.values(t))Object.assign(e,n);return e}function W_(t){const e=Object.keys(t);return e.length>0&&e.every(n=>/^\d+$/.test(n))}let ss;function np(t){return(!ss||ss.byteLength<t)&&(ss=new ArrayBuffer(t)),ss}function QL(t,e){const n=np(t.BYTES_PER_ELEMENT*e);return new t(n,0,e)}function K_(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Os(t){return Array.isArray(t)?t.length===0||typeof t[0]=="number":K_(t)}class q_{layout;constructor(e){this.layout=e}has(e){return!!this.layout.fields[e]}get(e){const n=this.layout.fields[e];return n?{offset:n.offset,size:n.size}:void 0}getFlatUniformValues(e){const n={};for(const[i,r]of Object.entries(e)){const s=this.layout.uniformTypes[i];s?this._flattenCompositeValue(n,i,s,r):this.layout.fields[i]&&(n[i]=r)}return n}getData(e){const n=np(this.layout.byteLength);new Uint8Array(n,0,this.layout.byteLength).fill(0);const i={i32:new Int32Array(n),u32:new Uint32Array(n),f32:new Float32Array(n),f16:new Uint16Array(n)},r=this.getFlatUniformValues(e);for(const[s,o]of Object.entries(r))this._writeLeafValue(i,s,o);return new Uint8Array(n,0,this.layout.byteLength)}_flattenCompositeValue(e,n,i,r){if(r!==void 0){if(typeof i=="string"||this.layout.fields[n]){e[n]=r;return}if(Array.isArray(i)){const s=i[0],o=i[1];if(Array.isArray(s))throw new Error(`Nested arrays are not supported for ${n}`);if(typeof s=="string"&&Os(r)){this._flattenPackedArray(e,n,s,o,r);return}if(!Array.isArray(r)){O.warn(`Unsupported uniform array value for ${n}:`,r)();return}for(let a=0;a<Math.min(r.length,o);a++){const c=r[a];c!==void 0&&this._flattenCompositeValue(e,`${n}[${a}]`,s,c)}return}if(Hd(i)&&X_(r)){for(const[s,o]of Object.entries(r)){if(o===void 0)continue;const a=`${n}.${s}`;this._flattenCompositeValue(e,a,i[s],o)}return}O.warn(`Unsupported uniform value for ${n}:`,r)()}}_flattenPackedArray(e,n,i,r,s){const o=s,c=so(i,this.layout.layout).components;for(let l=0;l<r;l++){const u=l*c;if(u>=o.length)break;c===1?e[`${n}[${l}]`]=Number(o[u]):e[`${n}[${l}]`]=Y_(s,u,u+c)}}_writeLeafValue(e,n,i){const r=this.layout.fields[n];if(!r){O.warn(`Uniform ${n} not found in layout`)();return}const{type:s,components:o,columns:a,rows:c,offset:l,columnStride:u}=r,f=e[s];if(o===1){f[l]=Number(i);return}const h=i;if(a===1){for(let p=0;p<o;p++)f[l+p]=Number(h[p]??0);return}let d=0;for(let p=0;p<a;p++){const m=l+p*u;for(let g=0;g<c;g++)f[m+g]=Number(h[d++]??0)}}}function X_(t){return!!t&&typeof t=="object"&&!Array.isArray(t)&&!ArrayBuffer.isView(t)}function Y_(t,e,n){return Array.prototype.slice.call(t,e,n)}const Z_=128;function J_(t,e,n=16){if(t===e)return!0;const i=t,r=e;if(!Os(i)||!Os(r)||i.length!==r.length)return!1;const s=Math.min(n,Z_);if(i.length>s)return!1;for(let o=0;o<i.length;++o)if(r[o]!==i[o])return!1;return!0}function Q_(t){return Os(t)?t.slice():t}class e1{name;uniforms={};modifiedUniforms={};modified=!0;bindingLayout={};needsRedraw="initialized";constructor(e){if(this.name=e?.name||"unnamed",e?.name&&e?.shaderLayout){const n=e?.shaderLayout.bindings?.find(r=>r.type==="uniform"&&r.name===e?.name);if(!n)throw new Error(e?.name);const i=n;for(const r of i.uniforms||[])this.bindingLayout[r.name]=r}}setUniforms(e){for(const[n,i]of Object.entries(e))this._setUniform(n,i)&&!this.needsRedraw&&this.setNeedsRedraw(`${this.name}.${n}=${i}`)}setNeedsRedraw(e){this.needsRedraw=this.needsRedraw||e}getAllUniforms(){return this.modifiedUniforms={},this.needsRedraw=!1,this.uniforms||{}}_setUniform(e,n){return J_(this.uniforms[e],n)?!1:(this.uniforms[e]=Q_(n),this.modifiedUniforms[e]=!0,this.modified=!0,!0)}}const t1=1024;class za extends ft{device;uniformBlocks=new Map;shaderBlockLayouts=new Map;shaderBlockWriters=new Map;uniformBuffers=new Map;constructor(e,n,i={}){super(),this.device=e;for(const[r,s]of Object.entries(n)){const o=r,a=zv(s.uniformTypes??{},{layout:s.layout??n1(e)}),c=new q_(a);this.shaderBlockLayouts.set(o,a),this.shaderBlockWriters.set(o,c);const l=new e1({name:r});l.setUniforms(c.getFlatUniformValues(s.defaultUniforms||{})),this.uniformBlocks.set(o,l)}this._initializeOwner(i.owner)}setUniforms(e,n){for(const[i,r]of Object.entries(e)){const s=i,a=this.shaderBlockWriters.get(s)?.getFlatUniformValues(r||{});this.uniformBlocks.get(s)?.setUniforms(a||{})}this.updateUniformBuffers(n)}getUniformBufferByteLength(e){const n=this.shaderBlockLayouts.get(e)?.byteLength||0;return Math.max(n,t1)}getUniformBufferData(e){const n=this.uniformBlocks.get(e)?.getAllUniforms()||{};return this.shaderBlockWriters.get(e)?.getData(n)||new Uint8Array(0)}createUniformBuffer(e,n){n&&this.setUniforms(n);const i=this.getUniformBufferByteLength(e),r=this.device.createBuffer({usage:j.UNIFORM|j.COPY_DST,byteLength:i}),s=this.getUniformBufferData(e);return r.write(s),r}getManagedUniformBuffer(e){if(!this.uniformBuffers.get(e)){const n=this.getUniformBufferByteLength(e),i=this.device.createBuffer({usage:j.UNIFORM|j.COPY_DST,byteLength:n})._initializeOwner(this);this.uniformBuffers.set(e,i)}return this.uniformBuffers.get(e)}updateUniformBuffers(e){let n=!1;for(const i of this.uniformBlocks.keys()){const r=this.updateUniformBuffer(i,e);n||=r}return n&&O.log(3,`UniformStore.updateUniformBuffers(): ${n}`)(),n}updateUniformBuffer(e,n){const i=this.uniformBlocks.get(e);let r=this.uniformBuffers.get(e),s=!1;if(r&&i?.needsRedraw){s||=i.needsRedraw;const o=this.getUniformBufferData(e);if(r=this.uniformBuffers.get(e),r&&(n?this.device.writeBufferViaCommandEncoder(n,r,o):r.write(o)),O.level>=4){const a=this.uniformBlocks.get(e)?.getAllUniforms();O.log(4,`Writing to uniform buffer ${String(e)}`,o,a)()}}return s}}function n1(t){return t.type==="webgpu"?"wgsl-uniform":"std140"}function Ha(t){return t.attributes?t.attributes.map(e=>e.attribute):[t.name]}function i1(t){return Object.fromEntries(t.attributes.map(e=>[e.name,e.location]))}function lf(t){let e=1/0;for(const n of t)n!==void 0&&(e=Math.min(e,n));return e}function r1(t,e,n){s1(e);const i=new Map;for(const r of e){const s=o1(r);if(r.attributes)for(const o of r.attributes)i.has(o.attribute)||i.set(o.attribute,{bufferName:r.name,stepMode:r.stepMode,vertexFormat:o.format,byteOffset:o.byteOffset,byteStride:s});else r.format&&!i.has(r.name)&&i.set(r.name,{bufferName:r.name,stepMode:r.stepMode,vertexFormat:r.format,byteOffset:0,byteStride:s})}return t.attributes.map(r=>{const s=i.get(r.name);!s&&n?.warnOnMissingBufferLayout&&O.warn(`layout for attribute "${r.name}" not present in buffer layout`)();const o=Si.getAttributeShaderTypeInfo(r.type),a=s?.vertexFormat||At.getCompatibleVertexFormat(o);return{attributeName:r.name,bufferName:s?.bufferName||r.name,location:r.location,vertexFormat:a,byteOffset:s?.byteOffset??0,byteStride:s?.byteStride??At.getVertexFormatInfo(a).byteLength,stepMode:s?.stepMode||r.stepMode||(r.name.startsWith("instance")?"instance":"vertex")}}).sort((r,s)=>r.location-s.location)}function s1(t){for(const e of t)(e.attributes&&e.format||!e.attributes&&!e.format)&&O.warn(`BufferLayout ${e.name} must have either 'attributes' or 'format' field`)()}function o1(t){if(typeof t.byteStride=="number")return t.byteStride;if(t.attributes){let e=0;for(const n of t.attributes)e+=At.getVertexFormatInfo(n.format).byteLength;return e}return At.getVertexFormatInfo(t.format).byteLength}function a1(t,e){const n={},i=r1(t,e,{warnOnMissingBufferLayout:!0});for(const r of i){const s=c1(t,r);n[r.attributeName]=s}return n}function c1(t,e){const n=l1(t,e.attributeName),i=Si.getAttributeShaderTypeInfo(n.type),r=e.vertexFormat,s=At.getVertexFormatInfo(r);return{attributeName:e.attributeName,bufferName:e.bufferName,location:n.location,shaderType:n.type,primitiveType:i.primitiveType,shaderComponents:i.components,vertexFormat:r,bufferDataType:s.type,bufferComponents:s.components,normalized:s.normalized,integer:i.integer,stepMode:e.stepMode,byteOffset:e.byteOffset,byteStride:e.byteStride}}function l1(t,e){const n=t.attributes.find(i=>i.name===e);return n||O.warn(`shader layout attribute "${e}" not present in shader`)(),n||null}class u1{name;playing=!0;speed=1;startTime=0;constructor(e={}){this.name=e.name||"unnamed",Object.assign(this,e)}setTime(e){if(!this.playing)return;const i=(e/1e3-this.startTime)*this.speed;this.applyTime(i)}}class f1{clips;animations;constructor(e){this.clips=e,this.animations=e}animate(e){O.warn(`${this.constructor.name}#animate is deprecated. Use ${this.constructor.name}#setTime instead`)(),this.setTime(e)}setTime(e){this.clips.forEach(n=>n.setTime(e))}getAnimations(){return this.clips}}function h1(t,e,n="vector"){const{input:i,output:r,interpolation:s="LINEAR"}=e;if(!i.length||!r.length||!Number.isFinite(t))return null;const o=i.length-1;if(t<=i[0]||o===0)return Xo(r,s,0,n);if(t>=i[o])return Xo(r,s,o,n);let a=0,c=o;for(;c-a>1;){const d=Math.floor((a+c)/2);i[d]<=t?a=d:c=d}const l=i[a],f=i[c]-l;if(f<=0||s==="STEP")return Xo(r,s,a,n);const h=(t-l)/f;switch(s){case"LINEAR":{const d=r[a],p=r[c];return!d||!p?null:n==="quaternion"?ja(d,p,h):d1(d,p,h)}case"CUBICSPLINE":{const d=r[a*3+1],p=r[a*3+2],m=r[c*3],g=r[c*3+1];if(!d||!p||!m||!g)return null;const y=p1(d,p,m,g,f,h);return n==="quaternion"?oi(y):y}default:return null}}function ja(t,e,n){const i=oi(t),r=oi(e);let s=i.reduce((f,h,d)=>f+h*r[d],0);const o=s<0?-1:1;if(s=Math.min(Math.abs(s),1),s>.9995)return oi(i.map((f,h)=>f+n*(r[h]*o-f)));const a=Math.acos(s),c=Math.sin(a),l=Math.sin((1-n)*a)/c,u=Math.sin(n*a)/c*o;return oi(i.map((f,h)=>f*l+r[h]*u))}function Xo(t,e,n,i){const r=t[e==="CUBICSPLINE"?n*3+1:n];return r?i==="quaternion"?oi(r):[...r]:null}function d1(t,e,n){return t.map((i,r)=>(1-n)*i+n*e[r])}function p1(t,e,n,i,r,s){const o=s*s,a=o*s;return t.map((c,l)=>(2*a-3*o+1)*c+(a-2*o+s)*e[l]*r+(-2*a+3*o)*i[l]+(a-o)*n[l]*r)}function oi(t){const e=Math.hypot(...t);return e>0?t.map(n=>n/e):[0,0,0,1]}class tr{name;times;values;interpolation;valueType;binding;constructor(e){this.name=e.name||e.binding.id||"unnamed",this.times=e.times,this.values=e.values,this.interpolation=e.interpolation||"LINEAR",this.valueType=e.valueType||"vector",this.binding=e.binding}get duration(){return this.times[this.times.length-1]||0}get sampler(){return{input:this.times,output:this.values,interpolation:this.interpolation}}evaluate(e){return h1(e,this.sampler,this.valueType)}}class jc{name;tracks;duration;constructor(e){this.name=e.name||"unnamed",this.tracks=e.tracks,this.duration=e.duration??Math.max(0,...e.tracks.map(n=>n.duration))}}class m1{clip;mixer;time=0;timeScale;weight;loop;repetitions;paused=!1;playing=!1;elapsedTime=0;fade=null;constructor(e,n,i={}){this.mixer=e,this.clip=n,this.loop=i.loop||"repeat",this.repetitions=i.repetitions??Number.POSITIVE_INFINITY,this.timeScale=i.timeScale??1,this.weight=i.weight??1}play(){return this.playing=!0,this.paused=!1,this}pause(){return this.paused=!0,this}resume(){return this.playing=!0,this.paused=!1,this}stop(){return this.playing=!1,this.paused=!1,this.fade=null,this.reset()}reset(){return this.elapsedTime=0,this.time=0,this}setTime(e){return this.elapsedTime=e,this.time=this.resolveLocalTime(e),this}setLoop(e,n=Number.POSITIVE_INFINITY){return this.loop=e,this.repetitions=n,this.time=this.resolveLocalTime(this.elapsedTime),this}setEffectiveWeight(e){return this.weight=Math.max(0,e),this.fade=null,this}setEffectiveTimeScale(e){return this.timeScale=e,this}fadeIn(e){return this.scheduleFade(1,e)}fadeOut(e){return this.scheduleFade(0,e)}crossFadeTo(e,n){return e.weight=0,e.play().fadeIn(n),this.fadeOut(n)}crossFadeFrom(e,n){return e.crossFadeTo(this,n),this}advance(e){!this.playing||this.paused||(this.advanceFade(Math.abs(e)),this.elapsedTime+=e*this.timeScale,this.time=this.resolveLocalTime(this.elapsedTime),this.hasFinished()&&(this.playing=!1))}get shouldApply(){return(this.playing||this.hasFinished())&&this.weight>0}scheduleFade(e,n){return n<=0?(this.weight=e,this.fade=null,this):(this.fade={duration:n,elapsedTime:0,startWeight:this.weight,endWeight:e},this)}advanceFade(e){if(!this.fade)return;this.fade.elapsedTime+=e;const n=Math.min(this.fade.elapsedTime/this.fade.duration,1);this.weight=this.fade.startWeight+(this.fade.endWeight-this.fade.startWeight)*n,n===1&&(this.fade=null)}hasFinished(){const e=this.clip.duration;return e<=0?this.loop==="once":this.loop==="once"?this.elapsedTime>=e||this.elapsedTime<0:Number.isFinite(this.repetitions)&&Math.abs(this.elapsedTime)>=e*this.repetitions}resolveLocalTime(e){const n=this.clip.duration;if(n<=0)return 0;if(this.loop==="once")return Math.min(Math.max(e,0),n);if(Number.isFinite(this.repetitions)&&Math.abs(e)>=n*this.repetitions)return this.loop==="ping-pong"&&this.repetitions%2===0||e<0?0:n;const i=e>=0&&e<n?e:(e%n+n)%n;if(this.loop==="repeat")return i;const r=Math.floor(e/n);return Math.abs(r%2)===0?i:n-i}}class Wc{time=0;timeScale=1;clips=new Map;actions=new Map;initialValues=new Map;constructor(e=[]){e.forEach(n=>this.addClip(n))}addClip(e){return this.clips.set(e.name,e),this}clipAction(e,n){const i=typeof e=="string"?this.clips.get(e):e;if(!i)throw new Error(`Unknown animation clip: ${e}`);this.addClip(i);let r=this.actions.get(i);return r||(r=new m1(this,i,n),this.actions.set(i,r)),r}getAction(e){const n=this.clips.get(e);return n?this.actions.get(n):void 0}update(e){return this.advance(e),this.applyValues(),this}advance(e){const n=e*this.timeScale;return this.time+=n,this.actions.forEach(i=>i.advance(n)),this}setTime(e){return this.time=e,this.actions.forEach(n=>{n.paused||n.setTime(e*n.timeScale)}),this.applyValues(),this}stopAllAction(){return this.actions.forEach(e=>e.stop()),this}applyValues(){const e=new Map;this.actions.forEach(n=>{!n.shouldApply&&!(n.playing&&n.weight===0)||n.clip.tracks.forEach(i=>{const r=i.evaluate(n.time);if(!r)return;const s=i.binding.id||i.binding;if(!this.initialValues.has(s)){const l=i.binding.getValue?.();l&&this.initialValues.set(s,[...l])}if(n.weight===0&&!this.initialValues.has(s))return;const o=e.get(s);if(!o){e.set(s,{binding:i.binding,value:[...r],valueType:i.valueType,weight:n.weight});return}if(n.weight===0)return;const a=o.weight+n.weight,c=n.weight/a;o.value=i.valueType==="quaternion"?ja(o.value,r,c):o.value.map((l,u)=>l+(r[u]-l)*c),o.weight=a})}),e.forEach(({binding:n,value:i,valueType:r,weight:s},o)=>{const a=s<1?this.initialValues.get(o):void 0;a&&a.length===i.length&&(i=r==="quaternion"?ja(a,i,s):i.map((c,l)=>a[l]+(c-a[l])*s)),n.setValue(i)})}}function uf(t,e,n={},i){const r=(d,p=0)=>({layout:null,estimatedByteLength:p,fallbackReason:d});if(n.enabled===!1)return r("disabled");if(!t.length)return r("no-animations");const s=n.sampleRate??30,o=n.maxFrames??8192,a=n.maxBytes??64*1024*1024;if(!Number.isFinite(s)||s<=0||!Number.isSafeInteger(o)||o<=0||!Number.isSafeInteger(a)||a<=0)return r("invalid-options");if(new Set(t.map(d=>d.name)).size!==t.length)return r("unsupported-scene");let c=0;const l=[];for(const{name:d,duration:p}of t){if(!Number.isFinite(p)||p<0)return r("invalid-animation");const m=Math.max(1,Math.ceil(p*s)+1);if(!Number.isSafeInteger(m)||c+m>o)return r("frame-budget");l.push({name:d,duration:p,frameOffset:c,frameCount:m}),c+=m}let u=0,f=0,h=0;for(const{jointCount:d,morphTargetCount:p,count:m=1}of e){if(!Number.isSafeInteger(d)||d<0||!Number.isSafeInteger(p)||p<0||!Number.isSafeInteger(m)||m<1)return r("invalid-options");const g=Kc(d,p),y=c*g*16;h=Math.max(h,g),f=Math.max(f,y),u+=y*m}if(!Number.isSafeInteger(u)||u>a)return r("byte-budget",u);if(i?.type==="webgpu"){if(f>Math.min(i.limits.maxBufferSize,i.limits.maxStorageBufferBindingSize))return r("buffer-limit",u)}else if(i&&(h>i.limits.maxTextureDimension2D||c>i.limits.maxTextureDimension2D))return r("texture-limit",u);return{layout:{sampleRate:s,frameCount:c,clips:l},estimatedByteLength:u}}function Kc(t,e){return 4+t*4+e}function ff(t,e,n){const i=Math.min(Math.max(e,0)*n,t.frameCount-1),r=Math.floor(i),s=Math.min(r+1,t.frameCount-1);return[t.frameOffset+r,t.frameOffset+s,i-r]}const Yo={};function lo(t="id"){Yo[t]=Yo[t]||1;const e=Yo[t]++;return`${t}-${e}`}function Zo(t,e){if(!t)throw new Error(e)}class Wa extends ft{id;matrix=new J;display=!0;selectable=!0;hoverable=!0;position=new ve;rotation=new ve;scale=new ve(1,1,1);metadata={};userData={};props={};constructor(e={}){super();const{id:n}=e;this.id=n||lo(this.constructor.name),this._setScenegraphNodeProps(e),this._initializeOwner(e.owner)}getBounds(){return null}delete(){this.destroy()}setProps(e){return this._setScenegraphNodeProps(e),this}toString(){return`{type: ScenegraphNode, id: ${this.id})}`}setPosition(e){return Zo(e.length===3,"setPosition requires vector argument"),this.position=e,this}setRotation(e){return Zo(e.length===3||e.length===4,"setRotation requires vector argument"),this.rotation=e,this}setScale(e){return Zo(e.length===3,"setScale requires vector argument"),this.scale=e,this}setMatrix(e,n=!0){n?this.matrix.copy(e):this.matrix=e}setMatrixComponents(e){const{position:n,rotation:i,scale:r,update:s=!0}=e;return n&&this.setPosition(n),i&&this.setRotation(i),r&&this.setScale(r),s&&this.updateMatrix(),this}updateMatrix(){if(this.matrix.identity(),this.matrix.translate(this.position),this.rotation.length===4){const e=new J().fromQuaternion(this.rotation);this.matrix.multiplyRight(e)}else this.matrix.rotateXYZ(this.rotation);return this.matrix.scale(this.scale),this}update({position:e,rotation:n,scale:i}={}){return e&&this.setPosition(e),n&&this.setRotation(n),i&&this.setScale(i),this.updateMatrix(),this}getCoordinateUniforms(e,n){n=n||this.matrix;const i=new J(e).multiplyRight(n),r=i.invert(),s=r.transpose();return{viewMatrix:e,modelMatrix:n,objectMatrix:n,worldMatrix:i,worldInverseMatrix:r,worldInverseTransposeMatrix:s}}_setScenegraphNodeProps(e){e.selectable!==void 0&&(this.selectable=e.selectable),e.hoverable!==void 0&&(this.hoverable=e.hoverable),e.display!==void 0&&(this.display=e.display),e?.position&&this.setPosition(e.position),e?.rotation&&this.setRotation(e.rotation),e?.scale&&this.setScale(e.scale),this.updateMatrix(),e?.matrix&&this.setMatrix(e.matrix),Object.assign(this.props,e)}}function uo(){return[[1/0,1/0,1/0],[-1/0,-1/0,-1/0]]}function fo(t,e,n){const i=new J().copy(n);for(let r=0;r<8;r++){const s=new ve(e[r&1?1:0][0],e[r&2?1:0][1],e[r&4?1:0][2]);i.transformAsPoint(s,s);for(let o=0;o<3;o++)t[0][o]=Math.min(t[0][o],s[o]),t[1][o]=Math.max(t[1][o],s[o])}}function qc(t){return Number.isFinite(t[0][0])}class Ce extends Wa{children=[];transformSource;constructor(e={}){e=Array.isArray(e)?{children:e}:e;const{children:n=[]}=e;O.assert(n.every(i=>i instanceof Wa),"every child must an instance of ScenegraphNode"),super({...e,owner:void 0}),this.transformSource=e.transformSource??null,this._initializeOwner(e.owner);try{this.add(n)}catch(i){for(const r of this.children)r.owner===this&&r.transferOwnershipTo(void 0);throw this.destroy(),i}}getBounds(){const e=uo();return this.traverse((n,{worldMatrix:i})=>{const r=n.getBounds();if(!r)return;const s=new J(i).multiplyRight(n.matrix);fo(e,r,s)}),qc(e)?e:null}onDestroy(){this.children=[]}add(...e){O.assert(!this.destroyed,"Cannot add children to a destroyed group");for(const n of e)Array.isArray(n)?this.add(...n):this.children.push(this.adopt(n));return this}remove(e){const n=this.children,i=n.indexOf(e);return i>-1&&n.splice(i,1),this}removeAll(){return this.children=[],this}findNode(e){const n=this.findNodes(e);if(n.length>1)throw new Error(`Ambiguous scenegraph path: ${e} (${n.length} matches)`);return n[0]}findNodes(e){const n=e.startsWith("/"),i=e==="/"?[]:(n?e.slice(1):e).split("/").map(c=>{if(!c||/~(?![01])/.test(c))throw new Error(`Invalid scenegraph path: ${e}`);return c.replace(/~1/g,"/").replace(/~0/g,"~")}),r=[],s=[],o=new Set,a=[{node:this,depth:0}];for(;a.length;){const{node:c,depth:l}=a.pop();if(c.destroyed)continue;G(!o.has(c)),o.add(c),s.length=l,s.push(c.id);const u=s.length-i.length;if((n?u===1:u>=0)&&i.every((f,h)=>f===s[u+h])&&r.push(c),c instanceof Ce)for(let f=c.children.length-1;f>=0;f--)a.push({node:c.children[f],depth:l+1})}return r}traverse(e,{worldMatrix:n=new J}={}){if(this.destroyed||!this.display)return;const i=new J(n).multiplyRight(this.matrix);for(const r of this.children)r.destroyed||!r.display||(r instanceof Ce?r.traverse(e,{worldMatrix:i}):e(r,{worldMatrix:i}))}traverseDepthSorted(e,{viewMatrix:n,worldMatrix:i=new J,order:r="back-to-front"}){const s=new J(n),o=[];this.traverse((c,l)=>{const u=c.getBounds(),f=new J(l.worldMatrix).multiplyRight(c.matrix);o.push({node:c,context:{worldMatrix:f,bounds:u,depth:g1(u,f,s)},index:o.length})},{worldMatrix:new J(i)});const a=r==="back-to-front"?-1:1;o.sort((c,l)=>a*(c.context.depth-l.context.depth)||c.index-l.index);for(const{node:c,context:l}of o)e(c,l)}preorderTraversal(e,{worldMatrix:n=new J}={}){if(this.destroyed)return;const i=new J(n).multiplyRight(this.matrix);e(this,{worldMatrix:i});for(const r of this.children)r.destroyed||(r instanceof Ce?r.preorderTraversal(e,{worldMatrix:i}):e(r,{worldMatrix:i}))}}function g1(t,e,n){const i=t?new ve(t[0]).add(t[1]).scale(.5):new ve;return e.transformAsPoint(i,i),n.transformAsPoint(i,i),-i[2]}class an extends Wa{model;gpuAnimation;instanceMatrices;bounds=null;constructor(e){super({...e,owner:void 0}),this.model=e.model,this.gpuAnimation=e.gpuAnimation,this.instanceMatrices=e.instanceMatrices||null,this.bounds=e.bounds?this.instanceMatrices?b1(e.bounds,this.instanceMatrices):e.bounds:null,this.setProps(e),this._initializeOwner(e.owner);try{this.adopt(this.model),this.gpuAnimation&&this.adopt(this.gpuAnimation)}catch(n){throw this.destroy(),n}}getBounds(){return this.bounds}draw(e){return!this.destroyed&&this.model.draw(e)}}function b1(t,e){const n=uo();for(const i of e)fo(n,t,i);return qc(n)?n:null}const y1=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype),Symbol.toStringTag).get;function v1(t){return ArrayBuffer.isView(t)?y1.call(t):void 0}function hf(t){const e=v1(t);return e!==void 0&&e!=="BigInt64Array"&&e!=="BigUint64Array"}let _1=0,x1=class{constructor(e){this.userData={},this.id=e.id||`geometry-${++_1}`,this.topology=e.topology,this.attributes={};let n=e.indices?df(e.indices):void 0;for(const[i,r]of Object.entries(e.attributes||{})){const s=df(r);if((i==="POSITION"||i==="positions")&&(s.size||(s.size=3)),i==="indices"){if(n)throw new Error("Geometry has multiple index attributes");n=s}else this.attributes[i]=s}if(n){if(!(n.value instanceof Uint16Array||n.value instanceof Uint32Array))throw new Error("Geometry indices must be a Uint16Array or Uint32Array");n.size=1,this.indices=n,S1(n,this.attributes)}if(this.vertexCount=e.vertexCount??w1(this.attributes,this.indices),!Number.isInteger(this.vertexCount)||this.vertexCount<0)throw new Error("Geometry vertexCount must be a non-negative integer")}getVertexCount(){return this.vertexCount}getAttributes(){return this.indices?{indices:this.indices,...this.attributes}:this.attributes}};function df(t){const e=hf(t)?{value:t}:{...t};if(!hf(e.value))throw new Error("Geometry attributes must contain a typed-array value");if(e.size!==void 0&&(!Number.isInteger(e.size)||e.size<1))throw new Error("Geometry attribute size must be a positive integer");if(e.size&&e.value.length%e.size!==0)throw new Error("Geometry attribute length must be divisible by its size");return e}function S1(t,e){let n=-1;for(const i of t.value)n=Math.max(n,Number(i));for(const[i,r]of Object.entries(e))if(!r.constant&&r.size){const s=r.value.length/r.size;if(n>=s)throw new Error(`Geometry index ${n} exceeds ${i} vertex count ${s}`)}}function w1(t,e){if(e)return e.value.length;let n=1/0;for(const i of Object.values(t))!i.constant&&i.size&&(n=Math.min(n,i.value.length/i.size));if(!Number.isFinite(n))throw new Error("Geometry has no countable attributes");return n}class Xc extends x1{bufferLayout;constructor(e){const n={},i=new Map;for(const[o,a]of Object.entries(e.attributes)){const c=Rr(o),l=i.get(c);l&&delete n[l],i.set(c,o),n[o]=a}const r=e.indices,s=r instanceof Uint8Array?new Uint16Array(r):r&&!ArrayBuffer.isView(r)&&r.value instanceof Uint8Array?{...r,value:new Uint16Array(r.value)}:r;super({...e,attributes:n,indices:s});for(const[o,a]of Object.entries(n))!ArrayBuffer.isView(a)&&Object.isExtensible(a)&&o!=="indices"&&(Object.assign(a,this.attributes[o]),this.attributes[o]=a);this.bufferLayout=e.bufferLayout||ip(this.attributes)}}function Rr(t){switch(t){case"POSITION":return"positions";case"NORMAL":return"normals";case"TEXCOORD_0":return"texCoords";case"TEXCOORD_1":return"texCoords1";case"COLOR_0":return"colors";default:return t}}function ip(t){const e=[];for(const[n,i]of Object.entries(t)){if(!i)continue;const{value:r,size:s,normalized:o}=i;if(s===void 0)throw new Error(`Attribute ${n} is missing a size`);e.push({name:Rr(n),format:At.getVertexFormatFromAttribute(r,s,o)})}return e}function rp(t,e={}){const n=e.bufferName||"geometry";if(M1(t,n))return t;const i=e.minAttributeAlignment||4,r=e.padThreeComponentVertexFormats?Jo(i,4):i,s=T1(t,e.attributes),o=[];let a=0,c=1/0;for(const[f,h]of s){if(!h)continue;if(h.constant)throw new Error(`Attribute ${f} is constant`);const{value:d,size:p,normalized:m}=h;if(!ArrayBuffer.isView(d))throw new Error(`Attribute ${f} is missing typed array data`);if(p===void 0)throw new Error(`Attribute ${f} is missing a size`);let g=At.getVertexFormatFromAttribute(d,p,m);const y=At.getVertexFormatInfo(g);let{byteLength:v}=y,b;if(e.padThreeComponentVertexFormats&&y.webglOnly){const _=gi.getDataTypeInfo(y.type);g=At.makeVertexFormat(_.signedType,4,_.normalized),v=_.byteLength*4,b=_.normalized?2**(_.byteLength*8-Number(_.signed))-1:1}a=Jo(a,r),o.push({sourceName:f,attributeName:Rr(f),value:d,size:p,format:g,byteOffset:a,byteLength:v,wComponentValue:b}),a+=v;const x=d.length/p;if(!Number.isInteger(x))throw new Error(`Attribute ${f} length is not divisible by size`);c=Math.min(c,x)}if(o.length===0||!Number.isFinite(c))throw new Error(`Geometry ${t.id} has no interleavable attributes`);const l=Jo(a,r),u=new ArrayBuffer(c*l);for(const f of o)A1(u,c,l,f);return new Xc({id:t.id,topology:t.topology||"triangle-list",vertexCount:t.vertexCount,indices:t.indices,attributes:{[n]:{value:new Uint8Array(u),size:l,byteStride:l}},bufferLayout:[{name:n,stepMode:"vertex",byteStride:l,attributes:o.map(f=>({attribute:f.attributeName,format:f.format,byteOffset:f.byteOffset}))}]})}function M1(t,e){if(t.bufferLayout?.length!==1)return!1;const n=t.bufferLayout[0];return n.name===e&&!!n.attributes?.length&&!!t.attributes[e]}function T1(t,e){const n=new Map,i=e||Object.keys(t.attributes);for(const r of i){const s=t.attributes[r];s&&n.set(Rr(r),[r,s])}return Array.from(n.values())}function A1(t,e,n,i){const r=i.value.constructor,s=r.BYTES_PER_ELEMENT;if(i.byteOffset%s!==0||n%s!==0)throw new Error(`Attribute ${i.sourceName} is not aligned to its component type`);const o=new r(t),a=i.value,c=i.byteOffset/s,l=n/s,{wComponentValue:u}=i;if(u!==void 0){for(let f=0;f<e;f++){const h=f*3,d=f*l+c;o[d]=a[h],o[d+1]=a[h+1],o[d+2]=a[h+2],o[d+3]=u}return}for(let f=0;f<e;f++){const h=f*i.size,d=f*l+c;for(let p=0;p<i.size;p++)o[d+p]=a[h+p]}}function Jo(t,e){return Math.ceil(t/e)*e}function Yc(t){const e=t.value;if(e instanceof Float32Array)return e;const n=new Float32Array(e.length),i=sp(e),r=e instanceof Int8Array||e instanceof Int16Array||e instanceof Int32Array;for(let s=0;s<e.length;s++){const o=Number(e[s]);n[s]=t.normalized&&i?r?Math.max(o/i,-1):o/i:o}return n}function C1(t,e,n){const i={};for(const r of["POSITION","NORMAL","TANGENT"]){const s=t[r];if(!s)continue;const o=new Float32Array(s),a=r==="TANGENT"?4:3,c=Math.floor(s.length/a);for(let l=0;l<Math.min(e.length,n.length);l++){const u=n[l],f=e[l][r];if(!u||!f)continue;const h=r==="TANGENT"&&f.length===c*4?4:3;for(let d=0;d<c;d++){const p=d*a,m=d*h;for(let g=0;g<3;g++)o[p+g]+=(f[m+g]||0)*u}}r!=="POSITION"&&L1(o,a),i[r]=o}return i}function I1(t,e,n,i){const r={};for(const f of["POSITION","NORMAL","TANGENT"]){const h=e.attributes[f];h&&(r[f]=Yc(h))}const s=C1(r,n,i),o={};for(const[f,h]of Object.entries(e.attributes))h&&(o[f]=h);for(const f of["POSITION","NORMAL","TANGENT"]){const h=s[f],d=o[f];h&&d&&(o[f]={...d,value:E1(d,h)})}const a=new Xc({id:e.id,topology:e.topology||"triangle-list",vertexCount:e.vertexCount,indices:e.indices,attributes:o,bufferLayout:e.bufferLayout}),l=rp(a).attributes.geometry?.value,u=t._gpuGeometry?.attributes.geometry||t.bufferAttributes.geometry;if(l&&u){u.write(l);return}for(const f of["POSITION","NORMAL","TANGENT"]){const h=s[f];if(h){const d=f==="POSITION"?"positions":f==="NORMAL"?"normals":"TANGENT";t.bufferAttributes[d]?.write(h)}}}function E1(t,e){if(t.value instanceof Float32Array)return e;const n=t.value.slice(),i=sp(n),r=n instanceof Int8Array||n instanceof Int16Array||n instanceof Int32Array;for(let s=0;s<e.length;s++){const o=e[s];n[s]=t.normalized&&i?Math.round(Math.max(r?-1:0,Math.min(1,o))*i):o}return n}function sp(t){return t instanceof Int8Array?127:t instanceof Uint8Array||t instanceof Uint8ClampedArray?255:t instanceof Int16Array?32767:t instanceof Uint16Array?65535:t instanceof Int32Array?2147483647:t instanceof Uint32Array?4294967295:0}function L1(t,e){for(let n=0;n<t.length;n+=e){const i=Math.hypot(t[n],t[n+1],t[n+2]);i>0&&(t[n]/=i,t[n+1]/=i,t[n+2]/=i)}}function op(t,e){t.userData.morphWeights=[...e];const n=t.userData.morphMeshes||[];for(const i of n)i.preorderTraversal(r=>{if(!(r instanceof an))return;const s=r.userData.morphTargets;if(!s)return;const o=r.userData.morphWeightTransport;if(o){R1(o,e),r.userData.morphWeights=[...e];return}I1(r.model,s.geometry,s.targets,e),r.userData.morphWeights=[...e]})}function R1(t,e){t.values.fill(0),t.values.set(e.slice(0,t.values.length)),t.data instanceof j?t.data.write(t.values):t.data.writeData(t.values,{width:t.packedTargetCount,height:1})}function ap(t,e,n={}){return{id:n.id,...e==="translation"||e==="rotation"||e==="scale"||e==="weights"?{poseTarget:{node:t,property:e}}:{},getValue:()=>{switch(e){case"translation":return Array.from(t.position);case"rotation":return Array.from(t.rotation);case"scale":return Array.from(t.scale);case"weights":return Array.from(t.userData.morphWeights??[]);case"visibility":return[t.display?1:0];case"selectable":return[t.selectable?1:0];case"hoverable":return[t.hoverable?1:0]}},setValue:i=>{switch(e){case"translation":t.setPosition(i).updateMatrix();break;case"rotation":t.setRotation(i).updateMatrix();break;case"scale":t.setScale(i).updateMatrix();break;case"weights":op(t,i);break;case"selectable":t.setProps({selectable:i[0]!==0});break;case"hoverable":t.setProps({hoverable:i[0]!==0});break;case"visibility":t.setProps({display:i[0]!==0}),n.onVisibilityChange?.();break}}}}function cp(t){const{joints:e,meshNode:n,worldMatrices:i,inverseBindMatrices:r,target:s}=t,o=e.length,a=s&&s.length===o*16?s:new Float32Array(o*16),c=n?i.get(n)||n.matrix:void 0,l=c?new J(c).invert():null;for(let u=0;u<o;u++){const f=e[u],h=i.get(f)||f.matrix,d=l?new J(l).multiplyRight(h):new J(h),p=u*16;if(r&&r.length>=p+16){const m=new J;for(let g=0;g<16;g++)m[g]=r[p+g];d.multiplyRight(m)}a.set(d,p)}return a}class N1 extends ft{layout;animationJointCount;morphTargetCount;animationFrames;animationFrameValues;animationFrameStride;animationParameters;animationParameterBuffer;animationBlend;animationBlendBuffer;constructor(e,n,i,r,s=1,o="scenegraph-animation"){super(),this.layout=n,this.animationJointCount=i,this.morphTargetCount=r,this.animationFrameStride=Kc(i,r),this.animationFrameValues=new Float32Array(n.frameCount*this.animationFrameStride*4),this.animationParameters=new Float32Array(s*4),this.animationBlend=new Float32Array(s*4);try{this.animationFrames=this.adopt(Ka(e,`${o}-frames`,this.animationFrameValues,this.animationFrameStride,n.frameCount)),this.animationParameterBuffer=this.adopt(e.createBuffer({id:`${o}-instanceAnimationFrames`,data:this.animationParameters,usage:j.VERTEX|j.COPY_DST})),this.animationBlendBuffer=this.adopt(e.createBuffer({id:`${o}-instanceAnimationBlend`,data:this.animationBlend,usage:j.VERTEX|j.COPY_DST}))}catch(a){throw this.destroy(),a}}get defines(){return{HAS_GPU_CROWD_ANIMATION:!0,CROWD_ANIMATION_FRAME_STRIDE:this.animationFrameStride}}get bindings(){return{gpuAnimationFrames:this.animationFrames}}get attributes(){return{instanceAnimationFrames:this.animationParameterBuffer,instanceAnimationBlend:this.animationBlendBuffer}}get bufferLayout(){return[{name:"instanceAnimationFrames",format:"float32x4",stepMode:"instance"},{name:"instanceAnimationBlend",format:"float32x4",stepMode:"instance"}]}upload(){this.animationFrames instanceof j?this.animationFrames.write(this.animationFrameValues):this.animationFrames.writeData(this.animationFrameValues,{width:this.animationFrameStride,height:this.layout.frameCount})}}function Ka(t,e,n,i,r){if(t.type==="webgpu")return t.createBuffer({id:e,data:n,usage:j.STORAGE|j.COPY_DST});const s=t.createTexture({id:e,format:"rgba32float",width:i,height:r,usage:fe.SAMPLE|fe.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}});try{return s.writeData(n,{width:i,height:r}),s}catch(o){throw s.destroy(),o}}function P1(t){return new jc({name:t.name,duration:t.duration,tracks:t.tracks.filter(e=>!e.binding.poseTarget)})}function B1({scenes:t,clips:e,layout:n,targets:i,skins:r=[]}){const s=new Map,o=h=>{const d=s.get(h);if(d)return d;const p=new Ce({id:h.id});s.set(h,p),pf(h,p);for(const m of h.children)m instanceof Ce&&p.add(o(m));return p},a=t.map(o),c=mf(a),l=i.map(({node:h,resources:d,relativeToBindPose:p})=>{const m=s.get(h);G(m&&d.layout===n);const g=r.find(v=>v.node===h);G(!g||!d.animationJointCount||g.joints.length<=d.animationJointCount);const y=g?.joints.map(o);return{pose:m,resources:d,inverseBind:p?new J(c.get(m)).invert():null,joints:y,inverseBindMatrices:g?.inverseBindMatrices}});try{const h=new Wc,d=new Map;for(const p of n.clips){h.stopAllAction();for(const[v,b]of s)pf(v,b);const m=e.find(v=>v.name===p.name);G(m);const g=m.tracks.flatMap(v=>{const b=v.binding.poseTarget,x=b&&s.get(b.node);if(!x||!b)return[];let _=d.get(v.binding);return _||(_=ap(x,b.property,{id:v.binding.id}),d.set(v.binding,_)),[new tr({...v,binding:_})]}),y=h.clipAction(new jc({name:p.name,duration:p.duration,tracks:g})).setLoop("once",1).play();for(let v=0;v<p.frameCount;v++){y.setTime(Math.min(v/n.sampleRate,p.duration)),h.update(0);const b=mf(a);for(const{pose:x,resources:_,inverseBind:w,joints:I,inverseBindMatrices:L}of l){const R=(p.frameOffset+v)*_.animationFrameStride*4,P=_.animationFrameValues,D=b.get(x);P.set(w?new J(w).multiplyRight(D):D,R),I&&_.animationJointCount&&cp({joints:I,meshNode:x,worldMatrices:b,inverseBindMatrices:L,target:P.subarray(R+16,R+16+I.length*16)});const B=x.userData.morphWeights,U=R+16+_.animationJointCount*16;for(let k=0;k<_.morphTargetCount;k++)P[U+k*4]=B?.[k]??0}}}for(const{resources:p}of i)p.upload()}finally{for(const h of s.values())h.destroy()}const u=i.map(h=>h.resources),f=new Map(n.clips.map(h=>[h.name,h]));return h=>O1(h,n,f,u)}function O1(t,e,n,i){const r=t.getAnimations().filter(h=>h.action.shouldApply&&h.action.weight>0);G(r.length<=2);const s=r.find(h=>h.name===t.activeClip)||r[0],o=s&&n.get(s.name)||e.clips[0],a=r.find(h=>h!==s),c=a&&n.get(a.name),l=ff(o,s?.action.time||0,e.sampleRate),u=c&&a?ff(c,a.action.time,e.sampleRate):[0,0,0],f=(s?.action.weight||0)+(a?.action.weight||0);for(const h of i)h.animationParameters.set([...l,s?.action.weight||1]),h.animationBlend.set([...u,c&&a&&f>0?a.action.weight/f:0]),h.animationParameterBuffer.write(h.animationParameters),h.animationBlendBuffer.write(h.animationBlend)}function pf(t,e){e.setProps({position:Array.from(t.position),rotation:Array.from(t.rotation),scale:Array.from(t.scale),matrix:Array.from(t.matrix)}),e.userData.morphWeights=t.userData.morphWeights}function mf(t){const e=new Map;for(const n of t)n.preorderTraversal((i,{worldMatrix:r})=>{i instanceof Ce&&e.set(i,r)});return e}const Rt="(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)",Nt="\\s*",pr=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${Nt}@group\\(\\s*(\\d+)\\s*\\)${Nt}${Rt}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Nt}@binding\\(\\s*(auto|\\d+)\\s*\\)${Nt}${Rt}`,"g")],qa=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${Nt}@group\\(\\s*(\\d+)\\s*\\)${Nt}${Rt}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Nt}@binding\\(\\s*(auto|\\d+)\\s*\\)${Nt}${Rt}`,"g")],D1=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)${Nt}@group\\(\\s*(\\d+)\\s*\\)${Nt}${Rt}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Nt}@binding\\(\\s*(\\d+)\\s*\\)${Nt}${Rt}`,"g")],F1=[new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${Rt}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)\\s*${Rt}`,"g"),new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${Rt}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${Rt}`,"g")];function En(t){const e=t.split("");let n=0,i=0,r=!1,s=!1,o=!1;for(;n<t.length;){const a=t[n],c=t[n+1];if(s){o?o=!1:a==="\\"?o=!0:a==='"'&&(s=!1),n++;continue}if(r){a===`
`||a==="\r"?r=!1:e[n]=" ",n++;continue}if(i>0){if(a==="/"&&c==="*"){e[n]=" ",e[n+1]=" ",i++,n+=2;continue}if(a==="*"&&c==="/"){e[n]=" ",e[n+1]=" ",i--,n+=2;continue}a!==`
`&&a!=="\r"&&(e[n]=" "),n++;continue}if(a==='"'){s=!0,n++;continue}if(a==="/"&&c==="/"){e[n]=" ",e[n+1]=" ",r=!0,n+=2;continue}if(a==="/"&&c==="*"){e[n]=" ",e[n+1]=" ",i=1,n+=2;continue}n++}return e.join("")}function Ti(t,e){const n=En(t),i=[];for(const r of e){r.lastIndex=0;let s;for(s=r.exec(n);s;){const o=r===e[0],a=s.index,c=s[0].length;i.push({match:t.slice(a,a+c),index:a,length:c,bindingToken:s[o?1:2],groupToken:s[o?2:1],accessDeclaration:s[3]?.trim(),name:s[4]}),s=r.exec(n)}}return i.sort((r,s)=>r.index-s.index)}function lp(t,e,n){const i=Ti(t,e);if(!i.length)return t;let r="",s=0;for(const o of i)r+=t.slice(s,o.index),r+=n(o),s=o.index+o.length;return r+=t.slice(s),r}function up(t){return/@binding\(\s*auto\s*\)/.test(En(t))}function U1(t,e){return Ti(t,e===pr||e===qa?F1:e).find(i=>i.bindingToken==="auto")}function V1(t,e={}){const n=fp(t),i=k1(n);if(!i)return null;const r=$1(n,i);if(!r)return null;const s=z1(n,i,r);if(!s)return null;if(e.scanVertexAttributes===!1)return{attributes:[],bindings:s};const o=G1(n,i);if(!o)return null;const a=q1(n,i,r,o,e.vertexEntryPoint);return a?{attributes:a,bindings:s}:null}function fp(t){const e=En(t),n=/[A-Za-z_][A-Za-z0-9_]*|(?:0[xX][0-9A-Fa-f]+|\d+)|[@(){}<>\[\]:,;=]/g,i=[];let r=n.exec(e);for(;r;)i.push({value:r[0],index:r.index}),r=n.exec(e);return i}function k1(t){const e=[];let n=0;for(const i of t){if(i.value==="}"&&n===0)return null;e.push(n),i.value==="{"?n++:i.value==="}"&&n--}return n===0?e:null}function $1(t,e){const n=new Map;for(let i=0;i<t.length;i++){if(e[i]!==0||t[i].value!=="alias")continue;const r=t[i+1]?.value;if(!Nr(r)||t[i+2]?.value!=="="||n.has(r))return null;const s=pp(t,e,i+3,";");if(s<0||s===i+3)return null;n.set(r,Ds(t.slice(i+3,s))),i=s}return n}function G1(t,e){const n=new Map;for(let i=0;i<t.length;i++){if(e[i]!==0||t[i].value!=="struct")continue;const r=t[i+1]?.value,s=i+2;if(!Nr(r)||n.has(r)||t[s]?.value!=="{")return null;const o=Jc(t,s,"{","}");if(o<0)return null;n.set(r,t.slice(s+1,o)),i=o}return n}function z1(t,e,n){const i=[],r=new Set,s=new Set;for(let o=0;o<t.length;o++){if(e[o]!==0||t[o].value!=="var")continue;const a=mp(t,e,o),c=t.slice(a,o),l=Xa(c,"group"),u=Xa(c,"binding");if(l===null||u===null||l===void 0!=(u===void 0))return null;if(l===void 0||u===void 0)continue;let f=o+1,h=[];if(t[f]?.value==="<"){const v=Jc(t,f,"<",">");if(v<0)return null;const b=ho(t.slice(f+1,v),",");if(!b)return null;h=b.map(Ds),f=v+1}const d=t[f]?.value;if(!Nr(d)||t[f+1]?.value!==":")return null;const p=pp(t,e,f+2,";");if(p<0||p===f+2)return null;const m=Zc(Ds(t.slice(f+2,p)),n);if(!m)return null;const g=H1({name:d,group:l,location:u,addressSpace:h,resourceType:m}),y=`${l}:${u}`;if(!g||r.has(y)||s.has(d))return null;i.push(g),r.add(y),s.add(d),o=p}return K1(i),i.sort((o,a)=>o.group-a.group||o.location-a.location||o.name.localeCompare(a.name))}function H1(t){const{name:e,group:n,location:i,addressSpace:r,resourceType:s}=t,o={name:e,group:n,location:i};if(r[0]==="uniform"&&r.length===1)return{...o,type:"uniform"};if(r[0]==="storage"&&r.length<=2){const a=r[1]||"read";return a==="read"?{...o,type:"read-only-storage"}:a==="read_write"?{...o,type:"storage"}:null}return r.length>0?null:s==="sampler"||s==="sampler_comparison"?{...o,type:"sampler",...s==="sampler_comparison"?{samplerType:"comparison"}:{}}:s==="texture_external"?{...o,type:"external-texture"}:j1(o,s)||W1(o,s)}function j1(t,e){const n=/^texture_storage_(1d|2d|2d_array|3d)<([A-Za-z0-9_]+),(read|write|read_write)>$/.exec(e);if(!n)return null;const i={read:"read-only",write:"write-only",read_write:"read-write"}[n[3]];return{...t,type:"storage",format:n[2],access:i,viewDimension:Ya(n[1])}}function W1(t,e){const n=/^texture_(multisampled_)?(1d|2d|2d_array|cube|cube_array|3d)<(f32|i32|u32)>$/.exec(e);if(n){if(n[1]&&n[2]!=="2d")return null;const r={f32:"float",i32:"sint",u32:"uint"}[n[3]];return{...t,type:"texture",viewDimension:Ya(n[2]),sampleType:r,multisampled:!!n[1]}}const i=/^texture_depth_(multisampled_)?(2d|2d_array|cube|cube_array)$/.exec(e);return!i||i[1]&&i[2]!=="2d"?null:{...t,type:"texture",viewDimension:Ya(i[2]),sampleType:"depth",multisampled:!!i[1]}}function K1(t){for(const e of t){if(e.type!=="sampler"||e.samplerType||!e.name.endsWith("Sampler"))continue;const n=e.name.slice(0,-7);t.find(r=>r.type==="texture"&&r.name===n&&r.group===e.group)?.sampleType==="depth"&&(e.samplerType="non-filtering")}}function q1(t,e,n,i,r){const s=X1(t,e);if(!s)return null;const o=s.filter(d=>d.vertex),a=r?o.find(d=>d.name===r):o.length===1?o[0]:void 0;if(!a)return o.length===0&&!r?[]:null;const c=ho(a.parameters,",");if(!c)return null;const l=[],u=new Set,f=new Set,h=new Set;for(const d of c)if(d.length>0&&!hp({declaration:d,aliases:n,structures:i,attributes:l,attributeLocations:u,attributeNames:f,visitedStructures:h}))return null;return l.sort((d,p)=>d.location-p.location||d.name.localeCompare(p.name))}function X1(t,e){const n=[],i=new Set;for(let r=0;r<t.length;r++){if(e[r]!==0||t[r].value!=="fn")continue;const s=t[r+1]?.value,o=r+2;if(!Nr(s)||i.has(s)||t[o]?.value!=="(")return null;const a=Jc(t,o,"(",")");if(a<0)return null;const c=mp(t,e,r);n.push({name:s,vertex:dp(t.slice(c,r),"vertex"),parameters:t.slice(o+1,a)}),i.add(s),r=a}return n}function hp(t){const{declaration:e,aliases:n,structures:i,attributes:r,attributeLocations:s,attributeNames:o,visitedStructures:a}=t,c=J1(e,":");if(c<1||c===e.length-1)return!1;const l=Q1(e.slice(0,c)),u=Xa(e.slice(0,c),"location"),f=dp(e.slice(0,c),"builtin"),h=Zc(Ds(e.slice(c+1)),n);if(!l||u===null||!h||u!==void 0&&f)return!1;if(u!==void 0){const m=Z1(h);return!m||s.has(u)||o.has(l)?!1:(r.push({name:l,location:u,type:m}),s.add(u),o.add(l),!0)}if(f)return!0;const d=i.get(h);if(!d||a.has(h))return!1;const p=ho(d,",");if(!p)return!1;a.add(h);for(const m of p)if(m.length>0&&!hp({...t,declaration:m}))return!1;return a.delete(h),!0}function Zc(t,e,n=new Set){const i=fp(t);let r="";for(const s of i){const o=e.get(s.value);if(!o){r+=Y1(s.value);continue}if(n.has(s.value))return null;const a=new Set(n);a.add(s.value);const c=Zc(o,e,a);if(!c)return null;r+=c}return r}function Y1(t){const e=/^(vec[234]|mat[234]x[234])([fiuh])$/.exec(t);if(!e)return t;const n={f:"f32",i:"i32",u:"u32",h:"f16"}[e[2]];return`${e[1]}<${n}>`}function Z1(t){return/^(?:i32|u32|f32|f16|vec[234]<(?:i32|u32|f32|f16)>)$/.test(t)?t:null}function Xa(t,e){let n;for(let i=0;i<t.length;i++)if(!(t[i].value!=="@"||t[i+1]?.value!==e)){if(n!==void 0||t[i+2]?.value!=="("||!/^\d+$/.test(t[i+3]?.value||"")||t[i+4]?.value!==")")return null;n=Number(t[i+3].value)}return n}function dp(t,e){return t.some((n,i)=>n.value==="@"&&t[i+1]?.value===e)}function Ya(t){return t.replace("_","-")}function Jc(t,e,n,i){let r=0;for(let s=e;s<t.length;s++)if(t[s].value===n)r++;else if(t[s].value===i&&--r===0)return s;return-1}function ho(t,e){const n=[];let i=0;const r={"(":0,"<":0,"[":0,"{":0},s=Object.keys(r),o={")":"(",">":"<","]":"[","}":"{"};for(let a=0;a<t.length;a++){const c=t[a].value;if(c===e&&s.every(l=>r[l]===0)){n.push(t.slice(i,a)),i=a+1;continue}if(c in r)r[c]++;else if(c in o){const l=o[c];if(r[l]--,r[l]<0)return null}}return s.every(a=>r[a]===0)?(n.push(t.slice(i)),n):null}function J1(t,e){const n=ho(t,e);return n&&n.length===2?n[0].length:-1}function pp(t,e,n,i){for(let r=n;r<t.length;r++)if(e[r]===0&&t[r].value===i)return r;return-1}function mp(t,e,n){for(let i=n-1;i>=0;i--)if(t[i].value===";"&&e[i]===0||t[i].value==="}"&&e[i]===1)return i+1;return 0}function Q1(t){for(let e=t.length-1;e>=0;e--)if(Nr(t[e].value))return t[e].value;return null}function Ds(t){return t.map(e=>e.value).join("")}function Nr(t){return!!(t&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(t))}function Zt(t,e){if(!t){const n=new Error(e||"shaders: assertion failed.");throw Error.captureStackTrace?.(n,Zt),n}}const Qo={number:{type:"number",validate(t,e){return Number.isFinite(t)&&typeof e=="object"&&(e.max===void 0||t<=e.max)&&(e.min===void 0||t>=e.min)}},array:{type:"array",validate(t,e){return Array.isArray(t)||ArrayBuffer.isView(t)}}};function ex(t){const e={};for(const[n,i]of Object.entries(t))e[n]=tx(i);return e}function tx(t){let e=gf(t);if(e!=="object")return{value:t,...Qo[e],type:e};if(typeof t=="object")return t?t.type!==void 0?{...t,...Qo[t.type],type:t.type}:t.value===void 0?{type:"object",value:t}:(e=gf(t.value),{...t,...Qo[e],type:e}):{type:"object",value:null};throw new Error("props")}function gf(t){return Array.isArray(t)||ArrayBuffer.isView(t)?"array":typeof t}function Qc(t){t.map(e=>nx(e))}function nx(t){if(t.instance)return;Qc(t.dependencies||[]);const{propTypes:e={},deprecations:n=[]}=t,i={parsedDeprecations:ix(n),normalizedInjections:{vertex:{},fragment:{}}};e&&(i.propValidators=ex(e)),t.instance=i;let r={};e&&(r=Object.entries(e).reduce((s,[o,a])=>{const c=a?.value;return c&&(s[o]=c),s},{})),t.defaultUniforms={...t.defaultUniforms,...r}}function gp(t,e,n){t.deprecations?.forEach(i=>{i.regex?.test(e)&&(i.deprecated?n.deprecated(i.old,i.new)():n.removed(i.old,i.new)())})}function ix(t){return t.forEach(e=>{e.type==="function"?e.regex=new RegExp(`\\b${e.old}\\(`):e.regex=new RegExp(`${e.type} ${e.old};`)}),t}function yi(t){const e=new Set,n=new Set,i=[],r=new Map;function s(c){const l=r.get(c.name);if(l&&l!==c)throw new Error(`Shader module name collision: Multiple different module objects share the name "${c.name}". Each module object must have a unique name.`);r.set(c.name,c)}function o(c,l){if(n.has(c)){const f=[...l,c.name].join(" -> ");throw new Error(`Shader module dependency cycle detected: ${f}`)}if(e.has(c))return;s(c),n.add(c);const u=[...l,c.name];if(c.dependencies)for(const f of c.dependencies)o(f,u);n.delete(c),e.add(c),i.push(c)}for(const c of t)o(c,[]);const a=new Set;for(const c of i)c.implements!==void 0&&(Zt(!a.has(c.implements)),a.add(c.implements));return Qc(i),i}const rx=`#ifdef MODULE_LOGDEPTH
  logdepth_adjustPosition(gl_Position);
#endif
`,sx=`#ifdef MODULE_MATERIAL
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
`,ox={vertex:rx,fragment:sx},bf=/void\s+main\s*\([^)]*\)\s*\{\n?/,yf=/}\n?[^{}]*$/,ea=[],Ts="__LUMA_INJECT_DECLARATIONS__";function el(t,e,n){const i={};for(const r of t){const s=r[e];if(s===void 0)continue;if(r.stage!=="vertex"&&r.stage!=="fragment"||r.target.includes(":"))throw new Error("Shader injection targets require an explicit stage and unqualified target");const o=`${r.stage==="vertex"?"vs":"fs"}:${r.target}`;if(!/^(vs|fs):(?:#(?:decl|main-start|main-end)|[A-Za-z_][A-Za-z0-9_]*)$/.test(o))throw new Error(`Shader injection target "${o}" must be a named shader injection target`);i[o]||=[],i[o].push({injection:s,order:r.order??0,...n?{pluginName:n}:{}})}return i}function Fs(t,e,n,i=!1,r="glsl",s={}){const o=e==="vertex";for(const a in n){const c=n[a];c.sort((u,f)=>u.order-f.order),ea.length=c.length;for(let u=0,f=c.length;u<f;++u)ea[u]=c[u].injection;const l=`${ea.join(`
`)}
`;switch(a){case"vs:#decl":(r==="wgsl"||o)&&(t=t.replace(Ts,l));break;case"vs:#main-start":(r==="wgsl"||o)&&(t=r==="wgsl"?os(t,"vertex",l,"start",s.vertex):t.replace(bf,u=>u+l));break;case"vs:#main-end":(r==="wgsl"||o)&&(t=r==="wgsl"?os(t,"vertex",l,"end",s.vertex):t.replace(yf,u=>l+u));break;case"fs:#decl":(r==="wgsl"||!o)&&(t=t.replace(Ts,l));break;case"fs:#main-start":(r==="wgsl"||!o)&&(t=r==="wgsl"?os(t,"fragment",l,"start",s.fragment):t.replace(bf,u=>u+l));break;case"fs:#main-end":(r==="wgsl"||!o)&&(t=r==="wgsl"?os(t,"fragment",l,"end",s.fragment):t.replace(yf,u=>l+u));break;default:t=t.replace(a,u=>u+l)}}return t=t.replace(Ts,""),i&&(t=t.replace(/\}\s*$/,a=>a+ox[e])),t}function os(t,e,n,i,r){const s=ax(t,e,r);if(!s)return t;if(i==="start"){const o=s.openBraceIndex+1;return`${t.slice(0,o)}
${n}${t.slice(o)}`}return`${t.slice(0,s.closeBraceIndex)}${n}${t.slice(s.closeBraceIndex)}`}function ax(t,e,n){const i=e==="vertex"?"@vertex":"@fragment",r=t.indexOf(i);if(r<0)return null;const s=n?t.search(new RegExp(`\\bfn\\s+${cx(n)}\\s*\\(`)):t.indexOf("fn",r);if(s<0)return null;const o=t.indexOf("{",s);if(o<0)return null;let a=0;for(let c=o;c<t.length;c++){const l=t[c];if(l==="{")a++;else if(l==="}"&&(a--,a===0))return{openBraceIndex:o,closeBraceIndex:c}}return null}function cx(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function lx(t=[],e){const n={modules:[],injectionTargets:[],defines:{},injections:{},vertexInputs:{},interStageVariables:{}};for(const s of t)fx(n,s,e);const{vertexInputs:i,interStageVariables:r}=n;for(const s of Object.keys(r))if(i[s])throw new Error(`ShaderPlugin name "${s}" cannot be both a vertex input and a varying`);return n}function ux(t=[],e=[],n={}){const i=[...t],r=new Map;for(const s of i){const o=r.get(s.name);o&&o!==s&&n.onConflict?.(s.name,o,s),o||r.set(s.name,s)}for(const s of e){const o=r.get(s.name);o&&o!==s&&n.onConflict?.(s.name,o,s),o||(i.push(s),r.set(s.name,s))}return i}function fx(t,e,n){e.module&&t.modules.push(e.module),e.defines&&Object.assign(t.defines,e.defines);for(const[s,o]of Object.entries(e.vertexInputs||{})){vf(s,"vertex input");const a=t.vertexInputs[s];if(a&&a!==o)throw new Error(`ShaderPlugin vertex input "${s}" has conflicting types "${a}" and "${o}"`);t.vertexInputs[s]=o}for(const[s,o]of Object.entries(e.interStageVariables||{})){vf(s,"varying");const a=hx(s,o),c=t.interStageVariables[s];if(c&&(c.type!==a.type||c.interpolation!==a.interpolation))throw new Error(`ShaderPlugin varying "${s}" has conflicting declarations "${c.type}/${c.interpolation}" and "${a.type}/${a.interpolation}"`);t.interStageVariables[s]=a}for(const s of e.injectionTargets||[]){const o=s[n];if(!o)continue;const a=`${s.stage==="vertex"?"vs":"fs"}:${s.name}`;if(!/^(vs|fs):[A-Za-z_][A-Za-z0-9_]*$/.test(a))throw new Error(`Invalid ShaderPlugin injection target ${a}`);const c=t.injectionTargets.find(u=>u.stage===s.stage&&u.name===s.name),l=c?.[n];if(l&&(l.parameters!==o.parameters||(l.returnType||"void")!==(o.returnType||"void")||l.header!==o.header||l.footer!==o.footer))throw new Error(`Conflicting ShaderPlugin injection target ${a}`);c||t.injectionTargets.push({name:s.name,stage:s.stage,[n]:o})}const i=Array.isArray(e.injections)?e.injections:Object.entries(e.injections||{}).flatMap(([s,o])=>{const a=dx(s,n);if(a===void 0)return[];const[c,...l]=a.split(":");if(c!=="vs"&&c!=="fs")throw new Error(`Invalid ShaderPlugin injection ${s}`);return[{stage:c==="vs"?"vertex":"fragment",target:l.join(":"),[n]:o}]}),r=el(i,n,e.name);for(const[s,o]of Object.entries(r))t.injections[s]||=[],t.injections[s].push(...o)}function vf(t,e){if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(t)||t.startsWith("_luma_"))throw new Error(`ShaderPlugin ${e} "${t}" must be a valid non-reserved identifier`)}function hx(t,e){const{primitiveType:n}=Si.getAttributeShaderTypeInfo(e.type),i=n==="i32"||n==="u32",r=e.interpolation||(i?"flat":"smooth");if(i&&r==="smooth")throw new Error(`ShaderPlugin integer varying "${t}" must use flat interpolation`);return{type:e.type,interpolation:r}}function dx(t,e){const n=/^(glsl|wgsl):([\s\S]+)$/.exec(t);return n?n[1]===e?n[2]:void 0:t}const px=/^(?:uniform\s+)?(?:(?:lowp|mediump|highp)\s+)?[A-Za-z0-9_]+(?:<[^>]+>)?\s+([A-Za-z0-9_]+)(?:\s*\[[^\]]+\])?\s*;/,mx=/((?:layout\s*\([^)]*\)\s*)*)uniform\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([\s\S]*?)\}\s*([A-Za-z_][A-Za-z0-9_]*)?\s*;/g;function tl(t){return`${t.name}Uniforms`}function gx(t,e){const n=e==="wgsl"?t.source:e==="vertex"?t.vs:t.fs;if(!n)return null;const i=tl(t);return _x(n,e==="wgsl"?"wgsl":"glsl",i)}function bx(t,e){const n=Object.keys(t.uniformTypes||{});if(!n.length)return null;const i=gx(t,e);return i?{moduleName:t.name,uniformBlockName:tl(t),stage:e,expectedUniformNames:n,actualUniformNames:i,matches:wx(n,i)}:null}function yx(t,e,n={}){const i=bx(t,e);if(!i||i.matches)return i;const r=Mx(i);return n.log?.error?.(r,i)(),n.throwOnError!==!1&&Zt(!1,r),i}function nl(t){const e=[],n=bp(t);for(const i of n.matchAll(mx)){const r=i[1]?.trim()||null;e.push({blockName:i[2],body:i[3],instanceName:i[4]||null,layoutQualifier:r,hasLayoutQualifier:!!r,isStd140:!!(r&&/\blayout\s*\([^)]*\bstd140\b[^)]*\)/.exec(r))})}return e}function vx(t,e,n,i){const r=nl(t).filter(o=>!o.isStd140),s=new Set;for(const o of r){if(s.has(o.blockName))continue;s.add(o.blockName);const a="",c=o.hasLayoutQualifier?`declares ${Tx(o.layoutQualifier)} instead of layout(std140)`:"does not declare layout(std140)",l=`${a}${e} shader uniform block ${o.blockName} ${c}. luma.gl host-side shader block packing assumes explicit layout(std140) for GLSL uniform blocks. Add \`layout(std140)\` to the block declaration.`;n?.warn?.(l,o)()}return r}function _x(t,e,n){const i=bp(t),r=e==="wgsl"?xx(i,n):Sx(i,n);if(!r)return null;const s=[],o=e==="wgsl"?r.split(/;|,(?=\s*[A-Za-z0-9_]+\s*:)/):r.replace(/^\s*#.*$/gm,"").split(";");for(const a of o){const c=a.replace(/\s+/g," ").trim(),l=e==="wgsl"?c.match(/^([A-Za-z0-9_]+)\s*:/):`${c};`.match(px);l&&s.push(l[1])}return s}function xx(t,e){const n=new RegExp(`\\bstruct\\s+${e}\\b`,"m").exec(t);if(!n)return null;const i=t.indexOf("{",n.index);if(i<0)return null;let r=0;for(let s=i;s<t.length;s++){const o=t[s];if(o==="{"){r++;continue}if(o==="}"&&(r--,r===0))return t.slice(i+1,s)}return null}function Sx(t,e){return nl(t).find(i=>i.blockName===e)?.body||null}function wx(t,e){if(t.length!==e.length)return!1;for(let n=0;n<t.length;n++)if(t[n]!==e[n])return!1;return!0}function Mx(t){const{expectedUniformNames:e,actualUniformNames:n}=t,i=e.filter(a=>!n.includes(a)),r=n.filter(a=>!e.includes(a)),s=[`Expected ${e.length} fields, found ${n.length}.`],o=Ax(e,n);return o&&s.push(o),i.length&&s.push(`Missing from shader block (${i.length}): ${_f(i)}.`),r.length&&s.push(`Unexpected in shader block (${r.length}): ${_f(r)}.`),e.length<=12&&n.length<=12&&(i.length||r.length)&&(s.push(`Expected: ${e.join(", ")}.`),s.push(`Actual: ${n.join(", ")}.`)),`${t.moduleName}: ${t.stage} shader uniform block ${t.uniformBlockName} does not match module.uniformTypes. ${s.join(" ")}`}function bp(t){return t.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"")}function Tx(t){return t.replace(/\s+/g," ").trim()}function Ax(t,e){const n=Math.min(t.length,e.length);for(let i=0;i<n;i++)if(t[i]!==e[i])return`First mismatch at field ${i+1}: expected ${t[i]}, found ${e[i]}.`;return t.length>e.length?`Shader block ends after field ${e.length}; expected next field ${t[e.length]}.`:e.length>t.length?`Shader block has extra field ${e.length}: ${e[t.length]}.`:null}function _f(t,e=8){if(t.length<=e)return t.join(", ");const n=t.length-e;return`${t.slice(0,e).join(", ")}, ... (${n} more)`}const xf=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${Rt}\\s*:\\s*([^;]+);`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*${Rt}\\s*:\\s*([^;]+);`,"g")];function Cx(t,e=[]){const n=En(t),i=new Map;for(const s of e)i.set(Sf(s.name,s.group,s.location),s.moduleName);const r=[];for(const s of xf){s.lastIndex=0;let o;for(o=s.exec(n);o;){const a=s===xf[0],c=Number(o[a?1:2]),l=Number(o[a?2:1]),u=o[3]?.trim(),f=o[4],h=o[5].trim(),d=i.get(Sf(f,l,c));r.push(Ix({name:f,group:l,binding:c,owner:d?"module":"application",moduleName:d,accessDeclaration:u,resourceType:h})),o=s.exec(n)}}return r.sort((s,o)=>s.group!==o.group?s.group-o.group:s.binding!==o.binding?s.binding-o.binding:s.name.localeCompare(o.name))}function Ix(t){const e={name:t.name,group:t.group,binding:t.binding,owner:t.owner,kind:"unknown",moduleName:t.moduleName,resourceType:t.resourceType};if(t.accessDeclaration){const n=t.accessDeclaration.split(",").map(i=>i.trim());if(n[0]==="uniform")return{...e,kind:"uniform",access:"uniform"};if(n[0]==="storage"){const i=n[1]||"read_write";return{...e,kind:i==="read"?"read-only-storage":"storage",access:i}}}return t.resourceType==="sampler"||t.resourceType==="sampler_comparison"?{...e,kind:"sampler",samplerKind:t.resourceType==="sampler_comparison"?"comparison":"filtering"}:t.resourceType.startsWith("texture_storage_")?{...e,kind:"storage-texture",access:Lx(t.resourceType),viewDimension:wf(t.resourceType)}:t.resourceType.startsWith("texture_")?{...e,kind:"texture",viewDimension:wf(t.resourceType),sampleType:Ex(t.resourceType),multisampled:t.resourceType.startsWith("texture_multisampled_")}:e}function Sf(t,e,n){return`${e}:${n}:${t}`}function wf(t){if(t.includes("cube_array"))return"cube-array";if(t.includes("2d_array"))return"2d-array";if(t.includes("cube"))return"cube";if(t.includes("3d"))return"3d";if(t.includes("2d"))return"2d";if(t.includes("1d"))return"1d"}function Ex(t){if(t.startsWith("texture_depth_"))return"depth";if(t.includes("<i32>"))return"sint";if(t.includes("<u32>"))return"uint";if(t.includes("<f32>"))return"float"}function Lx(t){return/,\s*([A-Za-z_][A-Za-z0-9_]*)\s*>$/.exec(t)?.[1]}function il(t,e=""){const n=new Map,i=Object.values(t).flatMap(s=>Object.entries(s).map(([o,a])=>`${o.slice(3)}
${a.signature}
${a.header||""}
${a.footer||""}`)),r=new Set(En(`${e}
${i.join(`
`)}`).match(/[_\p{XID_Start}][\p{XID_Continue}]*/gu));for(const s of Object.keys(t.vertex)){const o=s.slice(3);t.fragment[`fs:${o}`]&&n.set(o,{vertex:Us(`_luma_vertex_target_${o}`,r),fragment:Us(`_luma_fragment_target_${o}`,r)})}return n}function Rx(t,e,n=il(e)){if(!n.size)return t;const i=En(t),r=new Map,s=/((?:@\w+(?:\([^)]*\))?\s*)*)\bfn\s+([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu;for(let h=s.exec(i);h;h=s.exec(i)){const d=i.indexOf("{",s.lastIndex);let p=d+1,m=1;for(;p<i.length&&m;p++)i[p]==="{"&&m++,i[p]==="}"&&m--;Zt(d>=0&&m===0);const g=h[2],y=h.index+h[0].lastIndexOf(g),v=Array.from(i.slice(d+1,p-1).matchAll(/([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu),b=>b[1]);r.set(g,{name:g,start:h.index,end:p,nameStart:y,bodyStart:d,calls:v,stages:new Set,entryStage:/@vertex\b/.test(h[1])?"vertex":/@fragment\b/.test(h[1])?"fragment":void 0}),s.lastIndex=p}function o(h,d){const p=r.get(h);if(!(!p||p.stages.has(d))){p.stages.add(d);for(const m of p.calls)o(n.get(m)?.[d]||m,d)}}for(const h of r.values())h.entryStage&&o(h.name,h.entryStage);for(const h of["vertex","fragment"])for(const d of Object.keys(e[h])){const p=d.slice(3);o(n.get(p)?.[h]||p,h)}const a=new Set;let c=!0;for(;c;){c=!1;for(const h of r.values())!a.has(h.name)&&h.calls.some(d=>n.has(d)||a.has(d))&&(a.add(h.name),c=!0)}const l=new Map,u=new Set(i.match(/[_\p{XID_Start}][\p{XID_Continue}]*/gu));for(const h of a)r.get(h)?.stages.size===2&&l.set(h,{vertex:Us(`_luma_vertex_helper_${h}`,u),fragment:Us(`_luma_fragment_helper_${h}`,u)});function f(h,d){const p=n.get(h)?.[d];return p||l.get(h)?.[d]||h}for(const h of[...r.values()].reverse()){if(!a.has(h.name))continue;if(!h.stages.size)throw new Error(`Cannot infer WGSL target stage in ${h.name}`);const d=[],p=h.start;for(const m of h.stages){let g=t.slice(p,h.end);const v=[...i.slice(h.bodyStart+1,h.end-1).matchAll(/([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu)];for(const x of v.reverse()){const _=h.bodyStart+1+x.index-p,w=f(x[1],m);g=g.slice(0,_)+w+g.slice(_+x[1].length)}const b=h.nameStart-p;g=g.slice(0,b)+f(h.name,m)+g.slice(b+h.name.length),d.push(g)}t=t.slice(0,p)+d.join(`
`)+t.slice(h.end)}return t}function Us(t,e){let n=t,i=0;for(;e.has(n);)n=`${t}_${++i}`;return e.add(n),n}const rl=`

${Ts}
`;function yp(t){return function(n){const i={};for(const r of t){const s=r.getUniforms?.(n,i);Object.assign(i,s)}return i}}function Vs(t,e,n,i){for(const r in t){const s=/^(v|f)s:(#)?([\w-]+)$/.exec(r);if(s){const o=s[2],a=s[3],c=o?a==="decl"?n:i:e;c[r]=c[r]||[],c[r].push(...t[r])}else i[r]=i[r]||[],i[r].push(...t[r])}}function vp(t,e,n){let i;switch(e){case"vertex":i=t.vs||"";break;case"fragment":i=t.fs||"";break;case"wgsl":i=t.source||"";break;default:Zt(!1)}if(!t.name)throw new Error("Shader module must have a name");yx(t,e,{log:n});const r=t.name.toUpperCase().replace(/[^0-9a-z]/gi,"_");let s=`// ----- MODULE ${t.name} ---------------

`;return e!=="wgsl"&&(s+=`#define MODULE_${r}
`),s+=`${i}
`,s}const Un="([a-zA-Z_][a-zA-Z0-9_]*)",Nx=/^\s*\#\s*if\s+(.+?)\s*(?:\/\/.*)?$/,Px=new RegExp(`^\\s*\\#\\s*ifdef\\s*${Un}\\s*$`),Bx=new RegExp(`^\\s*\\#\\s*ifndef\\s*${Un}\\s*(?:\\/\\/.*)?$`),Ox=/^\s*\#\s*else\s*(?:\/\/.*)?$/,Dx=/^\s*\#\s*endif\s*$/,Fx=new RegExp(`^\\s*\\#\\s*ifdef\\s*${Un}\\s*(?:\\/\\/.*)?$`),Ux=/^\s*\#\s*endif\s*(?:\/\/.*)?$/;function ks(t,e){const n=t.split(`
`),i=[],r=[];let s=!0;for(const o of n){const a=o.match(Nx),c=o.match(Fx)||o.match(Px),l=o.match(Bx),u=o.match(Ox),f=o.match(Ux)||o.match(Dx);if(a){const h=Vx(a[1],e?.defines||{}),d=s&&h;r.push({parentActive:s,branchTaken:h,active:d}),s=d}else if(c||l){const h=(c||l)?.[1],d=!!e?.defines?.[h],p=c?d:!d,m=s&&p;r.push({parentActive:s,branchTaken:p,active:m}),s=m}else if(u){const h=r[r.length-1];if(!h)throw new Error("Encountered #else without matching #if, #ifdef or #ifndef");h.active=h.parentActive&&!h.branchTaken,h.branchTaken=!0,s=h.active}else f?(r.pop(),s=r.length?r[r.length-1].active:!0):s&&i.push(o)}if(r.length>0)throw new Error("Unterminated conditional block in shader source");return i.join(`
`)}function Vx(t,e){const n=t.trim();if(/^[+-]?\d+(?:\.\d+)?$/.test(n))return Number(n)!==0;if(n==="true")return!0;if(n==="false")return!1;const i="(?:[A-Za-z_][A-Za-z0-9_]*|[+-]?\\d+(?:\\.\\d+)?)",r=n.match(new RegExp(`^(${i})\\s*(==|!=|<=|>=|<|>)\\s*(${i})$`));if(r){const l=h=>/^[A-Za-z_]/.test(h)?Number(e[h]??0):Number(h),u=l(r[1]),f=l(r[3]);switch(r[2]){case"==":return u===f;case"!=":return u!==f;case"<=":return u<=f;case">=":return u>=f;case"<":return u<f;case">":return u>f}}const s=n.match(new RegExp(`^!\\s*${Un}$`));if(s)return!e[s[1]];const o=n.match(new RegExp(`^${Un}$`));if(o)return!!e[o[1]];const a=n.match(new RegExp(`^defined\\s*\\(\\s*${Un}\\s*\\)$`));if(a)return e[a[1]]!==void 0;const c=n.match(new RegExp(`^!\\s*defined\\s*\\(\\s*${Un}\\s*\\)$`));if(c)return e[c[1]]===void 0;throw new Error(`Unsupported #if expression "${t}"`)}function kx(t,e){const n=[];for(const[i,r]of Object.entries(e))Gx(t,i),n.push(`in ${sl(r)} ${i};`);return n.join(`
`)}function $x(t,e,n){const i=Object.entries(n);if(i.length===0)return{source:t,declarations:"",initialization:""};const r=zx(t,e),s=t.slice(r.openParenthesis+1,r.closeParenthesis),o=Hx(t,s),a=new Set(o.locations),c=[],l=[],u=[];for(const[m,g]of i){if(o.names.has(m)||Kx(t,m))throw new Error(`ShaderPlugin vertex input "${m}" conflicts with an existing WGSL shader input or variable`);const y=qx(a);a.add(y);const v=`_luma_${m}`;c.push(`@location(${y}) ${v}: ${g}`),l.push(`var<private> ${m}: ${g};`),u.push(`${m} = ${v};`)}const f=s.trim()?`,
  `:`
  `,h=s.trim()?"":`
`,d=`${s}${f}${c.join(`,
  `)}${h}`;return{source:t.slice(0,r.openParenthesis+1)+d+t.slice(r.closeParenthesis),declarations:l.join(`
`),initialization:u.join(`
`)}}function sl(t){const{primitiveType:e,components:n}=Si.getAttributeShaderTypeInfo(t),i=e==="i32"?"int":e==="u32"?"uint":"float";return n===1?i:`${i==="int"?"i":i==="uint"?"u":""}vec${n}`}function Gx(t,e){const n=po(e);if(new RegExp(`\\b(?:in|attribute)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${n}\\s*(?:\\[|;)`).test(t))throw new Error(`ShaderPlugin vertex input "${e}" conflicts with an existing GLSL input`)}function zx(t,e){const i=new RegExp(`\\bfn\\s+${po(e)}\\s*\\(`,"g").exec(t);if(!i)throw new Error(`ShaderPlugin vertex inputs require WGSL vertex entry point "${e}"`);const r=t.indexOf("(",i.index),s=_p(t,r,"(",")");if(s<0)throw new Error(`Unable to parse WGSL vertex entry point "${e}" parameters`);return{openParenthesis:r,closeParenthesis:s}}function Hx(t,e){const n=Mf(e),i=new Set(Tf(e)),r=jx(e);for(const s of r){const o=Wx(t,s);if(o!==null){n.push(...Mf(o));for(const a of Tf(o))i.add(a)}}return{locations:n,names:i}}function Mf(t){const e=[],n=/@location\s*\(\s*(\d+)\s*\)/g;let i=n.exec(t);for(;i;)e.push(Number(i[1])),i=n.exec(t);return e}function Tf(t){const e=[],n=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm;let i=n.exec(t);for(;i;)e.push(i[1]),i=n.exec(t);return e}function jx(t){const e=[],n=/:\s*([A-Za-z_][\w]*)\b/g;let i=n.exec(t);for(;i;)e.push(i[1]),i=n.exec(t);return e}function Wx(t,e){const i=new RegExp(`\\bstruct\\s+${po(e)}\\s*\\{`,"g").exec(t);if(!i)return null;const r=t.indexOf("{",i.index),s=_p(t,r,"{","}");return s<0?null:t.slice(r+1,s)}function Kx(t,e){const n=po(e),i=new RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${n}\\b`,"g");let r=i.exec(t);for(;r;){if(Xx(t,r.index)===0)return!0;r=i.exec(t)}return!1}function qx(t){let e=0;for(;t.has(e);)e++;return e}function _p(t,e,n,i){let r=0,s=0,o=!1;for(let a=e;a<t.length;a++){const c=t[a],l=t[a+1];if(o){c===`
`&&(o=!1);continue}if(s>0){c==="/"&&l==="*"?(s++,a++):c==="*"&&l==="/"&&(s--,a++);continue}if(c==="/"&&l==="/"){o=!0,a++;continue}if(c==="/"&&l==="*"){s=1,a++;continue}if(c===n&&r++,c===i&&--r===0)return a}return-1}function Xx(t,e){let n=0,i=0,r=!1;for(let s=0;s<e;s++){const o=t[s],a=t[s+1];if(r){o===`
`&&(r=!1);continue}if(i>0){o==="/"&&a==="*"?(i++,s++):o==="*"&&a==="/"&&(i--,s++);continue}o==="/"&&a==="/"?(r=!0,s++):o==="/"&&a==="*"?(i=1,s++):o==="{"?n++:o==="}"&&n--}return n}function po(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Yx(t,e,n){const i=[],r=[];for(const[s,o]of Object.entries(n)){uS(t,s);const a=o.interpolation==="flat"?"flat ":"",c=e==="vertex"?"out":"in";i.push(`${a}${c} ${sl(o.type)} ${s};`),e==="vertex"&&r.push(`${s} = ${cS(o.type)};`)}return{declarations:i.join(`
`),initialization:r.join(`
`)}}function Zx(t,e,n,i){const r=Object.entries(i);if(r.length===0)return{source:t,declarations:"",vertexInitialization:"",fragmentInitialization:""};let s=t,o=as(s,e,"vertex");const a=Jx(s,o);let c=as(s,n,"fragment");const l=Qx(s,c),u=ta(s,a),f=l?ta(s,l.type):null,h=new Set([...cs(o.parameters),...cs(u.body),...cs(c.parameters),...cs(f?.body||"")]),d=new Set([...na(u.body),...na(f?.body||""),...na(c.parameters)]),p=[],m=[],g=[],y=[],v=[];for(const[_,w]of r){if(h.has(_)||oS(s,_))throw new Error(`ShaderPlugin varying "${_}" conflicts with existing WGSL stage I/O or a module variable`);const I=aS(d);d.add(I);const L=w.interpolation==="flat"?" @interpolate(flat)":"";if(p.push(`  @location(${I})${L} ${_}: ${w.type},`),g.push(`var<private> ${_}: ${w.type};`),y.push(`${_} = ${lS(w.type)};`),l)v.push(`${_} = ${l.name}.${_};`);else{const R=`_luma_${_}`;if(h.has(R))throw new Error(`ShaderPlugin varying "${_}" conflicts with a generated fragment parameter`);m.push(`@location(${I})${L} ${R}: ${w.type}`),v.push(`${_} = ${R};`)}}eS(s,a,o.openBrace,o.closeBrace),s=tS(s,a,o,r.map(([_])=>_)),o=as(s,e,"vertex"),s=nS(s,o,r.map(([_])=>_));const x=(!l||a===l.type?[a]:[a,l.type]).map(_=>ta(s,_).closeBrace).sort((_,w)=>w-_);for(const _ of x)s=s.slice(0,_)+`${p.join(`
`)}
`+s.slice(_);if(c=as(s,n,"fragment"),m.length){let _=c.parameters;const w=En(_).trimEnd();if(w.trim()&&!w.endsWith(",")){const I=w.length;_=`${_.slice(0,I)},${_.slice(I)}`}s=s.slice(0,c.openParenthesis+1)+_+`
  `+m.join(`,
  `)+`
`+s.slice(c.closeParenthesis)}return{source:s,declarations:g.join(`
`),vertexInitialization:y.join(`
`),fragmentInitialization:v.join(`
`)}}function as(t,e,n){const r=new RegExp(`\\bfn\\s+${Ai(e)}\\s*\\(`,"g").exec(t);if(!r)throw new Error(`ShaderPlugin interStageVariables require WGSL ${n} entry point "${e}"`);const s=t.indexOf("(",r.index),o=$s(t,s,"(",")"),a=t.indexOf("{",o),c=$s(t,a,"{","}");if(o<0||a<0||c<0)throw new Error(`Unable to parse WGSL ${n} entry point "${e}"`);return{openParenthesis:s,closeParenthesis:o,openBrace:a,closeBrace:c,parameters:t.slice(s+1,o)}}function Jx(t,e){const n=t.slice(e.closeParenthesis+1,e.openBrace),i=/->\s*([A-Za-z_][\w]*)\s*$/.exec(n.trim());if(!i||ol(t,i[1])===null)throw new Error("ShaderPlugin interStageVariables require the WGSL vertex entry point to return a named struct");return i[1]}function Qx(t,e){const n=[];for(const i of sS(En(e.parameters),",")){const r=/(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:\s*([A-Za-z_][\w]*)\s*$/.exec(i.trim());r&&ol(t,r[2])&&n.push({name:r[1],type:r[2]})}if(n.length>1)throw new Error(`ShaderPlugin interStageVariables require exactly one named WGSL fragment input struct; found ${n.length}`);return n[0]||null}function ta(t,e){const n=ol(t,e);if(!n)throw new Error(`Unable to find WGSL stage I/O struct "${e}"`);return n}function ol(t,e){const i=new RegExp(`\\bstruct\\s+${Ai(e)}\\s*\\{`,"g").exec(t);if(!i)return null;const r=t.indexOf("{",i.index),s=$s(t,r,"{","}");return s<0?null:{openBrace:r,closeBrace:s,body:t.slice(r+1,s)}}function eS(t,e,n,i){const r=new RegExp(`\\b${Ai(e)}\\s*\\(`,"g");let s=r.exec(t);for(;s;){if(s.index<n||s.index>i)throw new Error(`ShaderPlugin varying output struct "${e}" is constructed outside the selected vertex entry point`);s=r.exec(t)}}function tS(t,e,n,i){const r=new RegExp(`\\b${Ai(e)}\\s*\\(`,"g"),s=[];let o=r.exec(t);for(;o;){if(o.index>n.openBrace&&o.index<n.closeBrace){const a=t.indexOf("(",o.index),c=$s(t,a,"(",")");if(c<0||c>n.closeBrace)throw new Error(`Unable to parse WGSL output constructor "${e}"`);s.push({openParenthesis:a,closeParenthesis:c})}o=r.exec(t)}for(const a of s.sort((c,l)=>l.closeParenthesis-c.closeParenthesis)){const l=t.slice(a.openParenthesis+1,a.closeParenthesis).trim()?", ":"";t=t.slice(0,a.closeParenthesis)+l+i.join(", ")+t.slice(a.closeParenthesis)}return t}function nS(t,e,n){const i=iS(t,e.openBrace+1,e.closeBrace);for(let r=i.length-1;r>=0;r--){const s=i[r],o=t.slice(s.expressionStart,s.semicolon).trim();if(!o)throw new Error("ShaderPlugin varying vertex entry point cannot use an empty return");const a=`_luma_vertexOutput${r}`,c=n.map(u=>`${a}.${u} = ${u};`).join(`
`),l=`{
var ${a} = ${o};
${c}
return ${a};
}`;t=t.slice(0,s.start)+l+t.slice(s.semicolon+1)}return t}function iS(t,e,n){const i=[];let r=e;for(;r<n;)if(r=al(t,r,n),t.slice(r,r+6)==="return"&&!/[A-Za-z0-9_]/.test(t[r+6]||"")){const s=r+6,o=rS(t,s,n);if(o<0)throw new Error("Unable to parse WGSL return statement in selected vertex entry point");i.push({start:r,expressionStart:s,semicolon:o}),r=o+1}else r++;return i}function rS(t,e,n){let i=0,r=0;for(let s=e;s<n;s++){const o=al(t,s,n);if(o!==s){s=o-1;continue}const a=t[s];if(a==="("&&i++,a===")"&&i--,a==="["&&r++,a==="]"&&r--,a===";"&&i===0&&r===0)return s}return-1}function al(t,e,n){let i=e;if(t[i]==="/"&&t[i+1]==="/"){const r=t.indexOf(`
`,i+2);return r<0||r>n?n:r+1}if(t[i]==="/"&&t[i+1]==="*"){let r=1;for(i+=2;i<n&&r>0;)t[i]==="/"&&t[i+1]==="*"?(r++,i+=2):t[i]==="*"&&t[i+1]==="/"?(r--,i+=2):i++}return i}function sS(t,e){const n=[];let i=0,r=0,s=0;for(let o=0;o<t.length;o++){const a=t[o];a==="("&&r++,a===")"&&r--,a==="<"&&s++,a===">"&&s--,a===e&&r===0&&s===0&&(n.push(t.slice(i,o)),i=o+1)}return n.push(t.slice(i)),n}function na(t){const e=[],n=/@location\s*\(\s*(\d+)\s*\)/g;let i=n.exec(t);for(;i;)e.push(Number(i[1])),i=n.exec(t);return e}function cs(t){const e=[],n=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm;let i=n.exec(t);for(;i;)e.push(i[1]),i=n.exec(t);return e}function oS(t,e){const n=new RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${Ai(e)}\\b`,"g");let i=n.exec(t);for(;i;){if(fS(t,i.index)===0)return!0;i=n.exec(t)}return!1}function aS(t){let e=0;for(;t.has(e);)e++;return e}function cS(t){const{primitiveType:e,components:n}=Si.getAttributeShaderTypeInfo(t),i=e==="u32"?"0u":e==="i32"?"0":"0.0";return n===1?i:`${sl(t)}(${i})`}function lS(t){const{primitiveType:e,components:n}=Si.getAttributeShaderTypeInfo(t),i=`${e}(0)`;return n===1?i:`${t}(${i})`}function uS(t,e){if(new RegExp(`\\b(?:flat\\s+|smooth\\s+)?(?:in|out|varying)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${Ai(e)}\\s*(?:\\[|;)`).test(t))throw new Error(`ShaderPlugin varying "${e}" conflicts with existing GLSL stage I/O`)}function $s(t,e,n,i){let r=0,s=0,o=!1;for(let a=e;a<t.length;a++){const c=t[a],l=t[a+1];if(o){c===`
`&&(o=!1);continue}if(s>0){c==="/"&&l==="*"?(s++,a++):c==="*"&&l==="/"&&(s--,a++);continue}if(c==="/"&&l==="/"){o=!0,a++;continue}if(c==="/"&&l==="*"){s=1,a++;continue}if(c===n&&r++,c===i&&--r===0)return a}return-1}function fS(t,e){let n=0;for(let i=0;i<e;i++){const r=al(t,i,e);if(r!==i){i=r-1;continue}t[i]==="{"&&n++,t[i]==="}"&&n--}return n}function Ai(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function xp(t,e,n="glsl"){let i="";for(const r in t){const s=t[r],o=s.returnType||"void",a=n==="wgsl"?"fn":o,c=n==="wgsl"&&o!=="void"?` -> ${o}`:"";if(i+=`${a} ${s.signature}${c} {
`,s.header&&(i+=`  ${s.header}`),e[r]){const l=e[r];l.sort((u,f)=>u.order-f.order);for(const u of l)i+=`  ${u.injection}
`}s.footer&&(i+=`  ${s.footer}`),i+=`}
`}return i}function cl(t,e=[],n="glsl"){const i={vertex:{},fragment:{}};for(const r of t){const s=r[n];if(s){const o=r.stage==="vertex"?"vs":"fs";i[r.stage][`${o}:${r.name}`]={...s,signature:`${r.name}(${s.parameters})`}}}for(const r of e){const s=cl([r],[],n);for(const o of["vertex","fragment"])for(const[a,c]of Object.entries(s[o])){const l=i[o][a];if(l&&(l.signature!==c.signature||(l.returnType||"void")!==(c.returnType||"void")))throw new Error(`Conflicting ShaderPlugin injection target ${a}`);i[o][a]=l||c}}return i}function hS(t,e){return!!(e.startsWith("vs:")?t.vertex:t.fragment)[e]}function Sp(t,e,n){const i=n==="vertex"?"vs:":n==="fragment"?"fs:":null;for(const r in e)if(!(i&&!r.startsWith(i))&&!hS(t,r)){const s=[...new Set(e[r].map(o=>o.pluginName).filter(Boolean))];throw new Error(`Unknown shader injection target ${r}${s.length?` (plugins: ${s.join(", ")})`:""}`)}}const mr=100;function dS(t){const e=yi(t.modules||[]),{source:n,bindingAssignments:i}=pS(t.platformInfo,{...t,source:t.source,stage:"vertex",modules:e});return{source:n,getUniforms:yp(e),bindingAssignments:i}}function pS(t,e){const{source:n,stage:i,modules:r,defines:s={},injectionTargets:o=[],inject:a={},pluginInjections:c={},pluginVertexInputs:l={},pluginInterStageVariables:u={},vertexEntryPoint:f="vertexMain",fragmentEntryPoint:h="fragmentMain",log:d}=e;Zt(typeof n=="string","shader source must be a string");const p=ks(n,{defines:s}),m=$x(p,f,l),g=Zx(m.source,f,h,u),y=g.source;let v="";const b=cl(o,e.pluginInjectionTargets,"wgsl"),x={},_={},w={};Vs(c,x,_,w);const I=Array.isArray(a)?el(a,"wgsl"):{};Vs(I,x,_,w);const L=Array.isArray(a)?{}:a;for(const C in L){const E=typeof L[C]=="string"?{injection:L[C],order:0}:L[C],N=/^(v|f)s:(#)?([\w-]+)$/.exec(C);if(N){const M=N[2],A=N[3];M?A==="decl"?_[C]=[..._[C]||[],E]:w[C]=[...w[C]||[],E]:x[C]=[...x[C]||[],E]}else w[C]=[...w[C]||[],E]}mS(m.declarations,m.initialization,_,w),gS(g,_,w),Sp(b,x);const R=r.map(C=>({module:C,source:ks(vp(C,"wgsl",d),{defines:s})})),P=_S(y),D=vS(P.source),B=MS(R,e._bindingRegistry,D),U=[],k=R.map(({module:C,source:E})=>{const N=xS(E,C,{usedBindingsByGroup:D,bindingRegistry:e._bindingRegistry,reservedBindingKeysByGroup:B});return U.push(...N.bindingAssignments),{module:C,source:N.source}});for(const{module:C,source:E}of k)d&&gp(C,y,d),v+=E;v+=rl,v=Fs(v,i,bS(_),!1,"wgsl",{vertex:f,fragment:h});const T=il(b,[v,P.source,...Object.values(x).flat().map(C=>C.injection),...Object.values(w).flat().map(C=>C.injection)].join(`
`));return v+=yS(b,x,T),v+=IS(U),v+=P.source,v=Fs(v,i,w,!1,"wgsl",{vertex:f,fragment:h}),v=Rx(v,b,T),CS(v),{source:v,bindingAssignments:U}}function mS(t,e,n,i){t&&(n["vs:#decl"]=n["vs:#decl"]||[],n["vs:#decl"].push({injection:t,order:Number.MIN_SAFE_INTEGER})),e&&(i["vs:#main-start"]=i["vs:#main-start"]||[],i["vs:#main-start"].push({injection:e,order:Number.MIN_SAFE_INTEGER}))}function gS(t,e,n){t.declarations&&(e["vs:#decl"]=e["vs:#decl"]||[],e["vs:#decl"].push({injection:t.declarations,order:Number.MIN_SAFE_INTEGER})),t.vertexInitialization&&(n["vs:#main-start"]=n["vs:#main-start"]||[],n["vs:#main-start"].push({injection:t.vertexInitialization,order:Number.MIN_SAFE_INTEGER})),t.fragmentInitialization&&(n["fs:#main-start"]=n["fs:#main-start"]||[],n["fs:#main-start"].push({injection:t.fragmentInitialization,order:Number.MIN_SAFE_INTEGER}))}function bS(t){const e=[...t["vs:#decl"]||[],...t["fs:#decl"]||[]];return e.length?{"vs:#decl":e}:{}}function yS(t,e,n=il(t)){return["vertex","fragment"].map(i=>{const r=Object.fromEntries(Object.entries(t[i]).map(([s,o])=>{const a=s.slice(3),c=n.get(a)?.[i]||a;return[s,{...o,signature:c+o.signature.slice(a.length)}]}));return xp(r,e,"wgsl")}).join("")}function vS(t){const e=new Map;for(const n of Ti(t,D1)){const i=Number(n.bindingToken),r=Number(n.groupToken);ll(r,i,n.name),vi(e,r,i,`application binding "${n.name}"`)}return e}function _S(t){const e=Ti(t,qa),n=new Map;for(const s of e){if(s.bindingToken==="auto")continue;const o=Number(s.bindingToken),a=Number(s.groupToken);ll(a,o,s.name),vi(n,a,o,`application binding "${s.name}"`)}const i={sawSupportedBindingDeclaration:e.length>0},r=lp(t,qa,s=>wS(s,n,i));if(up(t)&&!i.sawSupportedBindingDeclaration)throw new Error('Unsupported @binding(auto) declaration form in application WGSL. Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.');return{source:r}}function xS(t,e,n){const i=[],s={sawSupportedBindingDeclaration:Ti(t,pr).length>0,nextHintedBindingLocation:typeof e.firstBindingSlot=="number"?e.firstBindingSlot:null},o=lp(t,pr,a=>SS(a,{module:e,context:n,bindingAssignments:i,relocationState:s}));if(up(t)&&!s.sawSupportedBindingDeclaration)throw new Error(`Unsupported @binding(auto) declaration form in module "${e.name}". Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:o,bindingAssignments:i}}function SS(t,e){const{module:n,context:i,bindingAssignments:r,relocationState:s}=e,{match:o,bindingToken:a,groupToken:c,name:l}=t,u=Number(c);if(a==="auto"){const d=Gs(u,n.name,l),p=i.bindingRegistry?.get(d),m=p!==void 0?p:TS(u,i.usedBindingsByGroup,n.name,s.nextHintedBindingLocation??void 0,i.bindingRegistry);return Za(n.name,u,m,l),p!==void 0&&Af(i.reservedBindingKeysByGroup,u,m,d)?(r.push({moduleName:n.name,name:l,group:u,location:m}),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${m})`)):(vi(i.usedBindingsByGroup,u,m,`module "${n.name}" binding "${l}"`),i.bindingRegistry?.set(d,m),r.push({moduleName:n.name,name:l,group:u,location:m}),s.nextHintedBindingLocation!==null&&p===void 0&&(s.nextHintedBindingLocation=m+1),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${m})`))}const f=Number(a);Za(n.name,u,f,l);const h=Gs(u,n.name,l);return Af(i.reservedBindingKeysByGroup,u,f,h)||vi(i.usedBindingsByGroup,u,f,`module "${n.name}" binding "${l}"`),r.push({moduleName:n.name,name:l,group:u,location:f}),o}function wS(t,e,n){const{match:i,bindingToken:r,groupToken:s,name:o}=t,a=Number(s);if(r==="auto"){const c=AS(a,e);return ll(a,c,o),vi(e,a,c,`application binding "${o}"`),i.replace(/@binding\(\s*auto\s*\)/,`@binding(${c})`)}return n.sawSupportedBindingDeclaration=!0,i}function MS(t,e,n){const i=new Map,r=[];function s(o,a,c,l){vi(n,o,a,l);const u=i.get(o)||new Map;u.set(a,c),i.set(o,u)}for(const{module:o,source:a}of t)for(const c of Ti(a,pr)){const l=Number(c.groupToken);if(c.bindingToken==="auto"){r.push({module:o,name:c.name,group:l});continue}const u=Number(c.bindingToken);Za(o.name,l,u,c.name),s(l,u,Gs(l,o.name,c.name),`module "${o.name}" binding "${c.name}"`)}for(const{module:o,name:a,group:c}of r){const l=Gs(c,o.name,a),u=e?.get(l);u!==void 0&&s(c,u,l,`registered module binding "${l}"`)}return i}function Af(t,e,n,i){const r=t.get(e);if(!r)return!1;const s=r.get(n);if(!s)return!1;if(s!==i)throw new Error(`Registered module binding "${i}" collided with "${s}": group ${e}, binding ${n}.`);return r.delete(n),!0}function ll(t,e,n){if(t===0&&e>=mr)throw new Error(`Application binding "${n}" in group 0 uses reserved binding ${e}. Application-owned explicit group-0 bindings must stay below ${mr}.`)}function Za(t,e,n,i){if(e===0&&n<mr)throw new Error(`Module "${t}" binding "${i}" in group 0 uses reserved application binding ${n}. Module-owned explicit group-0 bindings must be ${mr} or higher.`)}function vi(t,e,n,i){const r=t.get(e)||new Set;if(r.has(n))throw new Error(`Duplicate WGSL binding assignment for ${i}: group ${e}, binding ${n}.`);r.add(n),t.set(e,r)}function TS(t,e,n,i,r){const s=e.get(t)||new Set,o=new Set,a=`${t}:`,c=`${a}${n}:`;for(const[u,f]of r||[])u.startsWith(c)&&o.add(f);let l=i??(t===0?mr:s.size>0?Math.max(...s)+1:0);for(;s.has(l)||o.has(l);)l++;for(const[u,f]of r||[])f===l&&u.startsWith(a)&&r?.delete(u);return l}function AS(t,e){const n=e.get(t)||new Set;let i=0;for(;n.has(i);)i++;return i}function CS(t){const e=U1(t,pr);if(!e)return;const n=ES(t,e.index);throw n?new Error(`Unresolved @binding(auto) for module "${n}" binding "${e.name}" remained in assembled WGSL source.`):LS(t,e.index)?new Error(`Unresolved @binding(auto) for application binding "${e.name}" remained in assembled WGSL source.`):new Error(`Unresolved @binding(auto) remained in assembled WGSL source near "${RS(e.match)}".`)}function IS(t){if(t.length===0)return"";let e=`// ----- MODULE WGSL BINDING ASSIGNMENTS ---------------
`;for(const n of t)e+=`// ${n.moduleName}.${n.name} -> @group(${n.group}) @binding(${n.location})
`;return e+=`
`,e}function Gs(t,e,n){return`${t}:${e}:${n}`}function ES(t,e){const n=/^\/\/ ----- MODULE ([^\n]+) ---------------$/gm;let i,r;for(r=n.exec(t);r&&r.index<=e;)i=r[1],r=n.exec(t);return i}function LS(t,e){const n=t.indexOf(rl);return n>=0?e>n:!0}function RS(t){return t.replace(/\s+/g," ").trim()}function NS(t,e){return{name:PS(t,e),language:"glsl",version:BS(t)}}function PS(t,e="unnamed"){const i=/#define[^\S\r\n]*SHADER_NAME[^\S\r\n]*([A-Za-z0-9_-]+)\s*/.exec(t);return i?i[1]:e}function BS(t){let e=100;const n=t.match(/[^\s]+/g);if(n&&n.length>=2&&n[0]==="#version"){const i=parseInt(n[1],10);Number.isFinite(i)&&(e=i)}if(e!==100&&e!==300)throw new Error(`Invalid GLSL version ${e}`);return e}function OS(t){switch(t?.gpu.toLowerCase()){case"apple":return`#define APPLE_GPU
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
`}}function DS(t,e){if(Number(t.match(/^#version[ \t]+(\d+)/m)?.[1]||100)!==300)throw new Error("luma.gl v9 only supports GLSL 3.00 shader sources");switch(e){case"vertex":return t=Cf(t,FS),t;case"fragment":return t=Cf(t,US),t;default:throw new Error(e)}}const wp=[[/^(#version[ \t]+(100|300[ \t]+es))?[ \t]*\n/,`#version 300 es
`],[/\btexture(2D|2DProj|Cube)Lod(EXT)?\(/g,"textureLod("],[/\btexture(2D|2DProj|Cube)(EXT)?\(/g,"texture("]],FS=[...wp,[Ja("attribute"),"in $1"],[Ja("varying"),"out $1"]],US=[...wp,[Ja("varying"),"in $1"]];function Cf(t,e){for(const[n,i]of e)t=t.replace(n,i);return t}function Ja(t){return new RegExp(`\\b${t}[ \\t]+(\\w+[ \\t]+\\w+(\\[\\w+\\])?;)`,"g")}const VS=`precision highp float;
`;function kS(t){const{vs:e,fs:n}=t,i=yi(t.modules||[]);return{vs:If(t.platformInfo,{...t,source:e,stage:"vertex",modules:i}),fs:If(t.platformInfo,{...t,source:n,stage:"fragment",modules:i}),getUniforms:yp(i)}}function If(t,e){const{source:n,stage:i,language:r="glsl",modules:s,defines:o={},injectionTargets:a=[],inject:c={},pluginInjections:l={},pluginVertexInputs:u={},pluginInterStageVariables:f={},prologue:h=!0,log:d}=e;Zt(typeof n=="string","shader source must be a string");const p=r==="glsl"?NS(n).version:-1,m=t.shaderLanguageVersion,g=p===100?"#version 100":"#version 300 es",v=n.split(`
`).slice(1).join(`
`),b={};s.forEach(B=>{Object.assign(b,B.defines)}),Object.assign(b,o);let x="";switch(r){case"wgsl":break;case"glsl":x=h?`${g}

// ----- PROLOGUE -------------------------
${`#define SHADER_TYPE_${i.toUpperCase()}`}

${OS(t)}
${i==="fragment"?VS:""}

// ----- APPLICATION DEFINES -------------------------

${$S(b)}

`:`${g}
`;break}const _=cl(a,e.pluginInjectionTargets,"glsl"),w={},I={},L={};Vs(l,w,I,L);const R=Array.isArray(c)?el(c,"glsl"):{};Vs(R,w,I,L);const P=Array.isArray(c)?{}:c;for(const B in P){const U=typeof P[B]=="string"?{injection:P[B],order:0}:P[B],k=/^(v|f)s:(#)?([\w-]+)$/.exec(B);if(k){const T=k[2],C=k[3];T?C==="decl"?I[B]=[...I[B]||[],U]:L[B]=[...L[B]||[],U]:w[B]=[...w[B]||[],U]}else L[B]=[...L[B]||[],U]}if(i==="vertex"){const B=kx(v,u);B&&(x+=`${B}
`)}const D=Yx(v,i,f);D.declarations&&(x+=`${D.declarations}
`),D.initialization&&(L["vs:#main-start"]=L["vs:#main-start"]||[],L["vs:#main-start"].push({injection:D.initialization,order:Number.MIN_SAFE_INTEGER}));for(const B of s){d&&gp(B,v,d);const U=vp(B,i,d);x+=U}return Sp(_,w,i),x+="// ----- MAIN SHADER SOURCE -------------------------",x+=rl,x=Fs(x,i,I),x+=xp(_[i],w),x+=v,x=Fs(x,i,L),r==="glsl"&&p!==m&&(x=DS(x,i)),r==="glsl"&&vx(x,i,d),x.trim()}function $S(t={}){let e="";for(const n in t){const i=t[n];(i||Number.isFinite(i))&&(e+=`#define ${n.toUpperCase()} ${t[n]}
`)}return e}class Mp{_shaderTranspilers=new Map;_injectionTargets=[];_defaultModules=[];addShaderTranspiler(e){this._shaderTranspilers.set(e.sourceLanguage,e)}removeShaderTranspiler(e){this._shaderTranspilers.delete(e)}_transpileShader(e,n,i,r){const s=e.sourceLanguage||this.shaderLanguage;if(s===this.shaderLanguage)return Zt(!yi(n).some(h=>h.sourceLanguage&&h.sourceLanguage!==this.shaderLanguage)),{code:i||"",modules:n};const o=this._shaderTranspilers.get(s);Zt(o);const a=yi(n);Zt(!a.some(h=>h.sourceLanguage&&h.sourceLanguage!==s&&h.sourceLanguage!==this.shaderLanguage));const c=a.filter(h=>h.sourceLanguage===s).map(h=>h.source||"").join(`
`),l={vertex:e.vertexEntryPoint,fragment:e.fragmentEntryPoint,compute:e.computeEntryPoint},u=i==null?{code:""}:o.transpile({source:[c,i].filter(Boolean).join(`
`),target:this.shaderLanguage,stage:r,entryPoints:l,platformInfo:e.platformInfo}),f=a.map(h=>({...h,dependencies:void 0,...h.sourceLanguage===s?{source:void 0,vs:void 0,fs:void 0}:{}}));return{...u,modules:f}}addDefaultModule(e){this._defaultModules.find(n=>n.name===(typeof e=="string"?e:e.name))||this._defaultModules.push(e)}removeDefaultModule(e){const n=typeof e=="string"?e:e.name;this._defaultModules=this._defaultModules.filter(i=>i.name!==n)}addShaderInjectionTarget(e){this._injectionTargets.push(e)}resetShaderInjectionTargets(){this._injectionTargets.length=0}_getModuleList(e=[]){const n=new Array(this._defaultModules.length+e.length),i={};let r=0;for(let s=0,o=this._defaultModules.length;s<o;++s){const a=this._defaultModules[s],c=a.name;n[r++]=a,i[c]=!0}for(let s=0,o=e.length;s<o;++s){const a=e[s],c=a.name;i[c]||(n[r++]=a,i[c]=!0)}return n.length=r,Qc(n),n}}class GS extends Mp{shaderLanguage="glsl";assembleGLSLShaderPair(e){const n=this._getModuleList(e.modules),i=[...this._injectionTargets,...e.injectionTargets||[]],r=this._transpileShader(e,n,e.vs,"vertex"),s=this._transpileShader(e,n,e.fs,"fragment");return{...kS({...e,vs:r.code,fs:e.fs==null?void 0:s.code,modules:r.modules,injectionTargets:i}),modules:n}}}class zs extends Mp{shaderLanguage="wgsl";_wgslBindingRegistry=new Map;assembleWGSLShader(e){const n=this._getModuleList(e.modules),i=[...this._injectionTargets,...e.injectionTargets||[]],r=this._transpileShader(e,n,e.source,e.shaderStage??(e.computeEntryPoint?"compute":void 0)),s={vertex:r.entryPoints?.vertex??e.vertexEntryPoint,fragment:r.entryPoints?.fragment??e.fragmentEntryPoint,compute:r.entryPoints?.compute??e.computeEntryPoint},o=zs.getShaderPreprocessorDefines(e,n),a=e.platformInfo.shaderLanguage==="wgsl"&&r.code?ks(r.code,{defines:o}):r.code,{source:c,getUniforms:l,bindingAssignments:u}=dS({...e,source:a,vertexEntryPoint:s.vertex,fragmentEntryPoint:s.fragment,defines:o,_bindingRegistry:this._wgslBindingRegistry,modules:r.modules,injectionTargets:i}),f=e.platformInfo.shaderLanguage==="wgsl"?ks(c,{defines:o}):c;return{source:f,entryPoints:s,getUniforms:l,modules:n,bindingAssignments:u,bindingTable:Cx(f,u),shaderLayout:V1(f,{vertexEntryPoint:s.vertex,scanVertexAttributes:e.scanVertexAttributes})}}static getShaderPreprocessorDefines(e,n){return{...zs.getPlatformPreprocessorDefines(e.platformInfo),...n.reduce((i,r)=>(Object.assign(i,r.defines),i),{}),...e.defines}}static getPlatformPreprocessorDefines(e){const n=e.limits||{};return{LUMA_SUPPORTS_VERTEX_STORAGE_BUFFERS:e.type==="webgpu"&&(n.maxStorageBuffersInVertexStage||0)>0,LUMA_FP32_TAN_PRECISION_WORKAROUND:e.type==="webgpu"&&e.gpu.toLowerCase()!=="nvidia"&&e.gpu.toLowerCase()!=="amd",LUMA_FP64_INTEGER_ARITHMETIC:e.type==="webgpu"&&e.gpu.toLowerCase()==="apple"}}}function Tp(t,e=!0){return t??e}function ul(t=[0,0,0],e=!0){if(HS(t)&&t.length===3)return t;const n=zS(t,e)?255:1;return[t[0]/n,t[1]/n,t[2]/n]}function zS(t,e){return Array.isArray(t)?e:"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}function HS(t){const e=Object.prototype.toString.call(t);return ArrayBuffer.isView(t)&&(e==="[object Float16Array]"||e==="[object Float32Array]"||e==="[object Float64Array]")}const Ef={name:"normalTransform",vs:`
vec3 normalTransform_direction(mat3 transform, vec3 normal) {
  mat3 cofactors = mat3(
    cross(transform[1], transform[2]),
    cross(transform[2], transform[0]),
    cross(transform[0], transform[1])
  );
  vec3 direction = cofactors * normal;
  return dot(transform[0], cofactors[0]) < 0.0 ? -direction : direction;
}
`,source:`
fn normalTransform_direction(transform: mat3x3f, normal: vec3f) -> vec3f {
  let cofactors = mat3x3f(
    cross(transform[1], transform[2]),
    cross(transform[2], transform[0]),
    cross(transform[0], transform[1])
  );
  let direction = cofactors * normal;
  return select(direction, -direction, dot(transform[0], cofactors[0]) < 0.0);
}
`},sn=64,jS=`
struct skinUniforms {
  jointMatrix: array<mat4x4<f32>, ${sn}>,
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
`,WS=`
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

`,KS="",qS={props:{},uniforms:{},bindings:{},name:"skin",bindingLayout:[{name:"skin",group:0},{name:"skinJointMatrices",group:0,visibility:1}],dependencies:[],source:jS,vs:WS,fs:KS,defines:{SKIN_MAX_JOINTS:sn},getUniforms:(t={},e)=>{const{jointMatrices:n,skinJointMatrices:i,scenegraphsFromGLTF:r,skinIndex:s=0,meshWorldMatrix:o}=t,a=i?{skinJointMatrices:i}:{};if(n)return{jointMatrix:XS(n),...a};const c=r?.gltf?.skins?.[s];if(!c)return{jointMatrix:[],...a};const{inverseBindMatrices:l,joints:u,skeleton:f}=c,h=r.gltfNodeIndexToNodeMap,d=new Map,p=f===void 0?void 0:h?.get(f),m=p?[p]:r.scenes||[];for(const b of m)b.preorderTraversal((x,{worldMatrix:_})=>{d.set(x.id,_)});const g=o?new J(o).invert():null,y=new Float32Array(sn*16),v=l?.value;for(let b=0;b<Math.min(u.length,sn);b++){const x=h?.get(u[b]);if(!x)continue;const _=d.get(x.id)||x.matrix,w=g?new J(g).multiplyRight(_):new J(_);v&&v.length>=(b+1)*16&&w.multiplyRight(new J(Array.from(v.slice(b*16,(b+1)*16)))),y.set(w,b*16)}return{jointMatrix:y,...a}},uniformTypes:{jointMatrix:["mat4x4<f32>",sn]}};function XS(t){const e=new Float32Array(sn*16);return e.set(t instanceof Float32Array?t.subarray(0,e.length):t.slice(0,e.length)),e}const YS=`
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
`,ZS=`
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
`,JS={name:"gpuAnimation",props:{},uniforms:{},bindings:{},source:YS,vs:ZS,fs:"",bindingLayout:[{name:"gpuAnimationFrames",group:0,visibility:1},{name:"gpuMorphTargets",group:0,visibility:1},{name:"gpuMorphWeights",group:0,visibility:1}],getUniforms(t={}){return t}},li=4;function Ap(){return{color:[0,0,0],position:[0,0,0],halfAxisX:[0,0,0],halfAxisY:[0,0,0],normal:[0,0,-1],disk:0}}const Cp={color:"vec3<f32>",position:"vec3<f32>",halfAxisX:"vec3<f32>",halfAxisY:"vec3<f32>",normal:"vec3<f32>",disk:"i32"};function fl(t,e=!1){return Array.from({length:li},(n,i)=>{const r=t[i];if(!r)return Ap();const s=ul(r.color||(e?[255,255,255]:[1,1,1]),e);return{position:r.position,halfAxisX:r.halfAxisX,halfAxisY:r.halfAxisY,normal:r.normal,disk:r.type==="disk"?1:0,color:s.map(o=>o*(r.intensity??1e3))}})}const Lf=`precision highp int;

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
`,QS=`// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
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
`,Dn=5,ew={color:"vec3<f32>",position:"vec3<f32>",direction:"vec3<f32>",attenuation:"vec3<f32>",coneCos:"vec2<f32>"},Ip={props:{},uniforms:{},name:"lighting",defines:{},uniformTypes:{enabled:"i32",directionalLightCount:"i32",pointLightCount:"i32",spotLightCount:"i32",ambientColor:"vec3<f32>",lights:[ew,Dn],areaLightCount:"i32",areaLights:[Cp,li]},defaultUniforms:As(),bindingLayout:[{name:"lighting",group:2}],firstBindingSlot:0,source:QS,vs:Lf,fs:Lf,getUniforms:tw};function tw(t,e={}){t=t&&{...t};const n=(t?.lights||[]).filter(u=>u.type==="rect"||u.type==="disk");if(!t)return As();t.lights&&(t={...t,...iw(t.lights),lights:void 0});const{useByteColors:i,ambientLight:r,pointLights:s,spotLights:o,directionalLights:a}=t||{};if(!(r||s&&s.length>0||o&&o.length>0||a&&a.length>0)&&n.length===0)return{...As(),enabled:0};const l={...As(),...nw({useByteColors:i,ambientLight:r,pointLights:s,spotLights:o,directionalLights:a})};return l.areaLightCount=Math.min(n.length,li),l.areaLights=fl(n,Tp(t.useByteColors,!0)),t.enabled!==void 0&&(l.enabled=t.enabled?1:0),l}function nw({useByteColors:t,ambientLight:e,pointLights:n=[],spotLights:i=[],directionalLights:r=[]}){const s=Ep();let o=0,a=0,c=0,l=0;for(const u of n){if(o>=Dn)break;s[o]={...s[o],color:ls(u,t),position:u.position,attenuation:u.attenuation||[1,0,0]},o++,a++}for(const u of i){if(o>=Dn)break;s[o]={...s[o],color:ls(u,t),position:u.position,direction:u.direction,attenuation:u.attenuation||[1,0,0],coneCos:sw(u)},o++,c++}for(const u of r){if(o>=Dn)break;s[o]={...s[o],color:ls(u,t),direction:u.direction},o++,l++}return n.length+i.length+r.length>Dn&&console.warn(`MAX_LIGHTS exceeded, truncating to ${Dn}`),{ambientColor:ls(e,t),directionalLightCount:l,pointLightCount:a,spotLightCount:c,lights:s}}function iw(t){const e={pointLights:[],spotLights:[],directionalLights:[]};for(const n of t||[])switch(n.type){case"ambient":e.ambientLight=n;break;case"directional":e.directionalLights?.push(n);break;case"point":e.pointLights?.push(n);break;case"spot":e.spotLights?.push(n);break}return e}function ls(t={},e){const{color:n=[0,0,0],intensity:i=1}=t;return ul(n,Tp(e,!0)).map(s=>s*i)}function As(){return{enabled:1,directionalLightCount:0,pointLightCount:0,spotLightCount:0,ambientColor:[.1,.1,.1],lights:Ep(),areaLightCount:0,areaLights:fl([])}}function Ep(){return Array.from({length:Dn},()=>rw())}function rw(){return{color:[1,1,1],position:[1,1,2],direction:[1,1,1],attenuation:[1,0,0],coneCos:[1,0]}}function sw(t){const e=t.innerConeAngle??0,n=t.outerConeAngle??Math.PI/4;return[Math.cos(e),Math.cos(n)]}const ow=`#ifdef USE_IBL
@group(2) @binding(auto) var pbr_diffuseEnvSampler: texture_cube<f32>;
@group(2) @binding(auto) var pbr_diffuseEnvSamplerSampler: sampler;
@group(2) @binding(auto) var pbr_specularEnvSampler: texture_cube<f32>;
@group(2) @binding(auto) var pbr_specularEnvSamplerSampler: sampler;
@group(2) @binding(auto) var pbr_brdfLUT: texture_2d<f32>;
@group(2) @binding(auto) var pbr_brdfLUTSampler: sampler;
#endif
`,Rf=`#ifdef USE_IBL
uniform samplerCube pbr_diffuseEnvSampler;
uniform samplerCube pbr_specularEnvSampler;
uniform sampler2D pbr_brdfLUT;
#endif
`,aw={name:"ibl",firstBindingSlot:32,bindingLayout:[{name:"pbr_diffuseEnvSampler",group:2},{name:"pbr_specularEnvSampler",group:2},{name:"pbr_brdfLUT",group:2}],source:ow,vs:Rf,fs:Rf},Nf=`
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
`,cw=`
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
`,Pf=`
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
`,lw=`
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
`,uw={name:"areaLighting",props:{},uniforms:{},dependencies:[Ip],defaultUniforms:{lightCount:0,sampleCount:64,lights:Array.from({length:li},Ap)},uniformTypes:{lightCount:"i32",sampleCount:"i32",lights:[Cp,li]},bindingLayout:[{name:"areaLighting",group:2},{name:"areaLTCMatrix",group:2},{name:"areaLTCAmplitude",group:2}],source:lw+cw,vs:Pf+Nf,fs:Pf+Nf,getUniforms(t={}){const e=t.lights||[];return{lightCount:Math.min(e.length,li),sampleCount:t.sampleCount||64,lights:fl(e,t.useByteColors)}}},fw=`out vec3 pbr_vPosition;
out vec2 pbr_vUV0;
out vec2 pbr_vUV1;

#ifdef HAS_NORMALS
# ifdef HAS_TANGENTS
out mat3 pbr_vTBN;
# else
out vec3 pbr_vNormal;
# endif
#endif

// The caller supplies surface data in the same coordinate space as lighting and camera.
void pbr_setSurfaceInputs(vec3 position, vec3 normal, mat3 tangentFrame, vec2 uv0, vec2 uv1) {
  pbr_vPosition = position;
#ifdef HAS_NORMALS
#ifdef HAS_TANGENTS
  pbr_vTBN = tangentFrame;
#else
  pbr_vNormal = normal;
#endif
#endif
  pbr_vUV0 = uv0;
  pbr_vUV1 = uv1;
}

#ifndef PBR_USE_EXPLICIT_SURFACE
void pbr_setPositionNormalTangentUV(vec4 position, vec4 normal, vec4 tangent, vec2 uv0, vec2 uv1) {
  vec4 transformedPosition = pbrProjection.modelMatrix * position;
  vec3 transformedNormal = vec3(0.0, 0.0, 1.0);
  mat3 tangentFrame = mat3(1.0);
#ifdef HAS_NORMALS
  transformedNormal = normalize(vec3(pbrProjection.normalMatrix * vec4(normal.xyz, 0.0)));
#ifdef HAS_TANGENTS
  vec3 transformedTangent = normalize(vec3(pbrProjection.modelMatrix * vec4(tangent.xyz, 0.0)));
  vec3 bitangent = cross(transformedNormal, transformedTangent) * tangent.w;
  tangentFrame = mat3(transformedTangent, bitangent, transformedNormal);
#endif
#endif
#ifndef HAS_UV
  uv0 = vec2(0.0);
#endif
  pbr_setSurfaceInputs(transformedPosition.xyz / transformedPosition.w, transformedNormal, tangentFrame, uv0, uv1);
}
#endif
`,hw=`precision highp float;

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

// Returns the linear base color texel, with white as the disabled-map multiplier.
vec4 pbr_sampleBaseColorMap()
{
#ifdef HAS_BASECOLORMAP
  if (pbrMaterial.baseColorMapEnabled) {
    vec2 uv = getMaterialUV(pbrMaterial.baseColorUVSet, pbrMaterial.baseColorUVTransform);
    return SRGBtoLINEAR(texture(pbr_baseColorSampler, uv));
  }
#endif
  return vec4(1.0);
}

// Returns the metallic-roughness texel, with white as the disabled-map multiplier.
vec4 pbr_sampleMetallicRoughnessMap()
{
#ifdef HAS_METALROUGHNESSMAP
  if (pbrMaterial.metallicRoughnessMapEnabled) {
    vec2 uv = getMaterialUV(
      pbrMaterial.metallicRoughnessUVSet,
      pbrMaterial.metallicRoughnessUVTransform
    );
    return texture(pbr_metallicRoughnessSampler, uv);
  }
#endif
  return vec4(1.0);
}

// Build the tangent basis from interpolated attributes or screen-space derivatives.
mat3 getTBN(vec2 uv)
{
#ifndef HAS_TANGENTS
  vec3 pos_dx = dFdx(pbr_vPosition);
  vec3 pos_dy = dFdy(pbr_vPosition);
  vec3 tex_dx = dFdx(vec3(uv, 0.0));
  vec3 tex_dy = dFdy(vec3(uv, 0.0));
  float uvDeterminant = tex_dx.s * tex_dy.t - tex_dy.s * tex_dx.t;
  // Texture coordinates that do not vary across the pixel give no tangent direction, and the
  // division would be 0 / 0. Constant or collapsed UVs and a missing TEXCOORD_0 all do this.
  // Use the screen-space x direction instead, as the Khronos sample renderer does, so the
  // normal stays finite.
  vec3 t = pos_dx;
  if (uvDeterminant != 0.0) {
    t = (tex_dy.t * pos_dx - tex_dx.t * pos_dy) / uvDeterminant;
  }

#ifdef HAS_NORMALS
  vec3 ng = normalize(pbr_vNormal);
#else
  vec3 ng = cross(pos_dx, pos_dy);
#endif

  t = t - ng * dot(ng, t);
  // The fallback derivative can be parallel to an authored shading normal. Rounding then leaves a
  // tiny residual instead of zero, so compare it with the derivative it was projected from.
  if (uvDeterminant == 0.0 && dot(t, t) <= 1.0e-6 * dot(pos_dx, pos_dx)) {
    vec3 axis = abs(ng.x) < 0.5 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    t = cross(ng, axis);
  }
  t = normalize(t);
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
  // The tbn matrix is linearly interpolated, so we need to re-normalize
  vec3 n = normalize(tbn[2].xyz);
#ifdef HAS_NORMALMAP
  if (pbrMaterial.normalMapEnabled) {
    n = getMappedNormal(pbr_normalSampler, tbn, pbrMaterial.normalScale, uv);
  }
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
/** Maps a shading-space direction into the cubemap basis, then applies environment yaw. */
vec3 pbr_getEnvironmentDirection(vec3 direction, mat3 shadingToEnvironment) {
  vec3 environmentDirection = shadingToEnvironment * direction;
#ifdef USE_SCENE_ENVIRONMENT
  float rotationSine = sin(pbrScene.environmentRotation);
  float rotationCosine = cos(pbrScene.environmentRotation);
  mat2 environmentRotation = mat2(rotationCosine, rotationSine, -rotationSine, rotationCosine);
  return vec3(environmentRotation * environmentDirection.xz, environmentDirection.y).xzy;
#else
  return environmentDirection;
#endif
}

vec3 getIBLContribution(PBRInfo pbrInfo, vec3 n, vec3 reflection, mat3 shadingToEnvironment)
{
#ifdef USE_SCENE_ENVIRONMENT
  float maximumMipLevel = max(pbrScene.environmentMipCount - 1.0, 0.0);
#else
  float maximumMipLevel = 9.0;
#endif
  vec3 environmentNormal = pbr_getEnvironmentDirection(n, shadingToEnvironment);
  vec3 environmentReflection = pbr_getEnvironmentDirection(reflection, shadingToEnvironment);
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
  float thickness,
  mat3 shadingToEnvironment
)
{
  if (diffuseTransmission <= 0.0) {
    return vec3(0.0);
  }

  vec3 oppositeNormal = pbr_getEnvironmentDirection(-pbrInfo.n, shadingToEnvironment);
#ifdef USE_SCENE_ENVIRONMENT
  vec3 environmentColor = texture(pbr_diffuseEnvSampler, oppositeNormal).rgb *
    max(pbrScene.environmentIntensity, 0.0);
#else
  vec3 environmentColor = SRGBtoLINEAR(texture(pbr_diffuseEnvSampler, oppositeNormal)).rgb;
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
  float clearcoatRoughness,
  mat3 shadingToEnvironment
) {
  if (clearcoatFactor <= 0.0) {
    return vec3(0.0);
  }

  PBRInfo clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return getIBLContribution(clearcoatPBRInfo, clearcoatNormal, reflection, shadingToEnvironment) * clearcoatFactor;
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
    max(dot(distributionVector, distributionVector), 1.0e-20);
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

/**
 * Evaluates PBR with explicit view and environment coordinates and light visibility.
 * @param vertexColor - Linear vertex color multiplied into the base color.
 * @param viewDirection - Direction from the surface toward the eye, in shading space.
 * @param shadingToEnvironment - Rotation applied to environment directions before scene yaw.
 * @param directionalVisibility - Visibility of the directional light contribution.
 * @param pointVisibility - Visibility of the first four point lights.
 * @param spotVisibility - Visibility of the first four spotlights.
 */
vec4 pbr_filterColorWithViewAndShadows(vec4 vertexColor, vec3 viewDirection, mat3 shadingToEnvironment, float directionalVisibility, vec4 pointVisibility, vec4 spotVisibility)
{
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
  vec4 baseColor = pbr_sampleBaseColorMap() * pbrMaterial.baseColorFactor * vertexColor;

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
    // Roughness is stored in green and metallic in blue.
    vec4 metallicRoughnessSample = pbr_sampleMetallicRoughnessMap();
    float perceptualRoughness = metallicRoughnessSample.g * pbrMaterial.metallicRoughnessValues.y;
    float metallic = metallicRoughnessSample.b * pbrMaterial.metallicRoughnessValues.x;
    perceptualRoughness = clamp(perceptualRoughness, c_MinRoughness, 1.0);
    metallic = clamp(metallic, 0.0, 1.0);
    mat3 tbn = getTBN(normalUV);
    vec3 n = getNormal(tbn, normalUV);                          // normal at surface point
    perceptualRoughness = widenSpecularRoughness(perceptualRoughness, n);
    vec3 v = normalize(viewDirection);  // Vector from surface point to camera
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
        color += getIBLContribution(pbrInfo, n, reflection, shadingToEnvironment);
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
    // The draft permits the two-hemisphere approximation for volumes. Keep the
    // sampled thickness for attenuation of the scattered and refracted light.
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
    float iridescenceThickness = pbrMaterial.iridescenceThicknessRange.y;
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
    vec3 metallicReflectance = getIridescenceTint(iridescence, iridescenceThickness, NdotV, baseColor.rgb);
    vec3 specularColor = mix(dielectricSpecularF0, metallicReflectance, metallic);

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
    // A uniform ambient light has no half-vector for a directional anisotropic highlight.
    color += calculateMaterialLightColor(
      pbrInfo,
      lighting.ambientColor * pbr_ambientVisibility,
      clearcoatNormal,
      clearcoatFactor,
      clearcoatRoughness,
      sheenColor,
      sheenRoughness,
      anisotropyTangent,
      0.0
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
        getAnisotropicReflection(pbrInfo, anisotropyTangent, anisotropyStrength),
        shadingToEnvironment
      );
      color += calculateClearcoatIBLContribution(
        pbrInfo,
        clearcoatNormal,
        -normalize(reflect(v, clearcoatNormal)),
        clearcoatFactor,
        clearcoatRoughness,
        shadingToEnvironment
      );
      color += calculateDiffuseTransmissionIBL(
        pbrInfo,
        diffuseTransmissionColor,
        diffuseTransmission,
        multiscatterColor,
        thickness,
        shadingToEnvironment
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
  float alpha = pbrMaterial.baseColorFactor.a * vertexColor.a * pbr_sampleBaseColorMap().a;
  if (alpha < pbrMaterial.alphaCutoff) {discard;}
#endif
}

/**
 * Evaluates PBR using the caller's view and environment coordinates.
 * @param vertexColor - Linear vertex color multiplied into the base color.
 * @param viewDirection - Direction from the surface toward the eye, in shading space.
 * @param shadingToEnvironment - Rotation from shading space to the cubemap's +Y-up space.
 */
vec4 pbr_filterColorWithView(vec4 vertexColor, vec3 viewDirection, mat3 shadingToEnvironment) {
  return pbr_filterColorWithViewAndShadows(vertexColor, viewDirection, shadingToEnvironment, 1.0, vec4(1.0), vec4(1.0));
}

/** Derives a perspective view direction from the camera position and uses the identity environment basis. */
vec4 pbr_filterColorWithCameraAndShadows(vec4 vertexColor, vec3 cameraPosition, float directionalVisibility, vec4 pointVisibility, vec4 spotVisibility) {
  return pbr_filterColorWithViewAndShadows(
    vertexColor, cameraPosition - pbr_vPosition,
    mat3(1.0), directionalVisibility, pointVisibility, spotVisibility
  );
}

vec4 pbr_filterColorWithCamera(vec4 vertexColor, vec3 cameraPosition) {
  return pbr_filterColorWithCameraAndShadows(vertexColor, cameraPosition, 1.0, vec4(1.0), vec4(1.0));
}

#ifndef PBR_USE_EXPLICIT_SURFACE
vec4 pbr_filterColorWithShadows(vec4 vertexColor, float directionalVisibility, vec4 pointVisibility, vec4 spotVisibility) {
  return pbr_filterColorWithCameraAndShadows(vertexColor, pbrProjection.camera, directionalVisibility, pointVisibility, spotVisibility);
}

vec4 pbr_filterColorWithSpotShadows(vec4 vertexColor, vec4 spotVisibility) {
  return pbr_filterColorWithShadows(vertexColor, 1.0, vec4(1.0), spotVisibility);
}

vec4 pbr_filterColor(vec4 vertexColor) {
  return pbr_filterColorWithSpotShadows(vertexColor, vec4(1.0));
}
#endif
`,dw=`#ifdef DOUBLE_SIDED
var<private> pbr_frontFacing: bool = true;
#endif

// Initialize double-sided lighting from the fragment entry point's facing builtin.
fn pbr_setFrontFacing(frontFacing: bool) {
#ifdef DOUBLE_SIDED
  pbr_frontFacing = frontFacing;
#endif
}

struct PBRFragmentInputs {
  pbr_vPosition: vec3f,
  pbr_vUV0: vec2f,
  pbr_vUV1: vec2f,
  pbr_vTBN: mat3x3f,
  pbr_vNormal: vec3f
};

var<private> fragmentInputs: PBRFragmentInputs;

// The caller supplies surface data in the same coordinate space as lighting and camera.
fn pbr_setSurfaceInputs(position: vec3f, normal: vec3f, tangentFrame: mat3x3f, uv0: vec2f, uv1: vec2f) {
  fragmentInputs.pbr_vPosition = position;
  fragmentInputs.pbr_vNormal = normal;
  fragmentInputs.pbr_vTBN = tangentFrame;
  fragmentInputs.pbr_vUV0 = uv0;
  fragmentInputs.pbr_vUV1 = uv1;
}

#ifndef PBR_USE_EXPLICIT_SURFACE
fn pbr_setPositionNormalTangentUV(
  position: vec4f,
  normal: vec4f,
  tangent: vec4f,
  uv0: vec2f,
  uv1: vec2f
) {
  let transformedPosition = pbrProjection.modelMatrix * position;
  var transformedNormal = vec3f(0.0, 0.0, 1.0);
  var tangentFrame = mat3x3f(
    vec3f(1.0, 0.0, 0.0),
    vec3f(0.0, 1.0, 0.0),
    vec3f(0.0, 0.0, 1.0)
  );
#ifdef HAS_NORMALS
  transformedNormal = normalize((pbrProjection.normalMatrix * vec4f(normal.xyz, 0.0)).xyz);
#ifdef HAS_TANGENTS
  let transformedTangent = normalize((pbrProjection.modelMatrix * vec4f(tangent.xyz, 0.0)).xyz);
  let bitangent = cross(transformedNormal, transformedTangent) * tangent.w;
  tangentFrame = mat3x3f(transformedTangent, bitangent, transformedNormal);
#endif
#endif
  var resolvedUV0 = vec2f(0.0);
#ifdef HAS_UV
  resolvedUV0 = uv0;
#endif
  pbr_setSurfaceInputs(transformedPosition.xyz / transformedPosition.w, transformedNormal, tangentFrame, resolvedUV0, uv1);
}
#endif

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

// Returns the linear base color texel, or white when the map is not bound or is disabled.
// Every shader that reads the base color map calls this, so they all honor the same flag.
fn pbr_sampleBaseColorMap() -> vec4f
{
#ifdef HAS_BASECOLORMAP
  if (pbrMaterial.baseColorMapEnabled != 0u) {
    let uv = getMaterialUV(pbrMaterial.baseColorUVSet, pbrMaterial.baseColorUVTransform);
    return SRGBtoLINEAR(textureSample(pbr_baseColorSampler, pbr_baseColorSamplerSampler, uv));
  }
#endif
  return vec4f(1.0);
}

// Returns the metallic-roughness texel, or white when the map is not bound or is disabled.
// Roughness is stored in the green channel and metallic in the blue channel.
fn pbr_sampleMetallicRoughnessMap() -> vec4f
{
#ifdef HAS_METALROUGHNESSMAP
  if (pbrMaterial.metallicRoughnessMapEnabled != 0u) {
    let uv = getMaterialUV(
      pbrMaterial.metallicRoughnessUVSet,
      pbrMaterial.metallicRoughnessUVTransform
    );
    return textureSample(pbr_metallicRoughnessSampler, pbr_metallicRoughnessSamplerSampler, uv);
  }
#endif
  return vec4f(1.0);
}

// Build the tangent basis from interpolated attributes or screen-space derivatives.
fn getTBN(uv: vec2f) -> mat3x3f
{
  let pos_dx: vec3f = dpdx(fragmentInputs.pbr_vPosition);
  let pos_dy: vec3f = dpdy(fragmentInputs.pbr_vPosition);
  let tex_dx: vec3f = dpdx(vec3f(uv, 0.0));
  let tex_dy: vec3f = dpdy(vec3f(uv, 0.0));
  let uvDeterminant: f32 = tex_dx.x * tex_dy.y - tex_dy.x * tex_dx.y;
  // Texture coordinates that do not vary across the pixel give no tangent direction, and the
  // division would be 0 / 0. Constant or collapsed UVs and a missing TEXCOORD_0 all do this.
  // Use the screen-space x direction instead, as the Khronos sample renderer does, so the
  // normal stays finite.
  var t: vec3f = pos_dx;
  if (uvDeterminant != 0.0) {
    t = (tex_dy.y * pos_dx - tex_dx.y * pos_dy) / uvDeterminant;
  }

  var ng: vec3f = cross(pos_dy, pos_dx);
#ifdef HAS_NORMALS
  ng = normalize(fragmentInputs.pbr_vNormal);
#endif
  t = t - ng * dot(ng, t);
  // The fallback derivative can be parallel to an authored shading normal. Rounding then leaves a
  // tiny residual instead of zero, so compare it with the derivative it was projected from.
  if (uvDeterminant == 0.0 && dot(t, t) <= 1.0e-6 * dot(pos_dx, pos_dx)) {
    let axis = select(vec3f(0.0, 1.0, 0.0), vec3f(1.0, 0.0, 0.0), abs(ng.x) < 0.5);
    t = cross(ng, axis);
  }
  t = normalize(t);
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
  if (pbrMaterial.normalMapEnabled != 0u) {
    n = getMappedNormal(
      pbr_normalSampler,
      pbr_normalSamplerSampler,
      tbn,
      pbrMaterial.normalScale,
      uv
    );
  }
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
/** Maps a shading-space direction into the cubemap basis, then applies environment yaw. */
fn pbr_getEnvironmentDirection(direction: vec3f, shadingToEnvironment: mat3x3f) -> vec3f {
  let environmentDirection = shadingToEnvironment * direction;
#ifdef USE_SCENE_ENVIRONMENT
  let rotationSine = sin(pbrScene.environmentRotation);
  let rotationCosine = cos(pbrScene.environmentRotation);
  let environmentRotation = mat2x2f(
    vec2f(rotationCosine, rotationSine),
    vec2f(-rotationSine, rotationCosine)
  );
  let rotatedDirection = environmentRotation * environmentDirection.xz;
  return vec3f(rotatedDirection.x, environmentDirection.y, rotatedDirection.y);
#else
  return environmentDirection;
#endif
}

fn getIBLContribution(pbrInfo: PBRInfo, n: vec3f, reflection: vec3f, shadingToEnvironment: mat3x3f) -> vec3f
{
#ifdef USE_SCENE_ENVIRONMENT
  let maximumMipLevel = max(pbrScene.environmentMipCount - 1.0, 0.0);
#else
  let maximumMipLevel = 9.0;
#endif
  let environmentNormal = pbr_getEnvironmentDirection(n, shadingToEnvironment);
  let environmentReflection = pbr_getEnvironmentDirection(reflection, shadingToEnvironment);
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
  thickness: f32,
  shadingToEnvironment: mat3x3f
) -> vec3f {
  if (diffuseTransmission <= 0.0) {
    return vec3f(0.0);
  }

  let oppositeNormal = pbr_getEnvironmentDirection(-pbrInfo.n, shadingToEnvironment);
#ifdef USE_SCENE_ENVIRONMENT
  let environmentColor = textureSampleLevel(
    pbr_diffuseEnvSampler,
    pbr_diffuseEnvSamplerSampler,
    oppositeNormal,
    0.0
  ).rgb * max(pbrScene.environmentIntensity, 0.0);
#else
  let environmentColor = SRGBtoLINEAR(
    textureSampleLevel(pbr_diffuseEnvSampler, pbr_diffuseEnvSamplerSampler, oppositeNormal, 0.0)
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
  clearcoatRoughness: f32,
  shadingToEnvironment: mat3x3f
) -> vec3f {
  if (clearcoatFactor <= 0.0) {
    return vec3f(0.0);
  }

  let clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return getIBLContribution(clearcoatPBRInfo, clearcoatNormal, reflection, shadingToEnvironment) * clearcoatFactor;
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
    max(dot(distributionVector, distributionVector), 1.0e-20);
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

/**
 * Evaluates PBR with explicit view and environment coordinates and light visibility.
 * @param vertexColor - Linear vertex color multiplied into the base color.
 * @param viewDirection - Direction from the surface toward the eye, in shading space.
 * @param shadingToEnvironment - Rotation applied to environment directions before scene yaw.
 * @param directionalVisibility - Visibility of the directional light contribution.
 * @param pointVisibility - Visibility of the first four point lights.
 * @param spotVisibility - Visibility of the first four spotlights.
 */
fn pbr_filterColorWithViewAndShadows(vertexColor: vec4f, viewDirection: vec3f, shadingToEnvironment: mat3x3f, directionalVisibility: f32, pointVisibility: vec4f, spotVisibility: vec4f) -> vec4f {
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
  var baseColor: vec4<f32> = pbr_sampleBaseColorMap() * pbrMaterial.baseColorFactor * vertexColor;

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
    // Roughness is stored in the 'g' channel, metallic is stored in the 'b' channel.
    // This layout intentionally reserves the 'r' channel for (optional) occlusion map data
    let mrSample = pbr_sampleMetallicRoughnessMap();
    var perceptualRoughness = mrSample.g * pbrMaterial.metallicRoughnessValues.y;
    var metallic = mrSample.b * pbrMaterial.metallicRoughnessValues.x;
    perceptualRoughness = clamp(perceptualRoughness, c_MinRoughness, 1.0);
    metallic = clamp(metallic, 0.0, 1.0);
    let tbn = getTBN(normalUV);
    let n = getNormal(tbn, normalUV);                          // normal at surface point
    perceptualRoughness = widenSpecularRoughness(perceptualRoughness, n);
#ifdef USE_SCENE_PROBE_CAMERA
    let v = normalize(sceneProbeOrigin[0].xyz - fragmentInputs.pbr_vPosition);
#else
    let v = normalize(viewDirection);
#endif  // Vector from surface point to camera
    let NdotV = clamp(abs(dot(n, v)), 0.001, 1.0);
    var useExtendedPBR = false;
    #ifdef USE_MATERIAL_EXTENSIONS
    // These tests only read uniforms. Boolean | avoids the deeply nested short-circuit
    // control flow that stalls WebKit shader compilation for extended materials.
    useExtendedPBR =
      (pbrMaterial.specularColorMapEnabled != 0) |
      (pbrMaterial.specularIntensityMapEnabled != 0) |
      (abs(pbrMaterial.specularIntensityFactor - 1.0) > 0.0001) |
      (maxComponent(abs(pbrMaterial.specularColorFactor - vec3f(1.0))) > 0.0001) |
      (abs(pbrMaterial.ior - 1.5) > 0.0001) |
      (pbrMaterial.dispersion > 0.0001) |
      (pbrMaterial.transmissionMapEnabled != 0) |
      (pbrMaterial.transmissionFactor > 0.0001) |
      (pbrMaterial.diffuseTransmissionMapEnabled != 0) |
      (pbrMaterial.diffuseTransmissionColorMapEnabled != 0) |
      (pbrMaterial.diffuseTransmissionFactor > 0.0001) |
      (pbrMaterial.multiscatterColorMapEnabled != 0) |
      (maxComponent(pbrMaterial.multiscatterColorFactor) > 0.0001) |
      (pbrMaterial.clearcoatMapEnabled != 0) |
      (pbrMaterial.clearcoatRoughnessMapEnabled != 0) |
      (pbrMaterial.clearcoatFactor > 0.0001) |
      (pbrMaterial.clearcoatRoughnessFactor > 0.0001) |
      (pbrMaterial.sheenColorMapEnabled != 0) |
      (pbrMaterial.sheenRoughnessMapEnabled != 0) |
      (maxComponent(pbrMaterial.sheenColorFactor) > 0.0001) |
      (pbrMaterial.sheenRoughnessFactor > 0.0001) |
      (pbrMaterial.iridescenceMapEnabled != 0) |
      (pbrMaterial.iridescenceFactor > 0.0001) |
      (abs(pbrMaterial.iridescenceIor - 1.3) > 0.0001) |
      (abs(pbrMaterial.iridescenceThicknessRange.x - 100.0) > 0.0001) |
      (abs(pbrMaterial.iridescenceThicknessRange.y - 400.0) > 0.0001) |
      (pbrMaterial.anisotropyMapEnabled != 0) |
      (pbrMaterial.anisotropyStrength > 0.0001) |
      (abs(pbrMaterial.anisotropyRotation) > 0.0001) |
      (length(pbrMaterial.anisotropyDirection - vec2f(1.0, 0.0)) > 0.0001);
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
        color += getIBLContribution(pbrInfo, n, reflection, shadingToEnvironment);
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
    // The draft permits the two-hemisphere approximation for volumes. Keep the
    // sampled thickness for attenuation of the scattered and refracted light.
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
    var iridescenceThickness = pbrMaterial.iridescenceThicknessRange.y;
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
    let metallicReflectance = getIridescenceTint(iridescence, iridescenceThickness, NdotV, baseColor.rgb);
    var specularColor = mix(dielectricSpecularF0, metallicReflectance, metallic);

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
    // A uniform ambient light has no half-vector for a directional anisotropic highlight.
    color += calculateMaterialLightColor(
      pbrInfo,
      lighting.ambientColor * pbr_ambientVisibility,
      clearcoatNormal,
      clearcoatFactor,
      clearcoatRoughness,
      sheenColor,
      sheenRoughness,
      anisotropyTangent,
      0.0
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
        getAnisotropicReflection(pbrInfo, anisotropyTangent, anisotropyStrength),
        shadingToEnvironment
      );
      color += calculateClearcoatIBLContribution(
        pbrInfo,
        clearcoatNormal,
        -normalize(reflect(v, clearcoatNormal)),
        clearcoatFactor,
        clearcoatRoughness,
        shadingToEnvironment
      );
      color += calculateDiffuseTransmissionIBL(
        pbrInfo,
        diffuseTransmissionColor,
        diffuseTransmission,
        multiscatterColor,
        thickness,
        shadingToEnvironment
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
  let alpha = pbrMaterial.baseColorFactor.a * vertexColor.a * pbr_sampleBaseColorMap().a;
  if (alpha < pbrMaterial.alphaCutoff) {discard;}
#endif
}

/**
 * Evaluates PBR using the caller's view and environment coordinates.
 * @param vertexColor - Linear vertex color multiplied into the base color.
 * @param viewDirection - Direction from the surface toward the eye, in shading space.
 * @param shadingToEnvironment - Rotation from shading space to the cubemap's +Y-up space.
 */
fn pbr_filterColorWithView(vertexColor: vec4f, viewDirection: vec3f, shadingToEnvironment: mat3x3f) -> vec4f {
  return pbr_filterColorWithViewAndShadows(vertexColor, viewDirection, shadingToEnvironment, 1.0, vec4f(1.0), vec4f(1.0));
}

/** Derives a perspective view direction from the camera position and uses the identity environment basis. */
fn pbr_filterColorWithCameraAndShadows(vertexColor: vec4f, cameraPosition: vec3f, directionalVisibility: f32, pointVisibility: vec4f, spotVisibility: vec4f) -> vec4f {
  return pbr_filterColorWithViewAndShadows(
    vertexColor, cameraPosition - fragmentInputs.pbr_vPosition,
    mat3x3f(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), vec3f(0.0, 0.0, 1.0)), directionalVisibility, pointVisibility, spotVisibility
  );
}

fn pbr_filterColorWithCamera(vertexColor: vec4f, cameraPosition: vec3f) -> vec4f {
  return pbr_filterColorWithCameraAndShadows(vertexColor, cameraPosition, 1.0, vec4f(1.0), vec4f(1.0));
}

#ifndef PBR_USE_EXPLICIT_SURFACE
fn pbr_filterColorWithShadows(vertexColor: vec4<f32>, directionalVisibility: f32, pointVisibility: vec4f, spotVisibility: vec4f) -> vec4<f32> {
  return pbr_filterColorWithCameraAndShadows(vertexColor, pbrProjection.camera, directionalVisibility, pointVisibility, spotVisibility);
}

fn pbr_filterColorWithSpotShadows(vertexColor: vec4f, spotVisibility: vec4f) -> vec4f {
  return pbr_filterColorWithShadows(vertexColor, 1.0, vec4f(1.0), spotVisibility);
}

fn pbr_filterColor(vertexColor: vec4<f32>) -> vec4<f32> {
  return pbr_filterColorWithSpotShadows(vertexColor, vec4f(1.0));
}
#endif
`,Bf=`#ifndef PBR_USE_EXPLICIT_SURFACE
layout(std140) uniform pbrProjectionUniforms {
  mat4 modelViewProjectionMatrix;
  mat4 modelMatrix;
  mat4 normalMatrix;
  vec3 camera;
} pbrProjection;
#endif
`,pw=`#ifndef PBR_USE_EXPLICIT_SURFACE
struct pbrProjectionUniforms {
  modelViewProjectionMatrix: mat4x4<f32>,
  modelMatrix: mat4x4<f32>,
  normalMatrix: mat4x4<f32>,
  camera: vec3<f32>
};

@group(0) @binding(auto) var<uniform> pbrProjection: pbrProjectionUniforms;
#endif
`,mw={name:"pbrProjection",bindingLayout:[{name:"pbrProjection",group:0}],source:pw,vs:Bf,fs:Bf,getUniforms:t=>t,uniformTypes:{modelViewProjectionMatrix:"mat4x4<f32>",modelMatrix:"mat4x4<f32>",normalMatrix:"mat4x4<f32>",camera:"vec3<f32>"}},gw={KHRONOS_PBR_NEUTRAL:2},Of=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],Df=`layout(std140) uniform pbrSceneUniforms {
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
`,bw=`struct pbrSceneUniforms {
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
`,yw={name:"pbrScene",bindingLayout:[{name:"pbrScene",group:1},{name:"pbr_transmissionFramebufferSampler",group:1}],source:bw,vs:Df,fs:Df,getUniforms:t=>t,uniformTypes:{exposure:"f32",toneMapMode:"i32",environmentIntensity:"f32",environmentRotation:"f32",environmentMipCount:"f32",outputEncoding:"i32",framebufferSize:"vec2<f32>",viewMatrix:"mat4x4<f32>",projectionMatrix:"mat4x4<f32>"},defaultUniforms:{exposure:1,toneMapMode:gw.KHRONOS_PBR_NEUTRAL,environmentIntensity:1,environmentRotation:Math.PI*.5,environmentMipCount:1,outputEncoding:1,framebufferSize:[1,1],viewMatrix:Of,projectionMatrix:Of}},hl={props:{},uniforms:{},defaultUniforms:{unlit:!1,baseColorMapEnabled:!1,baseColorFactor:[1,1,1,1],normalMapEnabled:!1,normalScale:1,emissiveMapEnabled:!1,lightmapMapEnabled:!1,emissiveFactor:[0,0,0],metallicRoughnessValues:[1,1],metallicRoughnessMapEnabled:!1,occlusionMapEnabled:!1,occlusionStrength:1,alphaCutoffEnabled:!1,alphaCutoff:.5,IBLenabled:!1,scaleIBLAmbient:[1,1],scaleDiffBaseMR:[0,0,0,0],scaleFGDSpec:[0,0,0,0],specularColorFactor:[1,1,1],specularIntensityFactor:1,specularColorMapEnabled:!1,specularIntensityMapEnabled:!1,ior:1.5,transmissionFactor:0,transmissionMapEnabled:!1,thicknessFactor:0,attenuationDistance:1e9,attenuationColor:[1,1,1],clearcoatFactor:0,clearcoatRoughnessFactor:0,clearcoatMapEnabled:!1,clearcoatRoughnessMapEnabled:!1,sheenColorFactor:[0,0,0],sheenRoughnessFactor:0,sheenColorMapEnabled:!1,sheenRoughnessMapEnabled:!1,iridescenceFactor:0,iridescenceIor:1.3,iridescenceThicknessRange:[100,400],iridescenceMapEnabled:!1,anisotropyStrength:0,anisotropyRotation:0,anisotropyDirection:[1,0],anisotropyMapEnabled:!1,emissiveStrength:1,lightmapIntensity:1,scatterStrengthFactor:0,dispersion:0,baseColorUVSet:0,baseColorUVTransform:[1,0,0,0,1,0,0,0,1],metallicRoughnessUVSet:0,metallicRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],normalUVSet:0,normalUVTransform:[1,0,0,0,1,0,0,0,1],occlusionUVSet:0,occlusionUVTransform:[1,0,0,0,1,0,0,0,1],emissiveUVSet:0,lightmapUVSet:0,emissiveUVTransform:[1,0,0,0,1,0,0,0,1],lightmapUVTransform:[1,0,0,0,1,0,0,0,1],specularColorUVSet:0,specularColorUVTransform:[1,0,0,0,1,0,0,0,1],specularIntensityUVSet:0,specularIntensityUVTransform:[1,0,0,0,1,0,0,0,1],transmissionUVSet:0,transmissionUVTransform:[1,0,0,0,1,0,0,0,1],thicknessUVSet:0,thicknessUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatUVSet:0,clearcoatUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatRoughnessUVSet:0,clearcoatRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatNormalUVSet:0,clearcoatNormalUVTransform:[1,0,0,0,1,0,0,0,1],sheenColorUVSet:0,sheenColorUVTransform:[1,0,0,0,1,0,0,0,1],sheenRoughnessUVSet:0,sheenRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],iridescenceUVSet:0,iridescenceUVTransform:[1,0,0,0,1,0,0,0,1],iridescenceThicknessUVSet:0,iridescenceThicknessUVTransform:[1,0,0,0,1,0,0,0,1],anisotropyUVSet:0,anisotropyUVTransform:[1,0,0,0,1,0,0,0,1],bumpFactor:1,bumpMapEnabled:!1,diffuseTransmissionFactor:0,diffuseTransmissionMapEnabled:!1,diffuseTransmissionColorFactor:[1,1,1],diffuseTransmissionColorMapEnabled:!1,multiscatterColorFactor:[0,0,0],multiscatterColorMapEnabled:!1,scatterAnisotropy:0,bumpUVSet:0,bumpUVTransform:[1,0,0,0,1,0,0,0,1],diffuseTransmissionUVSet:0,diffuseTransmissionUVTransform:[1,0,0,0,1,0,0,0,1],diffuseTransmissionColorUVSet:0,diffuseTransmissionColorUVTransform:[1,0,0,0,1,0,0,0,1],multiscatterColorUVSet:0,multiscatterColorUVTransform:[1,0,0,0,1,0,0,0,1]},name:"pbrMaterial",firstBindingSlot:0,bindingLayout:[{name:"pbrMaterial",group:3},{name:"pbr_baseColorSampler",group:3},{name:"pbr_normalSampler",group:3},{name:"pbr_emissiveSampler",group:3},{name:"pbr_lightmapSampler",group:3},{name:"pbr_metallicRoughnessSampler",group:3},{name:"pbr_occlusionSampler",group:3},{name:"pbr_specularColorSampler",group:3},{name:"pbr_specularIntensitySampler",group:3},{name:"pbr_transmissionSampler",group:3},{name:"pbr_thicknessSampler",group:3},{name:"pbr_clearcoatSampler",group:3},{name:"pbr_clearcoatRoughnessSampler",group:3},{name:"pbr_clearcoatNormalSampler",group:3},{name:"pbr_sheenColorSampler",group:3},{name:"pbr_sheenRoughnessSampler",group:3},{name:"pbr_iridescenceSampler",group:3},{name:"pbr_iridescenceThicknessSampler",group:3},{name:"pbr_anisotropySampler",group:3},{name:"pbr_bumpSampler",group:3},{name:"pbr_diffuseTransmissionSampler",group:3},{name:"pbr_diffuseTransmissionColorSampler",group:3},{name:"pbr_multiscatterColorSampler",group:3}],dependencies:[Ip,uw,aw,mw,yw],source:dw,vs:fw,fs:hw,defines:{LIGHTING_FRAGMENT:!0,HAS_NORMALMAP:!1,HAS_EMISSIVEMAP:!1,HAS_LIGHTMAP:!1,HAS_OCCLUSIONMAP:!1,HAS_BASECOLORMAP:!1,HAS_METALROUGHNESSMAP:!1,HAS_SPECULARCOLORMAP:!1,HAS_SPECULARINTENSITYMAP:!1,HAS_TRANSMISSIONMAP:!1,HAS_THICKNESSMAP:!1,HAS_CLEARCOATMAP:!1,HAS_CLEARCOATROUGHNESSMAP:!1,HAS_CLEARCOATNORMALMAP:!1,HAS_SHEENCOLORMAP:!1,HAS_SHEENROUGHNESSMAP:!1,HAS_IRIDESCENCEMAP:!1,HAS_IRIDESCENCETHICKNESSMAP:!1,HAS_ANISOTROPYMAP:!1,HAS_BUMPMAP:!1,HAS_DIFFUSETRANSMISSIONMAP:!1,HAS_DIFFUSETRANSMISSIONCOLORMAP:!1,HAS_MULTISCATTERCOLORMAP:!1,USE_MATERIAL_EXTENSIONS:!1,ALPHA_CUTOFF:!1,USE_IBL:!1,PBR_DEBUG:!1},getUniforms:t=>t,uniformTypes:{unlit:"i32",baseColorMapEnabled:"i32",baseColorFactor:"vec4<f32>",normalMapEnabled:"i32",normalScale:"f32",emissiveMapEnabled:"i32",emissiveFactor:"vec3<f32>",metallicRoughnessValues:"vec2<f32>",metallicRoughnessMapEnabled:"i32",occlusionMapEnabled:"i32",occlusionStrength:"f32",alphaCutoffEnabled:"i32",alphaCutoff:"f32",specularColorFactor:"vec3<f32>",specularIntensityFactor:"f32",specularColorMapEnabled:"i32",specularIntensityMapEnabled:"i32",ior:"f32",transmissionFactor:"f32",transmissionMapEnabled:"i32",thicknessFactor:"f32",attenuationDistance:"f32",attenuationColor:"vec3<f32>",clearcoatFactor:"f32",clearcoatRoughnessFactor:"f32",clearcoatMapEnabled:"i32",clearcoatRoughnessMapEnabled:"i32",sheenColorFactor:"vec3<f32>",sheenRoughnessFactor:"f32",sheenColorMapEnabled:"i32",sheenRoughnessMapEnabled:"i32",iridescenceFactor:"f32",iridescenceIor:"f32",iridescenceThicknessRange:"vec2<f32>",iridescenceMapEnabled:"i32",anisotropyStrength:"f32",anisotropyRotation:"f32",anisotropyDirection:"vec2<f32>",anisotropyMapEnabled:"i32",emissiveStrength:"f32",dispersion:"f32",IBLenabled:"i32",scaleIBLAmbient:"vec2<f32>",scaleDiffBaseMR:"vec4<f32>",scaleFGDSpec:"vec4<f32>",baseColorUVSet:"i32",baseColorUVTransform:"mat3x3<f32>",metallicRoughnessUVSet:"i32",metallicRoughnessUVTransform:"mat3x3<f32>",normalUVSet:"i32",normalUVTransform:"mat3x3<f32>",occlusionUVSet:"i32",occlusionUVTransform:"mat3x3<f32>",emissiveUVSet:"i32",emissiveUVTransform:"mat3x3<f32>",specularColorUVSet:"i32",specularColorUVTransform:"mat3x3<f32>",specularIntensityUVSet:"i32",specularIntensityUVTransform:"mat3x3<f32>",transmissionUVSet:"i32",transmissionUVTransform:"mat3x3<f32>",thicknessUVSet:"i32",thicknessUVTransform:"mat3x3<f32>",clearcoatUVSet:"i32",clearcoatUVTransform:"mat3x3<f32>",clearcoatRoughnessUVSet:"i32",clearcoatRoughnessUVTransform:"mat3x3<f32>",clearcoatNormalUVSet:"i32",clearcoatNormalUVTransform:"mat3x3<f32>",sheenColorUVSet:"i32",sheenColorUVTransform:"mat3x3<f32>",sheenRoughnessUVSet:"i32",sheenRoughnessUVTransform:"mat3x3<f32>",iridescenceUVSet:"i32",iridescenceUVTransform:"mat3x3<f32>",iridescenceThicknessUVSet:"i32",iridescenceThicknessUVTransform:"mat3x3<f32>",anisotropyUVSet:"i32",anisotropyUVTransform:"mat3x3<f32>",bumpFactor:"f32",bumpMapEnabled:"i32",diffuseTransmissionFactor:"f32",diffuseTransmissionMapEnabled:"i32",diffuseTransmissionColorFactor:"vec3<f32>",diffuseTransmissionColorMapEnabled:"i32",multiscatterColorFactor:"vec3<f32>",multiscatterColorMapEnabled:"i32",scatterAnisotropy:"f32",bumpUVSet:"i32",bumpUVTransform:"mat3x3<f32>",diffuseTransmissionUVSet:"i32",diffuseTransmissionUVTransform:"mat3x3<f32>",diffuseTransmissionColorUVSet:"i32",diffuseTransmissionColorUVTransform:"mat3x3<f32>",multiscatterColorUVSet:"i32",multiscatterColorUVTransform:"mat3x3<f32>",lightmapMapEnabled:"i32",lightmapIntensity:"f32",lightmapUVSet:"i32",lightmapUVTransform:"mat3x3<f32>",scatterStrengthFactor:"f32"}};class vw extends ft{device;buffer;byteOffset=0;constructor(e,n){super(n),this.device=e}prepare(e){if(!this.buffer||this.buffer.byteLength<e){const n=Math.max(1024,(this.buffer?.byteLength??0)*2,e),i=this.adopt(this.device.createBuffer({id:"batch-uniforms",byteLength:n,usage:j.UNIFORM|j.COPY_DST}));this.buffer&&this.destroyResourceIfOwned(this.buffer),this.buffer=i}this.byteOffset=0}getAlignedByteLength(e){const n=this.device.limits.minUniformBufferOffsetAlignment||1;return Math.ceil(e/n)*n}write(e){G(this.buffer&&this.byteOffset+e.byteLength<=this.buffer.byteLength);const n={buffer:this.buffer,offset:this.byteOffset,size:e.byteLength};return this.buffer.write(e,n.offset),this.byteOffset+=this.getAlignedByteLength(e.byteLength),n}onDestroy(){this.buffer=void 0,this.byteOffset=0}}function _w(t,e){const n={},i="Values";if(t.attributes.length===0&&!t.varyings?.length)return{"No attributes or varyings":{[i]:"N/A"}};for(const r of t.attributes)if(r){const s=`${r.location} ${r.name}: ${r.type}`;n[`in ${s}`]={[i]:r.stepMode||"vertex"}}for(const r of t.varyings||[]){const s=`${r.location} ${r.name}`;n[`out ${s}`]={[i]:JSON.stringify(r)}}return n}const Ff="__debugFramebufferState",ia=8;function xw(t,e,n){if(t.device.type!=="webgl")return;const i=Mw(t.device);if(!i.flushing){if(Aw(t)){Sw(t,n,i);return}e&&Tw(e)&&e.handle!==null&&(i.queuedFramebuffers.includes(e)||i.queuedFramebuffers.push(e))}}function Sw(t,e,n){if(n.queuedFramebuffers.length===0)return;const i=t.device,{gl:r}=i,s=r.getParameter(36010),o=r.getParameter(36006),[a,c]=t.device.getDefaultCanvasContext().getDrawingBufferSize();let l=Uf(e.top,ia);const u=Uf(e.left,ia);n.flushing=!0;try{for(const f of n.queuedFramebuffers){const[h,d,p,m,g]=ww({framebuffer:f,targetWidth:a,targetHeight:c,topPx:l,leftPx:u,minimap:e.minimap});r.bindFramebuffer(36008,f.handle),r.bindFramebuffer(36009,null),r.blitFramebuffer(0,0,f.width,f.height,h,d,p,m,16384,9728),l+=g+ia}}finally{r.bindFramebuffer(36008,s),r.bindFramebuffer(36009,o),n.flushing=!1}}function ww(t){const{framebuffer:e,targetWidth:n,targetHeight:i,topPx:r,leftPx:s}=t,o=Math.max(Math.floor(n/4),1),a=Math.max(Math.floor(i/4),1),c=Math.min(o/e.width,a/e.height),l=Math.max(Math.floor(e.width*c),1),u=Math.max(Math.floor(e.height*c),1),f=s,h=Math.max(i-r-u,0),d=f+l,p=h+u;return[f,h,d,p,u]}function Mw(t){return t.userData[Ff]||={flushing:!1,queuedFramebuffers:[]},t.userData[Ff]}function Tw(t){return"colorAttachments"in t}function Aw(t){const e=t.props.framebuffer;return!e||e.handle===null}function Uf(t,e){if(!t)return e;const n=Number.parseInt(t,10);return Number.isFinite(n)?n:e}function sr(t,e,n){if(t===e)return!0;if(!n||!t||!e)return!1;if(Array.isArray(t)){if(!Array.isArray(e)||t.length!==e.length)return!1;for(let i=0;i<t.length;i++)if(!sr(t[i],e[i],n-1))return!1;return!0}if(Array.isArray(e))return!1;if(typeof t=="object"&&typeof e=="object"){const i=t,r=e,s=Object.keys(t),o=Object.keys(e);if(s.length!==o.length)return!1;for(const a of s)if(!e.hasOwnProperty(a)||!sr(i[a],r[a],n-1))return!1;return!0}return!1}class Cw{bufferLayouts;constructor(e){this.bufferLayouts=e}getBufferLayout(e){return this.bufferLayouts.find(n=>n.name===e)||null}getAttributeNamesForBuffer(e){return Ha(e)}mergeBufferLayouts(e,n){const i=[...e];for(const r of n){const s=i.findIndex(o=>o.name===r.name);s<0?i.push(r):i[s]=r}return i}}function Vf(t,e){const n=i1(t),i=e.slice();return i.sort((r,s)=>{const o=lf(Ha(r).map(c=>n[c])),a=lf(Ha(s).map(c=>n[c]));return o-a}),i}function kf(t,e){if(!t||!e.some(i=>i.bindingLayout?.length))return t;const n={...t,bindings:t.bindings.map(i=>({...i}))};"attributes"in(t||{})&&(n.attributes=t?.attributes||[]);for(const i of e)for(const r of i.bindingLayout||[])for(const s of Rw(r.name)){const o=n.bindings.find(a=>a.name===s);o?.group===0&&(o.group=r.group),o&&r.visibility!==void 0&&(o.visibility=r.visibility),o?.type==="texture"&&r.sampleType!==void 0&&(o.sampleType=r.sampleType)}return n}function Iw(t,e,n=[]){return t?e?{...t,attributes:t.attributes.length?Bw(t.attributes,e.attributes.filter(i=>n.includes(i.name))):e.attributes,bindings:Pw(t.bindings,e.bindings)}:t:e}function dl(t){return!!(t.uniformTypes&&!Nw(t.uniformTypes))}function Ew(t){const e=[];for(const n of t){const i=tl(n),r=new Set([n.vs,n.fs].flatMap(o=>o?nl(o).filter(a=>a.isStd140).map(a=>a.blockName):[])),s=r.has(i)?i:r.size===1?r.values().next().value:void 0;dl(n)&&s&&e.push({name:s,uniformTypes:n.uniformTypes})}return e}function Lw(t,e){const n=[],i=new Set;for(const r of[...t||[],...e||[]])i.has(r.name)||(i.add(r.name),n.push(r));return n}function Rw(t){const e=new Set([t,`${t}Uniforms`]);return t.endsWith("Uniforms")||e.add(`${t}Sampler`),[...e]}function Nw(t){for(const e in t)return!1;return!0}function Pw(t,e){const n=t.map(s=>({...s})),i=new Set(t.map(s=>s.name)),r=new Set(t.map(s=>`${s.group}:${s.location}`));for(const s of e){const o=`${s.group}:${s.location}`;!i.has(s.name)&&!r.has(o)&&n.push({...s})}return n}function Bw(t,e){const n=t.map(s=>({...s})),i=new Map(t.map(s=>[s.name,s])),r=new Map(t.map(s=>[s.location,s]));for(const s of e){const o=i.get(s.name);if(o){if(o.type!==s.type||o.location!==s.location)throw new Error(`Shader attribute "${s.name}" conflicts with its inferred type or location`);continue}const a=r.get(s.location);if(a)throw new Error(`Shader attributes "${a.name}" and "${s.name}" both use location ${s.location}`);n.push({...s})}return n}const ra={};function Lp(t="id"){ra[t]=ra[t]||1;const e=ra[t]++;return`${t}-${e}`}const Ow=j.DEBUG_DATA_MAX_LENGTH;class vt extends ft{device;id;ready;usage;props;isReady=!0;generation=0;updateTimestamp;debugData=new ArrayBuffer(0);_debugDataEnabled;_maxDebugDataByteLength;_buffer;get buffer(){return this._buffer}get byteLength(){return this._buffer.byteLength}get[Symbol.toStringTag](){return"DynamicBuffer"}toString(){return`DynamicBuffer:"${this.id}":${this.byteLength}B`}toJSON(){return this.toString()}constructor(e,n){super();const{debugData:i=!1,buffer:r,owner:s,...o}=n;if(r&&r.device!==e)throw new Error("DynamicBuffer adopted buffers must belong to the supplied device");if(r&&(o.byteLength!==void 0||o.data!==void 0))throw new Error("DynamicBuffer cannot combine an adopted buffer with byteLength or data");const a=n.id||r?.id||Lp("dynamic-buffer"),c={...o,id:a,usage:o.usage??r?.usage,indexType:o.indexType??r?.indexType};(c.usage||0)&j.INDEX&&!c.indexType&&(o.data instanceof Uint32Array?c.indexType="uint32":o.data instanceof Uint16Array?c.indexType="uint16":o.data instanceof Uint8Array&&(c.indexType="uint8")),delete c.data,delete c.byteOffset,this.device=e,this.id=a,this.props=c,this.usage=c.usage||0,this._debugDataEnabled=!!i,this._maxDebugDataByteLength=typeof i=="object"&&i.maxByteLength!==void 0?i.maxByteLength:Ow,this._buffer=r??this.device.createBuffer({...o,id:a}),this.ready=Promise.resolve(this._buffer),this.updateTimestamp=this._buffer.updateTimestamp,this._resetDebugData(this._buffer.byteLength),o.data&&this._writeDebugData(o.data,o.byteOffset||0);try{this.adopt(this._buffer),s!==void 0&&this.transferOwnershipTo(s)}catch(l){throw r?.owner===this&&r.transferOwnershipTo(void 0),this.destroy(),l}}write(e,n=0){this._buffer.write(e,n),this._touch(),this._writeDebugData(e,n)}async mapAndWriteAsync(e,n=0,i=this.byteLength-n){let r=null;await this._buffer.mapAndWriteAsync(async(s,o)=>{await e(s,o),r=new Uint8Array(s.slice(0,i))},n,i),this._touch(),r&&this._writeDebugData(r,n)}async readAsync(e=0,n=this.byteLength-e){const i=await this._buffer.readAsync(e,n);return this._writeDebugData(i,e)&&this._touch(),i}async mapAndReadAsync(e,n=0,i=this.byteLength-n){let r=null;const s=await this._buffer.mapAndReadAsync(async(o,a)=>(r=new Uint8Array(o.slice(0)),await e(o,a)),n,i);return r&&this._writeDebugData(r,n)&&this._touch(),s}resize(e){G(!this.destroyed);const{byteLength:n,preserveData:i=!1}=e;if(n===this.byteLength)return!1;const r=Math.min(e.copyByteLength??Math.min(this.byteLength,n),this.byteLength,n),s=this._buffer,o=this.debugData.slice(0),{data:a,byteOffset:c,...l}=this.props,u=this.device.createBuffer({...l,byteLength:n});try{this.takeOwnershipOf(u),i&&r>0&&this._copyBufferContents(s,u,r)}catch(f){throw u.destroy(),f}return this._buffer=u,this._resetDebugData(n),i&&o.byteLength>0&&this._writeDebugData(o,0),this.destroyResourceIfOwned(s),this.generation++,this._touch(),!0}ensureSize(e,n){return e<=this.byteLength?!1:this.resize({byteLength:e,preserveData:n?.preserveData})}getBinding(e){return e?.offset===void 0&&e?.size===void 0?this._buffer:{buffer:this._buffer,offset:e?.offset,size:e?.size}}onDestroy(){this.debugData=new ArrayBuffer(0)}_copyBufferContents(e,n,i){const r=this.device.type==="webgpu"?Math.ceil(i/4)*4:i,s=this.device.createCommandEncoder();s.copyBufferToBuffer({sourceBuffer:e,destinationBuffer:n,size:r}),this.device.submit(s.finish())}_touch(){this.updateTimestamp=this.device.incrementTimestamp()}_resetDebugData(e){if(!this._debugDataEnabled){this.debugData=new ArrayBuffer(0);return}this.debugData=new ArrayBuffer(Math.min(e,this._maxDebugDataByteLength))}_writeDebugData(e,n){if(!this._debugDataEnabled||this.debugData.byteLength===0||n>=this.debugData.byteLength)return!1;const i=ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e),r=new Uint8Array(this.debugData),s=Math.min(i.byteLength,r.byteLength-n);return r.set(i.subarray(0,s),n),s>0}}function _i(t){return t!==null&&typeof t=="object"&&"buffer"in t}function Dw(t){return t instanceof vt?t:_i(t)&&t.buffer instanceof vt?t.buffer:null}function Fw(t){return t instanceof vt?t.buffer:t}function Rp(t){return{buffer:Fw(t.buffer),offset:t.offset,size:t.size}}const Np={"+X":0,"-X":1,"+Y":2,"-Y":3,"+Z":4,"-Z":5};function Hi(t){return t?Array.isArray(t)?t[0]??null:t:null}function Uw(t){const{dimension:e,data:n}=t;if(!n)return null;switch(e){case"1d":{const i=Hi(n);if(!i)return null;const{width:r}=ji(i);return{width:r,height:1}}case"2d":{if(ArrayBuffer.isView(n))return null;const i=Hi(n);return i?ji(i):null}case"3d":case"2d-array":{if(!Array.isArray(n)||n.length===0)return null;const i=Hi(n[0]);return i?ji(i):null}case"cube":{const i=Object.keys(n)[0]??null;if(!i)return null;const r=n[i],s=Hi(r);return s?ji(s):null}case"cube-array":{if(!Array.isArray(n)||n.length===0)return null;const i=n[0],r=Object.keys(i)[0]??null;if(!r)return null;const s=Hi(i[r]);return s?ji(s):null}default:return null}}function ji(t){if(Gc(t))return Zd(t);if(typeof t=="object"&&"width"in t&&"height"in t)return{width:t.width,height:t.height};throw new Error("Unsupported mip-level data")}function Vw(t){return typeof t=="object"&&t!==null&&"data"in t&&"width"in t&&"height"in t}function kw(t){return ArrayBuffer.isView(t)}function Pp(t){const{textureFormat:e,format:n}=t;if(e&&n&&e!==n)throw new Error(`Conflicting texture formats "${e}" and "${n}" provided for the same mip level`);return e??n}function Bp(t){const e=Np[t];if(e===void 0)throw new Error(`Invalid cube face: ${t}`);return e}function $w(t,e){return 6*t+Bp(e)}function Op(t){throw new Error("setTexture1DData not supported in WebGL.")}function Gw(t){return Array.isArray(t)?t:[t]}function Ci(t,e,n,i){const r=Gw(e),s=t,o=[];for(let a=0;a<r.length;a++){const c=r[a];if(Gc(c))o.push({type:"external-image",image:c,z:s,mipLevel:a});else if(Vw(c))o.push({type:"texture-data",data:c,textureFormat:Pp(c),z:s,mipLevel:a});else if(kw(c)&&n)o.push({type:"texture-data",data:{data:c,width:Math.max(1,n.width>>a),height:Math.max(1,n.height>>a),...i?{format:i}:{}},textureFormat:i,z:s,mipLevel:a});else throw new Error("Unsupported 2D mip-level payload")}return o}function Dp(t){const e=[];for(let n=0;n<t.length;n++)e.push(...Ci(n,t[n]));return e}function Fp(t){const e=[];for(let n=0;n<t.length;n++)e.push(...Ci(n,t[n]));return e}function Up(t){const e=[];for(const[n,i]of Object.entries(t)){const r=Bp(n);e.push(...Ci(r,i))}return e}function Vp(t){const e=[];return t.forEach((n,i)=>{for(const[r,s]of Object.entries(n)){const o=$w(i,r);e.push(...Ci(o,s))}}),e}class pl extends ft{device;id;props;_texture=null;_sampler=null;_view=null;ready;isReady=!1;generation=0;updateTimestamp;loadController=new AbortController;resolveReady=()=>{};rejectReady;get texture(){if(!this._texture)throw new Error("Texture not initialized yet");return this._texture}get sampler(){if(!this._sampler)throw new Error("Sampler not initialized yet");return this._sampler}get view(){if(!this._view)throw new Error("View not initialized yet");return this._view}get[Symbol.toStringTag](){return"DynamicTexture"}toString(){const e=this._texture?.width??this.props.width??"?",n=this._texture?.height??this.props.height??"?";return`DynamicTexture:"${this.id}":${e}x${n}px:(${this.isReady?"ready":"loading..."})`}resolveTextureBinding(e){return this.isReady?this.texture:null}constructor(e,n){super(),this.device=e;const i=Lp("dynamic-texture"),r=n;this.props={...pl.defaultProps,id:i,...n,data:null},this.id=this.props.id,this.ready=new Promise((s,o)=>{this.resolveReady=s,this.rejectReady=o}),this.updateTimestamp=this.device.incrementTimestamp(),this._initializeOwner(n.owner),this.initAsync(r)}async initAsync(e){const n=e.signal?AbortSignal.any([e.signal,this.loadController.signal]):this.loadController.signal;let i;const r=new Promise((o,a)=>{i=a}),s=()=>i(n.reason);try{const{data:o}=e,a=typeof o=="function"?n.aborted?void 0:o(n):o;n.addEventListener("abort",s,{once:!0}),n.aborted&&s();const c=await Promise.race([r,Qa(a)]);n.throwIfAborted();const l={dimension:e.dimension??"2d",data:c??null},u=l.data?zw({...l,width:e.width,height:e.height,format:e.format}):[],f="format"in e&&e.format!==void 0,h="usage"in e&&e.usage!==void 0,p=(()=>{if(this.props.width&&this.props.height)return{width:this.props.width,height:this.props.height};const w=Uw(l);return w||{width:this.props.width||1,height:this.props.height||1}})();if(!p||p.width<=0||p.height<=0)throw new Error(`${this} size could not be determined or was zero`);const m=Hw(this.device,u,p,{format:f?e.format:void 0}),g=m.format??this.props.format,y={...this.props,owner:this,...p,format:g,mipLevels:1,data:void 0};this.device.isTextureFormatCompressed(g)&&!h&&(y.usage=fe.SAMPLE|fe.COPY_DST);const v=this.props.mipmaps&&!m.hasExplicitMipChain&&!this.device.isTextureFormatCompressed(g);if(this.device.type==="webgpu"&&v){const w=this.props.dimension==="3d"?fe.SAMPLE|fe.STORAGE|fe.COPY_DST|fe.COPY_SRC:fe.SAMPLE|fe.RENDER|fe.COPY_DST|fe.COPY_SRC;y.usage|=w}const b=this.device.getMipLevelCount(y.width,y.height),x=m.hasExplicitMipChain?m.mipLevels:this.props.mipLevels==="auto"?b:Math.max(1,Math.min(b,this.props.mipLevels??1)),_={...y,mipLevels:x};this._texture=this.device.createTexture(_),this._sampler=this.texture.sampler,this._view=this.texture.view,this._touchGeneration(),m.subresources.length&&this._setTextureSubresources(m.subresources),this.props.mipmaps&&!m.hasExplicitMipChain&&!v&&O.warn(`${this} skipping auto-generated mipmaps for compressed texture format`)(),v&&this.generateMipmaps(),this.isReady=!0,this.resolveReady(this.texture),O.info(1,`${this} created`)()}catch(o){const a=n.aborted?n.reason:o instanceof Error?o:new Error(String(o));n.aborted&&this.ready.catch(()=>{}),this.rejectReady?.(a),this.rejectReady=void 0,this.destroy()}finally{n.removeEventListener("abort",s)}}onDestroy(){this.isReady||this.loadController.abort(),!this.isReady&&this.rejectReady&&(this.ready.catch(()=>{}),this.rejectReady(new Error("DynamicTexture destroyed before ready"))),this._texture&&(this._texture=null,this._sampler=null,this._view=null),this.isReady=!1}generateMipmaps(){this.device.type==="webgl"?(this.texture.generateMipmapsWebGL(),this._touch()):this.device.type==="webgpu"?(this.device.generateMipmapsWebGPU(this.texture),this._touch()):O.warn(`${this} mipmaps not supported on ${this.device.type}`)}setSampler(e={}){this._checkReady(),this.texture.setSampler(e),this._sampler=this.texture.sampler,this._touchGeneration()}async readBuffer(e={}){this.isReady||await this.ready;const n=e.width??this.texture.width,i=e.height??this.texture.height,r=e.depthOrArrayLayers??this.texture.depth,s=this.texture.computeMemoryLayout({width:n,height:i,depthOrArrayLayers:r}),o=this.device.createBuffer({byteLength:s.byteLength,usage:j.COPY_DST|j.MAP_READ});this.texture.readBuffer({...e,width:n,height:i,depthOrArrayLayers:r},o);const a=this.device.createFence();return await a.signaled,a.destroy(),o}async readAsync(e={}){this.isReady||await this.ready;const n=e.width??this.texture.width,i=e.height??this.texture.height,r=e.depthOrArrayLayers??this.texture.depth,s=this.texture.computeMemoryLayout({width:n,height:i,depthOrArrayLayers:r}),o=await this.readBuffer(e),a=await o.readAsync(0,s.byteLength);return o.destroy(),a.buffer instanceof ArrayBuffer?a.buffer:a.slice().buffer}resize(e){if(this._checkReady(),e.width===this.texture.width&&e.height===this.texture.height)return!1;const n=this.texture;return this._texture=n.clone({...e,owner:this}),this._sampler=this.texture.sampler,this._view=this.texture.view,this.destroyResourceIfOwned(n),this._touchGeneration(),O.info(`${this} resized`),!0}getCubeFaceIndex(e){const n=Np[e];if(n===void 0)throw new Error(`Invalid cube face: ${e}`);return n}getCubeArrayFaceIndex(e,n){return 6*e+this.getCubeFaceIndex(n)}setTexture1DData(e){if(this._checkReady(),this.texture.props.dimension!=="1d")throw new Error(`${this} is not 1d`);const n=Op();this._setTextureSubresources(n)}setTexture2DData(e,n=0){if(this._checkReady(),this.texture.props.dimension!=="2d")throw new Error(`${this} is not 2d`);const i=Ci(n,e);this._setTextureSubresources(i)}setTexture3DData(e){if(this.texture.props.dimension!=="3d")throw new Error(`${this} is not 3d`);const n=Dp(e);this._setTextureSubresources(n)}setTextureArrayData(e){if(this.texture.props.dimension!=="2d-array")throw new Error(`${this} is not 2d-array`);const n=Fp(e);this._setTextureSubresources(n)}setTextureCubeData(e){if(this.texture.props.dimension!=="cube")throw new Error(`${this} is not cube`);const n=Up(e);this._setTextureSubresources(n)}setTextureCubeArrayData(e){if(this.texture.props.dimension!=="cube-array")throw new Error(`${this} is not cube-array`);const n=Vp(e);this._setTextureSubresources(n)}_setTextureSubresources(e){for(const n of e){const{z:i,mipLevel:r}=n;switch(n.type){case"external-image":const{image:s,flipY:o}=n;this.texture.copyExternalImage({image:s,z:i,mipLevel:r,flipY:o});break;case"texture-data":const{data:a,textureFormat:c}=n;if(c&&c!==this.texture.format)throw new Error(`${this} mip level ${r} uses format "${c}" but texture format is "${this.texture.format}"`);this.texture.writeData(a.data,{x:0,y:0,z:i,width:a.width,height:a.height,depthOrArrayLayers:1,mipLevel:r});break;default:throw new Error("Unsupported 2D mip-level payload")}}e.length>0&&this._touch()}_checkReady(){this.isReady||O.warn(`${this} Cannot perform this operation before ready`)}_touch(){this.updateTimestamp=this.device.incrementTimestamp()}_touchGeneration(){this.generation++,this._touch()}static defaultProps={...fe.defaultProps,owner:void 0,signal:void 0,dimension:"2d",data:null,mipmaps:!1}}function zw(t){if(!t.data)return[];const e=t.width&&t.height?{width:t.width,height:t.height}:void 0,n="format"in t?t.format:void 0;switch(t.dimension){case"1d":return Op();case"2d":return Ci(0,t.data,e,n);case"3d":return Dp(t.data);case"2d-array":return Fp(t.data);case"cube":return Up(t.data);case"cube-array":return Vp(t.data);default:throw new Error(`Unhandled dimension ${t.dimension}`)}}function Hw(t,e,n,i){if(e.length===0)return{subresources:e,mipLevels:1,format:i.format,hasExplicitMipChain:!1};const r=new Map;for(const u of e){const f=r.get(u.z)??[];f.push(u),r.set(u.z,f)}const s=e.some(u=>u.mipLevel>0);let o=i.format,a=Number.POSITIVE_INFINITY;const c=[];for(const[u,f]of r){const h=[...f].sort((v,b)=>v.mipLevel-b.mipLevel),d=h[0];if(!d||d.mipLevel!==0)throw new Error(`DynamicTexture: slice ${u} is missing mip level 0`);const p=Gf(t,d);if(p.width!==n.width||p.height!==n.height)throw new Error(`DynamicTexture: slice ${u} base level dimensions ${p.width}x${p.height} do not match expected ${n.width}x${n.height}`);const m=$f(d);if(m){if(o&&o!==m)throw new Error(`DynamicTexture: slice ${u} base level format "${m}" does not match texture format "${o}"`);o=m}const g=t.getMipLevelCount(p.width,p.height);let y=0;for(let v=0;v<h.length;v++){const b=h[v];if(!b||b.mipLevel!==v||v>=g)break;const x=Gf(t,b),_=Math.max(1,p.width>>v),w=Math.max(1,p.height>>v);if(x.width!==_||x.height!==w)break;const I=$f(b);if(I&&(o||(o=I),I!==o))break;y++,c.push(b)}a=Math.min(a,y)}const l=Number.isFinite(a)?Math.max(1,a):1;return{subresources:c.filter(u=>u.mipLevel<l),mipLevels:l,format:o,hasExplicitMipChain:s}}function $f(t){if(t.type==="texture-data")return t.textureFormat??Pp(t.data)}function Gf(t,e){switch(e.type){case"external-image":return t.getExternalImageSize(e.image);case"texture-data":return{width:e.data.width,height:e.data.height};default:throw new Error("Unsupported texture subresource")}}async function Qa(t){if(t=await t,Array.isArray(t))return await Promise.all(t.map(Qa));if(t&&typeof t=="object"&&t.constructor===Object){const e=t,n=await Promise.all(Object.values(e).map(Qa)),i=Object.keys(e),r={};for(let s=0;s<i.length;s++)r[i[s]]=n[s];return r}return t}function Gn(t){return t!==null&&typeof t=="object"&&"resolveTextureBinding"in t&&typeof t.resolveTextureBinding=="function"}function jw(t){return t?.type==="texture"||t?.type==="external-texture"}function kp(t,e,n){const i=tp(t,e,{ignoreWarnings:!0});return jw(i)?i:t.bindings.length===0&&n?.fallbackGroup!==void 0?{type:"texture",name:e,group:n.fallbackGroup,location:0}:null}function Ww(t){return{type:t.type,shaderLanguage:t.info.shadingLanguage,shaderLanguageVersion:t.info.shadingLanguageVersion,gpu:t.info.gpu,limits:t.limits,features:t.features}}function zf(t,e,n){for(const[i,r]of Object.entries(e)){if(!r)continue;if(!r.format)throw new Error(`${t} GPUVector "${i}" requires a format`);const s=n.find(f=>f.name===i);if(!s)throw new Error(`${t} GPUVector "${i}" requires a Model buffer layout`);const o=s.attributes??[];if(o.length>1)throw new Error(`${t} GPUVector "${i}" does not support interleaved layouts`);const a=o[0],c=s.format??a?.format,l=$p(t,i,r.format),u=s.byteStride??l.byteLength;if(c!==r.format||u!==r.byteStride||r.rowByteLength!==l.byteLength)throw new Error(`${t} GPUVector "${i}" must match its Model buffer layout`)}}function Hf(t,e){const n=Object.entries(e).filter(o=>o[1]!==void 0);if(n.length===0)return[];const[i,r]=n[0];for(const[o,a]of n){if(!a.format)throw new Error(`${t} GPUVector "${o}" requires a format`);if($p(t,o,a.format),a.length!==r.length)throw new Error(`${t} GPUVector "${o}" rows must match "${i}" rows`);if(a.data.length!==r.data.length)throw new Error(`${t} GPUVector chunk counts must align`)}let s=0;return r.data.map((o,a)=>{const c={};for(const[u,f]of n){const h=f.data[a];if(!h||h.length!==o.length)throw new Error(`${t} GPUVector chunk ${a} row counts must align`);if(h.format!==f.format||h.byteStride!==f.byteStride||h.rowByteLength!==f.rowByteLength)throw new Error(`${t} GPUVector "${u}" chunk layout must be stable`);c[u]=h}const l={batchIndex:a,rowIndexOffset:s,rowCount:o.length,data:c};return s+=o.length,l})}function $p(t,e,n){if(n.includes("<"))throw new Error(`${t} GPUVector "${e}" requires a fixed-width scalar format`);return At.getVertexFormatInfo(n)}function nr(t){let e;for(const n of Object.values(t)){if(!n||"isConstant"in n)continue;let i=0;for(const r of n.data)i+=r.length;if(G(i===n.length),e){G(n.length===e.length&&n.data.length===e.data.length);for(let r=0;r<n.data.length;r++)G(n.data[r].length===e.data[r].length)}else e=n}}function Kw(t,e,n,i,r,s){const o=e.inputs,a=n.inputs,c=e.sourceLayouts,l=n.sourceLayouts,u=e.layouts,f=n.layouts,h=n.stepMode,d=e.batchCount,p=n.batchCount,m=Array.from({length:d},(w,I)=>e.getBatch(I)),g=Array.from({length:p},(w,I)=>n.getBatch(I)),y=jf(m),v=jf(g),b=t.vertexCount,x=t.instanceCount;let _=!0;try{const w=t.isInstanced&&n.vertexCount===void 0,I=w?d*p:Math.max(d,p);if(d===0||p===0)return!0;for(let L=0;L<I;L++){const R=w?Math.floor(L/p):Math.min(L,d-1),P=w?L%p:Math.min(L,p-1);e.setInputs(m[R],u,"vertex"),n.setInputs(g[P],f,h),i();const D=e.rowCount!==void 0?y[R]:n.vertexCount!==void 0?v[P]:0;s==="vertex"&&t.setVertexCount(Math.max(0,Math.min(e.rowCount??n.vertexCount??b,b-D))),s==="instance"&&n.instanceCount!==void 0&&t.setInstanceCount(Math.max(0,Math.min(n.instanceCount,x-v[P]))),!(!t.indexBuffer&&t.vertexCount===0||t.isInstanced&&t.instanceCount===0)&&(_=r()&&_)}}finally{e.setInputs(o,c,"vertex"),n.setInputs(a,l,h),i(),t.setVertexCount(b),t.setInstanceCount(x)}return _}function jf(t){let e=0;return t.map(n=>{const i=e;for(const r of Object.values(n))if(r&&"data"in r){e+=r.length;break}return i})}class Wf extends ft{device;id;inputs={};sourceLayouts;stepMode="vertex";claimedNames=new Set;layouts=[];buffers={};byteOffsets={};constants={};rowCount;vertexCount;instanceCount;constantBuffers={};constructor(e,n,i){super(i),this.device=e,this.id=n}setInputs(e,n,i,r=!0){if(r)nr(e);else for(const l of Object.values(e))l&&!Qe(l)&&G(l.data.length===1);this.claimedNames.clear(),this.inputs=e,this.sourceLayouts=n,this.stepMode=i,this.rowCount=void 0,this.vertexCount=void 0,this.instanceCount=void 0;const s=n??Object.entries(e).flatMap(([l,u])=>u&&!Qe(u)&&u.bufferLayout?[{...u.bufferLayout,name:l}]:[]),o=Object.entries(e).flatMap(([l,u])=>{if(!u||s.some(d=>d.name===l||d.attributes?.some(p=>p.attribute===l)))return[];G(u.format);const f=u.format,h=Qe(u)?0:u.byteStride;return[{name:l,stepMode:i,byteStride:h,attributes:[{attribute:l,format:f,byteOffset:0}]}]}),a=[...s,...Xw(e,o)];for(const[l,u]of Object.entries(e))if(u){if(!Qe(u)&&!Array.isArray(u.data))throw new TypeError(`Expected a GPU vector or constant for ${l}`);!Qe(u)&&r&&((a.find(d=>d.name===l||d.attributes?.some(p=>p.attribute===l))?.stepMode??i)==="instance"?(G(this.instanceCount===void 0||this.instanceCount===u.length),this.instanceCount=u.length):(G(this.vertexCount===void 0||this.vertexCount===u.length),this.vertexCount=u.length),this.rowCount=i==="instance"?this.instanceCount:this.vertexCount),this.claimedNames.add(l)}this.layouts=a.flatMap(l=>{const u=e[l.name],f=l.attributes??(l.format?[{attribute:l.name,format:l.format,byteOffset:0}]:[]),h=f.filter(p=>Qe(e[p.attribute])),d={...l,stepMode:l.stepMode??i};return this.device.type!=="webgpu"||u&&!Qe(u)&&u.bufferLayout||!h.length||h.length===f.length?[{...d,byteStride:h.length===f.length&&h.length?0:d.byteStride}]:[{...d,attributes:f.filter(p=>!Qe(e[p.attribute]))},{...d,name:`${l.name}-constants`,byteStride:0,attributes:h}]}),this.buffers={},this.byteOffsets={},this.constants={};const c=new Set;for(const l of this.layouts){this.claimedNames.add(l.name);const u=l.attributes??(l.format?[{attribute:l.name,format:l.format,byteOffset:0}]:[]);for(const d of u)this.claimedNames.add(d.attribute);const f=e[l.name];if(f&&!Qe(f)){const d=f.bufferLayout||!f.format?0:(u.find(p=>p.attribute===l.name)??u[0])?.byteOffset??0;this.bindVector(l.name,f,d)}let h=0;for(const d of u){const p=e[d.attribute]??(d.attribute===l.name?e[l.name]:void 0);p&&(G(p.format===void 0||p.format===d.format),Qe(p)?(this.constants[d.attribute]=qw(p),h=Math.max(h,(d.byteOffset??0)+p.byteLength)):this.buffers[l.name]||this.bindVector(l.name,p,d.byteOffset??0))}if(this.device.type==="webgpu"&&h&&!this.buffers[l.name]){const d=new Uint8Array(Math.ceil(h/4)*4);for(const m of u){const g=e[m.attribute];Qe(g)&&d.set(new Uint8Array(g.value.buffer,g.value.byteOffset,g.byteLength),m.byteOffset??0)}let p=this.constantBuffers[l.name];if(!p||p.byteLength<d.byteLength){const m=p;p=this.adopt(this.device.createBuffer({id:`${this.id}-${l.name}-constant`,byteLength:d.byteLength,usage:j.VERTEX|j.COPY_DST|j.COPY_SRC})),this.constantBuffers[l.name]=p,m&&this.destroyResourceIfOwned(m)}p.write(d),this.buffers[l.name]=p,c.add(l.name)}}for(const[l,u]of Object.entries(this.constantBuffers))c.has(l)||(this.destroyResourceIfOwned(u),delete this.constantBuffers[l])}get batchCount(){const e=Object.values(this.inputs).find(n=>n&&!Qe(n));return e&&!Qe(e)?e.data.length:1}getBatch(e){return Object.fromEntries(Object.entries(this.inputs).map(([n,i])=>{if(!i||Qe(i))return[n,i];const r=i.data[e];return[n,{...i,length:r?.length??0,data:r?[r]:[]}]}))}onDestroy(){this.constantBuffers={}}bindVector(e,n,i){const r=n.data[0];if(!r)return;const s=r.byteOffset-i;G(s>=0),this.buffers[e]=r.buffer,this.byteOffsets[e]=s}}function Qe(t){return!!(t&&"isConstant"in t&&t.isConstant)}function qw(t){const e=At.getVertexFormatInfo(t.format);if(t.format==="snorm10-10-10-2"){const i=t.value[0];return new Float32Array([Math.max(-1,(i<<22>>22)/511),Math.max(-1,(i<<12>>22)/511),Math.max(-1,(i<<2>>22)/511),Math.max(-1,i>>30)])}if(t.format==="unorm10-10-10-2"){const i=t.value[0];return new Float32Array([(i&1023)/1023,(i>>>10&1023)/1023,(i>>>20&1023)/1023,(i>>>30)/3])}const n=Array.from(t.value);if(t.format==="unorm8x4-bgra"&&([n[0],n[2]]=[n[2],n[0]]),e.normalized){const i=t.value.BYTES_PER_ELEMENT*8,r=2**i-1;return new Float32Array(n.map(s=>e.signed?(s+2**(i-1))/r*2-1:s/r))}return e.integer?e.signed?new Int32Array(n):new Uint32Array(n):new Float32Array(n)}function Xw(t,e){const n=[];let i,r=0;const s=[...e].sort((o,a)=>{const c=t[o.name],l=t[a.name];return(c&&!Qe(c)?c.data[0]?.byteOffset??0:0)-(l&&!Qe(l)?l.data[0]?.byteOffset??0:0)});for(const o of s){const a=t[o.name],c=o.attributes[0];if(Qe(a)){i||(i={...o,attributes:[]},n.push(i));const u=Math.min(4,a.byteLength);r=Math.ceil(r/u)*u,i.attributes.push({...c,byteOffset:r}),r+=a.byteLength;continue}const l=n.find(u=>{const f=t[u.name];if(!f||Qe(f)||!f.data.length||!a.data.length)return!1;const h=a.data[0].byteOffset-f.data[0].byteOffset;return u.stepMode===o.stepMode&&u.byteStride===o.byteStride&&h>=0&&h+a.rowByteLength<=a.byteStride&&a.data.every((d,p)=>{const m=f.data[p];return d.buffer===m.buffer&&d.byteStride===m.byteStride&&d.byteOffset-m.byteOffset===h})});if(l){const u=t[l.name];l.attributes.push({...c,byteOffset:a.data[0].byteOffset-u.data[0].byteOffset})}else n.push({...o,attributes:[...o.attributes]})}return n}function Yw(t){return(Array.isArray(t)?t.length===0||typeof t[0]=="number":ArrayBuffer.isView(t)&&!(t instanceof DataView))||typeof t=="number"||typeof t=="boolean"}function Zw(t,e={}){const n={bindings:{},uniforms:{}};return Object.keys(t).forEach(i=>{const r=t[i];Object.prototype.hasOwnProperty.call(e,i)||Yw(r)?n.uniforms[i]=r:n.bindings[i]=r}),n}class ml{options={disableWarnings:!1};modules;moduleUniforms;moduleBindings;directBindings={};constructor(e,n){Object.assign(this.options,n);const i=yi(Object.values(e).filter(Jw));for(const r of i)e[r.name]=r;O.log(1,"Creating ShaderInputs with modules",Object.keys(e))(),this.modules=e,this.moduleUniforms={},this.moduleBindings={};for(const[r,s]of Object.entries(e))s&&(this._addModule(s),s.name&&r!==s.name&&!this.options.disableWarnings&&O.warn(`Module name: ${r} vs ${s.name}`)())}destroy(){}setProps(e){e.bindings&&Object.assign(this.directBindings,e.bindings);for(const n of Object.keys(e)){if(n==="bindings")continue;const i=n,r=e[i]||{},s=this.modules[i];if(!s)this.options.disableWarnings||O.warn(`Module ${n} not found`)();else{const o=this.moduleUniforms[i],a=this.moduleBindings[i],c=s.getUniforms?.(r,o)||r,{uniforms:l,bindings:u}=Zw(c,s.uniformTypes);this.moduleUniforms[i]=Kf(o,l,s.uniformTypes),this.moduleBindings[i]={...a,...u}}}}getModules(){return Object.values(this.modules)}addModules(e){const n=yi(e);for(const i of n){const r=i.name;this.modules[r]||(this.modules[r]=i,this._addModule(i))}}getUniformValues(){return this.moduleUniforms}getBindingValues(){const e={};for(const n of Object.values(this.moduleBindings))Object.assign(e,n);return Object.assign(e,this.directBindings),e}getModuleBindingValues(e){const n=this.moduleBindings[e];return n?{...n}:{}}getDebugTable(){const e={};for(const[n,i]of Object.entries(this.moduleUniforms))for(const[r,s]of Object.entries(i))e[`${n}.${r}`]={type:this.modules[n].uniformTypes?.[r],value:String(s)};return e}_addModule(e){const n=e.name;this.moduleUniforms[n]=Kf({},e.defaultUniforms||{},e.uniformTypes),this.moduleBindings[n]={}}}function Kf(t={},e={},n={}){const i={...t};for(const[r,s]of Object.entries(e))s!==void 0&&(i[r]=ec(t[r],s,n[r]));return i}function ec(t,e,n){if(!n||typeof n=="string")return or(e);if(Array.isArray(n)){if(tc(e)||!Array.isArray(e))return or(e);const o=Array.isArray(t)&&!tc(t)?[...t]:[],a=o.slice();for(let c=0;c<e.length;c++){const l=e[c];l!==void 0&&(a[c]=ec(o[c],l,n[0]))}return a}if(!nc(e))return or(e);const i=n,r=nc(t)?t:{},s={...r};for(const[o,a]of Object.entries(e))a!==void 0&&(s[o]=ec(r[o],a,i[o]));return s}function or(t){return ArrayBuffer.isView(t)?Array.prototype.slice.call(t):Array.isArray(t)?tc(t)?t.slice():t.map(n=>n===void 0?void 0:or(n)):nc(t)?Object.fromEntries(Object.entries(t).map(([e,n])=>[e,n===void 0?void 0:or(n)])):t}function tc(t){return ArrayBuffer.isView(t)||Array.isArray(t)&&(t.length===0||typeof t[0]=="number")}function nc(t){return!!t&&typeof t=="object"&&!Array.isArray(t)&&!ArrayBuffer.isView(t)}function Jw(t){return!!t?.dependencies}const jt=2,Qw=1e4,sa="render pipeline initialization failed",eM=["stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8"];class ui extends ft{static async createAsync(e,n){const i=!Sn.getAsyncCompilation(e),r=i?Sn.beginAsyncCompilation(e):Sn.getAsyncCompilation(e);let s;try{s=new this(e,n)}finally{i&&Sn.endAsyncCompilation(e,r)}try{return i?await Promise.all(r):await s._pipelineInitialization,s}catch(o){throw s.destroy(),o}}static defaultProps={...Ft.defaultProps,inferDrawCount:"no",enforceMatchingVectorLengths:!0,geometry:null,attributeVectors:void 0,source:void 0,sourceLanguage:void 0,vs:null,fs:null,id:"unnamed",handle:void 0,userData:{},defines:{},modules:[],plugins:[],indexBuffer:null,indexCount:void 0,firstVertex:0,firstIndex:0,attributes:{},constantAttributes:{},bindings:{},uniforms:{},varyings:[],isInstanced:void 0,instanceCount:0,vertexCount:0,shaderInputs:void 0,pipelineFactory:void 0,shaderFactory:void 0,transformFeedback:void 0,shaderAssembler:void 0,debugShaders:void 0,disableWarnings:void 0};device;id;source;vs;fs;pipelineFactory;shaderFactory;userData={};parameters;_drawPipelineOverrides;topology;bufferLayout;isInstanced=void 0;instanceCount=0;vertexCount;indexCount;firstVertex;firstIndex;indexBuffer=null;bufferAttributes={};constantAttributes={};bindings={};vertexArray;transformFeedback=null;pipeline;shaderInputs;_uniformStore;_attributeInfos={};props;batchUniformBuffer;geometryVectorBindings;attributeVectorBindings;explicitBufferLayout=[];constructorDrawCounts;constructorDrawOffsets;drawingVectorBatches=!1;indexVector=null;currentAttributes={};currentAttributeByteOffsets={};_dynamicIndexBufferSource=null;_dynamicAttributeBufferSources={};_colorAttachmentFormats;_depthStencilAttachmentFormat;_pipelineNeedsUpdate="newly created";_pipelineRequest=0;_installedPipelineRequest=0;_needsRedraw="initializing";_drawBlockedReason=!1;_vertexCountSet=!1;_lastDrawTimestamp=-1;_bindingTable=[];_pipelineInitialization;get[Symbol.toStringTag](){return"Model"}toString(){return`Model(${this.id})`}constructor(e,n){super(),this.constructorDrawOffsets={firstVertex:n.firstVertex,firstIndex:n.firstIndex};const i=this.constructor.defaultProps;this.constructorDrawCounts={vertexCount:n.vertexCount??(i.vertexCount||void 0),instanceCount:n.instanceCount??(i.instanceCount||void 0)};const r=i.shaderAssembler,s=Object.hasOwn(n,"vertexCount");this.props={...i,...n,shaderAssembler:n.shaderAssembler??(r&&oa(r,e.info.shadingLanguage)?r:e.info.shadingLanguage==="wgsl"?new zs:new GS)},this._vertexCountSet=s,n=this.props,this.id=n.id||lo("model"),this.device=e,Object.assign(this.userData,n.userData),this.vertexCount=this.props.vertexCount,this.indexCount=this.props.indexCount,this.firstVertex=this.props.firstVertex,this.firstIndex=this.props.firstIndex,this.instanceCount=this.props.instanceCount,this.topology=this.props.topology,this.bufferLayout=this.props.bufferLayout,this.parameters=this.props.parameters,this._colorAttachmentFormats=this.props.colorAttachmentFormats,this.isInstanced=n.isInstanced??(n.instanceCount?!0:void 0),this.explicitBufferLayout=this.bufferLayout,this.geometryVectorBindings=new Wf(e,`${this.id}-geometry`,{owner:this}),this.attributeVectorBindings=new Wf(e,`${this.id}-attributes`,{owner:this});try{this._initializeProps(n);const o=Ww(e),a=lx(this.props.plugins,o.shaderLanguage),c=ux(this.props.modules,a.modules),l=Object.fromEntries(c.map(m=>[m.name,m])),u=n.shaderInputs||new ml(l,{disableWarnings:this.props.disableWarnings});n.shaderInputs&&a.modules.length>0&&u.addModules(a.modules),this.setShaderInputs(u);const f=Lw(this.props.modules,u.getModules()),h={...a.defines,...this.props.defines};if(this.device.type==="webgl"&&(this.props._uniformBlockLayouts=Ew(f)),this.props.shaderLayout=kf(this.props.shaderLayout,f)||null,this.device.type==="webgpu"&&this.props.source){const m=this.props.shaderAssembler;G(oa(m,"wgsl"));const{source:g,getUniforms:y,bindingTable:v,entryPoints:b={},shaderLayout:x}=m.assembleWGSLShader({platformInfo:o,...this.props,modules:f,defines:h,pluginInjectionTargets:a.injectionTargets,pluginInjections:a.injections,pluginVertexInputs:a.vertexInputs,pluginInterStageVariables:a.interStageVariables});this.source=g,this.props.vertexEntryPoint=b.vertex||this.props.vertexEntryPoint,this.props.fragmentEntryPoint=b.fragment||this.props.fragmentEntryPoint,this._getModuleUniforms=y,this._bindingTable=v;const _=x??e.getShaderLayout?.(this.source),w=tM(_,a.vertexInputs),I=Iw(this.props.shaderLayout,w,Object.keys(a.vertexInputs));this.props.shaderLayout=kf(I||null,f)||null}else{const m=this.props.shaderAssembler;G(oa(m,"glsl"));const{vs:g,fs:y,getUniforms:v}=m.assembleGLSLShaderPair({platformInfo:o,...this.props,modules:f,defines:h,pluginInjectionTargets:a.injectionTargets,pluginInjections:a.injections,pluginVertexInputs:a.vertexInputs,pluginInterStageVariables:a.interStageVariables});this.vs=g,this.fs=y,this._getModuleUniforms=v,this._bindingTable=[]}this.pipelineFactory=n.pipelineFactory||Sn.getDefaultPipelineFactory(this.device),this.shaderFactory=n.shaderFactory||Hc.getDefaultShaderFactory(this.device);const p=Sn.getAsyncCompilation(this.device);p?(this._pipelineInitialization=this._initializePipelineAsync(n),p.push(this._pipelineInitialization)):(this.pipeline=this._updatePipeline(),this._initializePipelineResources(n))}catch(o){try{ui.prototype.destroy.call(this)}finally{throw o}}}_initializeProps(e){e.geometry&&this.setGeometry(e.geometry),e.attributeVectors&&this.setAttributeVectors(e.attributeVectors)}_usesManagedUniformBuffer(e){return!0}async _initializePipelineAsync(e){if(await this._updatePipelineAsync(),this.destroyed)throw new Error("Model destroyed during pipeline initialization");this._initializePipelineResources(e)}_initializeAttributes(){this.applyVectorAttributes(),this.indexVector&&this.bindIndexVector()}_initializePipelineResources(e){this.vertexArray=this.adopt(this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout})),this._initializeAttributes(),e.indexBuffer&&this.setIndexBuffer(e.indexBuffer),e.indexCount!==void 0&&this.setIndexCount(e.indexCount),this.constructorDrawOffsets.firstVertex!==void 0&&(this.firstVertex=this.constructorDrawOffsets.firstVertex),this.constructorDrawOffsets.firstIndex!==void 0&&(this.firstIndex=this.constructorDrawOffsets.firstIndex),e.isInstanced!==void 0&&(this.isInstanced=e.isInstanced),this.constructorDrawCounts.instanceCount!==void 0&&this.setInstanceCount(this.constructorDrawCounts.instanceCount),this.constructorDrawCounts.vertexCount!==void 0&&this.setVertexCount(this.constructorDrawCounts.vertexCount),e.attributes&&this.setAttributes(e.attributes),e.constantAttributes&&this.setConstantAttributes(e.constantAttributes),e.bindings&&this.applyBindings(e.bindings),e.transformFeedback&&(this.transformFeedback=e.transformFeedback)}onBeforeDestroy(){this.pipeline&&(this.pipelineFactory.release(this.pipeline),this._releasePipelineShaders(this.pipeline.vs,this.pipeline.fs??null))}needsRedraw(){this._getBindingsUpdateTimestamp()>this._lastDrawTimestamp&&this.setNeedsRedraw("contents of bound textures or buffers updated");const e=this._needsRedraw;return this._needsRedraw=!1,e}setNeedsRedraw(e){this._needsRedraw||=e}getBindingDebugTable(){return this._bindingTable}predraw(e){this._syncDynamicBuffers(),this.updateShaderInputs(e),this.pipeline=this._updatePipeline()}draw(e,n){return n?this._withDrawParameters(e,n,()=>this._draw(e)):this._draw(e)}_withDrawParameters(e,{pipelineParameters:n,renderPassParameters:i},r){const s=this._drawPipelineOverrides,o=i&&e.getParameters();try{return n&&(this._drawPipelineOverrides=s?{...s,...n}:n),i&&e.setParameters(i),r()}finally{this._drawPipelineOverrides=s,o&&e.setParameters(o)}}drawIndirect(e,n,i=0,r){return G(this.device.type==="webgpu"&&(n.usage&j.INDIRECT)!==0),r?this._withDrawParameters(e,r,()=>this._draw(e,n,i)):this._draw(e,n,i)}_draw(e,n,i=0){if(this.indexVector?.length===0)return this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1,!0;if(!this.drawingVectorBatches&&(this.geometryVectorBindings.batchCount!==1||this.attributeVectorBindings.batchCount!==1))return n&&G(this.geometryVectorBindings.batchCount<=1&&this.attributeVectorBindings.batchCount<=1),this.drawVectorGroups(e);if(this._drawBlockedReason&&!this._pipelineNeedsUpdate)return O.info(jt,`>>> DRAWING ABORTED ${this.id}: ${this._drawBlockedReason}`)(),!1;const r=this._areBindingsLoading();if(r)return O.info(jt,`>>> DRAWING ABORTED ${this.id}: ${r} not loaded`)(),!1;this._syncAttachmentFormats(e);try{e.pushDebugGroup(`${this}.predraw(${e})`),this.device.type==="webgpu"?(this.updateShaderInputs(),this._syncDynamicBuffers(),this.pipeline=this._updatePipeline()):this.predraw(this.device.commandEncoder)}finally{e.popDebugGroup()}let s,o=this.pipeline.isErrored,a;try{e.pushDebugGroup(`${this}.draw(${e})`),this._logDrawCallStart(),this.pipeline=this._updatePipeline(),o=this.pipeline.isErrored;const c=this._drawPipelineOverrides?{...this._getDrawParameters(),...this._drawPipelineOverrides}:this._getDrawParameters();!o&&this.device.type==="webgpu"&&this._drawPipelineOverrides&&(a=this.pipelineFactory.createRenderPipeline({...this.pipeline.props,parameters:this._getPipelineParameters(c)}));const l=a??this.pipeline;if(l.isErrored)O.info(jt,`>>> DRAWING ABORTED ${this.id}: ${sa}`)(),s=!1;else{const u=this.vertexArray.getDrawValidationError();if(u)O.info(jt,`>>> DRAWING ABORTED ${this.id}: ${u}`)(),this._drawBlockedReason=u,s=!1;else{const f=this._getCurrentShaderLayout(),h=this._getBindings(f),d=this._getBindGroups(f,h),{indexBuffer:p}=this.vertexArray,m=p?this.indexCount??(this._vertexCountSet?this.vertexCount:p.byteLength/(p.indexType==="uint32"?4:2)):void 0;e.setPipeline(l),e.setBindings(d,{_bindGroupCacheKeys:this._getBindGroupCacheKeys()}),e.setVertexArray(this.vertexArray),n?(p?e.drawIndexedIndirect(n,i):e.drawIndirect(n,i),s=!0):s=this.isInstanced===!0&&this.instanceCount===0?!0:e.draw({isInstanced:this.isInstanced,vertexCount:this.vertexCount,instanceCount:this.isInstanced?this.instanceCount:void 0,indexCount:m,firstVertex:this.firstVertex,firstIndex:this.firstIndex,transformFeedback:this.transformFeedback||void 0,uniforms:this.props.uniforms,parameters:c,topology:this.topology})}}}finally{e.popDebugGroup(),this._logDrawCallEnd(),a&&this.pipelineFactory.release(a)}return this._logFramebuffer(e),s?(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1):o?(this._needsRedraw=sa,this._drawBlockedReason=sa):this._drawBlockedReason?this._needsRedraw=this._drawBlockedReason:this._needsRedraw="waiting for resource initialization",s}setGeometry(e){e&&this.setTopology(e.topology),this.setGeometryVectors(e?.attributes??{},e?.bufferLayout),this.setIndexVector(e?.indices??null),e?.vertexCount!==void 0&&this.setVertexCount(e.vertexCount)}setGeometryVectors(e,n){n??=this.getExplicitVectorLayouts(e)??this.getExplicitVectorLayouts(e,this.geometryVectorBindings.sourceLayouts),this.validateVectorLengthPolicy(),this.props.enforceMatchingVectorLengths&&nr(e),this.props.enforceMatchingVectorLengths&&(!this.isInstanced||this.attributeVectorBindings.vertexCount!==void 0)&&nr([...Object.values(e),...Object.values(this.attributeVectorBindings.inputs)]),this.geometryVectorBindings.setInputs(e,n,"vertex",this.props.enforceMatchingVectorLengths),this.claimVectorLayouts(this.geometryVectorBindings),this.syncVectorBindings();const i=this.geometryVectorBindings.rowCount;G(i===void 0||this.attributeVectorBindings.vertexCount===void 0||i===this.attributeVectorBindings.vertexCount),this.props.inferDrawCount==="vertex"&&this.setVertexCount(i??this.attributeVectorBindings.vertexCount??0)}setAttributeVectors(e,n){n??=this.getExplicitVectorLayouts(e)??this.getExplicitVectorLayouts(e,this.attributeVectorBindings.sourceLayouts),this.isInstanced===void 0&&(n?.some(s=>s.stepMode==="instance")||Object.values(e).some(s=>s&&"data"in s&&s.bufferLayout?.stepMode==="instance"))&&(this.isInstanced=!0);const i=!this.isInstanced||Object.entries(e).some(([s,o])=>o&&"data"in o&&(n?.find(a=>a.name===s||a.attributes?.some(c=>c.attribute===s))?.stepMode??o.bufferLayout?.stepMode)==="vertex");this.validateVectorLengthPolicy(),i&&this.props.enforceMatchingVectorLengths&&nr([...Object.values(this.geometryVectorBindings.inputs),...Object.values(e)]),this.attributeVectorBindings.setInputs(e,n,this.isInstanced?"instance":"vertex",this.props.enforceMatchingVectorLengths),this.claimVectorLayouts(this.attributeVectorBindings),this.syncVectorBindings(),this.props.inferDrawCount==="instance"&&this.attributeVectorBindings.instanceCount!==void 0&&this.setInstanceCount(this.attributeVectorBindings.instanceCount);const r=this.attributeVectorBindings.vertexCount;if(r!==void 0&&this.props.inferDrawCount==="vertex"){const s=this.geometryVectorBindings.rowCount;G(s===void 0||s===r),s===void 0&&this.setVertexCount(r)}}setGPUAttributes(e,n){this.setAttributeVectors(e,n)}setIndexVector(e){e&&(G(e.format==="uint8"||e.format==="uint16"||e.format==="uint32"),G(e.data.length<=1),G(e.byteStride===(e.format==="uint32"?4:e.format==="uint16"?2:1))),this.indexVector=e,this.vertexArray&&this.bindIndexVector()}bindIndexVector(){const e=this.indexVector,n=e?.data[0];if(n&&this.indexVector){const i=n.buffer instanceof vt?n.buffer.buffer:n.buffer;G(i.indexType===this.indexVector.format&&n.byteOffset%this.indexVector.byteStride===0)}this.indexVector=null,this.setIndexBuffer(n?.buffer??null),this.indexVector=e,this.indexCount=e?.length,this.setDrawOffsets({firstVertex:n?.byteOffset??0,firstIndex:n?n.byteOffset/this.indexVector.byteStride:0})}claimVectorLayouts(e){this.explicitBufferLayout=this.explicitBufferLayout.filter(n=>!e.claimedNames.has(n.name)&&!n.attributes?.some(i=>e.claimedNames.has(i.attribute)))}getExplicitVectorLayouts(e,n=this.explicitBufferLayout){const i=new Set(Object.keys(e)),r=n.filter(s=>i.has(s.name)||s.attributes?.some(o=>i.has(o.attribute)));return r.length?r:void 0}getVectorBufferLayout(){const e=[this.geometryVectorBindings,this.attributeVectorBindings];return[...this.explicitBufferLayout.filter(i=>!e.some(r=>r.claimedNames.has(i.name)||i.attributes?.some(s=>r.claimedNames.has(s.attribute)))),...this.geometryVectorBindings.layouts,...this.attributeVectorBindings.layouts]}syncVectorBindings(){const e=this.getVectorBufferLayout();this.vertexArray?(this.applyBufferLayout(e),this.applyVectorAttributes()):this.bufferLayout=e}applyVectorAttributes(){const e=new Set(this.bufferLayout.map(n=>n.name));for(const n of Object.keys(this.currentAttributes))e.has(n)||delete this.currentAttributes[n];this.setAttributes({...this.currentAttributes,...this.geometryVectorBindings.buffers,...this.attributeVectorBindings.buffers},{byteOffsets:{...this.currentAttributeByteOffsets,...this.geometryVectorBindings.byteOffsets,...this.attributeVectorBindings.byteOffsets},disableWarnings:!0}),this.device.type==="webgl"&&this.setConstantAttributes({...this.geometryVectorBindings.constants,...this.attributeVectorBindings.constants})}setGPUVectors(e,n){const i=Hf(this.id,e);G(i.length<=1),zf(this.id,e,this.bufferLayout),i[0]&&this.setGPUData(i[0].data),this.setBatchDrawCount(i[0]?.rowCount??0,n?.count)}drawVectorGroups(e){const n=this.drawingVectorBatches,i=this._vertexCountSet;this.drawingVectorBatches=!0;try{const r=Kw(this,this.geometryVectorBindings,this.attributeVectorBindings,()=>this.syncVectorBindings(),()=>ui.prototype.draw.call(this,e),this.props.inferDrawCount);return r&&(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1),r}finally{this._vertexCountSet=i,this.drawingVectorBatches=n}}drawBatches(e,n,i){return i?this._withDrawParameters(e,i,()=>this.drawExplicitBatches(e,n)):this.drawExplicitBatches(e,n)}drawExplicitBatches(e,{vectors:n,onBatch:i}){const r=Hf(this.id,n);zf(this.id,n,this.bufferLayout);for(const m of Object.keys(n))G(!n[m]||this.currentAttributes[m]);const s={...this.currentAttributes},o={...this.currentAttributeByteOffsets},a={...this.bindings},c=this.instanceCount,l=this.vertexCount,u=this.isInstanced,f=this._vertexCountSet,h=this.drawingVectorBatches,d=this.device.type==="webgpu"&&r.length?new za(this.device,this.shaderInputs.modules):void 0;if(d&&this._uniformStore.uniformBuffers.size){this.batchUniformBuffer??=new vw(this.device,{owner:this});let m=0;for(const g of this._uniformStore.uniformBuffers.keys())m+=this.batchUniformBuffer.getAlignedByteLength(d.getUniformBufferData(g).byteLength);this.batchUniformBuffer.prepare(m*r.length)}this.drawingVectorBatches=!0;let p=!0;try{for(const m of r){this.setGPUData(m.data),this.setBatchDrawCount(m.rowCount),i?.(m);const g={};try{if(d){d.setUniforms(this.shaderInputs.getUniformValues());for(const[y,v]of this._uniformStore.uniformBuffers){const b=`${y}Uniforms`;this.bindings[b]===v&&(g[b]=v,this.applyBindings({[b]:this.batchUniformBuffer.write(d.getUniformBufferData(y))}))}}p=ui.prototype.draw.call(this,e)&&p}finally{this.applyBindings(g)}}}finally{d?.destroy(),this.setAttributes(s,{byteOffsets:o});for(const m of Object.keys(this.bindings))m in a||delete this.bindings[m];this.applyBindings(a),this.setInstanceCount(c),this.setVertexCount(l),this.isInstanced=u,this._vertexCountSet=f,this.drawingVectorBatches=h}return p}setGPUData(e){this.setAttributes(Object.fromEntries(Object.entries(e).map(([n,i])=>[n,i.buffer])),{byteOffsets:Object.fromEntries(Object.entries(e).map(([n,i])=>{const r=this.bufferLayout.find(o=>o.name===n),s=i.byteOffset-(r?.attributes?.[0]?.byteOffset??0);return G(s>=0),[n,s]}))})}validateVectorLengthPolicy(){G(this.props.enforceMatchingVectorLengths!==!1||this.props.inferDrawCount==="no")}setBatchDrawCount(e,n=this.props.inferDrawCount==="no"?"none":this.props.inferDrawCount){n==="instance"?this.setInstanceCount(e):n==="vertex"&&this.setVertexCount(e)}setTopology(e){e!==this.topology&&(this.topology=e,this._setPipelineNeedsUpdate("topology"))}setBufferLayout(e){this.explicitBufferLayout=e;const n=this.geometryVectorBindings,i=this.attributeVectorBindings,r=this.getExplicitVectorLayouts(n.inputs)??n.sourceLayouts,s=this.getExplicitVectorLayouts(i.inputs)??i.sourceLayouts;n.setInputs(n.inputs,r,"vertex",this.props.enforceMatchingVectorLengths),i.setInputs(i.inputs,s,this.isInstanced?"instance":"vertex",this.props.enforceMatchingVectorLengths),this.props.enforceMatchingVectorLengths&&(!this.isInstanced||i.vertexCount!==void 0)&&nr([...Object.values(n.inputs),...Object.values(i.inputs)]),this.claimVectorLayouts(n),this.claimVectorLayouts(i),this.applyBufferLayout(this.getVectorBufferLayout())}applyBufferLayout(e){if(e=Vf(this.pipeline.shaderLayout,e),sr(e,this.bufferLayout,-1))return;this.bufferLayout=e,this._setPipelineNeedsUpdate("bufferLayout"),this.pipeline=this._updatePipeline();const n=this.vertexArray;this.vertexArray=this.adopt(this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout})),this.destroyResourceIfOwned(n),this._dynamicAttributeBufferSources={},this.applyVectorAttributes(),this.indexBuffer&&this.vertexArray.setIndexBuffer(this.indexBuffer)}setParameters(e){sr(e,this.parameters,2)||(this.parameters=e,this.device.type==="webgl"?this.setNeedsRedraw("parameters"):this._setPipelineNeedsUpdate("parameters"))}setInstanceCount(e){this.instanceCount=e,this.isInstanced===void 0&&e>0&&(this.isInstanced=!0),this.setNeedsRedraw("instanceCount")}setVertexCount(e){this.vertexCount=e,this._vertexCountSet=!0,this.setNeedsRedraw("vertexCount")}setIndexCount(e){this.indexCount=e,this.setNeedsRedraw("indexCount")}setDrawOffsets({firstVertex:e,firstIndex:n}){this.firstVertex=e,this.firstIndex=n,this.setNeedsRedraw("drawOffsets")}setShaderInputs(e){const n=new za(this.device,e.modules,{owner:this}),i={};try{for(const[s,o]of Object.entries(e.modules))dl(o)&&this._usesManagedUniformBuffer(s)&&(i[`${s}Uniforms`]=n.getManagedUniformBuffer(s))}catch(s){throw n.destroy(),s}const r=this._uniformStore;if(r?.owner===this){const s=new Set(Array.from(r.uniformBuffers.values()).filter(o=>o.owner===r));for(const[o,a]of Object.entries(this.bindings)){const c=_i(a)?a.buffer:a;c instanceof j&&s.has(c)&&delete this.bindings[o]}}this.shaderInputs=e,this._uniformStore=n,Object.assign(this.bindings,i),r&&this.destroyResourceIfOwned(r),this.setNeedsRedraw("shaderInputs")}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e),this.applyBindings(this._getShaderInputBindings()),this.setNeedsRedraw("shaderInputs")}_getShaderInputBindings(){return this.shaderInputs.getBindingValues()}setBindings(e){this.applyBindings(e)}applyBindings(e){Object.assign(this.bindings,e),this.setNeedsRedraw("bindings")}setTransformFeedback(e){this.transformFeedback=e,this.setNeedsRedraw("transformFeedback")}setIndexBuffer(e){this.indexVector&&(this.indexCount=void 0,this.firstVertex=0,this.firstIndex=0),this.indexVector=null;const n=e instanceof vt?e.buffer:e;this._dynamicIndexBufferSource=e instanceof vt?{source:e,generation:e.generation}:null,this.bindIndexBuffer(n),this.setNeedsRedraw("indexBuffer")}setAttributes(e,n){Object.assign(this.currentAttributes,e);for(const s of Object.keys(e))this.currentAttributeByteOffsets[s]=n?.byteOffsets?.[s]??0;this._drawBlockedReason=!1;const i=n?.disableWarnings??this.props.disableWarnings;e.indices&&O.warn(`Model:${this.id} setAttributes() - indexBuffer should be set using setIndexBuffer()`)(),this.bufferLayout=Vf(this.pipeline.shaderLayout,this.bufferLayout);const r=new Cw(this.bufferLayout);for(const[s,o]of Object.entries(e)){const a=o instanceof vt?o.buffer:o,c=r.getBufferLayout(s);if(!c){i||O.warn(`Model(${this.id}): Missing layout for buffer "${s}".`)();continue}const l=r.getAttributeNamesForBuffer(c);let u=!1;for(const f of l){const h=this._attributeInfos[f];if(h){const d=this.device.type==="webgpu"?this.vertexArray.getBufferSlot(h.bufferName):h.location;if(d===null){i||O.warn(`Model(${this.id}): Missing vertex array slot for buffer "${h.bufferName}".`)();continue}const p=n?.byteOffsets?.[s]??0;this.vertexArray.setBuffer(d,a,p),o instanceof vt?this._dynamicAttributeBufferSources[d]={source:o,generation:o.generation,byteOffset:p}:delete this._dynamicAttributeBufferSources[d],u=!0}}!u&&!i&&O.warn(`Model(${this.id}): Ignoring buffer "${a.id}" for unknown attribute "${s}"`)()}this.setNeedsRedraw("attributes")}setConstantAttributes(e,n){for(const[i,r]of Object.entries(e)){const s=this._attributeInfos[i];s?this.vertexArray.setConstantWebGL(s.location,r):(n?.disableWarnings??this.props.disableWarnings)||O.warn(`Model "${this.id}: Ignoring constant supplied for unknown attribute "${i}"`)()}this.setNeedsRedraw("constants")}_areBindingsLoading(){for(const e of Object.values(this.bindings))if(Gn(e)&&!e.isReady)return e.id;return!1}_getBindings(e=this._getCurrentShaderLayout()){const n={};for(const[i,r]of Object.entries(this.bindings)){const s=nM(i,r,e);s&&(n[i]=s)}return n}_getBindGroups(e=this._getCurrentShaderLayout(),n=this._getBindings(e)){return e.bindings.length?j_(e,n):{0:n}}_getBindGroupCacheKeys(){return{}}_getBindingsUpdateTimestamp(){let e=0;this._dynamicIndexBufferSource&&(e=Math.max(e,this._dynamicIndexBufferSource.source.updateTimestamp));for(const n of Object.values(this._dynamicAttributeBufferSources))e=Math.max(e,n.source.updateTimestamp);for(const n of Object.values(this.bindings))n instanceof Lr?e=Math.max(e,n.texture.updateTimestamp):n instanceof j||n instanceof fe||n instanceof co||n instanceof vt?e=Math.max(e,n.updateTimestamp):Gn(n)?e=n.isReady?Math.max(e,n.updateTimestamp):1/0:_i(n)&&(e=Math.max(e,(n.buffer instanceof vt,n.buffer.updateTimestamp)));return e}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate||=e,this._drawBlockedReason=!1,this.setNeedsRedraw(e)}_getDrawParameters(){return this.parameters}_updatePipeline(){const e=this._preparePipelineUpdate();if(e){let n;try{n=this.pipelineFactory.createRenderPipeline(e.props)}catch(i){throw this._releasePipelineShaders(e.vertexShader,e.fragmentShader),this._pipelineNeedsUpdate="pipeline creation failed",i}this._finishPipelineUpdate(n,e.request)}return this.pipeline}async _updatePipelineAsync(){const e=this._preparePipelineUpdate();if(e){let n;try{n=await this.pipelineFactory.createRenderPipelineAsync(e.props)}catch(i){if(this._releasePipelineShaders(e.vertexShader,e.fragmentShader),!this.destroyed&&e.request<this._installedPipelineRequest)return this.pipeline;throw this._pipelineNeedsUpdate="asynchronous pipeline creation failed",i}if(this.destroyed)throw this.pipelineFactory.release(n),this._releasePipelineShaders(e.vertexShader,e.fragmentShader),new Error("Model destroyed during pipeline initialization");if(e.request<this._installedPipelineRequest)return this.pipelineFactory.release(n),this._releasePipelineShaders(e.vertexShader,e.fragmentShader),this.pipeline;this._finishPipelineUpdate(n,e.request)}return this.pipeline}bindIndexBuffer(e){this.usesWebGPUStripTopology()&&e?.indexType!==this.indexBuffer?.indexType&&this._setPipelineNeedsUpdate("stripIndexFormat"),this.indexBuffer=e,this.vertexArray.setIndexBuffer(e)}usesWebGPUStripTopology(){return this.device.type==="webgpu"&&(this.topology==="line-strip"||this.topology==="triangle-strip")}_getPipelineParameters(e=this._getDrawParameters()){const n=this.indexBuffer?.indexType;this.usesWebGPUStripTopology()&&(n==="uint16"||n==="uint32")&&(e={...e,stripIndexFormat:n});const i=this._depthStencilAttachmentFormat;if(i===!1){const{clearDepth:s,depthBias:o,depthBiasClamp:a,depthBiasSlopeScale:c,depthCompare:l,depthFormat:u,depthWriteEnabled:f,stencilBack:h,stencilCompare:d,stencilDepthFailOperation:p,stencilFailOperation:m,stencilFront:g,stencilPassOperation:y,stencilReadMask:v,stencilWriteMask:b,...x}=e;return x}const r=i&&e.depthFormat&&i!==e.depthFormat;if(this.device.type==="webgpu"&&!this.topology.startsWith("triangle")&&("depthBias"in e||"depthBiasSlopeScale"in e||"depthBiasClamp"in e)){const{depthBias:s,depthBiasSlopeScale:o,depthBiasClamp:a,...c}=e;return r&&(c.depthFormat=i),c}return r?{...e,depthFormat:i}:e}_preparePipelineUpdate(){if(!this._pipelineNeedsUpdate)return null;const e=++this._pipelineRequest;this.pipeline&&O.log(1,`GPUVectorModel ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),this._pipelineNeedsUpdate=!1;let n=null,i=null;try{n=this.shaderFactory.createShader({id:`${this.id}-vertex`,stage:"vertex",source:this.source||this.vs,debugShaders:this.props.debugShaders}),this.source?i=n:this.fs&&(i=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:"fragment",source:this.fs,debugShaders:this.props.debugShaders}))}catch(r){throw this._releasePipelineShaders(n,i),this._pipelineNeedsUpdate="shader creation failed",r}return{request:e,props:{...this.props,bindings:void 0,bufferLayout:this.bufferLayout,colorAttachmentFormats:this._colorAttachmentFormats,depthStencilAttachmentFormat:this._depthStencilAttachmentFormat===!1?void 0:this._depthStencilAttachmentFormat??this.props.depthStencilAttachmentFormat,topology:this.topology,parameters:this._getPipelineParameters(),bindGroups:void 0,vs:n,fs:i},vertexShader:n,fragmentShader:i}}_finishPipelineUpdate(e,n){const i=this.pipeline;this.pipeline=e,this._installedPipelineRequest=n,i&&(this.pipelineFactory.release(i),this._releasePipelineShaders(i.vs,i.fs??null)),this._attributeInfos=a1(e.shaderLayout,this.bufferLayout)}_releasePipelineShaders(e,n){e&&this.shaderFactory.release(e),n&&n!==e&&this.shaderFactory.release(n)}_lastLogTime=0;_logOpen=!1;_logDrawCallStart(){const e=O.level>3?0:Qw;O.level<2||Date.now()-this._lastLogTime<e||(this._lastLogTime=Date.now(),this._logOpen=!0,O.group(jt,`>>> DRAWING MODEL ${this.id}`,{collapsed:O.level<=2})())}_logDrawCallEnd(){if(this._logOpen){const e=_w(this.pipeline.shaderLayout,this.id);O.table(jt,e)();const n=this.shaderInputs.getDebugTable();O.table(jt,n)();const i=this._getAttributeDebugTable();O.table(jt,this._attributeInfos)(),O.table(jt,i)(),O.groupEnd(jt)(),this._logOpen=!1}}_drawCount=0;_logFramebuffer(e){const n=this.device.props.debugFramebuffers;if(this._drawCount++,!n)return;const i=e.props.framebuffer;xw(e,i,{id:i?.id||`${this.id}-framebuffer`,minimap:!0})}_getAttributeDebugTable(){const e={};for(const[n,i]of Object.entries(this._attributeInfos)){const r=this.vertexArray.attributes[i.location];e[i.location]={name:n,type:i.shaderType,values:r?this._getBufferOrConstantValues(r,i.bufferDataType):"null"}}if(this.vertexArray.indexBuffer){const{indexBuffer:n}=this.vertexArray,i=n.indexType==="uint32"?new Uint32Array(n.debugData):new Uint16Array(n.debugData);e.indices={name:"indices",type:n.indexType,values:i.toString()}}return e}_getBufferOrConstantValues(e,n){const i=gi.getTypedArrayConstructor(n);return(e instanceof j?new i(e.debugData):e).toString()}_getCurrentShaderLayout(){return this.pipeline?.shaderLayout||this.props.shaderLayout||{bindings:[]}}_syncDynamicBuffers(){if(this._dynamicIndexBufferSource&&this._dynamicIndexBufferSource.generation!==this._dynamicIndexBufferSource.source.generation){const e=this._dynamicIndexBufferSource.source.buffer;this.bindIndexBuffer(e),this._dynamicIndexBufferSource.generation=this._dynamicIndexBufferSource.source.generation,this.setNeedsRedraw("dynamic index buffer")}for(const[e,n]of Object.entries(this._dynamicAttributeBufferSources))n.generation!==n.source.generation&&(this.vertexArray.setBuffer(Number(e),n.source.buffer,n.byteOffset),n.generation=n.source.generation,this.setNeedsRedraw("dynamic attribute buffer"))}_syncAttachmentFormats(e){if(this.device.type!=="webgpu")return;const n=e.framebuffer||e.props.framebuffer,i=e.props,r=i.colorAttachmentFormats??n?.colorAttachments?.map(a=>iM(a?.texture?.format)),s=n?.depthStencilAttachment,o=i.depthStencilAttachmentFormat??(n?s?rM(s.props?.format??s.texture?.format):!1:void 0);(!sr(this._colorAttachmentFormats,r,1)||this._depthStencilAttachmentFormat!==o)&&(this._colorAttachmentFormats=r,this._depthStencilAttachmentFormat=o,this._setPipelineNeedsUpdate("attachment formats"))}}function oa(t,e){return t.shaderLanguage!==void 0&&t.shaderLanguage!==e?!1:e==="glsl"?"assembleGLSLShaderPair"in t&&typeof t.assembleGLSLShaderPair=="function":"assembleWGSLShader"in t&&typeof t.assembleWGSLShader=="function"}function tM(t,e){return!t||Object.keys(e).length===0?t:{...t,attributes:t.attributes.map(n=>{const i=n.name.startsWith("_luma_")?n.name.slice(6):null;return i&&e[i]?{...n,name:i}:n})}}function nM(t,e,n){if(Gn(e)){const i=kp(n,t,{fallbackGroup:0});return i?e.resolveTextureBinding(i):null}return e instanceof vt?e.buffer:_i(e)?Rp(e):e}function iM(t){return t&&!Gp(t)?t:null}function rM(t){return t&&Gp(t)?t:void 0}function Gp(t){return eM.includes(t)}class ic extends ft{id;userData={};topology;bufferLayout=[];vertexCount;indices;attributes;constructor(e,n=[...Object.values(e.attributes),...e.indices?[e.indices]:[]]){if(super(),this.id=e.id||lo("geometry"),this.topology=e.topology,this.indices=e.indices||null,this.attributes=e.attributes,this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout||[],this.indices&&!(this.indices.usage&j.INDEX))throw new Error("Index buffer must have INDEX usage");try{for(const i of n)this.adopt(i);e.owner!==void 0&&this.transferOwnershipTo(e.owner)}catch(i){for(const r of this.ownedResources)r.transferOwnershipTo(void 0);throw i}}getVertexCount(){return this.vertexCount}getAttributes(){return this.attributes}getIndexes(){return this.indices||null}_calculateVertexCount(e){return e.byteLength/12}}function rc(t,e,n){if(e instanceof ic)return e;const i=rp(e),r=sM(t,i);let s={};try{const o=oM(t,i);return s=o.attributes,new ic({owner:n?.owner,topology:i.topology||"triangle-list",bufferLayout:o.bufferLayout,vertexCount:i.vertexCount,indices:r,attributes:s})}catch(o){r?.destroy();for(const a of Object.values(s))a.destroy();throw o}}function sM(t,e){if(!e.indices)return;const n=e.indices.value;return t.createBuffer({usage:j.INDEX,data:n})}function oM(t,e){const n={};try{for(const[i,r]of Object.entries(e.attributes)){const s=e.bufferLayout?.find(o=>o.name===i)?.name||Rr(i);r&&(n[s]=t.createBuffer({data:r.value,id:`${i}-buffer`}))}return{attributes:n,bufferLayout:e.bufferLayout||ip(e.attributes),vertexCount:e.vertexCount}}catch(i){for(const r of Object.values(n))r.destroy();throw i}}class Wt extends ft{attributes;indices;topology;vertexCount;bufferLayout;constructor(e){super(e),this.attributes=e.attributes,this.indices=e.indices??null,this.topology=e.topology??"triangle-list",this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout}}function qf(t,e){const n={};for(const[a,c]of Object.entries(t.attributes)){const l=t.bufferLayout.find(d=>d.name===a),u=l?.format,f=l?.byteStride??(u?At.getVertexFormatInfo(u).byteLength:0),h=t.indices&&f?Math.floor(c.byteLength/f):t.vertexCount;n[a]={name:a,format:u,length:h,byteStride:f,rowByteLength:f,bufferLayout:l,data:[{buffer:c,byteOffset:0,length:h,format:u,byteStride:f,rowByteLength:f}]}}if(t.indices){const a=Math.min(...Object.values(n).map(c=>c.length));for(const[c,l]of Object.entries(n))n[c]={...l,length:a,data:l.data.map(u=>({...u,length:a}))}}const i=t.indices,r=i?.indexType==="uint32"?4:i?.indexType==="uint8"?1:2,s=i?i.byteLength/r:0,o=i?{name:"indices",format:i.indexType,length:s,byteStride:r,rowByteLength:r,data:[{buffer:i,byteOffset:0,length:s,format:i.indexType,byteStride:r,rowByteLength:r}]}:null;return new Wt({owner:e?.owner,attributes:n,indices:o,topology:t.topology,vertexCount:t.vertexCount,bufferLayout:t.bufferLayout})}class qe extends ui{static defaultProps={...ui.defaultProps,material:void 0};get sourceGeometry(){return this.sourceGeometryValue}constructor(e,n){const i=n.geometry===void 0?new.target.defaultProps.geometry:n.geometry;Xf(i);const r=i&&!(i instanceof Wt)?rc(e,i):null;try{const o=r?qf(r):i;super(e,{...n,geometry:o instanceof Wt?o:null})}catch(o){throw r&&r.owner===void 0&&r.destroy(),o}const s=r??(i instanceof Wt?i:null);s&&this.adopt(s),this._gpuGeometry=r,this.sourceGeometryValue=n.sourceGeometry??i,r&&this.setIndexCount(this.props.indexCount);try{n.bindings&&this.adoptTextureBindings(n.bindings)}catch(o){throw super.destroy(),o}}adoptTextureBindings(e){const n=[];try{for(const i of Object.values(e)){if(!(i instanceof fe))continue;const r=i.owner;this.adopt(i),r===void 0&&n.push(i)}}catch(i){for(const r of n)r.transferOwnershipTo(void 0);throw i}}_initializeProps(e){this.material=e.material||null,this._gpuGeometry=null,this.sourceGeometryValue=null,e.geometry&&super.setGeometry(e.geometry),super._initializeProps({...e,geometry:null})}_initializeAttributes(){super._initializeAttributes(),this._gpuGeometry&&super.setIndexCount(this.indexCountOverride)}onBeforeDestroy(){try{super.onBeforeDestroy()}finally{this._gpuGeometry=null,this.sourceGeometryValue=null}}setGeometry(e){Xf(e);const n=this.getOwnedGeometry(this._gpuGeometry??this.props.geometry),i=e&&!(e instanceof Wt)?rc(this.device,e):null,r=i?qf(i):e;try{super.setGeometry(r instanceof Wt?r:null)}catch(o){throw i&&i.owner===void 0&&i!==e&&i.destroy(),o}const s=i??(e instanceof Wt?e:null);s&&this.adopt(s),this._gpuGeometry=i,this.props.geometry=r instanceof Wt?r:null,n&&n!==this.getOwnedGeometry(s)&&n.destroy(),e instanceof Wt||super.setIndexCount(this.indexCountOverride),this.sourceGeometryValue=e}getOwnedGeometry(e){for(let n=e;n;n=n.owner)if(n.owner===this)return n}setIndexCount(e){this.indexCountOverride=e,super.setIndexCount(e)}setMaterial(e){this.material=e,this.setNeedsRedraw("material")}_usesManagedUniformBuffer(e){return!this.material?.ownsModule(e)}updateShaderInputs(e){super.updateShaderInputs(e),this.material?.updateShaderInputs(e)}_getShaderInputBindings(){const e=super._getShaderInputBindings(),n=this.material;return n?Object.fromEntries(Object.entries(e).filter(([i])=>!n.ownsBinding(i))):e}_areBindingsLoading(){const e=super._areBindingsLoading();if(e)return e;for(const n of Object.values(this.material?.bindings||{}))if(Gn(n)&&!n.isReady)return n.id;return!1}_getBindGroups(e=this._getCurrentShaderLayout(),n=this._getBindings(e)){const i=super._getBindGroups(e,n);for(const[r,s]of Object.entries(this.material?.getBindingsByGroup(e)||{})){const o=Number(r);i[o]={...i[o]||{},...s}}return i}_getBindGroupCacheKeys(){const e=this.material?.getBindGroupCacheKey(3);return e?{3:e}:{}}_getBindingsUpdateTimestamp(){return Math.max(super._getBindingsUpdateTimestamp(),this.material?.getBindingsUpdateTimestamp()||0)}}function Xf(t){(t instanceof Wt||t instanceof ic)&&G(!t.destroyed)}class aM extends f1{mixer;activeClip;onUpdate;previousTimeSeconds;constructor(e,n,i={}){if(super(e),this.mixer=n,this.onUpdate=i.onUpdate,this.activeClip=e[0]?.name,i.autoplay===!1)for(const r of e)r.playing=!1,r.action.stop();else i.autoplay==="first"&&this.activeClip&&this.selectClip(this.activeClip)}setUpdateHandler(e){return this.onUpdate=e,this}setTime(e){const n=e/1e3,i=this.previousTimeSeconds===void 0?0:n-this.previousTimeSeconds;this.previousTimeSeconds=n;const r=i*this.mixer.timeScale;this.clips.forEach(s=>{if(!s.playing){s.action.stop();return}if(s.action.paused)return;s.action.resume();const o=Math.max(0,n-s.startTime)*s.speed;s.action.setTime(o-r*s.action.timeScale)}),this.mixer.update(i),this.onUpdate?.()}update(e){this.mixer.update(e),this.onUpdate?.()}selectClip(e,n={}){const i=this.clips.find(o=>o.name===e);if(!i)throw new Error(`Unknown animation clip: ${e}`);const r=this.clips.find(o=>o.name===this.activeClip),s=n.crossFadeDuration||0;for(const o of this.clips)o!==i&&!(s>0&&o===r)&&(o.playing=!1,o.action.stop());return i.playing=!0,s>0&&r&&r!==i?(r.playing=!0,r.action.crossFadeTo(i.action,s)):i.action.reset().setEffectiveWeight(1).play(),this.activeClip=e,i}}class cM extends u1{clip;mixer;action;constructor(e,n=new Wc){super({name:e.name}),this.clip=e,this.mixer=n,this.action=n.clipAction(e).play()}applyTime(e){this.action.setTime(e),this.mixer.update(0)}}function gr(t){const e=new Vn().set(1,0,0,0,1,0,t.offset[0],t.offset[1],1),n=new Vn().set(Math.cos(t.rotation),-Math.sin(t.rotation),0,Math.sin(t.rotation),Math.cos(t.rotation),0,0,0,1),i=new Vn().set(t.scale[0],0,0,0,t.scale[1],0,0,0,1);return Array.from(e.multiplyRight(n).multiplyRight(i))}function lM(t,e,n){return{id:n,getValue:()=>hM(t[0],e),setValue:i=>{for(const r of t)dM(r,e,i)}}}function uM(t,e,n=new Map,i){return{id:i,setValue:r=>{for(const s of t)gM(s,e,r,n)}}}function fM(t,e,n={}){return{id:n.id,getValue:()=>{const i=t[e];return Array.isArray(i)?n.component===void 0?[...i]:[i[n.component]]:typeof i=="number"?[i]:[]},setValue:i=>{if(n.component!==void 0){const r=[...t[e]||[1,1,1]];r[n.component]=i[0],t[e]=r}else t[e]=i.length===1?i[0]:[...i];n.onChange?.()}}}function hM(t,e){const i=t.shaderInputs.getUniformValues().pbrMaterial?.[e.property];return Array.isArray(i)?e.component===void 0?[...i]:[i[e.component]]:typeof i=="number"?[i]:[]}function dM(t,e,n){const i=e.component!==void 0?{[e.property]:mM(pM(t,e.property),e.component,n[0])}:{[e.property]:n.length===1?n[0]:n};t.setProps({pbrMaterial:i})}function pM(t,e){const i=t.shaderInputs.getUniformValues().pbrMaterial?.[e];return Array.isArray(i)?[...i]:[]}function mM(t,e,n){const i=[...t];return i[e]=n,i}function gM(t,e,n,i){const r=bM(i,t,e);switch(e.path){case"offset":e.component!==void 0?r.offset[e.component]=n[0]:r.offset=[n[0],n[1]];break;case"rotation":r.rotation=n[0];break;case"scale":e.component!==void 0?r.scale[e.component]=n[0]:r.scale=[n[0],n[1]];break}t.setProps({pbrMaterial:{[e.uniform]:gr(r)}})}function bM(t,e,n){const i=t.get(e)||{};let r=i[n.textureSlot];return r||(r={offset:[...n.baseTransform.offset],rotation:n.baseTransform.rotation,scale:[...n.baseTransform.scale]},i[n.textureSlot]=r,t.set(e,i)),r}function yM(t,e){const n=()=>{const r=t.get(e);if(!r||!r.every(s=>typeof s=="number"||typeof s=="boolean"))throw new Error("Missing numeric animation property");return r},i=typeof n()[0]=="boolean";return{id:e,getValue:()=>n().map(Number),setValue:r=>{if(!t.set(e,i?[r[0]!==0]:[...r]))throw new Error("Animation property is not writable")}}}class vM{entries=new Map;set(e,n,i){let r=this.entries.get(e);r||(r=new Map,this.entries.set(e,r)),r.set(n,i)}get(e,n=0){return this.entries.get(e)?.get(n)}}class _M{bindings;gpuDriven=new Set;scenes;constructor(e){this.scenes=e.scenes,this.bindings=e.bindings,this.update()}update(){if(this.gpuDriven.size===this.bindings.length)return;const e=new Map;for(const n of this.scenes)n.preorderTraversal((i,{worldMatrix:r})=>{i instanceof Ce&&e.set(i,new J(r))});for(const n of this.bindings)if(!this.gpuDriven.has(n)){cp({joints:n.joints,meshNode:n.node,worldMatrices:e,inverseBindMatrices:n.inverseBindMatrices,target:n.jointMatrices}),n.skinJointMatrices&&(n.skinJointMatrices instanceof j?n.skinJointMatrices.write(n.jointMatrices):n.skinJointMatrices.writeData(n.jointMatrices,{width:n.joints.length*4,height:1}));for(const i of n.models)i.model.shaderInputs.setProps({skin:n.skinJointMatrices?{jointMatrices:[],skinJointMatrices:n.skinJointMatrices}:{jointMatrices:n.jointMatrices}})}}claimGPUPalette(e){if(!this.bindings.includes(e)||!(e.skinJointMatrices instanceof j))throw new Error("GPU skinning requires an owned storage palette");if(this.gpuDriven.has(e))throw new Error("Skin palette already has a GPU producer");this.gpuDriven.add(e);let n=!1;return()=>{n||(n=!0,this.gpuDriven.delete(e))}}getBinding(e){return this.bindings.find(n=>n.node===e)}destroy(){for(const e of this.bindings)e.skinJointMatrices?.destroy()}}function xM(t,e,n){if(t.type==="webgpu")return t.createBuffer({id:`${e}-skin-joint-matrices`,byteLength:n.byteLength,usage:j.STORAGE|j.COPY_DST});const i=n.length/4;if(i>t.limits.maxTextureDimension2D)throw new Error("Skin palette exceeds the device texture width limit");return t.createTexture({id:`${e}-skin-joint-matrices`,format:"rgba32float",width:i,height:1,usage:fe.SAMPLE|fe.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}})}class SM{variants;names;activeVariant=null;bindings;constructor(e){this.variants=e.variants,this.names=this.variants.map(n=>n.name),this.bindings=e.bindings}selectVariant(e){const n=this.variants.find(i=>i.name===e);if(!n)throw new Error(`Unknown material variant: ${e}`);for(const{modelNode:i,...r}of this.bindings){const s=r.mappings.get(n.index);i.model.setMaterial(s?.material||r.defaultMaterial),i.model.setParameters(s?.parameters||r.defaultParameters)}this.activeVariant=e}resetVariant(){for(const{modelNode:e,...n}of this.bindings)e.model.setMaterial(n.defaultMaterial),e.model.setParameters(n.defaultParameters);this.activeVariant=null}}class Yf{scenes;bindings=new Map;cameraDepths=new Map;constructor(e){this.scenes=e.scenes;for(const n of e.bindings){const{definition:i}=n,r=new ve(i.viewDirection||[0,0,1]),s=new ve(i.up||[0,1,0]);G(r.magnitude()>0&&s.magnitude()>0),G(new ve(r).normalize().cross(new ve(s).normalize()).magnitude()>1e-6),this.bindings.set(n.node,n)}}getDrawEntries(e){const{sceneIndex:n=0,cameraId:i="default"}=e,r=this.scenes[n];G(r);const s=new J(e.viewMatrix),o=new J(s).invert(),a=new ve(o.getTranslation()),c=new ve(1,0,0).transformAsVector(o).normalize(),l=new ve(0,1,0).transformAsVector(o).normalize();let u=this.cameraDepths.get(i);u||(u=new Map,this.cameraDepths.set(i,u));const f=new Set,h=[],d=(p,m,g,y=0)=>{if(!p.display)return;let v=new J(m).multiplyRight(p.matrix);const b=this.bindings.get(p),x=g||!!b?.definition.overlay;if(b?.definition.overlay&&(y=new ve(v.getTranslation()).distance(a)),b){f.add(p);const _=new ve(v.getTranslation()),w=new ve(a).subtract(_);w.magnitude()<1e-8&&w.copy([o[8],o[9],o[10]]),b.definition.rotationAxis==="y"&&(w[1]=0,w.magnitude()<1e-8&&w.copy([0,0,1])),w.normalize();let I=b.definition.rotationAxis==="y"?new ve(0,1,0):new ve(w).cross(c);I.magnitude()<1e-8&&(I=new ve(l).subtract(new ve(w).scale(l.dot(w)))),I.normalize();const L=Zf(w,I),R=b.matrixAuthored?new ve(p.matrix.getScale()):new ve(p.scale);b.matrixAuthored&&p.matrix.determinant()<0&&(R[0]=-R[0]);const P=new ve(b.definition.viewDirection||[0,0,1]).multiply(R),D=new ve(b.definition.up||[0,1,0]).multiply(R),B=P.magnitude()>1e-8&&D.magnitude()>1e-8&&new ve(P).normalize().cross(new ve(D).normalize()).magnitude()>1e-8,U=Zf(B?P:new ve(b.definition.viewDirection||[0,0,1]),B?D:new ve(b.definition.up||[0,1,0]));if(b.definition.scaleWithDistance){const k=Math.abs(new ve(_).transformAsPoint(s)[2]);!u.has(p)&&k>1e-8&&u.set(p,k);const T=u.get(p);T!==void 0&&R.scale(k/T)}v=new J().translate(_).multiplyRight(L).multiplyRight(U.transpose()).scale(R)}if(p instanceof Ce)for(const _ of p.children)d(_,v,x,y);else h.push({node:p,modelMatrix:v,overlay:x,distance:y,depth:-new ve(v.getTranslation()).transformAsPoint(s)[2]})};d(r,new J,!1);for(const p of u.keys())f.has(p)||u.delete(p);return h.sort((p,m)=>Number(p.overlay)-Number(m.overlay)||(p.overlay?m.distance-p.distance||m.depth-p.depth:0)),h}resetCamera(e="default"){this.cameraDepths.delete(e)}destroy(){this.bindings.clear(),this.cameraDepths.clear()}}function Zf(t,e){t=new ve(t).normalize();const n=new ve(e).cross(t).normalize();return e=new ve(t).cross(n).normalize(),new J([n[0],n[1],n[2],0,e[0],e[1],e[2],0,t[0],t[1],t[2],0,0,0,0,1])}class wM{bindings;useByteColors;lights=[];constructor(e,n=!0){this.bindings=e,this.useByteColors=n,this.update()}update(){this.lights.length=0,this.collectLights(this.lights)}getSceneLights(e){const n=[];return e.display&&this.collectLights(n,e),n}collectLights(e,n){for(const{path:i,definition:r}of this.bindings){const s=n?i.findIndex(l=>n.children.includes(l)):0;if(s<0||s>=i.length)continue;const o=s===0?i:i.slice(s);if(o.some(l=>!l.display))continue;const a=n?new J(n.matrix):new J;for(const l of o)a.multiplyRight(l.matrix);const c=MM(r,a,this.useByteColors);c&&e.push(c)}}}function MM(t,e,n){const i=TM(t.color||[1,1,1],n),r=t.intensity??1;switch(t.type){case"directional":return CM(e,i,r);case"point":return AM(e,i,r,t.range);case"spot":return IM(e,i,r,t.range,t.spot);default:return}}function TM(t,e){return e?t.map(n=>n*255):ul(t,!1)}function AM(t,e,n,i){return{type:"point",position:Hp(t),color:e,intensity:n,attenuation:zp(i)}}function CM(t,e,n){return{type:"directional",direction:jp(t),color:e,intensity:n}}function IM(t,e,n,i,r={}){const s=Hp(t),o=jp(t);return{type:"spot",position:s,direction:o,color:e,intensity:n,attenuation:zp(i),innerConeAngle:r.innerConeAngle??0,outerConeAngle:r.outerConeAngle??Math.PI/4}}function zp(t){return t!==void 0&&t>0?[1,0,1/(t*t)]:[1e-6,0,1]}function Hp(t){return t.transformAsPoint([0,0,0])}function jp(t){return t.transformAsVector([0,0,-1])}function Jf(t){if(!t.every(Number.isFinite)||Math.abs(t[3])+Math.abs(t[7])+Math.abs(t[11])>1e-7||Math.abs(t[15]-1)>1e-7)throw new Error("Expected an affine transform");const e=[Math.hypot(t[0],t[1],t[2]),Math.hypot(t[4],t[5],t[6]),Math.hypot(t[8],t[9],t[10])];if(e.every(r=>r===0))return{position:[t[12],t[13],t[14]],rotation:[0,0,0,1],scale:e};if(e.some(r=>r<1e-10))throw new Error("Singular collider transforms are unsupported");t.determinant()<0&&(e[0]=-e[0]);const n=[t[0]/e[0],t[1]/e[0],t[2]/e[0],t[4]/e[1],t[5]/e[1],t[6]/e[1],t[8]/e[2],t[9]/e[2],t[10]/e[2]];for(const[r,s]of[[0,1],[0,2],[1,2]]){const o=n[r*3]*n[s*3]+n[r*3+1]*n[s*3+1]+n[r*3+2]*n[s*3+2];if(Math.abs(o)>1e-5)throw new Error("Sheared collider transforms are unsupported")}const i=new Dy().fromMatrix3(n).normalize();return{position:[t[12],t[13],t[14]],rotation:[i[0],i[1],i[2],i[3]],scale:e}}class EM{joints;constructor(e){this.joints=e}resolve(e,n){const i=new Map,r=new Map,s=(a,c,l)=>{if(i.has(a))throw new Error("Joint scene must be a tree");const u=new J(c).multiplyRight(a.matrix),f=n.has(a)?a:l;if(i.set(a,u),r.set(a,f),a instanceof Ce)for(const h of a.children)s(h,u,f)};for(const a of e)s(a,new J,null);const o=a=>{const c=i.get(a);if(!c)throw new Error("Joint attachment is outside the scene");const l=r.get(a)??null;let u=new J(c);if(l){const h=Jf(i.get(l));u=new J().translate(h.position).multiplyRight(new J().fromQuaternion(h.rotation)).invert().multiplyRight(u)}const f=Jf(u);return{body:l,position:f.position,orientation:f.rotation}};return this.joints.map(a=>({joint:a,first:o(a.first),second:o(a.second)}))}}const LM={name:"publishedTransforms",uniformTypes:{bodyIndex:"i32",viewProjection:"mat4x4<f32>"},defaultUniforms:{bodyIndex:-1},source:`
struct PublishedTransforms {bodyIndex:i32,viewProjection:mat4x4f}
@group(0) @binding(auto) var<uniform> publishedTransforms:PublishedTransforms;
@group(0) @binding(auto) var<storage,read> publishedBodyMatrices:array<mat4x4f>;
`,bindingLayout:[{name:"publishedBodyMatrices",group:0}]};class Qf extends Ce{release;constructor(e,n){super({owner:e}),this.release=n}onBeforeDestroy(){const e=this.release;this.release=null,e?.()}}class RM extends ft{root=new Ce({owner:this});scenes=[];defaultSceneIndex=0;nodesByIndex=new Map;nodesById=new Map;meshesByNode=new Map;lodLevelsByNodeIndex=new Map;batches=new Map;placementAssets=new Map;instantiate(e){G(!this.destroyed&&!this.root.destroyed&&!e.destroyed);let n=this.batches.get(e);n||(n={batch:e.createBatch().transferOwnershipTo(this),count:0},this.batches.set(e,n)),n.count++;const i=new Qf(this,()=>this.releasePlacement(i));return this.placementAssets.set(i,e),this.root.add(i),i}draw(e,n){const i=new Map;if(!this.root.display)return 0;for(const s of this.root.children){if(!(s instanceof Qf)||!s.display)continue;const o=this.placementAssets.get(s);if(!o)continue;const a=i.get(o)??[];a.push(new J(this.root.matrix).multiplyRight(s.matrix)),i.set(o,a)}let r=0;for(const[s,o]of i)G(!s.destroyed),r+=this.batches.get(s).batch.draw(e,o,n);return r}releasePlacement(e){const n=this.placementAssets.get(e);if(!n)return;this.placementAssets.delete(e),this.root.remove(e);const i=this.batches.get(n);--i.count===0&&(this.batches.delete(n),this.destroyResourceIfOwned(i.batch))}onDestroy(){this.placementAssets.clear(),this.batches.clear()}}const NM=`#version 300 es
void main() {
  vec2 position = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(position * 2.0 - 1.0, 0.0, 1.0);
}`,PM=`#version 300 es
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
}`;class BM{constructor(e){this.model=new qe(e,{id:"l7-globe-surface",vs:NM,fs:PM,topology:"triangle-list",vertexCount:3,parameters:{depthWriteEnabled:!1}})}draw(e,n){const[i,r]=n.centerPixel;this.model.props.uniforms={u_center:[i,n.height-r],u_radius:n.radius},this.model.draw(e)}destroy(){this.model.destroy()}}function OM(t){const e=t.props.requiredFeatures?.filter(n=>!t.features.has(n));if(e?.length)throw t.destroy(),new Error(`Missing required features: ${e.join(", ")}`)}const DM={WEBGL_depth_texture:{UNSIGNED_INT_24_8_WEBGL:34042},OES_element_index_uint:{},OES_texture_float:{},OES_texture_half_float:{HALF_FLOAT_OES:5131},EXT_color_buffer_float:{},OES_standard_derivatives:{FRAGMENT_SHADER_DERIVATIVE_HINT_OES:35723},EXT_frag_depth:{},EXT_blend_minmax:{MIN_EXT:32775,MAX_EXT:32776},EXT_shader_texture_lod:{}},FM=t=>({drawBuffersWEBGL(e){return t.drawBuffers(e)},COLOR_ATTACHMENT0_WEBGL:36064,COLOR_ATTACHMENT1_WEBGL:36065,COLOR_ATTACHMENT2_WEBGL:36066,COLOR_ATTACHMENT3_WEBGL:36067}),UM=t=>({VERTEX_ARRAY_BINDING_OES:34229,createVertexArrayOES(){return t.createVertexArray()},deleteVertexArrayOES(e){return t.deleteVertexArray(e)},isVertexArrayOES(e){return t.isVertexArray(e)},bindVertexArrayOES(e){return t.bindVertexArray(e)}}),VM=t=>({VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE:35070,drawArraysInstancedANGLE(...e){return t.drawArraysInstanced(...e)},drawElementsInstancedANGLE(...e){return t.drawElementsInstanced(...e)},vertexAttribDivisorANGLE(...e){return t.vertexAttribDivisor(...e)}});function kM(t=!0){const e=HTMLCanvasElement.prototype;if(!t&&e.originalGetContext){e.getContext=e.originalGetContext,e.originalGetContext=void 0;return}e.originalGetContext=e.getContext,e.getContext=function(n,i){if(n==="webgl"||n==="experimental-webgl"){const r=this.originalGetContext("webgl2",i);return r instanceof HTMLElement&&$M(r),r}return this.originalGetContext(n,i)}}function $M(t){t.getExtension("EXT_color_buffer_float");const e={...DM,WEBGL_disjoint_timer_query:t.getExtension("EXT_disjoint_timer_query_webgl2"),WEBGL_draw_buffers:FM(t),OES_vertex_array_object:UM(t),ANGLE_instanced_arrays:VM(t)},n=t.getExtension.bind(t);t.getExtension=function(r){const s=n(r);return s||(r in e?e[r]:null)};const i=t.getSupportedExtensions;t.getSupportedExtensions=function(){return(i.apply(t)||[])?.concat(Object.keys(e))}}let eh=!1;async function GM(){{gl();return}}function tR(t,e){return gl(),t}async function zM(t){{gl();return}}function nR(t){return null}function gl(){eh||(eh=!0,O.warn("Import @luma.gl/core/webgl-debug before enabling WebGL debugging.")())}const Wi=1;class HM extends dv{type="webgl";enforceWebGL2(e){kM(e)}isSupported(){return typeof WebGL2RenderingContext<"u"}isDeviceHandle(e){return typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext?!0:(typeof WebGLRenderingContext<"u"&&e instanceof WebGLRenderingContext&&O.warn("WebGL1 is not supported",e)(),!1)}async attach(e,n={}){const{WebGLDevice:i}=await yu(async()=>{const{WebGLDevice:o}=await import("./webgl-device-DU2Sdknc.js");return{WebGLDevice:o}},__vite__mapDeps([0,1,2,3,4]));if(e instanceof i)return e;const r=i.getDeviceFromContext(e);if(r)return r;if(!jM(e))throw new Error("Invalid WebGL2RenderingContext");n=th(n),await nh(n);const s=n.createCanvasContext===!0?{}:n.createCanvasContext;return new i({...n,_handle:e,createCanvasContext:{canvas:e.canvas,autoResize:!1,...s}})}async create(e={}){const{WebGLDevice:n}=await yu(async()=>{const{WebGLDevice:i}=await import("./webgl-device-DU2Sdknc.js");return{WebGLDevice:i}},__vite__mapDeps([0,1,2,3,4]));e=th(e),await nh(e);try{const i=new n(e);OM(i),O.groupCollapsed(Wi,`WebGLDevice ${i.id} created`)();const r=`${i._reused?"Reusing":"Created"} device with WebGL2 ${i.props.debug?"debug ":""}context: ${i.info.vendor}, ${i.info.renderer} for canvas: ${i.canvasContext.id}`;return O.probe(Wi,r)(),O.table(Wi,i.info)(),i}finally{O.groupEnd(Wi)(),O.info(Wi,"%cWebGL call tracing: luma.log.set('debug-webgl') ","color: white; background: blue; padding: 2px 6px; border-radius: 3px;")()}}}function jM(t){return typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext?!0:!!(t&&typeof t.createVertexArray=="function")}const WM=new HM;function th(t){return{...t,debug:t.debug??Bs.defaultProps.debug,debugWebGL:t.debugWebGL??Bs.defaultProps.debugWebGL,debugSpectorJS:t.debugSpectorJS??!!O.get("debug-spectorjs")}}async function nh(t){const e=[];(t.debugWebGL||t.debug)&&e.push(GM()),t.debugSpectorJS&&e.push(zM());const n=await Promise.allSettled(e);for(const i of n)i.status==="rejected"&&O.error(`Failed to initialize debug libraries ${i.reason}`)()}function Ct(t){if(Array.isArray(t)){if(t.length!==4||t.some(n=>!Number.isFinite(n)||n<0||n>1))throw new Error(`Unsupported color: ${JSON.stringify(t)}`);return[...t]}if(!t.startsWith("#"))throw new Error(`Unsupported color: ${t}`);let e=t.slice(1);if(e.length===3&&(e=e.split("").map(n=>n+n).join("")),e.length!==6&&e.length!==8||!/^[0-9a-f]+$/i.test(e))throw new Error(`Unsupported color: ${t}`);return[parseInt(e.slice(0,2),16)/255,parseInt(e.slice(2,4),16)/255,parseInt(e.slice(4,6),16)/255,e.length===8?parseInt(e.slice(6,8),16)/255:1]}class bl{constructor(e,n){this.clearColor=n,this.device=e}static async create(e,n="#00000000"){const[i,r,s,o]=Ct(n),a=await Mv.createDevice({type:"webgl",adapters:[WM],webgl:{stencil:!0,premultipliedAlpha:!0},createCanvasContext:{canvas:e,useDevicePixels:!1,autoResize:!1}});return new bl(a,[i*o,r*o,s*o,o])}render(e){const n=this.device.beginRenderPass({clearColor:this.clearColor,clearStencil:0});e(n),n.end()}}class KM{constructor(e){this.map=e,this.listeners=new Set,this.onMove=()=>{const n=this.getCameraState();for(const i of this.listeners)i(n)},this.map.on("move",this.onMove)}getCameraState(){const e=this.map.getCenter();return{longitude:e.lng,latitude:e.lat,zoom:this.map.getZoom(),bearing:this.map.getBearing(),pitch:this.map.getPitch()}}getCanvas(){return this.map.redraw?.(),this.map.getCanvas?.()}createViewport(e,n,i){return new fn(this.getCameraState(),e,n,i,this.map.getRenderWorldCopies?.()??!0)}setCameraState(e){if(!this.map.jumpTo)throw new Error("[l7] 当前底图不支持设置相机");const{longitude:n,latitude:i,zoom:r,bearing:s,pitch:o}={...this.getCameraState(),...e};this.map.jumpTo({center:[n,i],zoom:r,bearing:s,pitch:o})}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){this.map.off("move",this.onMove),this.listeners.clear()}}const ih=512,qM=Math.PI*2;class XM extends fn{constructor(e,n,i,r,s){super(n,i,r,s),this.map=e,this.customViewProjection=n.pitch>0?this.buildViewProjection(n):null}get viewProjectionMatrix(){return this.customViewProjection??super.viewProjectionMatrix}project(e){const n=this.map.lngLatToContainer?.(e);if(!n)return super.project(e);const i=n.getX?.()??n.x,r=n.getY?.()??n.y;return typeof i=="number"&&typeof r=="number"?[i*this.dpr,r*this.dpr]:super.project(e)}unproject(e){const n=super.unproject(e),i=this.map.containerToLngLat?.([e[0]/this.dpr,e[1]/this.dpr]);if(!i)return n;const r=i.getLng?.()??i.lng,s=i.getLat?.()??i.lat;if(typeof r!="number"||typeof s!="number")return n;const o=Math.round((n[0]-r)/360);return[r+o*360,s]}buildViewProjection(e){const n=this.map.customCoords;if(!n)return null;try{const r=[e.longitude,e.latitude,0],s=[e.longitude+.01,e.latitude,0],o=[e.longitude,e.latitude+.01,0],[a,c,l]=n.lngLatsToCoords([r,s,o]),[u,f]=this.mercatorWorld(e.longitude,e.latitude),[h]=this.mercatorWorld(e.longitude+.01,e.latitude),[,d]=this.mercatorWorld(e.longitude,e.latitude+.01),p=[(c[0]-a[0])/(h-u),(c[1]-a[1])/(h-u),0],m=[(l[0]-a[0])/(d-f),(l[1]-a[1])/(d-f),0],g=[0,0,1/this.unitsPerMeter],y=[a[0]-p[0]*u-m[0]*f,a[1]-p[1]*u-m[1]*f,0],v=new J([p[0],p[1],p[2],0,m[0],m[1],m[2],0,g[0],g[1],g[2],0,y[0],y[1],y[2],1]),b=n.getCameraParams();return Array.from(new J().perspective({fovy:b.fov*Math.PI/180,aspect:this.width/this.height,near:b.near,far:b.far}).multiplyRight(new J().lookAt({eye:b.position,center:b.lookAt,up:b.up})).multiplyRight(v).toArray())}catch{return null}}mercatorWorld(e,n){const i=Math.max(-85.05112878,Math.min(85.05112878,n));return[(e/360+.5)*ih,(.5+Math.asinh(Math.tan(i*Math.PI/180))/qM)*ih]}}const rh=1;class YM{constructor(e){this.map=e,this.listeners=new Set,this.events=["mapmove","dragging","zoomchange","rotatechange","pitchchange"],this.onChange=()=>{const i=this.getCameraState();for(const r of this.listeners)r(i)};const n=this.map.customCoords;if(n){const i=this.map.getCenter();n.setCenter(n.lngLatsToCoords([[i.lng,i.lat]])[0])}for(const i of this.events)this.map.on(i,this.onChange)}createViewport(e,n,i){return new XM(this.map,this.getCameraState(),e,n,i)}getCameraState(){const e=this.map.getCenter();return{longitude:e.lng,latitude:e.lat,zoom:this.map.getZoom()-rh,bearing:this.map.getRotation(),pitch:this.map.getPitch()}}getCanvas(){return this.map.getContainer().querySelector("canvas.amap-layer")??void 0}setCameraState(e){const{longitude:n,latitude:i,zoom:r}={...this.getCameraState(),...e},s=e.longitude!==void 0||e.latitude!==void 0||e.zoom!==void 0;if(s&&!this.map.setZoomAndCenter||e.bearing!==void 0&&!this.map.setRotation||e.pitch!==void 0&&!this.map.setPitch)throw new Error("[l7] 当前底图不支持设置相机");s&&this.map.setZoomAndCenter?.(r+rh,[n,i],!0),e.bearing!==void 0&&this.map.setRotation?.(e.bearing,!0),e.pitch!==void 0&&this.map.setPitch?.(e.pitch,!0)}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){for(const e of this.events)this.map.off(e,this.onChange);this.listeners.clear()}}const sh=1.75;class ZM{constructor(e){this.map=e,this.listeners=new Set,this.events=["update","moveend","zoomend"],this.onChange=()=>{const n=this.getCameraState();for(const i of this.listeners)i(n)};for(const n of this.events)e.addEventListener(n,this.onChange)}getCameraState(){const{lng:e,lat:n}=this.map.getCenter();return{longitude:e,latitude:n,zoom:this.map.getZoom()-sh,bearing:(360-this.map.getHeading())%360,pitch:this.map.getTilt()}}createViewport(e,n,i){return new fn(this.getCameraState(),e,n,i,!0,35)}setCameraState(e){const n={noAnimation:!0};if(e.longitude!==void 0||e.latitude!==void 0){const{lng:i,lat:r}=this.map.getCenter(),s=this.map.getContainer().ownerDocument.defaultView;this.map.setCenter(new s.BMapGL.Point(e.longitude??i,e.latitude??r),n)}e.zoom!==void 0&&this.map.setZoom(e.zoom+sh,n),e.bearing!==void 0&&this.map.setHeading((360-e.bearing)%360,n),e.pitch!==void 0&&this.map.setTilt(e.pitch,n)}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){for(const e of this.events)this.map.removeEventListener(e,this.onChange);this.listeners.clear()}}const oh=1;class JM{constructor(e){this.map=e,this.listeners=new Set,this.events=["drag","pan","rotate","pitch","zoom"],this.onChange=()=>{const n=this.getCameraState();for(const i of this.listeners)i(n)};for(const n of this.events)e.on(n,this.onChange)}getCameraState(){const{lng:e,lat:n}=this.map.getCenter();return{longitude:e,latitude:n,zoom:this.map.getZoom()-oh,bearing:(360-this.map.getRotation())%360,pitch:this.map.getPitch()}}createViewport(e,n,i){return new fn(this.getCameraState(),e,n,i,!0,30)}setCameraState(e){if(e.longitude!==void 0||e.latitude!==void 0){const{lng:n,lat:i}=this.map.getCenter(),r=this.map.getContainer().ownerDocument.defaultView;this.map.setCenter(new r.TMap.LatLng(e.latitude??i,e.longitude??n))}e.zoom!==void 0&&this.map.setZoom(e.zoom+oh),e.bearing!==void 0&&this.map.setRotation((360-e.bearing)%360),e.pitch!==void 0&&this.map.setPitch(e.pitch)}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){for(const e of this.events)this.map.off(e,this.onChange);this.listeners.clear()}}const ah=1;class QM{constructor(e){this.map=e,this.listeners=new Set,this.onChange=()=>{const s=this.getCameraState();for(const o of this.listeners)o(s)},this.getCameraState();const n=e.getDiv().ownerDocument.defaultView,{OverlayView:i,Point:r}=n.google.maps;this.Point=r,this.overlay=new i,this.overlay.onAdd=()=>{},this.overlay.onRemove=()=>{},this.overlay.draw=this.onChange,this.overlay.setMap(e),this.subscriptions=["idle","heading_changed","tilt_changed"].map(s=>e.addListener(s,this.onChange))}getCameraState(){const e=this.map.getCenter(),n=this.map.getZoom();if(!e||n===void 0)throw new Error("[l7] Google Maps 实例需先设置 center 和 zoom");return{longitude:e.lng(),latitude:e.lat(),zoom:n-ah,bearing:this.map.getHeading()??0,pitch:this.map.getTilt()??0}}createViewport(e,n,i){const r=this.getCameraState(),s=this.overlay.getProjection();if(s&&r.bearing===0&&r.pitch===0){const o=e/i/2,a=n/i/2,c=64,l=s.fromContainerPixelToLatLng(new this.Point(o,a),!0),u=s.fromContainerPixelToLatLng(new this.Point(o+c,a),!0);if(l&&u){const f=u.lng()-l.lng();f>0&&(r.longitude=l.lng(),r.latitude=l.lat(),r.zoom=Math.log2(c*360/(512*f)))}}return new fn(r,e,n,i)}setCameraState(e){const{longitude:n,latitude:i,zoom:r,bearing:s,pitch:o}=e,a={};if(n!==void 0||i!==void 0){const c=this.getCameraState();a.center={lng:n??c.longitude,lat:i??c.latitude}}r!==void 0&&(a.zoom=r+ah),s!==void 0&&(a.heading=s),o!==void 0&&(a.tilt=o),this.map.moveCamera(a)}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){this.overlay.setMap(null);for(const e of this.subscriptions)e.remove();this.listeners.clear()}}class Hs{constructor(e,n,i=!0){this.state=e,this.mode=n,this.wrapLongitude=i,this.listeners=new Set,this.setCameraState(e)}getCameraState(){return{...this.state}}setProjection(e){if(this.mode==="simple")throw new Error("[l7] simple 视图使用平面 XY 坐标，无法切换地理投影");const n=e==="globe"?"globe":"none";n!==this.mode&&(this.mode=n,this.setCameraState({}))}setCameraState(e){const n={...this.state,...e};if(this.mode!=="simple"){const i=this.mode==="globe"?90:85.05112878;n.latitude=Math.max(-i,Math.min(i,n.latitude))}this.mode==="none"&&!this.wrapLongitude&&(n.longitude=Math.max(-180,Math.min(180,n.longitude))),n.pitch=Math.max(0,Math.min(85,n.pitch)),this.state=n;for(const i of this.listeners)i(this.getCameraState())}createViewport(e,n,i,r=this.state){switch(this.mode){case"simple":return new qy(r,e,n,i);case"globe":return new xi(r,e,n,i);case"none":return new fn(r,e,n,i,this.wrapLongitude)}}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}}const us={longitude:0,latitude:0,zoom:3,bearing:0,pitch:0};function eT(t){const e=t;return typeof e?.getCameraState=="function"&&typeof e?.onCameraChange=="function"}function ch(t){let e;return Pc(t)?e=new QM(t):pd(t)?e=new ZM(t):db(t)?e=new JM(t):hd(t)?e=new KM(t):e=new YM(t),{provider:e,instance:t,ownsProvider:!0}}async function tT(t,e){if(!e)return{provider:new Hs(us,"none"),instance:null,ownsProvider:!0,navigation:{}};if(eT(e))return{provider:e,instance:null,ownsProvider:!1};if(La(e))return ch(e);if(typeof e=="function"){const n=await e(t);if(!La(n))throw new Error("[l7] 底图工厂返回值不是受支持的底图实例");return ch(n)}if(e.type==="none"||e.type==="simple"||e.type==="globe")return{provider:new Hs({longitude:e.center?.[0]??us.longitude,latitude:e.center?.[1]??us.latitude,zoom:e.zoom??(e.type==="none"?us.zoom:0),bearing:e.bearing??0,pitch:e.pitch??0},e.type,e.type==="none"?e.wrapLongitude:void 0),backgroundColor:e.type==="none"?e.backgroundColor:void 0,instance:null,ownsProvider:!0,navigation:e};throw new Error("[l7] 不支持的 map 输入：需为底图工厂、底图实例、CameraProvider 或 none / simple / globe 配置")}class yl{constructor(e){this.host=document.createElement("div"),this.id=e.id,this.type=e.type,this.config={...e}}get options(){return this.config}update(e){const n=this.config;this.config={...n,...e,id:this.id,type:this.type},this.onUpdate(n)}destroy(){this.host.remove()}}const nT=`
.l7-ui { position: absolute; inset: 0; z-index: 1001; overflow: hidden; pointer-events: none; }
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
`;function iT(t){const e=document.createElement("div");e.className="l7-ui";const n=document.createElement("style");n.textContent=nT,e.append(n);for(const i of["pointerdown","mousedown","click","dblclick","contextmenu","touchstart","wheel"])e.addEventListener(i,r=>r.stopPropagation());return t.append(e),e}const Wp={"top-left":[0,0],top:[50,0],"top-right":[100,0],"left-top":[0,0],left:[0,50],"left-bottom":[0,100],"right-top":[100,0],right:[100,50],"right-bottom":[100,100],"bottom-left":[0,100],bottom:[50,100],"bottom-right":[100,100]};function rT(t,e,n,i=!1){const{width:r,height:s,dpr:o,projection:a}=t,c=Math.min(e/10,(i?s:r)/o/4);if(!(c>0)||!Number.isFinite(c))return null;const l=[r/2,s/2],u=[...l];u[i?1:0]+=c*o;const f=t.unproject(l),h=t.unproject(u);if(![...f,...h].every(Number.isFinite))return null;let d;if(a==="simple")d=Math.hypot(h[0]-f[0],h[1]-f[1]);else{const _=Math.PI/180,w=f[1]*_,I=h[1]*_,L=Math.sin((I-w)/2),R=Math.sin((h[0]-f[0])*_/2),P=L**2+Math.cos(w)*Math.cos(I)*R**2;d=2*63710088e-1*Math.asin(Math.sqrt(Math.min(1,Math.max(0,P))))}const p=d*e/c;if(!(p>0)||!Number.isFinite(p))return null;const m=n==="imperial"?p>=1609.344?1609.344:.3048:p>=1e3?1e3:1,g=n==="imperial"?m===1609.344?"mi":"ft":m===1e3?"km":"m",y=p/m,v=10**Math.floor(Math.log10(y)),b=y/v,x=(b>=5?5:b>=2?2:1)*v;return{length:e*x/y,label:`${Number(x.toPrecision(10))} ${g}`}}const sT=["zoom-in","zoom-out"];class oT extends yl{constructor(e,n,i,r){super(i),this.map=e,this.toolbar=document.createElement("div"),this.builtInButtons={"zoom-in":{id:"zoom-in",label:"放大地图",icon:"+",onClick:({map:s})=>s.setZoom(s.getZoom()+1)},"zoom-out":{id:"zoom-out",label:"缩小地图",icon:"−",onClick:({map:s})=>s.setZoom(s.getZoom()-1)},"reset-view":{id:"reset-view",label:"重置视角",icon:"",iconClass:"l7-control-reset-icon",onClick:({map:s})=>s.setCamera(r)}},this.host.className="l7-control-host",this.toolbar.className="l7-control-toolbar",this.toolbar.setAttribute("role","group"),this.toolbar.setAttribute("aria-label","地图控件"),this.setButtons(i.buttons),this.place(),this.host.append(this.toolbar),n.append(this.host)}refresh(){}destroy(){this.buttonEvents?.abort(),super.destroy()}onUpdate(e){this.config.buttons!==e.buttons&&this.setButtons(this.config.buttons),this.place()}place(){const{position:e="top-right",offsetX:n=0,offsetY:i=0,visible:r=!0}=this.config,[s,o]=Wp[e];this.host.dataset.direction=e.startsWith("left")||e.startsWith("right")?"vertical":"horizontal",this.host.style.left=`${s}%`,this.host.style.top=`${o}%`,this.host.style.transform=`translate(${-s}%, ${-o}%) translate(${n}px, ${i}px)`,this.host.hidden=!r||!this.toolbar.childElementCount}setButtons(e=sT){const n=e.every(s=>Array.isArray(s))?e:[e],i=new AbortController,r=n.filter(s=>s.length).map(s=>{const o=document.createElement("div");return o.className="l7-control-group",o.append(...s.map(a=>this.createButton(a,i.signal))),o});this.buttonEvents?.abort(),this.buttonEvents=i,this.toolbar.replaceChildren(...r)}createButton(e,n){const i=typeof e=="string"?this.builtInButtons[e]:void 0,r=i??e,{icon:s,label:o}=r,a=document.createElement("button");a.className="l7-control-button",a.type="button",a.title=o,a.setAttribute("aria-label",o),a.dataset.action=r.id;const c=document.createElement("span");return c.setAttribute("aria-hidden","true"),i?.iconClass&&(c.className=i.iconClass),c.append(s),a.append(c),i&&(a.disabled=!this.map.canSetCamera()),a.addEventListener("click",l=>{r.onClick({map:this.map,event:l})},{signal:n}),a}}class aT extends yl{constructor(e,n,i){super(i),this.map=e,this.content=document.createElement("div"),this.close=document.createElement("button"),this.events=new AbortController,this.host.className="l7-popup",this.content.className="l7-popup-content",this.close.className="l7-popup-close",this.close.type="button",this.close.setAttribute("aria-label","关闭弹窗"),this.close.textContent="×",this.close.addEventListener("click",()=>this.update({visible:!1}),{signal:this.events.signal}),this.host.append(this.content,this.close),n.append(this.host),this.setContent(),this.place()}onUpdate(e){this.config.content!==e.content&&this.setContent(),this.place()}refresh(){this.place()}place(){const{coordinates:e,visible:n=!0,closeButton:i=!0,offsetX:r=0,offsetY:s=0}=this.config,o=this.map.project(e);this.host.hidden=!n||!o,this.close.hidden=!i,o&&(this.host.style.left=`${o[0]+r}px`,this.host.style.top=`${o[1]+s}px`)}destroy(){this.events.abort(),super.destroy()}setContent(){this.content.replaceChildren(this.config.content)}}class cT extends yl{constructor(e,n,i){super(n),this.viewport=i,this.label=document.createElement("span"),this.host.className="l7-scale",this.label.className="l7-scale-label",this.host.append(this.label),e.append(this.host),this.refresh(i)}onUpdate(){this.refresh(this.viewport)}refresh(e){this.viewport=e;const{visible:n=!0,position:i="bottom-left",offsetX:r=0,offsetY:s=0,maxWidth:o=100,unit:a="metric"}=this.config,[c]=i.split("-"),l=c==="left"||c==="right",[u,f]=Wp[i];this.host.dataset.side=c,this.host.style.left=`${u}%`,this.host.style.top=`${f}%`,this.host.style.transform=`translate(${-u}%, ${-f}%) translate(${r}px, ${s}px)`;const h=rT(e,o,a,l);this.host.hidden=!n||!h,h&&(this.host.style.setProperty("--l7-scale-length",`${h.length}px`),this.label.textContent=h.label)}}function lT(t,e,n){const[i,r,s,o]=t,[a,c,l,u]=e.subarray(n*4,n*4+4),f=a+(i+s)/2*l-(r+o)/2*u,h=c+(i+s)/2*u+(r+o)/2*l,d=(s-i)/2*Math.abs(l)+(o-r)/2*Math.abs(u),p=(s-i)/2*Math.abs(u)+(o-r)/2*Math.abs(l);return[f-d,h-p,f+d,h+p]}function uT(t,e,n){return t.split(/\r\n?|\n/).flatMap(i=>{if(e===1/0)return[i];const r=[];let s="",o=0,a="";const c=()=>{r.push(s),s="",o=0},l=u=>[...u].reduce((f,h)=>f+n(h),0);for(const u of i.match(/\S+|\s+/g)??[]){if(/^\s/.test(u)){a=u;continue}const f=l(u);s&&o+l(a)+f>e&&c(),s&&(s+=a,o+=l(a)),a="";for(const h of u){const d=n(h);s&&o+d>e&&c(),s+=h,o+=d}}return r.push(s),r})}function fT(t,e,n,i){const r=[],s=Kp(i);for(const o of n){const a=e[o];if(!a)continue;const c=sc([t[o*2],t[o*2+1]],a,i);c&&s([c])&&(r[o]=a)}return r}function sc(t,e,n){const i=[t[0],t[1]];if((n.projectDepth?.(i)??0)>1)return;const[r,s]=n.project(i),o=r/n.dpr,a=s/n.dpr;if(Number.isFinite(o+a))return[o+e[0]-1,a+e[1]-1,o+e[2]+1,a+e[3]+1]}function Kp(t){const e=t.width/t.dpr,n=t.height/t.dpr,i=32,r=Math.ceil(e/i)+1,s=new Map;return o=>{const a=[];for(const c of o){const[l,u,f,h]=c;if(!(f<0||h<0||l>e||u>n))for(let d=Math.floor(Math.max(0,u)/i);d<=Math.floor(Math.min(n,h)/i);d++)for(let p=Math.floor(Math.max(0,l)/i);p<=Math.floor(Math.min(e,f)/i);p++){const m=d*r+p;if(s.get(m)?.some(([g,y,v,b])=>l<v&&f>g&&u<b&&h>y))return!1;a.push([m,c])}}for(const[c,l]of a){const u=s.get(c);u?u.push(l):s.set(c,[l])}return a.length>0}}function hT(t,e){const n=new Map,i=new Map;for(const r of t){if(!r.getCollisionSymbols)continue;i.set(r,new Map);const s=r.collisionGroup??r,o=n.get(s)??new Map;n.set(s,o);for(const{index:a,position:c,bounds:l,alternatives:u,priority:f,featureId:h}of r.getCollisionSymbols(e)){const d=sc(c,l,e);if(!d)continue;const p=r.collisionGroup!==void 0&&h!==void 0?JSON.stringify([h,...c]):JSON.stringify([r.id,a]),m=o.get(p)??{priority:f,symbols:[]};o.set(p,m),m.priority=Math.max(f,m.priority);const g=[d,...(u??[]).map(y=>sc(c,y,e))];m.symbols.push({layer:r,index:a,boxes:g})}}for(const r of n.values()){const s=Kp(e);for(const{symbols:o}of[...r.values()].sort((a,c)=>c.priority-a.priority)){const a=Math.max(...o.map(({boxes:c})=>c.length));for(let c=0;c<a;c++)if(s(o.map(({boxes:l})=>l[c]??l[0]))){for(const l of o)i.get(l.layer).set(l.index,c<l.boxes.length?c:0);break}}}for(const[r,s]of i)r.applyCollisionSymbols?.(s,e)}function oc(t,e,n,i,r){let s=null,o=1/0;for(let a=0;a<e.length;a++){const c=e[a];if(!c)continue;const l=[t[a*2],t[a*2+1]];if((i.projectDepth?.(l)??0)>1)continue;const[u,f]=i.project(l),h=a*4,d=(n[0]-u)/i.dpr-(r?.[h]??0),p=(n[1]-f)/i.dpr-(r?.[h+1]??0),m=r?.[h+2]??1,g=r?.[h+3]??0,y=m*d+g*p,v=-g*d+m*p,b=d*d+p*p;y>=c[0]&&v>=c[1]&&y<=c[2]&&v<=c[3]&&b<o&&(s=a,o=b)}return s}class vl{constructor(e){this.render=e,this.frameId=0,this.destroyed=!1,this.invalidate=()=>{this.destroyed||this.frameId||(this.frameId=requestAnimationFrame(this.flush))},this.flush=()=>{this.frameId=0,this.destroyed||this.render()}}renderNow(){this.destroyed||(this.frameId&&cancelAnimationFrame(this.frameId),this.frameId=0,this.render())}destroy(){this.destroyed||(this.destroyed=!0,this.frameId&&cancelAnimationFrame(this.frameId),this.frameId=0)}}function dT(t){const e=typeof t=="string"?document.getElementById(t)??document.querySelector(t):t;if(!(e instanceof HTMLElement))throw new Error("[l7] container 必填：除实例直传外，工厂/裸跑/Provider 形态都需提供容器");return e}function ac(t,e,n){const i=e.getBoundingClientRect();return[(t.clientX-i.left)*(n.width/i.width),(t.clientY-i.top)*(n.height/i.height)]}function cc(t,e){const n=t instanceof Element&&t.closest(".l7-ui, [data-l7-no-gesture], button, input, select, textarea, a[href], [contenteditable]");return!!(n&&n!==e&&e.contains(n))}const lh=new TextDecoder("utf-8"),qp=lh.decode.bind(lh),pT=new TextEncoder,Ii=t=>pT.encode(t),Pn=t=>typeof t=="function",Xp=t=>t!=null&&Object(t)===t,mT=t=>Xp(t)&&"done"in t&&"value"in t,gT=t=>Xp(t)&&Pn(t.clear)&&Pn(t.bytes)&&Pn(t.position)&&Pn(t.setPosition)&&Pn(t.capacity)&&Pn(t.getBufferIdentifier)&&Pn(t.createLong),bT=typeof SharedArrayBuffer<"u"?SharedArrayBuffer:ArrayBuffer;function yT(t,e,n=0,i=e.byteLength){const r=t.byteLength,s=new Uint8Array(t.buffer,t.byteOffset,r),o=new Uint8Array(e.buffer,e.byteOffset,Math.min(i,r));return s.set(o,n),t}function We(t,e){let n=mT(e)?e.value:e;return n instanceof t?t===Uint8Array?new t(n.buffer,n.byteOffset,n.byteLength):n:n?(typeof n=="string"&&(n=Ii(n)),n instanceof ArrayBuffer?new t(n):n instanceof bT?new t(n):gT(n)?We(t,n.bytes()):ArrayBuffer.isView(n)?n.byteLength<=0?new t(0):new t(n.buffer,n.byteOffset,n.byteLength/t.BYTES_PER_ELEMENT):t.from(n)):new t(0)}const Ki=t=>We(Int32Array,t),aa=t=>We(BigInt64Array,t),Te=t=>We(Uint8Array,t);function vT(t,e){let n=0;const i=t.length;if(i!==e.length)return!1;if(i>0)do if(t[n]!==e[n])return!1;while(++n<i);return!0}var lc;(function(t){t[t.V1=0]="V1",t[t.V2=1]="V2",t[t.V3=2]="V3",t[t.V4=3]="V4",t[t.V5=4]="V5"})(lc||(lc={}));var Jt;(function(t){t[t.Sparse=0]="Sparse",t[t.Dense=1]="Dense"})(Jt||(Jt={}));var ut;(function(t){t[t.HALF=0]="HALF",t[t.SINGLE=1]="SINGLE",t[t.DOUBLE=2]="DOUBLE"})(ut||(ut={}));var Cn;(function(t){t[t.DAY=0]="DAY",t[t.MILLISECOND=1]="MILLISECOND"})(Cn||(Cn={}));var le;(function(t){t[t.SECOND=0]="SECOND",t[t.MILLISECOND=1]="MILLISECOND",t[t.MICROSECOND=2]="MICROSECOND",t[t.NANOSECOND=3]="NANOSECOND"})(le||(le={}));var Bt;(function(t){t[t.YEAR_MONTH=0]="YEAR_MONTH",t[t.DAY_TIME=1]="DAY_TIME",t[t.MONTH_DAY_NANO=2]="MONTH_DAY_NANO"})(Bt||(Bt={}));var S;(function(t){t[t.NONE=0]="NONE",t[t.Null=1]="Null",t[t.Int=2]="Int",t[t.Float=3]="Float",t[t.Binary=4]="Binary",t[t.Utf8=5]="Utf8",t[t.Bool=6]="Bool",t[t.Decimal=7]="Decimal",t[t.Date=8]="Date",t[t.Time=9]="Time",t[t.Timestamp=10]="Timestamp",t[t.Interval=11]="Interval",t[t.List=12]="List",t[t.Struct=13]="Struct",t[t.Union=14]="Union",t[t.FixedSizeBinary=15]="FixedSizeBinary",t[t.FixedSizeList=16]="FixedSizeList",t[t.Map=17]="Map",t[t.Duration=18]="Duration",t[t.LargeBinary=19]="LargeBinary",t[t.LargeUtf8=20]="LargeUtf8",t[t.LargeList=21]="LargeList",t[t.BinaryView=23]="BinaryView",t[t.Utf8View=24]="Utf8View",t[t.Dictionary=-1]="Dictionary",t[t.Int8=-2]="Int8",t[t.Int16=-3]="Int16",t[t.Int32=-4]="Int32",t[t.Int64=-5]="Int64",t[t.Uint8=-6]="Uint8",t[t.Uint16=-7]="Uint16",t[t.Uint32=-8]="Uint32",t[t.Uint64=-9]="Uint64",t[t.Float16=-10]="Float16",t[t.Float32=-11]="Float32",t[t.Float64=-12]="Float64",t[t.DateDay=-13]="DateDay",t[t.DateMillisecond=-14]="DateMillisecond",t[t.TimestampSecond=-15]="TimestampSecond",t[t.TimestampMillisecond=-16]="TimestampMillisecond",t[t.TimestampMicrosecond=-17]="TimestampMicrosecond",t[t.TimestampNanosecond=-18]="TimestampNanosecond",t[t.TimeSecond=-19]="TimeSecond",t[t.TimeMillisecond=-20]="TimeMillisecond",t[t.TimeMicrosecond=-21]="TimeMicrosecond",t[t.TimeNanosecond=-22]="TimeNanosecond",t[t.DenseUnion=-23]="DenseUnion",t[t.SparseUnion=-24]="SparseUnion",t[t.IntervalDayTime=-25]="IntervalDayTime",t[t.IntervalYearMonth=-26]="IntervalYearMonth",t[t.DurationSecond=-27]="DurationSecond",t[t.DurationMillisecond=-28]="DurationMillisecond",t[t.DurationMicrosecond=-29]="DurationMicrosecond",t[t.DurationNanosecond=-30]="DurationNanosecond",t[t.IntervalMonthDayNano=-31]="IntervalMonthDayNano"})(S||(S={}));var Dt;(function(t){t[t.OFFSET=0]="OFFSET",t[t.DATA=1]="DATA",t[t.VALIDITY=2]="VALIDITY",t[t.TYPE=3]="TYPE"})(Dt||(Dt={}));const _T=void 0;function zn(t){if(t===null)return"null";if(t===_T)return"undefined";switch(typeof t){case"number":return`${t}`;case"bigint":return`${t}`;case"string":return`"${t}"`}return typeof t[Symbol.toPrimitive]=="function"?t[Symbol.toPrimitive]("string"):ArrayBuffer.isView(t)?t instanceof BigInt64Array||t instanceof BigUint64Array?`[${[...t].map(e=>zn(e))}]`:`[${t}]`:ArrayBuffer.isView(t)?`[${t}]`:JSON.stringify(t,(e,n)=>typeof n=="bigint"?`${n}`:n)}function et(t){if(typeof t=="bigint"&&(t<Number.MIN_SAFE_INTEGER||t>Number.MAX_SAFE_INTEGER))throw new TypeError(`${t} is not safe to convert to a number.`);return Number(t)}function Yp(t,e){return et(t/e)+et(t%e)/et(e)}const xT=Symbol.for("isArrowBigNum");function $t(t,...e){return e.length===0?Object.setPrototypeOf(We(this.TypedArray,t),this.constructor.prototype):Object.setPrototypeOf(new this.TypedArray(t,...e),this.constructor.prototype)}$t.prototype[xT]=!0;$t.prototype.toJSON=function(){return`"${yr(this)}"`};$t.prototype.valueOf=function(t){return Zp(this,t)};$t.prototype.toString=function(){return yr(this)};$t.prototype[Symbol.toPrimitive]=function(t="default"){switch(t){case"number":return Zp(this);case"string":return yr(this);case"default":return MT(this)}return yr(this)};function fi(...t){return $t.apply(this,t)}function hi(...t){return $t.apply(this,t)}function br(...t){return $t.apply(this,t)}Object.setPrototypeOf(fi.prototype,Object.create(Int32Array.prototype));Object.setPrototypeOf(hi.prototype,Object.create(Uint32Array.prototype));Object.setPrototypeOf(br.prototype,Object.create(Uint32Array.prototype));Object.assign(fi.prototype,$t.prototype,{constructor:fi,signed:!0,TypedArray:Int32Array,BigIntArray:BigInt64Array});Object.assign(hi.prototype,$t.prototype,{constructor:hi,signed:!1,TypedArray:Uint32Array,BigIntArray:BigUint64Array});Object.assign(br.prototype,$t.prototype,{constructor:br,signed:!0,TypedArray:Uint32Array,BigIntArray:BigUint64Array});const ST=BigInt(4294967296)*BigInt(4294967296),wT=ST-BigInt(1);function Zp(t,e){const{buffer:n,byteOffset:i,byteLength:r,signed:s}=t,o=new BigUint64Array(n,i,r/8),a=s&&o.at(-1)&BigInt(1)<<BigInt(63);let c=BigInt(0),l=0;if(a){for(const u of o)c|=(u^wT)*(BigInt(1)<<BigInt(64*l++));c*=BigInt(-1),c-=BigInt(1)}else for(const u of o)c|=u*(BigInt(1)<<BigInt(64*l++));if(typeof e=="number"&&e>0){const u=BigInt("1".padEnd(e+1,"0")),f=c/u,h=a?-(c%u):c%u,d=et(f),p=`${h}`.padStart(e,"0");return+`${a&&d===0?"-":""}${d}.${p}`}return et(c)}function yr(t){if(t.byteLength===8)return`${new t.BigIntArray(t.buffer,t.byteOffset,1)[0]}`;if(!t.signed)return ca(t);let e=new Uint16Array(t.buffer,t.byteOffset,t.byteLength/2);if(new Int16Array([e.at(-1)])[0]>=0)return ca(t);e=e.slice();let i=1;for(let s=0;s<e.length;s++){const o=e[s],a=~o+i;e[s]=a,i&=o===0?1:0}return`-${ca(e)}`}function MT(t){return t.byteLength===8?new t.BigIntArray(t.buffer,t.byteOffset,1)[0]:yr(t)}function ca(t){let e="";const n=new Uint32Array(2);let i=new Uint16Array(t.buffer,t.byteOffset,t.byteLength/2);const r=new Uint32Array((i=new Uint16Array(i).reverse()).buffer);let s=-1;const o=i.length-1;do{for(n[0]=i[s=0];s<o;)i[s++]=n[1]=n[0]/10,n[0]=(n[0]-n[1]*10<<16)+i[s];i[s]=n[1]=n[0]/10,n[0]=n[0]-n[1]*10,e=`${n[0]}${e}`}while(r[0]||r[1]||r[2]||r[3]);return e??"0"}class _l{static new(e,n){switch(n){case!0:return new fi(e);case!1:return new hi(e)}switch(e.constructor){case Int8Array:case Int16Array:case Int32Array:case BigInt64Array:return new fi(e)}return e.byteLength===16?new br(e):new hi(e)}static signed(e){return new fi(e)}static unsigned(e){return new hi(e)}static decimal(e){return new br(e)}constructor(e,n){return _l.new(e,n)}}var Jp,Qp,em,tm,nm,im,rm,sm,om,am,cm,lm,um,fm,hm,dm,pm,mm,gm,bm,ym,vm,_m,xm,Sm;const wm=Symbol.for("apache-arrow/DataType");class ie{static isDataType(e){return e?.[wm]===!0}static isNull(e){return e?.typeId===S.Null}static isInt(e){return e?.typeId===S.Int}static isFloat(e){return e?.typeId===S.Float}static isBinary(e){return e?.typeId===S.Binary}static isBinaryView(e){return e?.typeId===S.BinaryView}static isLargeBinary(e){return e?.typeId===S.LargeBinary}static isUtf8(e){return e?.typeId===S.Utf8}static isUtf8View(e){return e?.typeId===S.Utf8View}static isLargeUtf8(e){return e?.typeId===S.LargeUtf8}static isBool(e){return e?.typeId===S.Bool}static isDecimal(e){return e?.typeId===S.Decimal}static isDate(e){return e?.typeId===S.Date}static isTime(e){return e?.typeId===S.Time}static isTimestamp(e){return e?.typeId===S.Timestamp}static isInterval(e){return e?.typeId===S.Interval}static isDuration(e){return e?.typeId===S.Duration}static isList(e){return e?.typeId===S.List}static isLargeList(e){return e?.typeId===S.LargeList}static isStruct(e){return e?.typeId===S.Struct}static isUnion(e){return e?.typeId===S.Union}static isFixedSizeBinary(e){return e?.typeId===S.FixedSizeBinary}static isFixedSizeList(e){return e?.typeId===S.FixedSizeList}static isMap(e){return e?.typeId===S.Map}static isDictionary(e){return e?.typeId===S.Dictionary}static isDenseUnion(e){return ie.isUnion(e)&&e.mode===Jt.Dense}static isSparseUnion(e){return ie.isUnion(e)&&e.mode===Jt.Sparse}constructor(e){this.typeId=e}}Jp=Symbol.toStringTag;ie[Jp]=(t=>(t.children=null,t.ArrayType=Array,t.OffsetArrayType=Int32Array,t[wm]=!0,t[Symbol.toStringTag]="DataType"))(ie.prototype);class vr extends ie{constructor(){super(S.Null)}toString(){return"Null"}}Qp=Symbol.toStringTag;vr[Qp]=(t=>t[Symbol.toStringTag]="Null")(vr.prototype);class Qt extends ie{constructor(e,n){super(S.Int),this.isSigned=e,this.bitWidth=n}get ArrayType(){switch(this.bitWidth){case 8:return this.isSigned?Int8Array:Uint8Array;case 16:return this.isSigned?Int16Array:Uint16Array;case 32:return this.isSigned?Int32Array:Uint32Array;case 64:return this.isSigned?BigInt64Array:BigUint64Array}throw new Error(`Unrecognized ${this[Symbol.toStringTag]} type`)}toString(){return`${this.isSigned?"I":"Ui"}nt${this.bitWidth}`}}em=Symbol.toStringTag;Qt[em]=(t=>(t.isSigned=null,t.bitWidth=null,t[Symbol.toStringTag]="Int"))(Qt.prototype);class Mm extends Qt{constructor(){super(!0,8)}get ArrayType(){return Int8Array}}class Tm extends Qt{constructor(){super(!0,16)}get ArrayType(){return Int16Array}}class xl extends Qt{constructor(){super(!0,32)}get ArrayType(){return Int32Array}}class Sl extends Qt{constructor(){super(!0,64)}get ArrayType(){return BigInt64Array}}class Am extends Qt{constructor(){super(!1,8)}get ArrayType(){return Uint8Array}}class Cm extends Qt{constructor(){super(!1,16)}get ArrayType(){return Uint16Array}}class Im extends Qt{constructor(){super(!1,32)}get ArrayType(){return Uint32Array}}class Em extends Qt{constructor(){super(!1,64)}get ArrayType(){return BigUint64Array}}Object.defineProperty(Mm.prototype,"ArrayType",{value:Int8Array});Object.defineProperty(Tm.prototype,"ArrayType",{value:Int16Array});Object.defineProperty(xl.prototype,"ArrayType",{value:Int32Array});Object.defineProperty(Sl.prototype,"ArrayType",{value:BigInt64Array});Object.defineProperty(Am.prototype,"ArrayType",{value:Uint8Array});Object.defineProperty(Cm.prototype,"ArrayType",{value:Uint16Array});Object.defineProperty(Im.prototype,"ArrayType",{value:Uint32Array});Object.defineProperty(Em.prototype,"ArrayType",{value:BigUint64Array});class js extends ie{constructor(e){super(S.Float),this.precision=e}get ArrayType(){switch(this.precision){case ut.HALF:return Uint16Array;case ut.SINGLE:return Float32Array;case ut.DOUBLE:return Float64Array}throw new Error(`Unrecognized ${this[Symbol.toStringTag]} type`)}toString(){return`Float${this.precision<<5||16}`}}tm=Symbol.toStringTag;js[tm]=(t=>(t.precision=null,t[Symbol.toStringTag]="Float"))(js.prototype);class Lm extends js{constructor(){super(ut.SINGLE)}}class mo extends js{constructor(){super(ut.DOUBLE)}}Object.defineProperty(Lm.prototype,"ArrayType",{value:Float32Array});Object.defineProperty(mo.prototype,"ArrayType",{value:Float64Array});class uh extends ie{constructor(){super(S.Binary)}toString(){return"Binary"}}nm=Symbol.toStringTag;uh[nm]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="Binary"))(uh.prototype);class _e extends ie{constructor(){super(S.BinaryView)}toString(){return"BinaryView"}}im=Symbol.toStringTag;_e.ELEMENT_WIDTH=16;_e.INLINE_CAPACITY=12;_e.LENGTH_OFFSET=0;_e.INLINE_OFFSET=4;_e.BUFFER_INDEX_OFFSET=8;_e.BUFFER_OFFSET_OFFSET=12;_e[im]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="BinaryView"))(_e.prototype);class fh extends ie{constructor(){super(S.LargeBinary)}toString(){return"LargeBinary"}}rm=Symbol.toStringTag;fh[rm]=(t=>(t.ArrayType=Uint8Array,t.OffsetArrayType=BigInt64Array,t[Symbol.toStringTag]="LargeBinary"))(fh.prototype);class uc extends ie{constructor(){super(S.Utf8)}toString(){return"Utf8"}}sm=Symbol.toStringTag;uc[sm]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="Utf8"))(uc.prototype);class _r extends ie{constructor(){super(S.Utf8View)}toString(){return"Utf8View"}}om=Symbol.toStringTag;_r.ELEMENT_WIDTH=_e.ELEMENT_WIDTH;_r.INLINE_CAPACITY=_e.INLINE_CAPACITY;_r[om]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="Utf8View"))(_r.prototype);class hh extends ie{constructor(){super(S.LargeUtf8)}toString(){return"LargeUtf8"}}am=Symbol.toStringTag;hh[am]=(t=>(t.ArrayType=Uint8Array,t.OffsetArrayType=BigInt64Array,t[Symbol.toStringTag]="LargeUtf8"))(hh.prototype);class fc extends ie{constructor(){super(S.Bool)}toString(){return"Bool"}}cm=Symbol.toStringTag;fc[cm]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="Bool"))(fc.prototype);class dh extends ie{constructor(e,n,i=128){super(S.Decimal),this.scale=e,this.precision=n,this.bitWidth=i}toString(){return`Decimal[${this.precision}e${this.scale>0?"+":""}${this.scale}]`}}lm=Symbol.toStringTag;dh[lm]=(t=>(t.scale=null,t.precision=null,t.ArrayType=Uint32Array,t[Symbol.toStringTag]="Decimal"))(dh.prototype);class ph extends ie{constructor(e){super(S.Date),this.unit=e}toString(){return`Date${(this.unit+1)*32}<${Cn[this.unit]}>`}get ArrayType(){return this.unit===Cn.DAY?Int32Array:BigInt64Array}}um=Symbol.toStringTag;ph[um]=(t=>(t.unit=null,t[Symbol.toStringTag]="Date"))(ph.prototype);class mh extends ie{constructor(e,n){super(S.Time),this.unit=e,this.bitWidth=n}toString(){return`Time${this.bitWidth}<${le[this.unit]}>`}get ArrayType(){switch(this.bitWidth){case 32:return Int32Array;case 64:return BigInt64Array}throw new Error(`Unrecognized ${this[Symbol.toStringTag]} type`)}}fm=Symbol.toStringTag;mh[fm]=(t=>(t.unit=null,t.bitWidth=null,t[Symbol.toStringTag]="Time"))(mh.prototype);class hc extends ie{constructor(e,n){super(S.Timestamp),this.unit=e,this.timezone=n}toString(){return`Timestamp<${le[this.unit]}${this.timezone?`, ${this.timezone}`:""}>`}}hm=Symbol.toStringTag;hc[hm]=(t=>(t.unit=null,t.timezone=null,t.ArrayType=BigInt64Array,t[Symbol.toStringTag]="Timestamp"))(hc.prototype);class TT extends hc{constructor(e){super(le.MILLISECOND,e)}}class gh extends ie{constructor(e){super(S.Interval),this.unit=e}toString(){return`Interval<${Bt[this.unit]}>`}}dm=Symbol.toStringTag;gh[dm]=(t=>(t.unit=null,t.ArrayType=Int32Array,t[Symbol.toStringTag]="Interval"))(gh.prototype);class bh extends ie{constructor(e){super(S.Duration),this.unit=e}toString(){return`Duration<${le[this.unit]}>`}}pm=Symbol.toStringTag;bh[pm]=(t=>(t.unit=null,t.ArrayType=BigInt64Array,t[Symbol.toStringTag]="Duration"))(bh.prototype);class cn extends ie{constructor(e){super(S.List),this.children=[e]}toString(){return`List<${this.valueType}>`}get valueType(){return this.children[0].type}get valueField(){return this.children[0]}get ArrayType(){return this.valueType.ArrayType}}mm=Symbol.toStringTag;cn[mm]=(t=>(t.children=null,t[Symbol.toStringTag]="List"))(cn.prototype);class dc extends ie{constructor(e){super(S.LargeList),this.children=[e]}toString(){return`LargeList<${this.valueType}>`}get valueType(){return this.children[0].type}get valueField(){return this.children[0]}get ArrayType(){return this.valueType.ArrayType}}gm=Symbol.toStringTag;dc[gm]=(t=>(t.children=null,t.OffsetArrayType=BigInt64Array,t[Symbol.toStringTag]="LargeList"))(dc.prototype);class Tt extends ie{constructor(e){super(S.Struct),this.children=e}toString(){return`Struct<{${this.children.map(e=>`${e.name}:${e.type}`).join(", ")}}>`}}bm=Symbol.toStringTag;Tt[bm]=(t=>(t.children=null,t[Symbol.toStringTag]="Struct"))(Tt.prototype);class pc extends ie{constructor(e,n,i){super(S.Union),this.mode=e,this.children=i,this.typeIds=n=Int32Array.from(n),this.typeIdToChildIndex=n.reduce((r,s,o)=>(r[s]=o)&&r||r,Object.create(null))}toString(){return`${this[Symbol.toStringTag]}<${this.children.map(e=>`${e.type}`).join(" | ")}>`}}ym=Symbol.toStringTag;pc[ym]=(t=>(t.mode=null,t.typeIds=null,t.children=null,t.typeIdToChildIndex=null,t.ArrayType=Int8Array,t[Symbol.toStringTag]="Union"))(pc.prototype);class yh extends ie{constructor(e){super(S.FixedSizeBinary),this.byteWidth=e}toString(){return`FixedSizeBinary[${this.byteWidth}]`}}vm=Symbol.toStringTag;yh[vm]=(t=>(t.byteWidth=null,t.ArrayType=Uint8Array,t[Symbol.toStringTag]="FixedSizeBinary"))(yh.prototype);class In extends ie{constructor(e,n){super(S.FixedSizeList),this.listSize=e,this.children=[n]}get valueType(){return this.children[0].type}get valueField(){return this.children[0]}get ArrayType(){return this.valueType.ArrayType}toString(){return`FixedSizeList[${this.listSize}]<${this.valueType}>`}}_m=Symbol.toStringTag;In[_m]=(t=>(t.children=null,t.listSize=null,t[Symbol.toStringTag]="FixedSizeList"))(In.prototype);class mc extends ie{constructor(e,n=!1){var i,r,s;if(super(S.Map),this.children=[e],this.keysSorted=n,e&&(e.name="entries",!((i=e?.type)===null||i===void 0)&&i.children)){const o=(r=e?.type)===null||r===void 0?void 0:r.children[0];o&&(o.name="key");const a=(s=e?.type)===null||s===void 0?void 0:s.children[1];a&&(a.name="value")}}get keyType(){return this.children[0].type.children[0].type}get valueType(){return this.children[0].type.children[1].type}get childType(){return this.children[0].type}toString(){return`Map<{${this.children[0].type.children.map(e=>`${e.name}:${e.type}`).join(", ")}}>`}}xm=Symbol.toStringTag;mc[xm]=(t=>(t.children=null,t.keysSorted=null,t[Symbol.toStringTag]="Map_"))(mc.prototype);const AT=(t=>()=>++t)(-1);class Ws extends ie{constructor(e,n,i,r){super(S.Dictionary),this.indices=n,this.dictionary=e,this.isOrdered=r||!1,this.id=i==null?AT():et(i)}get children(){return this.dictionary.children}get valueType(){return this.dictionary}get ArrayType(){return this.dictionary.ArrayType}toString(){return`Dictionary<${this.indices}, ${this.dictionary}>`}}Sm=Symbol.toStringTag;Ws[Sm]=(t=>(t.id=null,t.indices=null,t.isOrdered=null,t.dictionary=null,t[Symbol.toStringTag]="Dictionary"))(Ws.prototype);function Kt(t){const e=t;switch(t.typeId){case S.Decimal:return t.bitWidth/32;case S.Interval:return e.unit===Bt.MONTH_DAY_NANO?4:1+e.unit;case S.BinaryView:case S.Utf8View:return 16;case S.FixedSizeList:return e.listSize;case S.FixedSizeBinary:return e.byteWidth;default:return 1}}class he{visitMany(e,...n){return e.map((i,r)=>this.visit(i,...n.map(s=>s[r])))}visit(...e){return this.getVisitFn(e[0],!1).apply(this,e)}getVisitFn(e,n=!0){return CT(this,e,n)}getVisitFnByTypeId(e,n=!0){return ni(this,e,n)}visitNull(e,...n){return null}visitBool(e,...n){return null}visitInt(e,...n){return null}visitFloat(e,...n){return null}visitUtf8(e,...n){return null}visitLargeUtf8(e,...n){return null}visitUtf8View(e,...n){return null}visitBinary(e,...n){return null}visitLargeBinary(e,...n){return null}visitBinaryView(e,...n){return null}visitFixedSizeBinary(e,...n){return null}visitDate(e,...n){return null}visitTimestamp(e,...n){return null}visitTime(e,...n){return null}visitDecimal(e,...n){return null}visitList(e,...n){return null}visitLargeList(e,...n){return null}visitStruct(e,...n){return null}visitUnion(e,...n){return null}visitDictionary(e,...n){return null}visitInterval(e,...n){return null}visitDuration(e,...n){return null}visitFixedSizeList(e,...n){return null}visitMap(e,...n){return null}}function CT(t,e,n=!0){return typeof e=="number"?ni(t,e,n):typeof e=="string"&&e in S?ni(t,S[e],n):e&&e instanceof ie?ni(t,vh(e),n):e?.type&&e.type instanceof ie?ni(t,vh(e.type),n):ni(t,S.NONE,n)}function ni(t,e,n=!0){let i=null;switch(e){case S.Null:i=t.visitNull;break;case S.Bool:i=t.visitBool;break;case S.Int:i=t.visitInt;break;case S.Int8:i=t.visitInt8||t.visitInt;break;case S.Int16:i=t.visitInt16||t.visitInt;break;case S.Int32:i=t.visitInt32||t.visitInt;break;case S.Int64:i=t.visitInt64||t.visitInt;break;case S.Uint8:i=t.visitUint8||t.visitInt;break;case S.Uint16:i=t.visitUint16||t.visitInt;break;case S.Uint32:i=t.visitUint32||t.visitInt;break;case S.Uint64:i=t.visitUint64||t.visitInt;break;case S.Float:i=t.visitFloat;break;case S.Float16:i=t.visitFloat16||t.visitFloat;break;case S.Float32:i=t.visitFloat32||t.visitFloat;break;case S.Float64:i=t.visitFloat64||t.visitFloat;break;case S.Utf8:i=t.visitUtf8;break;case S.LargeUtf8:i=t.visitLargeUtf8;break;case S.Utf8View:i=t.visitUtf8View||t.visitUtf8;break;case S.Binary:i=t.visitBinary;break;case S.LargeBinary:i=t.visitLargeBinary;break;case S.BinaryView:i=t.visitBinaryView||t.visitBinary;break;case S.FixedSizeBinary:i=t.visitFixedSizeBinary;break;case S.Date:i=t.visitDate;break;case S.DateDay:i=t.visitDateDay||t.visitDate;break;case S.DateMillisecond:i=t.visitDateMillisecond||t.visitDate;break;case S.Timestamp:i=t.visitTimestamp;break;case S.TimestampSecond:i=t.visitTimestampSecond||t.visitTimestamp;break;case S.TimestampMillisecond:i=t.visitTimestampMillisecond||t.visitTimestamp;break;case S.TimestampMicrosecond:i=t.visitTimestampMicrosecond||t.visitTimestamp;break;case S.TimestampNanosecond:i=t.visitTimestampNanosecond||t.visitTimestamp;break;case S.Time:i=t.visitTime;break;case S.TimeSecond:i=t.visitTimeSecond||t.visitTime;break;case S.TimeMillisecond:i=t.visitTimeMillisecond||t.visitTime;break;case S.TimeMicrosecond:i=t.visitTimeMicrosecond||t.visitTime;break;case S.TimeNanosecond:i=t.visitTimeNanosecond||t.visitTime;break;case S.Decimal:i=t.visitDecimal;break;case S.List:i=t.visitList;break;case S.LargeList:i=t.visitLargeList;break;case S.Struct:i=t.visitStruct;break;case S.Union:i=t.visitUnion;break;case S.DenseUnion:i=t.visitDenseUnion||t.visitUnion;break;case S.SparseUnion:i=t.visitSparseUnion||t.visitUnion;break;case S.Dictionary:i=t.visitDictionary;break;case S.Interval:i=t.visitInterval;break;case S.IntervalDayTime:i=t.visitIntervalDayTime||t.visitInterval;break;case S.IntervalYearMonth:i=t.visitIntervalYearMonth||t.visitInterval;break;case S.IntervalMonthDayNano:i=t.visitIntervalMonthDayNano||t.visitInterval;break;case S.Duration:i=t.visitDuration;break;case S.DurationSecond:i=t.visitDurationSecond||t.visitDuration;break;case S.DurationMillisecond:i=t.visitDurationMillisecond||t.visitDuration;break;case S.DurationMicrosecond:i=t.visitDurationMicrosecond||t.visitDuration;break;case S.DurationNanosecond:i=t.visitDurationNanosecond||t.visitDuration;break;case S.FixedSizeList:i=t.visitFixedSizeList;break;case S.Map:i=t.visitMap;break}if(typeof i=="function")return i;if(!n)return()=>null;throw new Error(`Unrecognized type '${S[e]}'`)}function vh(t){switch(t.typeId){case S.Null:return S.Null;case S.Int:{const{bitWidth:e,isSigned:n}=t;switch(e){case 8:return n?S.Int8:S.Uint8;case 16:return n?S.Int16:S.Uint16;case 32:return n?S.Int32:S.Uint32;case 64:return n?S.Int64:S.Uint64}return S.Int}case S.Float:switch(t.precision){case ut.HALF:return S.Float16;case ut.SINGLE:return S.Float32;case ut.DOUBLE:return S.Float64}return S.Float;case S.Binary:return S.Binary;case S.LargeBinary:return S.LargeBinary;case S.BinaryView:return S.BinaryView;case S.Utf8:return S.Utf8;case S.LargeUtf8:return S.LargeUtf8;case S.Utf8View:return S.Utf8View;case S.Bool:return S.Bool;case S.Decimal:return S.Decimal;case S.Time:switch(t.unit){case le.SECOND:return S.TimeSecond;case le.MILLISECOND:return S.TimeMillisecond;case le.MICROSECOND:return S.TimeMicrosecond;case le.NANOSECOND:return S.TimeNanosecond}return S.Time;case S.Timestamp:switch(t.unit){case le.SECOND:return S.TimestampSecond;case le.MILLISECOND:return S.TimestampMillisecond;case le.MICROSECOND:return S.TimestampMicrosecond;case le.NANOSECOND:return S.TimestampNanosecond}return S.Timestamp;case S.Date:switch(t.unit){case Cn.DAY:return S.DateDay;case Cn.MILLISECOND:return S.DateMillisecond}return S.Date;case S.Interval:switch(t.unit){case Bt.DAY_TIME:return S.IntervalDayTime;case Bt.YEAR_MONTH:return S.IntervalYearMonth;case Bt.MONTH_DAY_NANO:return S.IntervalMonthDayNano}return S.Interval;case S.Duration:switch(t.unit){case le.SECOND:return S.DurationSecond;case le.MILLISECOND:return S.DurationMillisecond;case le.MICROSECOND:return S.DurationMicrosecond;case le.NANOSECOND:return S.DurationNanosecond}return S.Duration;case S.Map:return S.Map;case S.List:return S.List;case S.LargeList:return S.LargeList;case S.Struct:return S.Struct;case S.Union:switch(t.mode){case Jt.Dense:return S.DenseUnion;case Jt.Sparse:return S.SparseUnion}return S.Union;case S.FixedSizeBinary:return S.FixedSizeBinary;case S.FixedSizeList:return S.FixedSizeList;case S.Dictionary:return S.Dictionary}throw new Error(`Unrecognized type '${S[t.typeId]}'`)}he.prototype.visitInt8=null;he.prototype.visitInt16=null;he.prototype.visitInt32=null;he.prototype.visitInt64=null;he.prototype.visitUint8=null;he.prototype.visitUint16=null;he.prototype.visitUint32=null;he.prototype.visitUint64=null;he.prototype.visitFloat16=null;he.prototype.visitFloat32=null;he.prototype.visitFloat64=null;he.prototype.visitDateDay=null;he.prototype.visitDateMillisecond=null;he.prototype.visitTimestampSecond=null;he.prototype.visitTimestampMillisecond=null;he.prototype.visitTimestampMicrosecond=null;he.prototype.visitTimestampNanosecond=null;he.prototype.visitTimeSecond=null;he.prototype.visitTimeMillisecond=null;he.prototype.visitTimeMicrosecond=null;he.prototype.visitTimeNanosecond=null;he.prototype.visitDenseUnion=null;he.prototype.visitSparseUnion=null;he.prototype.visitIntervalDayTime=null;he.prototype.visitIntervalYearMonth=null;he.prototype.visitIntervalMonthDayNano=null;he.prototype.visitDuration=null;he.prototype.visitDurationSecond=null;he.prototype.visitDurationMillisecond=null;he.prototype.visitDurationMicrosecond=null;he.prototype.visitDurationNanosecond=null;const Rm=new Float64Array(1),Jn=new Uint32Array(Rm.buffer);function Nm(t){const e=(t&31744)>>10,n=(t&1023)/1024,i=Math.pow(-1,(t&32768)>>15);switch(e){case 31:return i*(n?Number.NaN:1/0);case 0:return i*(n?6103515625e-14*n:0)}return i*Math.pow(2,e-15)*(1+n)}function Pm(t){if(t!==t)return 32256;Rm[0]=t;const e=(Jn[1]&2147483648)>>16&65535;let n=Jn[1]&2146435072,i=0;return n>=1089470464?Jn[0]>0?n=31744:(n=(n&2080374784)>>16,i=(Jn[1]&1048575)>>10):n<=1056964608?(i=1048576+(Jn[1]&1048575),i=1048576+(i<<(n>>20)-998)>>21,n=0):(n=n-1056964608>>10,i=(Jn[1]&1048575)+512>>10),e|n|i&65535}class Q extends he{}function ne(t){return(e,n,i)=>{if(e.setValid(n,i!=null))return t(e,n,i)}}const IT=(t,e,n)=>{t[e]=Math.floor(n/864e5)},Bm=(t,e,n,i)=>{if(n+1<e.length){const r=et(e[n]),s=et(e[n+1]);t.set(i.subarray(0,s-r),r)}},ET=({offset:t,values:e},n,i)=>{const r=t+n;i?e[r>>3]|=1<<r%8:e[r>>3]&=~(1<<r%8)},hn=({values:t},e,n)=>{t[e]=n},wl=({values:t},e,n)=>{t[e]=n},Om=({values:t},e,n)=>{t[e]=Pm(n)},LT=(t,e,n)=>{switch(t.type.precision){case ut.HALF:return Om(t,e,n);case ut.SINGLE:case ut.DOUBLE:return wl(t,e,n)}},Ml=({values:t},e,n)=>{IT(t,e,n.valueOf())},Tl=({values:t},e,n)=>{t[e]=BigInt(n)},Dm=({stride:t,values:e},n,i)=>{e.set(i.subarray(0,t),t*n)},Fm=({values:t,valueOffsets:e},n,i)=>Bm(t,e,n,i),RT=t=>{let e=t.variadicBuffers;return(!Array.isArray(e)||Object.isFrozen(e))&&(e=Array.from(e),t.variadicBuffers=e),e},Um=(t,e,n)=>{var i,r,s,o;const a=t.values;if(!a)throw new Error("BinaryView data is missing view buffer");const c=_e.ELEMENT_WIDTH,l=e*c,u=l+c;if(l<0||u>a.length)throw new RangeError(`BinaryView index ${e} out of bounds`);a.fill(0,l,u);const f=new DataView(a.buffer,a.byteOffset+l,c),h=n.length;if(f.setInt32(_e.LENGTH_OFFSET,h,!0),h<=_e.INLINE_CAPACITY){a.set(n,l+_e.INLINE_OFFSET);return}const d=((i=n[0])!==null&&i!==void 0?i:0)|((r=n[1])!==null&&r!==void 0?r:0)<<8|((s=n[2])!==null&&s!==void 0?s:0)<<16|((o=n[3])!==null&&o!==void 0?o:0)<<24;f.setUint32(_e.INLINE_OFFSET,d>>>0,!0);const p=RT(t),m=n.slice(),g=p.push(m)-1;f.setInt32(_e.BUFFER_INDEX_OFFSET,g,!0),f.setInt32(_e.BUFFER_OFFSET_OFFSET,0,!0)},NT=(t,e,n)=>{const i=n instanceof Uint8Array?n:new Uint8Array(n);Um(t,e,i)},Vm=({values:t,valueOffsets:e},n,i)=>Bm(t,e,n,Ii(i)),PT=(t,e,n)=>{const i=Ii(n);Um(t,e,i)},km=(t,e,n)=>{t.type.unit===Cn.DAY?Ml(t,e,n):Tl(t,e,n)},Al=({values:t},e,n)=>{t[e]=BigInt(n/1e3)},Cl=({values:t},e,n)=>{t[e]=BigInt(n)},Il=({values:t},e,n)=>{t[e]=BigInt(n*1e3)},El=({values:t},e,n)=>{t[e]=BigInt(n*1e6)},$m=(t,e,n)=>{switch(t.type.unit){case le.SECOND:return Al(t,e,n);case le.MILLISECOND:return Cl(t,e,n);case le.MICROSECOND:return Il(t,e,n);case le.NANOSECOND:return El(t,e,n)}},Ll=({values:t},e,n)=>{t[e]=n},Rl=({values:t},e,n)=>{t[e]=n},Nl=({values:t},e,n)=>{t[e]=n},Pl=({values:t},e,n)=>{t[e]=n},Gm=(t,e,n)=>{switch(t.type.unit){case le.SECOND:return Ll(t,e,n);case le.MILLISECOND:return Rl(t,e,n);case le.MICROSECOND:return Nl(t,e,n);case le.NANOSECOND:return Pl(t,e,n)}},zm=({values:t,stride:e},n,i)=>{t.set(i.subarray(0,e),e*n)},Hm=(t,e,n)=>{const i=t.children[0],r=t.valueOffsets,s=Ot.getVisitFn(i),o=et(r[e]),a=et(r[e+1]);if(Array.isArray(n))for(let c=-1,l=o;l<a;)s(i,l++,n[++c]);else for(let c=-1,l=o;l<a;)s(i,l++,n.get(++c))},BT=(t,e,n)=>{const i=t.children[0],{valueOffsets:r}=t,s=Ot.getVisitFn(i);let{[e]:o,[e+1]:a}=r;const c=n instanceof Map?n.entries():Object.entries(n);for(const l of c)if(s(i,o,l),++o>=a)break},OT=(t,e)=>(n,i,r,s)=>i&&n(i,t,e[s]),DT=(t,e)=>(n,i,r,s)=>i&&n(i,t,e.get(s)),FT=(t,e)=>(n,i,r,s)=>i&&n(i,t,e.get(r.name)),UT=(t,e)=>(n,i,r,s)=>i&&n(i,t,e[r.name]),VT=(t,e,n)=>{const i=t.type.children.map(s=>Ot.getVisitFn(s.type)),r=n instanceof Map?FT(e,n):n instanceof ae?DT(e,n):Array.isArray(n)?OT(e,n):UT(e,n);t.type.children.forEach((s,o)=>r(i[o],t.children[o],s,o))},kT=(t,e,n)=>{t.type.mode===Jt.Dense?jm(t,e,n):Wm(t,e,n)},jm=(t,e,n)=>{const i=t.type.typeIdToChildIndex[t.typeIds[e]],r=t.children[i];Ot.visit(r,t.valueOffsets[e],n)},Wm=(t,e,n)=>{const i=t.type.typeIdToChildIndex[t.typeIds[e]],r=t.children[i];Ot.visit(r,e,n)},$T=(t,e,n)=>{var i;(i=t.dictionary)===null||i===void 0||i.set(t.values[e],n)},Km=(t,e,n)=>{switch(t.type.unit){case Bt.YEAR_MONTH:return Ol(t,e,n);case Bt.DAY_TIME:return Bl(t,e,n);case Bt.MONTH_DAY_NANO:return Dl(t,e,n)}},Bl=({values:t},e,n)=>{t.set(n.subarray(0,2),2*e)},Ol=({values:t},e,n)=>{t[e]=n[0]*12+n[1]%12},Dl=({values:t,stride:e},n,i)=>{t.set(i.subarray(0,e),e*n)},Fl=({values:t},e,n)=>{t[e]=n},Ul=({values:t},e,n)=>{t[e]=n},Vl=({values:t},e,n)=>{t[e]=n},kl=({values:t},e,n)=>{t[e]=n},qm=(t,e,n)=>{switch(t.type.unit){case le.SECOND:return Fl(t,e,n);case le.MILLISECOND:return Ul(t,e,n);case le.MICROSECOND:return Vl(t,e,n);case le.NANOSECOND:return kl(t,e,n)}},GT=(t,e,n)=>{const{stride:i}=t,r=t.children[0],s=Ot.getVisitFn(r);if(Array.isArray(n))for(let o=-1,a=e*i;++o<i;)s(r,a+o,n[o]);else for(let o=-1,a=e*i;++o<i;)s(r,a+o,n.get(o))};Q.prototype.visitBool=ne(ET);Q.prototype.visitInt=ne(hn);Q.prototype.visitInt8=ne(hn);Q.prototype.visitInt16=ne(hn);Q.prototype.visitInt32=ne(hn);Q.prototype.visitInt64=ne(hn);Q.prototype.visitUint8=ne(hn);Q.prototype.visitUint16=ne(hn);Q.prototype.visitUint32=ne(hn);Q.prototype.visitUint64=ne(hn);Q.prototype.visitFloat=ne(LT);Q.prototype.visitFloat16=ne(Om);Q.prototype.visitFloat32=ne(wl);Q.prototype.visitFloat64=ne(wl);Q.prototype.visitUtf8=ne(Vm);Q.prototype.visitLargeUtf8=ne(Vm);Q.prototype.visitUtf8View=ne(PT);Q.prototype.visitBinary=ne(Fm);Q.prototype.visitLargeBinary=ne(Fm);Q.prototype.visitBinaryView=ne(NT);Q.prototype.visitFixedSizeBinary=ne(Dm);Q.prototype.visitDate=ne(km);Q.prototype.visitDateDay=ne(Ml);Q.prototype.visitDateMillisecond=ne(Tl);Q.prototype.visitTimestamp=ne($m);Q.prototype.visitTimestampSecond=ne(Al);Q.prototype.visitTimestampMillisecond=ne(Cl);Q.prototype.visitTimestampMicrosecond=ne(Il);Q.prototype.visitTimestampNanosecond=ne(El);Q.prototype.visitTime=ne(Gm);Q.prototype.visitTimeSecond=ne(Ll);Q.prototype.visitTimeMillisecond=ne(Rl);Q.prototype.visitTimeMicrosecond=ne(Nl);Q.prototype.visitTimeNanosecond=ne(Pl);Q.prototype.visitDecimal=ne(zm);Q.prototype.visitList=ne(Hm);Q.prototype.visitLargeList=ne(Hm);Q.prototype.visitStruct=ne(VT);Q.prototype.visitUnion=ne(kT);Q.prototype.visitDenseUnion=ne(jm);Q.prototype.visitSparseUnion=ne(Wm);Q.prototype.visitDictionary=ne($T);Q.prototype.visitInterval=ne(Km);Q.prototype.visitIntervalDayTime=ne(Bl);Q.prototype.visitIntervalYearMonth=ne(Ol);Q.prototype.visitIntervalMonthDayNano=ne(Dl);Q.prototype.visitDuration=ne(qm);Q.prototype.visitDurationSecond=ne(Fl);Q.prototype.visitDurationMillisecond=ne(Ul);Q.prototype.visitDurationMicrosecond=ne(Vl);Q.prototype.visitDurationNanosecond=ne(kl);Q.prototype.visitFixedSizeList=ne(GT);Q.prototype.visitMap=ne(BT);const Ot=new Q,Ut=Symbol.for("parent"),di=Symbol.for("rowIndex");class $l{constructor(e,n){return this[Ut]=e,this[di]=n,new Proxy(this,jT)}toArray(){return Object.values(this.toJSON())}toJSON(){const e=this[di],n=this[Ut],i=n.type.children,r={};for(let s=-1,o=i.length;++s<o;)r[i[s].name]=xt.visit(n.children[s],e);return r}toString(){return`{${[...this].map(([e,n])=>`${zn(e)}: ${zn(n)}`).join(", ")}}`}[Symbol.for("nodejs.util.inspect.custom")](){return this.toString()}[Symbol.iterator](){return new zT(this[Ut],this[di])}}class zT{constructor(e,n){this.childIndex=0,this.children=e.children,this.rowIndex=n,this.childFields=e.type.children,this.numChildren=this.childFields.length}[Symbol.iterator](){return this}next(){const e=this.childIndex;return e<this.numChildren?(this.childIndex=e+1,{done:!1,value:[this.childFields[e].name,xt.visit(this.children[e],this.rowIndex)]}):{done:!0,value:null}}}Object.defineProperties($l.prototype,{[Symbol.toStringTag]:{enumerable:!1,configurable:!1,value:"Row"},[Ut]:{writable:!0,enumerable:!1,configurable:!1,value:null},[di]:{writable:!0,enumerable:!1,configurable:!1,value:-1}});class HT{isExtensible(){return!1}deleteProperty(){return!1}preventExtensions(){return!0}ownKeys(e){return e[Ut].type.children.map(n=>n.name)}has(e,n){return e[Ut].type.children.some(i=>i.name===n)}getOwnPropertyDescriptor(e,n){if(e[Ut].type.children.some(i=>i.name===n))return{writable:!0,enumerable:!0,configurable:!0}}get(e,n){if(Reflect.has(e,n))return e[n];const i=e[Ut].type.children.findIndex(r=>r.name===n);if(i!==-1){const r=xt.visit(e[Ut].children[i],e[di]);return Reflect.set(e,n,r),r}}set(e,n,i){const r=e[Ut].type.children.findIndex(s=>s.name===n);return r!==-1?(Ot.visit(e[Ut].children[r],e[di],i),Reflect.set(e,n,i)):Reflect.has(e,n)||typeof n=="symbol"?Reflect.set(e,n,i):!1}}const jT=new HT;class W extends he{}function ee(t){return(e,n)=>e.getValid(n)?t(e,n):null}const WT=(t,e)=>864e5*t[e],Qn=16,KT=12,qT=(t,e)=>null,Xm=(t,e,n)=>{if(n+1>=e.length)return null;const i=et(e[n]),r=et(e[n+1]);return t.subarray(i,r)},XT=({offset:t,values:e},n)=>{const i=t+n;return(e[i>>3]&1<<i%8)!==0},Ym=({values:t},e)=>WT(t,e),Zm=({values:t},e)=>et(t[e]),Ln=({stride:t,values:e},n)=>e[t*n],YT=({stride:t,values:e},n)=>Nm(e[t*n]),Jm=({values:t},e)=>t[e],ZT=({stride:t,values:e},n)=>e.subarray(t*n,t*(n+1)),Qm=({values:t,valueOffsets:e},n)=>Xm(t,e,n),eg=(t,e)=>{var n;const i=t.values;if(!i)throw new Error("BinaryView data is missing view buffer");const r=e*Qn,s=r+Qn;if(r<0||s>i.length)throw new Error(`BinaryView data buffer is too short: expected ${Qn} bytes, got ${Math.max(0,i.length-r)}`);const o=i.subarray(r,s);if(o.length<Qn)throw new Error(`BinaryView data buffer is too short: expected ${Qn} bytes, got ${o.length}`);const a=new DataView(i.buffer,o.byteOffset,Qn),c=a.getInt32(0,!0);if(c<=0)return new Uint8Array(0);if(c<=KT)return o.subarray(4,4+c);const l=a.getInt32(8,!0),u=a.getInt32(12,!0),f=(n=t.variadicBuffers)===null||n===void 0?void 0:n[l];if(!f)throw new Error(`BinaryView variadic buffer ${l} is missing`);return f.subarray(u,u+c)},JT=(t,e)=>eg(t,e),tg=({values:t,valueOffsets:e},n)=>{const i=Xm(t,e,n);return i!==null?qp(i):null},QT=(t,e)=>{const n=eg(t,e);return qp(n)},eA=({values:t},e)=>t[e],tA=({type:t,values:e},n)=>t.precision!==ut.HALF?e[n]:Nm(e[n]),nA=(t,e)=>t.type.unit===Cn.DAY?Ym(t,e):Zm(t,e),ng=({values:t},e)=>1e3*et(t[e]),ig=({values:t},e)=>et(t[e]),rg=({values:t},e)=>Yp(t[e],BigInt(1e3)),sg=({values:t},e)=>Yp(t[e],BigInt(1e6)),iA=(t,e)=>{switch(t.type.unit){case le.SECOND:return ng(t,e);case le.MILLISECOND:return ig(t,e);case le.MICROSECOND:return rg(t,e);case le.NANOSECOND:return sg(t,e)}},og=({values:t},e)=>t[e],ag=({values:t},e)=>t[e],cg=({values:t},e)=>t[e],lg=({values:t},e)=>t[e],rA=(t,e)=>{switch(t.type.unit){case le.SECOND:return og(t,e);case le.MILLISECOND:return ag(t,e);case le.MICROSECOND:return cg(t,e);case le.NANOSECOND:return lg(t,e)}},sA=({values:t,stride:e},n)=>_l.decimal(t.subarray(e*n,e*(n+1))),ug=(t,e)=>{const{valueOffsets:n,stride:i,children:r}=t,s=et(n[e*i]),o=et(n[e*i+1]),c=r[0].slice(s,o-s);return new ae([c])},oA=(t,e)=>{const{valueOffsets:n,children:i}=t,{[e]:r,[e+1]:s}=n,o=i[0];return new go(o.slice(r,s-r))},aA=(t,e)=>new $l(t,e),cA=(t,e)=>t.type.mode===Jt.Dense?fg(t,e):hg(t,e),fg=(t,e)=>{const n=t.type.typeIdToChildIndex[t.typeIds[e]],i=t.children[n];return xt.visit(i,t.valueOffsets[e])},hg=(t,e)=>{const n=t.type.typeIdToChildIndex[t.typeIds[e]],i=t.children[n];return xt.visit(i,e)},lA=(t,e)=>{var n;return(n=t.dictionary)===null||n===void 0?void 0:n.get(t.values[e])},uA=(t,e)=>t.type.unit===Bt.MONTH_DAY_NANO?mg(t,e):t.type.unit===Bt.DAY_TIME?dg(t,e):pg(t,e),dg=({values:t},e)=>t.subarray(2*e,2*(e+1)),pg=({values:t},e)=>{const n=t[e],i=new Int32Array(2);return i[0]=Math.trunc(n/12),i[1]=Math.trunc(n%12),i},mg=({values:t},e)=>t.subarray(4*e,4*(e+1)),gg=({values:t},e)=>t[e],bg=({values:t},e)=>t[e],yg=({values:t},e)=>t[e],vg=({values:t},e)=>t[e],fA=(t,e)=>{switch(t.type.unit){case le.SECOND:return gg(t,e);case le.MILLISECOND:return bg(t,e);case le.MICROSECOND:return yg(t,e);case le.NANOSECOND:return vg(t,e)}},hA=(t,e)=>{const{stride:n,children:i}=t,s=i[0].slice(e*n,n);return new ae([s])};W.prototype.visitNull=ee(qT);W.prototype.visitBool=ee(XT);W.prototype.visitInt=ee(eA);W.prototype.visitInt8=ee(Ln);W.prototype.visitInt16=ee(Ln);W.prototype.visitInt32=ee(Ln);W.prototype.visitInt64=ee(Jm);W.prototype.visitUint8=ee(Ln);W.prototype.visitUint16=ee(Ln);W.prototype.visitUint32=ee(Ln);W.prototype.visitUint64=ee(Jm);W.prototype.visitFloat=ee(tA);W.prototype.visitFloat16=ee(YT);W.prototype.visitFloat32=ee(Ln);W.prototype.visitFloat64=ee(Ln);W.prototype.visitUtf8=ee(tg);W.prototype.visitLargeUtf8=ee(tg);W.prototype.visitUtf8View=ee(QT);W.prototype.visitBinary=ee(Qm);W.prototype.visitLargeBinary=ee(Qm);W.prototype.visitBinaryView=ee(JT);W.prototype.visitFixedSizeBinary=ee(ZT);W.prototype.visitDate=ee(nA);W.prototype.visitDateDay=ee(Ym);W.prototype.visitDateMillisecond=ee(Zm);W.prototype.visitTimestamp=ee(iA);W.prototype.visitTimestampSecond=ee(ng);W.prototype.visitTimestampMillisecond=ee(ig);W.prototype.visitTimestampMicrosecond=ee(rg);W.prototype.visitTimestampNanosecond=ee(sg);W.prototype.visitTime=ee(rA);W.prototype.visitTimeSecond=ee(og);W.prototype.visitTimeMillisecond=ee(ag);W.prototype.visitTimeMicrosecond=ee(cg);W.prototype.visitTimeNanosecond=ee(lg);W.prototype.visitDecimal=ee(sA);W.prototype.visitList=ee(ug);W.prototype.visitLargeList=ee(ug);W.prototype.visitStruct=ee(aA);W.prototype.visitUnion=ee(cA);W.prototype.visitDenseUnion=ee(fg);W.prototype.visitSparseUnion=ee(hg);W.prototype.visitDictionary=ee(lA);W.prototype.visitInterval=ee(uA);W.prototype.visitIntervalDayTime=ee(dg);W.prototype.visitIntervalYearMonth=ee(pg);W.prototype.visitIntervalMonthDayNano=ee(mg);W.prototype.visitDuration=ee(fA);W.prototype.visitDurationSecond=ee(gg);W.prototype.visitDurationMillisecond=ee(bg);W.prototype.visitDurationMicrosecond=ee(yg);W.prototype.visitDurationNanosecond=ee(vg);W.prototype.visitFixedSizeList=ee(hA);W.prototype.visitMap=ee(oA);const xt=new W,Fn=Symbol.for("keys"),pi=Symbol.for("vals"),ii=Symbol.for("kKeysAsStrings"),gc=Symbol.for("_kKeysAsStrings");class go{constructor(e){return this[Fn]=new ae([e.children[0]]).memoize(),this[pi]=e.children[1],new Proxy(this,new pA)}get[ii](){return this[gc]||(this[gc]=Array.from(this[Fn].toArray(),String))}[Symbol.iterator](){return new dA(this[Fn],this[pi])}get size(){return this[Fn].length}toArray(){return Object.values(this.toJSON())}toJSON(){const e=this[Fn],n=this[pi],i={};for(let r=-1,s=e.length;++r<s;)i[e.get(r)]=xt.visit(n,r);return i}toString(){return`{${[...this].map(([e,n])=>`${zn(e)}: ${zn(n)}`).join(", ")}}`}[Symbol.for("nodejs.util.inspect.custom")](){return this.toString()}}class dA{constructor(e,n){this.keys=e,this.vals=n,this.keyIndex=0,this.numKeys=e.length}[Symbol.iterator](){return this}next(){const e=this.keyIndex;return e===this.numKeys?{done:!0,value:null}:(this.keyIndex++,{done:!1,value:[this.keys.get(e),xt.visit(this.vals,e)]})}}class pA{isExtensible(){return!1}deleteProperty(){return!1}preventExtensions(){return!0}ownKeys(e){return e[ii]}has(e,n){return e[ii].includes(n)}getOwnPropertyDescriptor(e,n){if(e[ii].indexOf(n)!==-1)return{writable:!0,enumerable:!0,configurable:!0}}get(e,n){if(Reflect.has(e,n))return e[n];const i=e[ii].indexOf(n);if(i!==-1){const r=xt.visit(Reflect.get(e,pi),i);return Reflect.set(e,n,r),r}}set(e,n,i){const r=e[ii].indexOf(n);return r!==-1?(Ot.visit(Reflect.get(e,pi),r,i),Reflect.set(e,n,i)):Reflect.has(e,n)?Reflect.set(e,n,i):!1}}Object.defineProperties(go.prototype,{[Symbol.toStringTag]:{enumerable:!1,configurable:!1,value:"Row"},[Fn]:{writable:!0,enumerable:!1,configurable:!1,value:null},[pi]:{writable:!0,enumerable:!1,configurable:!1,value:null},[gc]:{writable:!0,enumerable:!1,configurable:!1,value:null}});let _h;function _g(t,e,n,i){const{length:r=0}=t;let s=typeof e!="number"?0:e,o=typeof n!="number"?r:n;return s<0&&(s=(s%r+r)%r),o<0&&(o=(o%r+r)%r),o<s&&(_h=s,s=o,o=_h),o>r&&(o=r),i?i(t,s,o):[s,o]}const Gl=(t,e)=>t<0?e+t:t,xh=t=>t!==t;function Ei(t){if(typeof t!=="object"||t===null)return xh(t)?xh:n=>n===t;if(t instanceof Date){const n=t.valueOf();return i=>i instanceof Date?i.valueOf()===n:!1}return ArrayBuffer.isView(t)?n=>n?vT(t,n):!1:t instanceof Map?gA(t):Array.isArray(t)?mA(t):t instanceof ae?bA(t):yA(t,!0)}function mA(t){const e=[];for(let n=-1,i=t.length;++n<i;)e[n]=Ei(t[n]);return bo(e)}function gA(t){let e=-1;const n=[];for(const i of t.values())n[++e]=Ei(i);return bo(n)}function bA(t){const e=[];for(let n=-1,i=t.length;++n<i;)e[n]=Ei(t.get(n));return bo(e)}function yA(t,e=!1){const n=Object.keys(t);if(!e&&n.length===0)return()=>!1;const i=[];for(let r=-1,s=n.length;++r<s;)i[r]=Ei(t[n[r]]);return bo(i,n)}function bo(t,e){return n=>{if(!n||typeof n!="object")return!1;switch(n.constructor){case Array:return vA(t,n);case Map:return Sh(t,n,n.keys());case go:case $l:case Object:case void 0:return Sh(t,n,e||Object.keys(n))}return n instanceof ae?_A(t,n):!1}}function vA(t,e){const n=t.length;if(e.length!==n)return!1;for(let i=-1;++i<n;)if(!t[i](e[i]))return!1;return!0}function _A(t,e){const n=t.length;if(e.length!==n)return!1;for(let i=-1;++i<n;)if(!t[i](e.get(i)))return!1;return!0}function Sh(t,e,n){const i=n[Symbol.iterator](),r=e instanceof Map?e.keys():Object.keys(e)[Symbol.iterator](),s=e instanceof Map?e.values():Object.values(e)[Symbol.iterator]();let o=0;const a=t.length;let c=s.next(),l=i.next(),u=r.next();for(;o<a&&!l.done&&!u.done&&!c.done&&!(l.value!==u.value||!t[o](c.value));++o,l=i.next(),u=r.next(),c=s.next());return o===a&&l.done&&u.done&&c.done?!0:(i.return&&i.return(),r.return&&r.return(),s.return&&s.return(),!1)}function xg(t,e,n,i){return(n&1<<i)!==0}function xA(t,e,n,i){return(n&1<<i)>>i}function wh(t,e,n){const i=n.byteLength+7&-8;if(t>0||n.byteLength<i){const r=new Uint8Array(i);return r.set(t%8===0?n.subarray(t>>3):SA(new zl(n,t,e,null,xg)).subarray(0,i)),r}return n}function SA(t){const e=[];let n=0,i=0,r=0;for(const o of t)o&&(r|=1<<i),++i===8&&(e[n++]=r,r=i=0);(n===0||i>0)&&(e[n++]=r);const s=new Uint8Array(e.length+7&-8);return s.set(e),s}class zl{constructor(e,n,i,r,s){this.bytes=e,this.length=i,this.context=r,this.get=s,this.bit=n%8,this.byteIndex=n>>3,this.byte=e[this.byteIndex++],this.index=0}next(){return this.index<this.length?(this.bit===8&&(this.bit=0,this.byte=this.bytes[this.byteIndex++]),{value:this.get(this.context,this.index++,this.byte,this.bit++)}):{done:!0,value:null}}[Symbol.iterator](){return this}}function bc(t,e,n){if(n-e<=0)return 0;if(n-e<8){let s=0;for(const o of new zl(t,e,n-e,t,xA))s+=o;return s}const i=n>>3<<3,r=e+(e%8===0?0:8-e%8);return bc(t,e,r)+bc(t,i,n)+wA(t,r>>3,i-r>>3)}function wA(t,e,n){let i=0,r=Math.trunc(e);const s=new DataView(t.buffer,t.byteOffset,t.byteLength),o=n===void 0?t.byteLength:r+n;for(;o-r>=4;)i+=la(s.getUint32(r)),r+=4;for(;o-r>=2;)i+=la(s.getUint16(r)),r+=2;for(;o-r>=1;)i+=la(s.getUint8(r)),r+=1;return i}function la(t){let e=Math.trunc(t);return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}const MA=-1,Sg=Symbol.for("apache-arrow/Data");class ue{static isData(e){return e?.[Sg]===!0}get typeId(){return this.type.typeId}get ArrayType(){return this.type.ArrayType}get buffers(){return[this.valueOffsets,this.values,this.nullBitmap,this.typeIds]}get nullable(){if(this._nullCount!==0){const{type:e}=this;return ie.isSparseUnion(e)?this.children.some(n=>n.nullable):ie.isDenseUnion(e)?this.children.some(n=>n.nullable):this.nullBitmap&&this.nullBitmap.byteLength>0}return!0}get byteLength(){let e=0;const{valueOffsets:n,values:i,nullBitmap:r,typeIds:s}=this;return n&&(e+=n.byteLength),i&&(e+=i.byteLength),r&&(e+=r.byteLength),s&&(e+=s.byteLength),e+=this.variadicBuffers.reduce((o,a)=>{var c;return o+((c=a?.byteLength)!==null&&c!==void 0?c:0)},0),this.children.reduce((o,a)=>o+a.byteLength,e)}get nullCount(){if(ie.isUnion(this.type))return this.children.reduce((i,r)=>i+r.nullCount,0);let e=this._nullCount,n;return e<=MA&&(n=this.nullBitmap)&&(this._nullCount=e=n.length===0?0:this.length-bc(n,this.offset,this.offset+this.length)),e}constructor(e,n,i,r,s,o=[],a,c=[]){var l;this.type=e,this.children=o,this.dictionary=a,this.offset=Math.floor(Math.max(n||0,0)),this.length=Math.floor(Math.max(i||0,0)),this._nullCount=Math.floor(Math.max(r||0,-1));let u;s instanceof ue?(this.stride=s.stride,this.values=s.values,this.typeIds=s.typeIds,this.nullBitmap=s.nullBitmap,this.valueOffsets=s.valueOffsets,this.variadicBuffers=s.variadicBuffers):(this.stride=Kt(e),s&&((u=s[0])&&(this.valueOffsets=u),(u=s[1])&&(this.values=u),(u=s[2])&&(this.nullBitmap=u),(u=s[3])&&(this.typeIds=u)),this.variadicBuffers=c),(l=this.variadicBuffers)!==null&&l!==void 0||(this.variadicBuffers=[])}getValid(e){const{type:n}=this;if(ie.isUnion(n)){const i=n,r=this.typeIds[e],s=i.typeIdToChildIndex[r],o=this.children[s],a=this.valueOffsets,c=i.mode===Jt.Dense&&a?Number(a[e]):e;return o.getValid(c)}if(this.nullable&&this.nullCount>0){const i=this.offset+e;return(this.nullBitmap[i>>3]&1<<i%8)!==0}return!0}setValid(e,n){let i;const{type:r}=this;if(ie.isUnion(r)){const s=r,o=this.typeIds[e],a=s.typeIdToChildIndex[o],c=this.children[a],l=this.valueOffsets,u=s.mode===Jt.Dense&&l?Number(l[e]):e;i=c.getValid(u),c.setValid(u,n)}else{let{nullBitmap:s}=this;const{offset:o,length:a}=this,c=o+e,l=1<<c%8,u=c>>3;(!s||s.byteLength<=u)&&(s=new Uint8Array((o+a+63&-64)>>3).fill(255),this.nullCount>0?(s.set(wh(o,a,this.nullBitmap),0),Object.assign(this,{nullBitmap:s})):Object.assign(this,{nullBitmap:s,_nullCount:0}));const f=s[u];i=(f&l)!==0,s[u]=n?f|l:f&~l}return i!==!!n&&(this._nullCount=this.nullCount+(n?-1:1)),n}clone(e=this.type,n=this.offset,i=this.length,r=this._nullCount,s=this,o=this.children,a=this.variadicBuffers){return new ue(e,n,i,r,s,o,this.dictionary,a)}slice(e,n){const{stride:i,typeId:r,children:s}=this,o=+(this._nullCount===0)-1,a=r===16?i:1,c=this._sliceBuffers(e,n,i,r);return this.clone(this.type,this.offset+e,n,o,c,s.length===0||this.valueOffsets?s:this._sliceChildren(s,a*e,a*n),this.variadicBuffers)}_changeLengthAndBackfillNullBitmap(e){if(this.typeId===S.Null)return this.clone(this.type,0,e,0,this.buffers,this.children,this.variadicBuffers);const{length:n,nullCount:i}=this,r=new Uint8Array((e+63&-64)>>3).fill(255,0,n>>3);r[n>>3]=(1<<n-(n&-8))-1,i>0&&r.set(wh(this.offset,n,this.nullBitmap),0);const s=this.buffers;return s[Dt.VALIDITY]=r,this.clone(this.type,0,e,i+(e-n),s,this.children,this.variadicBuffers)}_sliceBuffers(e,n,i,r){let s;const{buffers:o}=this;if((s=o[Dt.TYPE])&&(o[Dt.TYPE]=s.subarray(e,e+n)),ie.isBinaryView(this.type)||ie.isUtf8View(this.type)){const a=_e.ELEMENT_WIDTH;(s=o[Dt.DATA])&&(o[Dt.DATA]=s.subarray(e*a,(e+n)*a))}else(s=o[Dt.OFFSET])&&(o[Dt.OFFSET]=s.subarray(e,e+n+1))||(s=o[Dt.DATA])&&(o[Dt.DATA]=r===6?s:s.subarray(i*e,i*(e+n)));return o}_sliceChildren(e,n,i){return e.map(r=>r.slice(n,i))}}ue.prototype.children=Object.freeze([]);ue.prototype[Sg]=!0;Object.defineProperty(ue,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===ue&&ue.isData(e)}});class ar extends he{visit(e){return this.getVisitFn(e.type).call(this,e)}visitNull(e){const{["type"]:n,["offset"]:i=0,["length"]:r=0}=e;return new ue(n,i,r,r)}visitBool(e){const{["type"]:n,["offset"]:i=0}=e,r=Te(e.nullBitmap),s=We(n.ArrayType,e.data),{["length"]:o=s.length>>3,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new ue(n,i,o,a,[void 0,s,r])}visitInt(e){const{["type"]:n,["offset"]:i=0}=e,r=Te(e.nullBitmap),s=We(n.ArrayType,e.data),{["length"]:o=s.length,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new ue(n,i,o,a,[void 0,s,r])}visitFloat(e){const{["type"]:n,["offset"]:i=0}=e,r=Te(e.nullBitmap),s=We(n.ArrayType,e.data),{["length"]:o=s.length,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new ue(n,i,o,a,[void 0,s,r])}visitUtf8(e){const{["type"]:n,["offset"]:i=0}=e,r=Te(e.data),s=Te(e.nullBitmap),o=Ki(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new ue(n,i,a,c,[o,r,s])}visitUtf8View(e){var n;const{["type"]:i,["offset"]:r=0}=e,s=We(i.ArrayType,e.views),o=Te(e.nullBitmap),a=(e.variadicBuffers||[]).map(u=>Te(u)),c=(n=e.length)!==null&&n!==void 0?n:Math.trunc(s.length/_r.ELEMENT_WIDTH),l=e.nullBitmap?-1:0;return new ue(i,r,c,l,[void 0,s,o],[],void 0,a)}visitLargeUtf8(e){const{["type"]:n,["offset"]:i=0}=e,r=Te(e.data),s=Te(e.nullBitmap),o=aa(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new ue(n,i,a,c,[o,r,s])}visitBinary(e){const{["type"]:n,["offset"]:i=0}=e,r=Te(e.data),s=Te(e.nullBitmap),o=Ki(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new ue(n,i,a,c,[o,r,s])}visitBinaryView(e){var n;const{["type"]:i,["offset"]:r=0}=e,s=We(i.ArrayType,e.views),o=Te(e.nullBitmap),a=(e.variadicBuffers||[]).map(u=>Te(u)),c=(n=e.length)!==null&&n!==void 0?n:Math.trunc(s.length/_e.ELEMENT_WIDTH),l=e.nullBitmap?-1:0;return new ue(i,r,c,l,[void 0,s,o],[],void 0,a)}visitLargeBinary(e){const{["type"]:n,["offset"]:i=0}=e,r=Te(e.data),s=Te(e.nullBitmap),o=aa(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new ue(n,i,a,c,[o,r,s])}visitFixedSizeBinary(e){const{["type"]:n,["offset"]:i=0}=e,r=Te(e.nullBitmap),s=We(n.ArrayType,e.data),{["length"]:o=s.length/Kt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new ue(n,i,o,a,[void 0,s,r])}visitDate(e){const{["type"]:n,["offset"]:i=0}=e,r=Te(e.nullBitmap),s=We(n.ArrayType,e.data),{["length"]:o=s.length/Kt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new ue(n,i,o,a,[void 0,s,r])}visitTimestamp(e){const{["type"]:n,["offset"]:i=0}=e,r=Te(e.nullBitmap),s=We(n.ArrayType,e.data),{["length"]:o=s.length/Kt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new ue(n,i,o,a,[void 0,s,r])}visitTime(e){const{["type"]:n,["offset"]:i=0}=e,r=Te(e.nullBitmap),s=We(n.ArrayType,e.data),{["length"]:o=s.length/Kt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new ue(n,i,o,a,[void 0,s,r])}visitDecimal(e){const{["type"]:n,["offset"]:i=0}=e,r=Te(e.nullBitmap),s=We(n.ArrayType,e.data),{["length"]:o=s.length/Kt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new ue(n,i,o,a,[void 0,s,r])}visitList(e){const{["type"]:n,["offset"]:i=0,["child"]:r}=e,s=Te(e.nullBitmap),o=Ki(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new ue(n,i,a,c,[o,void 0,s],[r])}visitLargeList(e){const{["type"]:n,["offset"]:i=0,["child"]:r}=e,s=Te(e.nullBitmap),o=aa(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new ue(n,i,a,c,[o,void 0,s],[r])}visitStruct(e){const{["type"]:n,["offset"]:i=0,["children"]:r=[]}=e,s=Te(e.nullBitmap),{length:o=r.reduce((c,{length:l})=>Math.max(c,l),0),nullCount:a=e.nullBitmap?-1:0}=e;return new ue(n,i,o,a,[void 0,void 0,s],r)}visitUnion(e){const{["type"]:n,["offset"]:i=0,["children"]:r=[]}=e,s=We(n.ArrayType,e.typeIds),{["length"]:o=s.length,["nullCount"]:a=-1}=e;if(ie.isSparseUnion(n))return new ue(n,i,o,a,[void 0,void 0,void 0,s],r);const c=Ki(e.valueOffsets);return new ue(n,i,o,a,[c,void 0,void 0,s],r)}visitDictionary(e){const{["type"]:n,["offset"]:i=0}=e,r=Te(e.nullBitmap),s=We(n.indices.ArrayType,e.data),{["dictionary"]:o=new ae([new ar().visit({type:n.dictionary})])}=e,{["length"]:a=s.length,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new ue(n,i,a,c,[void 0,s,r],[],o)}visitInterval(e){const{["type"]:n,["offset"]:i=0}=e,r=Te(e.nullBitmap),s=We(n.ArrayType,e.data),{["length"]:o=s.length/Kt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new ue(n,i,o,a,[void 0,s,r])}visitDuration(e){const{["type"]:n,["offset"]:i=0}=e,r=Te(e.nullBitmap),s=We(n.ArrayType,e.data),{["length"]:o=s.length,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new ue(n,i,o,a,[void 0,s,r])}visitFixedSizeList(e){const{["type"]:n,["offset"]:i=0,["child"]:r=new ar().visit({type:n.valueType})}=e,s=Te(e.nullBitmap),{["length"]:o=r.length/Kt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new ue(n,i,o,a,[void 0,void 0,s],[r])}visitMap(e){const{["type"]:n,["offset"]:i=0,["child"]:r=new ar().visit({type:n.childType})}=e,s=Te(e.nullBitmap),o=Ki(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new ue(n,i,a,c,[o,void 0,s],[r])}}const TA=new ar;function Ee(t){return TA.visit(t)}class Mh{constructor(e=0,n){this.numChunks=e,this.getChunkIterator=n,this.chunkIndex=0,this.chunkIterator=this.getChunkIterator(0)}next(){for(;this.chunkIndex<this.numChunks;){const e=this.chunkIterator.next();if(!e.done)return e;++this.chunkIndex<this.numChunks&&(this.chunkIterator=this.getChunkIterator(this.chunkIndex))}return{done:!0,value:null}}[Symbol.iterator](){return this}}function AA(t){return t.some(e=>e.nullable)}function wg(t){return t.reduce((e,n)=>e+n.nullCount,0)}function Mg(t){return t.reduce((e,n,i)=>(e[i+1]=e[i]+n.length,e),new Uint32Array(t.length+1))}function Tg(t,e,n,i){const r=[];for(let s=-1,o=t.length;++s<o;){const a=t[s],c=e[s],{length:l}=a;if(c>=i)break;if(n>=c+l)continue;if(c>=n&&c+l<=i){r.push(a);continue}const u=Math.max(0,n-c),f=Math.min(i-c,l);r.push(a.slice(u,f-u))}return r.length===0&&r.push(t[0].slice(0,0)),r}function Hl(t,e,n,i){let r=0,s=0,o=e.length-1;do{if(r>=o-1)return n<e[o]?i(t,r,n-e[r]):null;s=r+Math.trunc((o-r)*.5),n<e[s]?o=s:r=s}while(r<o)}function jl(t,e){return t.getValid(e)}function Ks(t){function e(n,i,r){return t(n[i],r)}return function(n){const i=this.data;return Hl(i,this._offsets,n,e)}}function Ag(t){let e;function n(i,r,s){return t(i[r],s,e)}return function(i,r){const s=this.data;e=r;const o=Hl(s,this._offsets,i,n);return e=void 0,o}}function Cg(t){let e;function n(i,r,s){let o=s,a=0,c=0;for(let l=r-1,u=i.length;++l<u;){const f=i[l];if(~(a=t(f,e,o)))return c+a;o=0,c+=f.length}return-1}return function(i,r){e=i;const s=this.data,o=typeof r!="number"?n(s,0,0):Hl(s,this._offsets,r,n);return e=void 0,o}}class K extends he{}function CA(t,e){return e===null&&t.length>0?0:-1}function IA(t,e){const{nullBitmap:n}=t;if(!n||t.nullCount<=0)return-1;let i=0;for(const r of new zl(n,t.offset+(e||0),t.length,n,xg)){if(!r)return i;++i}return-1}function re(t,e,n){if(e===void 0)return-1;if(e===null)switch(t.typeId){case S.Union:break;case S.Dictionary:break;default:return IA(t,n)}const i=xt.getVisitFn(t),r=Ei(e);for(let s=(n||0)-1,o=t.length;++s<o;)if(r(i(t,s)))return s;return-1}function Ig(t,e,n){const i=xt.getVisitFn(t),r=Ei(e);for(let s=(n||0)-1,o=t.length;++s<o;)if(r(i(t,s)))return s;return-1}K.prototype.visitNull=CA;K.prototype.visitBool=re;K.prototype.visitInt=re;K.prototype.visitInt8=re;K.prototype.visitInt16=re;K.prototype.visitInt32=re;K.prototype.visitInt64=re;K.prototype.visitUint8=re;K.prototype.visitUint16=re;K.prototype.visitUint32=re;K.prototype.visitUint64=re;K.prototype.visitFloat=re;K.prototype.visitFloat16=re;K.prototype.visitFloat32=re;K.prototype.visitFloat64=re;K.prototype.visitUtf8=re;K.prototype.visitLargeUtf8=re;K.prototype.visitUtf8View=re;K.prototype.visitBinary=re;K.prototype.visitLargeBinary=re;K.prototype.visitBinaryView=re;K.prototype.visitFixedSizeBinary=re;K.prototype.visitDate=re;K.prototype.visitDateDay=re;K.prototype.visitDateMillisecond=re;K.prototype.visitTimestamp=re;K.prototype.visitTimestampSecond=re;K.prototype.visitTimestampMillisecond=re;K.prototype.visitTimestampMicrosecond=re;K.prototype.visitTimestampNanosecond=re;K.prototype.visitTime=re;K.prototype.visitTimeSecond=re;K.prototype.visitTimeMillisecond=re;K.prototype.visitTimeMicrosecond=re;K.prototype.visitTimeNanosecond=re;K.prototype.visitDecimal=re;K.prototype.visitList=re;K.prototype.visitLargeList=re;K.prototype.visitStruct=re;K.prototype.visitUnion=re;K.prototype.visitDenseUnion=Ig;K.prototype.visitSparseUnion=Ig;K.prototype.visitDictionary=re;K.prototype.visitInterval=re;K.prototype.visitIntervalDayTime=re;K.prototype.visitIntervalYearMonth=re;K.prototype.visitIntervalMonthDayNano=re;K.prototype.visitDuration=re;K.prototype.visitDurationSecond=re;K.prototype.visitDurationMillisecond=re;K.prototype.visitDurationMicrosecond=re;K.prototype.visitDurationNanosecond=re;K.prototype.visitFixedSizeList=re;K.prototype.visitMap=re;const qs=new K;class q extends he{}function te(t){const{type:e}=t;if(t.nullCount===0&&t.stride===1&&(ie.isInt(e)&&e.bitWidth!==64||ie.isTime(e)&&e.bitWidth!==64||ie.isFloat(e)&&e.precision!==ut.HALF))return new Mh(t.data.length,i=>{const r=t.data[i];return r.values.subarray(0,r.length)[Symbol.iterator]()});let n=0;return new Mh(t.data.length,i=>{const s=t.data[i].length,o=t.slice(n,n+s);return n+=s,new EA(o)})}class EA{constructor(e){this.vector=e,this.index=0}next(){return this.index<this.vector.length?{value:this.vector.get(this.index++)}:{done:!0,value:null}}[Symbol.iterator](){return this}}q.prototype.visitNull=te;q.prototype.visitBool=te;q.prototype.visitInt=te;q.prototype.visitInt8=te;q.prototype.visitInt16=te;q.prototype.visitInt32=te;q.prototype.visitInt64=te;q.prototype.visitUint8=te;q.prototype.visitUint16=te;q.prototype.visitUint32=te;q.prototype.visitUint64=te;q.prototype.visitFloat=te;q.prototype.visitFloat16=te;q.prototype.visitFloat32=te;q.prototype.visitFloat64=te;q.prototype.visitUtf8=te;q.prototype.visitLargeUtf8=te;q.prototype.visitUtf8View=te;q.prototype.visitBinary=te;q.prototype.visitLargeBinary=te;q.prototype.visitBinaryView=te;q.prototype.visitFixedSizeBinary=te;q.prototype.visitDate=te;q.prototype.visitDateDay=te;q.prototype.visitDateMillisecond=te;q.prototype.visitTimestamp=te;q.prototype.visitTimestampSecond=te;q.prototype.visitTimestampMillisecond=te;q.prototype.visitTimestampMicrosecond=te;q.prototype.visitTimestampNanosecond=te;q.prototype.visitTime=te;q.prototype.visitTimeSecond=te;q.prototype.visitTimeMillisecond=te;q.prototype.visitTimeMicrosecond=te;q.prototype.visitTimeNanosecond=te;q.prototype.visitDecimal=te;q.prototype.visitList=te;q.prototype.visitLargeList=te;q.prototype.visitStruct=te;q.prototype.visitUnion=te;q.prototype.visitDenseUnion=te;q.prototype.visitSparseUnion=te;q.prototype.visitDictionary=te;q.prototype.visitInterval=te;q.prototype.visitIntervalDayTime=te;q.prototype.visitIntervalYearMonth=te;q.prototype.visitIntervalMonthDayNano=te;q.prototype.visitDuration=te;q.prototype.visitDurationSecond=te;q.prototype.visitDurationMillisecond=te;q.prototype.visitDurationMicrosecond=te;q.prototype.visitDurationNanosecond=te;q.prototype.visitFixedSizeList=te;q.prototype.visitMap=te;const Wl=new q;var Eg;const Lg=Symbol.for("apache-arrow/Vector"),Rg={},Ng={};class ae{static isVector(e){return e?.[Lg]===!0}constructor(e){var n,i,r;const s=e[0]instanceof ae?e.flatMap(a=>a.data):e;if(s.length===0||s.some(a=>!(a instanceof ue)))throw new TypeError("Vector constructor expects an Array of Data instances.");const o=(n=s[0])===null||n===void 0?void 0:n.type;switch(s.length){case 0:this._offsets=[0];break;case 1:{const{get:a,set:c,indexOf:l}=Rg[o.typeId],u=s[0];this.isValid=f=>jl(u,f),this.get=f=>a(u,f),this.set=(f,h)=>c(u,f,h),this.indexOf=f=>l(u,f),this._offsets=[0,u.length];break}default:Object.setPrototypeOf(this,Ng[o.typeId]),this._offsets=Mg(s);break}this.data=s,this.type=o,this.stride=Kt(o),this.numChildren=(r=(i=o.children)===null||i===void 0?void 0:i.length)!==null&&r!==void 0?r:0,this.length=this._offsets.at(-1)}get byteLength(){return this.data.reduce((e,n)=>e+n.byteLength,0)}get nullable(){return AA(this.data)}get nullCount(){return wg(this.data)}get ArrayType(){return this.type.ArrayType}get[Symbol.toStringTag](){return`${this.VectorName}<${this.type[Symbol.toStringTag]}>`}get VectorName(){return`${S[this.type.typeId]}Vector`}isValid(e){return!1}get(e){return null}at(e){return this.get(Gl(e,this.length))}set(e,n){}indexOf(e,n){return-1}includes(e,n){return this.indexOf(e,n)>-1}[Symbol.iterator](){return Wl.visit(this)}concat(...e){return new ae(this.data.concat(e.flatMap(n=>n.data).flat(Number.POSITIVE_INFINITY)))}slice(e,n){return new ae(_g(this,e,n,({data:i,_offsets:r},s,o)=>Tg(i,r,s,o)))}toJSON(){return[...this]}toArray(){const{type:e,data:n,length:i,stride:r,ArrayType:s}=this;switch(e.typeId){case S.Int:case S.Float:case S.Decimal:case S.Time:case S.Timestamp:switch(n.length){case 0:return new s;case 1:return n[0].values.subarray(0,i*r);default:return n.reduce((o,{values:a,length:c})=>(o.array.set(a.subarray(0,c*r),o.offset),o.offset+=c*r,o),{array:new s(i*r),offset:0}).array}}return[...this]}toString(){return`[${[...this].join(",")}]`}getChild(e){var n;return this.getChildAt((n=this.type.children)===null||n===void 0?void 0:n.findIndex(i=>i.name===e))}getChildAt(e){return e>-1&&e<this.numChildren?new ae(this.data.map(({children:n})=>n[e])):null}get isMemoized(){return ie.isDictionary(this.type)?this.data[0].dictionary.isMemoized:!1}memoize(){if(ie.isDictionary(this.type)){const e=new Xs(this.data[0].dictionary),n=this.data.map(i=>{const r=i.clone();return r.dictionary=e,r});return new ae(n)}return new Xs(this)}unmemoize(){if(ie.isDictionary(this.type)&&this.isMemoized){const e=this.data[0].dictionary.unmemoize(),n=this.data.map(i=>{const r=i.clone();return r.dictionary=e,r});return new ae(n)}return this}}Eg=Symbol.toStringTag;ae[Eg]=(t=>{t.type=ie.prototype,t.data=[],t.length=0,t.stride=1,t.numChildren=0,t._offsets=new Uint32Array([0]),t[Symbol.isConcatSpreadable]=!0,t[Lg]=!0;const e=Object.keys(S).map(n=>S[n]).filter(n=>typeof n=="number"&&n!==S.NONE);for(const n of e){const i=xt.getVisitFnByTypeId(n),r=Ot.getVisitFnByTypeId(n),s=qs.getVisitFnByTypeId(n);Rg[n]={get:i,set:r,indexOf:s},Ng[n]=Object.create(t,{isValid:{value:Ks(jl)},get:{value:Ks(xt.getVisitFnByTypeId(n))},set:{value:Ag(Ot.getVisitFnByTypeId(n))},indexOf:{value:Cg(qs.getVisitFnByTypeId(n))}})}return"Vector"})(ae.prototype);Object.defineProperty(ae,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===ae&&ae.isVector(e)}});class Xs extends ae{constructor(e){super(e.data);const n=this.get,i=this.set,r=this.slice,s=new Array(this.length);Object.defineProperty(this,"get",{value(o){const a=s[o];if(a!==void 0)return a;const c=n.call(this,o);return s[o]=c,c}}),Object.defineProperty(this,"set",{value(o,a){i.call(this,o,a),s[o]=a}}),Object.defineProperty(this,"slice",{value:(o,a)=>new Xs(r.call(this,o,a))}),Object.defineProperty(this,"isMemoized",{value:!0}),Object.defineProperty(this,"unmemoize",{value:()=>new ae(this.data)}),Object.defineProperty(this,"memoize",{value:()=>this})}}function Pg(t){if(t){if(t instanceof ue)return new ae([t]);if(t instanceof ae)return new ae(t.data);if(t.type instanceof ie)return new ae([Ee(t)]);if(Array.isArray(t))return new ae(t.flatMap(e=>LA(e)));if(ArrayBuffer.isView(t)){t instanceof DataView&&(t=new Uint8Array(t.buffer));const e={offset:0,length:t.length,nullCount:-1,data:t};if(t instanceof Int8Array)return new ae([Ee(Object.assign(Object.assign({},e),{type:new Mm}))]);if(t instanceof Int16Array)return new ae([Ee(Object.assign(Object.assign({},e),{type:new Tm}))]);if(t instanceof Int32Array)return new ae([Ee(Object.assign(Object.assign({},e),{type:new xl}))]);if(t instanceof BigInt64Array)return new ae([Ee(Object.assign(Object.assign({},e),{type:new Sl}))]);if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)return new ae([Ee(Object.assign(Object.assign({},e),{type:new Am}))]);if(t instanceof Uint16Array)return new ae([Ee(Object.assign(Object.assign({},e),{type:new Cm}))]);if(t instanceof Uint32Array)return new ae([Ee(Object.assign(Object.assign({},e),{type:new Im}))]);if(t instanceof BigUint64Array)return new ae([Ee(Object.assign(Object.assign({},e),{type:new Em}))]);if(t instanceof Float32Array)return new ae([Ee(Object.assign(Object.assign({},e),{type:new Lm}))]);if(t instanceof Float64Array)return new ae([Ee(Object.assign(Object.assign({},e),{type:new mo}))]);throw new Error("Unrecognized input")}}throw new Error("Unrecognized input")}function LA(t){return t instanceof ue?[t]:t instanceof ae?t.data:Pg(t).data}function RA(t){if(!t||t.length<=0)return function(r){return!0};let e="";const n=t.filter(i=>i===i);return n.length>0&&(e=`
    switch (x) {${n.map(i=>`
        case ${NA(i)}:`).join("")}
            return false;
    }`),t.length!==n.length&&(e=`if (x !== x) return false;
${e}`),new Function("x",`${e}
return true;`)}function NA(t){return typeof t!="bigint"?zn(t):`${zn(t)}n`}function ua(t,e){const n=Math.ceil(t)*e-1;return(n-n%64+64||64)/e}function Th(t,e=0){return t.length>=e?t.subarray(0,e):yT(new t.constructor(e),t,0)}class Hn{constructor(e,n=0,i=1){this.length=Math.ceil(n/i),this.buffer=new e(this.length),this.stride=i,this.BYTES_PER_ELEMENT=e.BYTES_PER_ELEMENT,this.ArrayType=e}get byteLength(){return Math.ceil(this.length*this.stride)*this.BYTES_PER_ELEMENT}get reservedLength(){return this.buffer.length/this.stride}get reservedByteLength(){return this.buffer.byteLength}set(e,n){return this}append(e){return this.set(this.length,e)}reserve(e){if(e>0){this.length+=e;const n=this.stride,i=this.length*n,r=this.buffer.length;i>=r&&this._resize(r===0?ua(i*1,this.BYTES_PER_ELEMENT):ua(i*2,this.BYTES_PER_ELEMENT))}return this}flush(e=this.length){e=ua(e*this.stride,this.BYTES_PER_ELEMENT);const n=Th(this.buffer,e);return this.clear(),n}clear(){return this.length=0,this.buffer=new this.ArrayType,this}_resize(e){return this.buffer=Th(this.buffer,e)}}class Pr extends Hn{last(){return this.get(this.length-1)}get(e){return this.buffer[e]}set(e,n){return this.reserve(e-this.length+1),this.buffer[e*this.stride]=n,this}}class Bg extends Pr{constructor(){super(Uint8Array,0,1/8),this.numValid=0}get numInvalid(){return this.length-this.numValid}get(e){return this.buffer[e>>3]>>e%8&1}set(e,n){const{buffer:i}=this.reserve(e-this.length+1),r=e>>3,s=e%8,o=i[r]>>s&1;return n?o===0&&(i[r]|=1<<s,++this.numValid):o===1&&(i[r]&=~(1<<s),--this.numValid),this}clear(){return this.numValid=0,super.clear()}}class Kl extends Pr{constructor(e){super(e.OffsetArrayType,1,1)}append(e){return this.set(this.length-1,e)}set(e,n){const i=this.length-1,r=this.reserve(e-i+1).buffer;return i<e++&&i>=0&&r.fill(r[i],i,e),r[e]=r[e-1]+n,this}flush(e=this.length-1){return e>this.length&&this.set(e-1,this.BYTES_PER_ELEMENT>4?BigInt(0):0),super.flush(e+1)}}class ht{static throughNode(e){throw new Error('"throughNode" not available in this environment')}static throughDOM(e){throw new Error('"throughDOM" not available in this environment')}constructor({type:e,nullValues:n}){this.length=0,this.finished=!1,this.type=e,this.children=[],this.nullValues=n,this.stride=Kt(e),this._nulls=new Bg,n&&n.length>0&&(this._isValid=RA(n))}toVector(){return new ae([this.flush()])}get ArrayType(){return this.type.ArrayType}get nullCount(){return this._nulls.numInvalid}get numChildren(){return this.children.length}get byteLength(){let e=0;const{_offsets:n,_values:i,_nulls:r,_typeIds:s,children:o}=this;return n&&(e+=n.byteLength),i&&(e+=i.byteLength),r&&(e+=r.byteLength),s&&(e+=s.byteLength),o.reduce((a,c)=>a+c.byteLength,e)}get reservedLength(){return this._nulls.reservedLength}get reservedByteLength(){let e=0;return this._offsets&&(e+=this._offsets.reservedByteLength),this._values&&(e+=this._values.reservedByteLength),this._nulls&&(e+=this._nulls.reservedByteLength),this._typeIds&&(e+=this._typeIds.reservedByteLength),this.children.reduce((n,i)=>n+i.reservedByteLength,e)}get valueOffsets(){return this._offsets?this._offsets.buffer:null}get values(){return this._values?this._values.buffer:null}get nullBitmap(){return this._nulls?this._nulls.buffer:null}get typeIds(){return this._typeIds?this._typeIds.buffer:null}append(e){return this.set(this.length,e)}isValid(e){return this._isValid(e)}set(e,n){return this.setValid(e,this.isValid(n))&&this.setValue(e,n),this}setValue(e,n){this._setValue(this,e,n)}setValid(e,n){return this.length=this._nulls.set(e,+n).length,n}addChild(e,n=`${this.numChildren}`){throw new Error(`Cannot append children to non-nested type "${this.type}"`)}getChildAt(e){return this.children[e]||null}flush(){let e,n,i,r;const{type:s,length:o,nullCount:a,_typeIds:c,_offsets:l,_values:u,_nulls:f}=this;(n=c?.flush(o))?r=l?.flush(o):(r=l?.flush(o))?e=u?.flush(l.last()):e=u?.flush(o),a>0&&(i=f?.flush(o));const h=this.children.map(d=>d.flush());return this.clear(),Ee({type:s,length:o,nullCount:a,children:h,child:h[0],data:e,typeIds:n,nullBitmap:i,valueOffsets:r})}finish(){this.finished=!0;for(const e of this.children)e.finish();return this}clear(){var e,n,i,r;this.length=0,(e=this._nulls)===null||e===void 0||e.clear(),(n=this._values)===null||n===void 0||n.clear(),(i=this._offsets)===null||i===void 0||i.clear(),(r=this._typeIds)===null||r===void 0||r.clear();for(const s of this.children)s.clear();return this}}ht.prototype.length=1;ht.prototype.stride=1;ht.prototype.children=null;ht.prototype.finished=!1;ht.prototype.nullValues=null;ht.prototype._isValid=()=>!0;class dn extends ht{constructor(e){super(e),this._values=new Pr(this.ArrayType,0,this.stride)}setValue(e,n){const i=this._values;return i.reserve(e-i.length+1),super.setValue(e,n)}}class Kn extends ht{constructor(e){super(e),this._pendingLength=0,this._offsets=new Kl(e.type)}setValue(e,n){const i=this._pending||(this._pending=new Map),r=i.get(e);r&&(this._pendingLength-=r.length),this._pendingLength+=n instanceof go?n[Fn].length:n.length,i.set(e,n)}setValid(e,n){return super.setValid(e,n)?!0:((this._pending||(this._pending=new Map)).set(e,void 0),!1)}clear(){return this._pendingLength=0,this._pending=void 0,super.clear()}flush(){return this._flush(),super.flush()}finish(){return this._flush(),super.finish()}_flush(){const e=this._pending,n=this._pendingLength;return this._pendingLength=0,this._pending=void 0,e&&e.size>0&&this._flushPending(e,n),this}}const Og=Symbol.for("apache-arrow/Schema"),Dg=Symbol.for("apache-arrow/Field");class Be{static isSchema(e){return e?.[Og]===!0}constructor(e=[],n,i,r=lc.V5){this.fields=e||[],this.metadata=n||new Map,i||(i=yc(this.fields)),this.dictionaries=i,this.metadataVersion=r}get[Symbol.toStringTag](){return"Schema"}get names(){return this.fields.map(e=>e.name)}toString(){return`Schema<{ ${this.fields.map((e,n)=>`${n}: ${e}`).join(", ")} }>`}select(e){const n=new Set(e),i=this.fields.filter(r=>n.has(r.name));return new Be(i,this.metadata)}selectAt(e){const n=e.map(i=>this.fields[i]).filter(Boolean);return new Be(n,this.metadata)}assign(...e){const n=e[0]instanceof Be?e[0]:Array.isArray(e[0])?new Be(e[0]):new Be(e),i=[...this.fields],r=fs(fs(new Map,this.metadata),n.metadata),s=n.fields.filter(a=>{const c=i.findIndex(l=>l.name===a.name);return~c?(i[c]=a.clone({metadata:fs(fs(new Map,i[c].metadata),a.metadata)}))&&!1:!0}),o=yc(s,new Map);return new Be([...i,...s],r,new Map([...this.dictionaries,...o]))}}Be.prototype.fields=null;Be.prototype.metadata=null;Be.prototype.dictionaries=null;Be.prototype[Og]=!0;Object.defineProperty(Be,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===Be&&Be.isSchema(e)}});class Ne{static isField(e){return e?.[Dg]===!0}static new(...e){let[n,i,r,s]=e;return e[0]&&typeof e[0]=="object"&&({name:n}=e[0],i===void 0&&(i=e[0].type),r===void 0&&(r=e[0].nullable),s===void 0&&(s=e[0].metadata)),new Ne(`${n}`,i,r,s)}constructor(e,n,i=!1,r){this.name=e,this.type=n,this.nullable=i,this.metadata=r||new Map}get typeId(){return this.type.typeId}get[Symbol.toStringTag](){return"Field"}toString(){return`${this.name}: ${this.type}`}clone(...e){let[n,i,r,s]=e;return!e[0]||typeof e[0]!="object"?[n=this.name,i=this.type,r=this.nullable,s=this.metadata]=e:{name:n=this.name,type:i=this.type,nullable:r=this.nullable,metadata:s=this.metadata}=e[0],Ne.new(n,i,r,s)}}Ne.prototype.type=null;Ne.prototype.name=null;Ne.prototype.nullable=null;Ne.prototype.metadata=null;Ne.prototype[Dg]=!0;Object.defineProperty(Ne,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===Ne&&Ne.isField(e)}});function fs(t,e){return new Map([...t||new Map,...e||new Map])}function yc(t,e=new Map){for(let n=-1,i=t.length;++n<i;){const s=t[n].type;if(ie.isDictionary(s)){if(!e.has(s.id))e.set(s.id,s.dictionary);else if(e.get(s.id)!==s.dictionary)throw new Error("Cannot create Schema containing two different dictionaries with the same Id")}s.children&&s.children.length>0&&yc(s.children,e)}return e}class Fg extends Kn{constructor(e){super(e),this._values=new Hn(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,n){return super.setValue(e,Te(n))}_flushPending(e,n){const i=this._offsets,r=this._values.reserve(n).buffer;let s=0;for(const[o,a]of e)if(a===void 0)i.set(o,0);else{const c=a.length;r.set(a,s),i.set(o,c),s+=c}}}class Ug extends Kn{constructor(e){super(e),this._values=new Hn(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,n){return super.setValue(e,Te(n))}_flushPending(e,n){const i=this._offsets,r=this._values.reserve(n).buffer;let s=0;for(const[o,a]of e)if(a===void 0)i.set(o,BigInt(0));else{const c=a.length;r.set(a,s),i.set(o,BigInt(c)),s+=c}}}class PA extends ht{constructor(e){super(e),this._values=new Bg}setValue(e,n){this._values.set(e,+n)}}class yo extends dn{}yo.prototype._setValue=km;class Vg extends yo{}Vg.prototype._setValue=Ml;class kg extends yo{}kg.prototype._setValue=Tl;class $g extends dn{}$g.prototype._setValue=zm;class BA extends ht{constructor({type:e,nullValues:n,dictionaryHashFunction:i}){super({type:new Ws(e.dictionary,e.indices,e.id,e.isOrdered)}),this._nulls=null,this._dictionaryOffset=0,this._keysToIndices=Object.create(null),this.indices=Ys({type:this.type.indices,nullValues:n}),this.dictionary=Ys({type:this.type.dictionary,nullValues:null}),typeof i=="function"&&(this.valueToKey=i)}get values(){return this.indices.values}get nullCount(){return this.indices.nullCount}get nullBitmap(){return this.indices.nullBitmap}get byteLength(){return this.indices.byteLength+this.dictionary.byteLength}get reservedLength(){return this.indices.reservedLength+this.dictionary.reservedLength}get reservedByteLength(){return this.indices.reservedByteLength+this.dictionary.reservedByteLength}isValid(e){return this.indices.isValid(e)}setValid(e,n){const i=this.indices;return n=i.setValid(e,n),this.length=i.length,n}setValue(e,n){const i=this._keysToIndices,r=this.valueToKey(n);let s=i[r];return s===void 0&&(i[r]=s=this._dictionaryOffset+this.dictionary.append(n).length-1),this.indices.setValue(e,s)}flush(){const e=this.type,n=this._dictionary,i=this.dictionary.toVector(),r=this.indices.flush().clone(e);return r.dictionary=n?n.concat(i):i,this.finished||(this._dictionaryOffset+=i.length),this._dictionary=r.dictionary,this.clear(),r}finish(){return this.indices.finish(),this.dictionary.finish(),this._dictionaryOffset=0,this._keysToIndices=Object.create(null),super.finish()}clear(){return this.indices.clear(),this.dictionary.clear(),super.clear()}valueToKey(e){return typeof e=="string"?e:`${e}`}}class Gg extends dn{}Gg.prototype._setValue=Dm;class OA extends ht{setValue(e,n){const[i]=this.children,r=e*this.stride;for(let s=-1,o=this.stride;++s<o;)i.set(r+s,n[s])}setValid(e,n){return super.setValid(e,n)||this.children[0].setValid((e+1)*this.stride-1,!1),n}addChild(e,n="0"){if(this.numChildren>0)throw new Error("FixedSizeListBuilder can only have one child.");const i=this.children.push(e);return this.type=new In(this.type.listSize,new Ne(n,e.type,!0)),i}}class vo extends dn{setValue(e,n){this._values.set(e,n)}}class DA extends vo{setValue(e,n){super.setValue(e,Pm(n))}}class FA extends vo{}class UA extends vo{}class Br extends dn{}Br.prototype._setValue=Km;class zg extends Br{}zg.prototype._setValue=Bl;class Hg extends Br{}Hg.prototype._setValue=Ol;class jg extends Br{}jg.prototype._setValue=Dl;class Li extends dn{}Li.prototype._setValue=qm;class Wg extends Li{}Wg.prototype._setValue=Fl;class Kg extends Li{}Kg.prototype._setValue=Ul;class qg extends Li{}qg.prototype._setValue=Vl;class Xg extends Li{}Xg.prototype._setValue=kl;class pn extends dn{setValue(e,n){this._values.set(e,n)}}class VA extends pn{}class kA extends pn{}class $A extends pn{}class GA extends pn{}class zA extends pn{}class HA extends pn{}class jA extends pn{}class WA extends pn{}class KA extends Kn{constructor(e){super(e),this._offsets=new Kl(e.type)}addChild(e,n="0"){if(this.numChildren>0)throw new Error("ListBuilder can only have one child.");return this.children[this.numChildren]=e,this.type=new cn(new Ne(n,e.type,!0)),this.numChildren-1}_flushPending(e){const n=this._offsets,[i]=this.children;for(const[r,s]of e)if(typeof s>"u")n.set(r,0);else{const o=s,a=o.length,c=n.set(r,a).buffer[r];for(let l=-1;++l<a;)i.set(c+l,o[l])}}}class qA extends Kn{constructor(e){super(e),this._offsets=new Kl(e.type)}addChild(e,n="0"){if(this.numChildren>0)throw new Error("LargeListBuilder can only have one child.");return this.children[this.numChildren]=e,this.type=new dc(new Ne(n,e.type,!0)),this.numChildren-1}_flushPending(e){const n=this._offsets,[i]=this.children;for(const[r,s]of e)if(typeof s>"u")n.set(r,BigInt(0));else{const o=s,a=o.length,c=et(n.set(r,BigInt(a)).buffer[r]);for(let l=-1;++l<a;)i.set(c+l,o[l])}}}class XA extends Kn{set(e,n){return super.set(e,n)}setValue(e,n){const i=n instanceof Map?n:new Map(Object.entries(n)),r=this._pending||(this._pending=new Map),s=r.get(e);s&&(this._pendingLength-=s.size),this._pendingLength+=i.size,r.set(e,i)}addChild(e,n=`${this.numChildren}`){if(this.numChildren>0)throw new Error("ListBuilder can only have one child.");return this.children[this.numChildren]=e,this.type=new mc(new Ne(n,e.type,!0),this.type.keysSorted),this.numChildren-1}_flushPending(e){const n=this._offsets,[i]=this.children;for(const[r,s]of e)if(s===void 0)n.set(r,0);else{let{[r]:o,[r+1]:a}=n.set(r,s.size).buffer;for(const c of s.entries())if(i.set(o,c),++o>=a)break}}}class YA extends ht{setValue(e,n){}setValid(e,n){return this.length=Math.max(e+1,this.length),n}}class ZA extends ht{setValue(e,n){const{children:i,type:r}=this;switch(Array.isArray(n)||n.constructor){case!0:return r.children.forEach((s,o)=>i[o].set(e,n[o]));case Map:return r.children.forEach((s,o)=>i[o].set(e,n.get(s.name)));default:return r.children.forEach((s,o)=>i[o].set(e,n[s.name]))}}setValid(e,n){return super.setValid(e,n)||this.children.forEach(i=>i.setValid(e,n)),n}addChild(e,n=`${this.numChildren}`){const i=this.children.push(e);return this.type=new Tt([...this.type.children,new Ne(n,e.type,!0)]),i}}class Ri extends dn{}Ri.prototype._setValue=$m;class Yg extends Ri{}Yg.prototype._setValue=Al;class Zg extends Ri{}Zg.prototype._setValue=Cl;class Jg extends Ri{}Jg.prototype._setValue=Il;class Qg extends Ri{}Qg.prototype._setValue=El;class Ni extends dn{}Ni.prototype._setValue=Gm;class e0 extends Ni{}e0.prototype._setValue=Ll;class t0 extends Ni{}t0.prototype._setValue=Rl;class n0 extends Ni{}n0.prototype._setValue=Nl;class i0 extends Ni{}i0.prototype._setValue=Pl;class ql extends ht{constructor(e){super(e),this._typeIds=new Pr(Int8Array,0,1),typeof e.valueToChildTypeId=="function"&&(this._valueToChildTypeId=e.valueToChildTypeId)}get typeIdToChildIndex(){return this.type.typeIdToChildIndex}append(e,n){return this.set(this.length,e,n)}set(e,n,i){return i===void 0&&(i=this._valueToChildTypeId(this,n,e)),this.setValue(e,n,i),this}setValue(e,n,i){this._typeIds.set(e,i);const r=this.type.typeIdToChildIndex[i],s=this.children[r];s?.set(e,n),this.length=Math.max(e+1,this.length)}addChild(e,n=`${this.children.length}`){const i=this.children.push(e),{type:{children:r,mode:s,typeIds:o}}=this,a=[...r,new Ne(n,e.type)];return this.type=new pc(s,[...o,i],a),i}_valueToChildTypeId(e,n,i){throw new Error("Cannot map UnionBuilder value to child typeId. Pass the `childTypeId` as the second argument to unionBuilder.append(), or supply a `valueToChildTypeId` function as part of the UnionBuilder constructor options.")}}class JA extends ql{}class QA extends ql{constructor(e){super(e),this._offsets=new Pr(Int32Array)}setValue(e,n,i){const r=this._typeIds.set(e,i).buffer[e],s=this.getChildAt(this.type.typeIdToChildIndex[r]),o=this._offsets.set(e,s.length).buffer[e];s?.set(o,n),this.length=Math.max(e+1,this.length)}}class r0 extends Kn{constructor(e){super(e),this._values=new Hn(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,n){return super.setValue(e,Ii(n))}_flushPending(e,n){}}r0.prototype._flushPending=Fg.prototype._flushPending;class s0 extends Kn{constructor(e){super(e),this._values=new Hn(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,n){return super.setValue(e,Ii(n))}_flushPending(e,n){}}s0.prototype._flushPending=Ug.prototype._flushPending;class o0 extends ht{constructor(e){super(e),this._variadicBuffers=[],this._currentBuffer=null,this._currentBufferIndex=0,this._currentBufferOffset=0,this._bufferSize=32*1024*1024,this._views=new Hn(Uint8Array)}get byteLength(){let e=0;this._views&&(e+=this._views.byteLength),this._nulls&&(e+=this._nulls.byteLength);for(const n of this._variadicBuffers)e+=n.byteLength;return this._currentBuffer&&(e+=this._currentBuffer.byteLength),e}setValue(e,n){return this.writeBinaryValue(e,this.encodeValue(n))}writeBinaryValue(e,n){const i=n.length,r=(e+1)*_e.ELEMENT_WIDTH,s=this._views.length;r>s&&this._views.reserve(r-s);const o=this._views.buffer,a=e*_e.ELEMENT_WIDTH,c=new DataView(o.buffer,o.byteOffset+a,_e.ELEMENT_WIDTH);if(c.setInt32(_e.LENGTH_OFFSET,i,!0),i<=_e.INLINE_CAPACITY){o.set(n,a+_e.INLINE_OFFSET);for(let l=i;l<_e.INLINE_CAPACITY;l++)o[a+_e.INLINE_OFFSET+l]=0}else{const l=new DataView(n.buffer,n.byteOffset,Math.min(4,i));c.setUint32(_e.INLINE_OFFSET,l.getUint32(0,!0),!0),(!this._currentBuffer||this._currentBufferOffset+i>this._bufferSize)&&(this._currentBuffer&&this._variadicBuffers.push(this._currentBuffer.buffer.slice(0,this._currentBufferOffset)),this._currentBuffer=new Hn(Uint8Array),this._currentBufferIndex=this._variadicBuffers.length,this._currentBufferOffset=0),this._currentBuffer.reserve(i).buffer.set(n,this._currentBufferOffset),c.setInt32(_e.BUFFER_INDEX_OFFSET,this._currentBufferIndex,!0),c.setInt32(_e.BUFFER_OFFSET_OFFSET,this._currentBufferOffset,!0),this._currentBufferOffset+=i}return this}encodeValue(e){return Te(e)}setValid(e,n){const i=(e+1)*_e.ELEMENT_WIDTH,r=this._views.length;i>r&&this._views.reserve(i-r);const s=super.setValid(e,n);if(!s){const o=this._views.buffer,a=e*_e.ELEMENT_WIDTH;for(let c=0;c<_e.ELEMENT_WIDTH;c++)o[a+c]=0}return s}clear(){return this._variadicBuffers=[],this._currentBuffer=null,this._currentBufferIndex=0,this._currentBufferOffset=0,this._views.clear(),super.clear()}flush(){const{type:e,length:n,nullCount:i,_views:r,_nulls:s}=this;this._currentBuffer&&this._currentBufferOffset>0&&(this._variadicBuffers.push(this._currentBuffer.buffer.slice(0,this._currentBufferOffset)),this._currentBuffer=null,this._currentBufferOffset=0);const o=r.flush(n*_e.ELEMENT_WIDTH),a=i>0?s.flush(n):void 0,c=this._variadicBuffers.slice();return this._variadicBuffers=[],this._currentBufferIndex=0,this.clear(),Ee({type:e,length:n,nullCount:i,nullBitmap:a,views:o,variadicBuffers:c})}finish(){return this.finished=!0,this}}class eC extends o0{constructor(e){super(e)}setValue(e,n){return this.writeBinaryValue(e,Ii(n))}}class tC extends he{visitNull(){return YA}visitBool(){return PA}visitInt(){return pn}visitInt8(){return VA}visitInt16(){return kA}visitInt32(){return $A}visitInt64(){return GA}visitUint8(){return zA}visitUint16(){return HA}visitUint32(){return jA}visitUint64(){return WA}visitFloat(){return vo}visitFloat16(){return DA}visitFloat32(){return FA}visitFloat64(){return UA}visitUtf8(){return r0}visitLargeUtf8(){return s0}visitBinary(){return Fg}visitLargeBinary(){return Ug}visitFixedSizeBinary(){return Gg}visitDate(){return yo}visitDateDay(){return Vg}visitDateMillisecond(){return kg}visitTimestamp(){return Ri}visitTimestampSecond(){return Yg}visitTimestampMillisecond(){return Zg}visitTimestampMicrosecond(){return Jg}visitTimestampNanosecond(){return Qg}visitTime(){return Ni}visitTimeSecond(){return e0}visitTimeMillisecond(){return t0}visitTimeMicrosecond(){return n0}visitTimeNanosecond(){return i0}visitDecimal(){return $g}visitList(){return KA}visitLargeList(){return qA}visitStruct(){return ZA}visitUnion(){return ql}visitDenseUnion(){return QA}visitSparseUnion(){return JA}visitDictionary(){return BA}visitInterval(){return Br}visitIntervalDayTime(){return zg}visitIntervalYearMonth(){return Hg}visitIntervalMonthDayNano(){return jg}visitDuration(){return Li}visitDurationSecond(){return Wg}visitDurationMillisecond(){return Kg}visitDurationMicrosecond(){return qg}visitDurationNanosecond(){return Xg}visitFixedSizeList(){return OA}visitMap(){return XA}visitBinaryView(){return o0}visitUtf8View(){return eC}}const nC=new tC;class X extends he{compareSchemas(e,n){return e===n||n instanceof e.constructor&&this.compareManyFields(e.fields,n.fields)}compareManyFields(e,n){return e===n||Array.isArray(e)&&Array.isArray(n)&&e.length===n.length&&e.every((i,r)=>this.compareFields(i,n[r]))}compareFields(e,n){return e===n||n instanceof e.constructor&&e.name===n.name&&e.nullable===n.nullable&&this.visit(e.type,n.type)}}function dt(t,e){return e instanceof t.constructor}function mn(t,e){return t===e||dt(t,e)}function gn(t,e){return t===e||dt(t,e)&&t.bitWidth===e.bitWidth&&t.isSigned===e.isSigned}function _o(t,e){return t===e||dt(t,e)&&t.precision===e.precision}function iC(t,e){return t===e||dt(t,e)&&t.byteWidth===e.byteWidth}function Xl(t,e){return t===e||dt(t,e)&&t.unit===e.unit}function Or(t,e){return t===e||dt(t,e)&&t.unit===e.unit&&t.timezone===e.timezone}function Dr(t,e){return t===e||dt(t,e)&&t.unit===e.unit&&t.bitWidth===e.bitWidth}function a0(t,e){return t===e||dt(t,e)&&t.children.length===e.children.length&&ln.compareManyFields(t.children,e.children)}function rC(t,e){return t===e||dt(t,e)&&t.children.length===e.children.length&&ln.compareManyFields(t.children,e.children)}function Yl(t,e){return t===e||dt(t,e)&&t.mode===e.mode&&t.typeIds.every((n,i)=>n===e.typeIds[i])&&ln.compareManyFields(t.children,e.children)}function sC(t,e){return t===e||dt(t,e)&&t.id===e.id&&t.isOrdered===e.isOrdered&&ln.visit(t.indices,e.indices)&&ln.visit(t.dictionary,e.dictionary)}function xo(t,e){return t===e||dt(t,e)&&t.unit===e.unit}function Fr(t,e){return t===e||dt(t,e)&&t.unit===e.unit}function oC(t,e){return t===e||dt(t,e)&&t.listSize===e.listSize&&t.children.length===e.children.length&&ln.compareManyFields(t.children,e.children)}function aC(t,e){return t===e||dt(t,e)&&t.keysSorted===e.keysSorted&&t.children.length===e.children.length&&ln.compareManyFields(t.children,e.children)}X.prototype.visitNull=mn;X.prototype.visitBool=mn;X.prototype.visitInt=gn;X.prototype.visitInt8=gn;X.prototype.visitInt16=gn;X.prototype.visitInt32=gn;X.prototype.visitInt64=gn;X.prototype.visitUint8=gn;X.prototype.visitUint16=gn;X.prototype.visitUint32=gn;X.prototype.visitUint64=gn;X.prototype.visitFloat=_o;X.prototype.visitFloat16=_o;X.prototype.visitFloat32=_o;X.prototype.visitFloat64=_o;X.prototype.visitUtf8=mn;X.prototype.visitLargeUtf8=mn;X.prototype.visitUtf8View=mn;X.prototype.visitBinary=mn;X.prototype.visitLargeBinary=mn;X.prototype.visitBinaryView=mn;X.prototype.visitFixedSizeBinary=iC;X.prototype.visitDate=Xl;X.prototype.visitDateDay=Xl;X.prototype.visitDateMillisecond=Xl;X.prototype.visitTimestamp=Or;X.prototype.visitTimestampSecond=Or;X.prototype.visitTimestampMillisecond=Or;X.prototype.visitTimestampMicrosecond=Or;X.prototype.visitTimestampNanosecond=Or;X.prototype.visitTime=Dr;X.prototype.visitTimeSecond=Dr;X.prototype.visitTimeMillisecond=Dr;X.prototype.visitTimeMicrosecond=Dr;X.prototype.visitTimeNanosecond=Dr;X.prototype.visitDecimal=mn;X.prototype.visitList=a0;X.prototype.visitLargeList=a0;X.prototype.visitStruct=rC;X.prototype.visitUnion=Yl;X.prototype.visitDenseUnion=Yl;X.prototype.visitSparseUnion=Yl;X.prototype.visitDictionary=sC;X.prototype.visitInterval=xo;X.prototype.visitIntervalDayTime=xo;X.prototype.visitIntervalYearMonth=xo;X.prototype.visitIntervalMonthDayNano=xo;X.prototype.visitDuration=Fr;X.prototype.visitDurationSecond=Fr;X.prototype.visitDurationMillisecond=Fr;X.prototype.visitDurationMicrosecond=Fr;X.prototype.visitDurationNanosecond=Fr;X.prototype.visitFixedSizeList=oC;X.prototype.visitMap=aC;const ln=new X;function cC(t,e){return ln.compareSchemas(t,e)}function lC(t,e){return ln.visit(t,e)}function Ys(t){const e=t.type,n=new(nC.getVisitFn(e)())(t);if(e.children&&e.children.length>0){const i=t.children||[],r={nullValues:t.nullValues},s=Array.isArray(i)?((o,a)=>i[a]||r):(({name:o})=>i[o]||r);for(const[o,a]of e.children.entries()){const{type:c}=a,l=s(a,o);n.children.push(Ys(Object.assign(Object.assign({},l),{type:c})))}}return n}function c0(t,e){if(t instanceof ue||t instanceof ae||t.type instanceof ie||ArrayBuffer.isView(t))return Pg(t);const n={type:e??Cs(t),nullValues:[null]},i=[...uC(n)(t)],r=i.length===1?i[0]:i.reduce((s,o)=>s.concat(o));return ie.isDictionary(r.type)?r.memoize():r}function Cs(t){if(t.length===0)return new vr;let e=0,n=0,i=0,r=0,s=0,o=0,a=0,c=0;for(const l of t){if(l==null){++e;continue}switch(typeof l){case"bigint":++o;continue;case"boolean":++a;continue;case"number":++r;continue;case"string":++s;continue;case"object":Array.isArray(l)?++n:Object.prototype.toString.call(l)==="[object Date]"?++c:++i;continue}throw new TypeError("Unable to infer Vector type from input values, explicit type declaration expected.")}if(r+e===t.length)return new mo;if(s+e===t.length)return new Ws(new uc,new xl);if(o+e===t.length)return new Sl;if(a+e===t.length)return new fc;if(c+e===t.length)return new TT;if(n+e===t.length){const l=t,u=Cs(l[l.findIndex(f=>f!=null)]);if(l.every(f=>f==null||lC(u,Cs(f))))return new cn(new Ne("",u,!0))}else if(i+e===t.length){const l=new Map;for(const u of t)for(const f of Object.keys(u))!l.has(f)&&u[f]!=null&&l.set(f,new Ne(f,Cs([u[f]]),!0));return new Tt([...l.values()])}throw new TypeError("Unable to infer Vector type from input values, explicit type declaration expected.")}function uC(t){const{["queueingStrategy"]:e="count"}=t,{["highWaterMark"]:n=e!=="bytes"?Number.POSITIVE_INFINITY:Math.pow(2,14)}=t,i=e!=="bytes"?"length":"byteLength";return function*(r){let s=0;const o=Ys(t);for(const a of r)o.append(a)[i]>=n&&++s&&(yield o.toVector());(o.finish().length>0||s===0)&&(yield o.toVector())}}function fa(t,e){return fC(t,e.map(n=>n.data.concat()))}function fC(t,e){const n=[...t.fields],i=[],r={numBatches:e.reduce((f,h)=>Math.max(f,h.length),0)};let s=0,o=0,a=-1;const c=e.length;let l,u=[];for(;r.numBatches-- >0;){for(o=Number.POSITIVE_INFINITY,a=-1;++a<c;)u[a]=l=e[a].shift(),o=Math.min(o,l?l.length:o);Number.isFinite(o)&&(u=hC(n,o,u,e,r),o>0&&(i[s++]=Ee({type:new Tt(n),length:o,nullCount:0,children:u.slice()})))}return[t=t.assign(n),i.map(f=>new rt(t,f))]}function hC(t,e,n,i,r){var s;const o=(e+63&-64)>>3;for(let a=-1,c=i.length;++a<c;){const l=n[a],u=l?.length;if(u>=e)u===e?n[a]=l:(n[a]=l.slice(0,e),r.numBatches=Math.max(r.numBatches,i[a].unshift(l.slice(e,u-e))));else{const f=t[a];t[a]=f.clone({nullable:!0}),n[a]=(s=l?._changeLengthAndBackfillNullBitmap(e))!==null&&s!==void 0?s:Ee({type:f.type,length:e,nullCount:e,nullBitmap:new Uint8Array(o)})}}return n}var l0;const u0=Symbol.for("apache-arrow/Table");class _t{static isTable(e){return e?.[u0]===!0}constructor(...e){var n,i;if(e.length===0)return this.batches=[],this.schema=new Be([]),this._offsets=[0],this;let r,s;e[0]instanceof Be&&(r=e.shift()),e.at(-1)instanceof Uint32Array&&(s=e.pop());const o=c=>{if(c){if(c instanceof rt)return[c];if(c instanceof _t)return c.batches;if(c instanceof ue){if(c.type instanceof Tt)return[new rt(new Be(c.type.children),c)]}else{if(Array.isArray(c))return c.flatMap(l=>o(l));if(typeof c[Symbol.iterator]=="function")return[...c].flatMap(l=>o(l));if(typeof c=="object"){const l=Object.keys(c),u=l.map(d=>new ae([c[d]])),f=r??new Be(l.map((d,p)=>new Ne(String(d),u[p].type,u[p].nullable))),[,h]=fa(f,u);return h.length===0?[new rt(c)]:h}}}return[]},a=e.flatMap(c=>o(c));if(r=(i=r??((n=a[0])===null||n===void 0?void 0:n.schema))!==null&&i!==void 0?i:new Be([]),!(r instanceof Be))throw new TypeError("Table constructor expects a [Schema, RecordBatch[]] pair.");for(const c of a){if(!(c instanceof rt))throw new TypeError("Table constructor expects a [Schema, RecordBatch[]] pair.");if(!cC(r,c.schema))throw new TypeError("Table and inner RecordBatch schemas must be equivalent.")}this.schema=r,this.batches=a,this._offsets=s??Mg(this.data)}get data(){return this.batches.map(({data:e})=>e)}get numCols(){return this.schema.fields.length}get numRows(){return this.data.reduce((e,n)=>e+n.length,0)}get nullCount(){return this._nullCount===-1&&(this._nullCount=wg(this.data)),this._nullCount}isValid(e){return!1}get(e){return null}at(e){return this.get(Gl(e,this.numRows))}set(e,n){}indexOf(e,n){return-1}[Symbol.iterator](){return this.batches.length>0?Wl.visit(new ae(this.data)):new Array(0)[Symbol.iterator]()}toArray(){return[...this]}toString(){return`[
  ${this.toArray().join(`,
  `)}
]`}concat(...e){const n=this.schema,i=this.data.concat(e.flatMap(({data:r})=>r));return new _t(n,i.map(r=>new rt(n,r)))}slice(e,n){const i=this.schema;[e,n]=_g({length:this.numRows},e,n);const r=Tg(this.data,this._offsets,e,n);return new _t(i,r.map(s=>new rt(i,s)))}getChild(e){return this.getChildAt(this.schema.fields.findIndex(n=>n.name===e))}getChildAt(e){if(e>-1&&e<this.schema.fields.length){const n=this.data.map(i=>i.children[e]);if(n.length===0){const{type:i}=this.schema.fields[e],r=Ee({type:i,length:0,nullCount:0});n.push(r._changeLengthAndBackfillNullBitmap(this.numRows))}return new ae(n)}return null}setChild(e,n){var i;return this.setChildAt((i=this.schema.fields)===null||i===void 0?void 0:i.findIndex(r=>r.name===e),n)}setChildAt(e,n){let i=this.schema,r=[...this.batches];if(e>-1&&e<this.numCols){n||(n=new ae([Ee({type:new vr,length:this.numRows})]));const s=i.fields.slice(),o=s[e].clone({type:n.type}),a=this.schema.fields.map((c,l)=>this.getChildAt(l));[s[e],a[e]]=[o,n],[i,r]=fa(i,a)}return new _t(i,r)}select(e){const n=this.schema.fields.reduce((i,r,s)=>i.set(r.name,s),new Map);return this.selectAt(e.map(i=>n.get(i)).filter(i=>i>-1))}selectAt(e){const n=this.schema.selectAt(e),i=this.batches.map(r=>r.selectAt(e));return new _t(n,i)}assign(e){const n=this.schema.fields,[i,r]=e.schema.fields.reduce((a,c,l)=>{const[u,f]=a,h=n.findIndex(d=>d.name===c.name);return~h?f[h]=l:u.push(l),a},[[],[]]),s=this.schema.assign(e.schema),o=[...n.map((a,c)=>[c,r[c]]).map(([a,c])=>c===void 0?this.getChildAt(a):e.getChildAt(c)),...i.map(a=>e.getChildAt(a))].filter(Boolean);return new _t(...fa(s,o))}}l0=Symbol.toStringTag;_t[l0]=(t=>(t.schema=null,t.batches=[],t._offsets=new Uint32Array([0]),t._nullCount=-1,t[Symbol.isConcatSpreadable]=!0,t[u0]=!0,t.isValid=Ks(jl),t.get=Ks(xt.getVisitFn(S.Struct)),t.set=Ag(Ot.getVisitFn(S.Struct)),t.indexOf=Cg(qs.getVisitFn(S.Struct)),"Table"))(_t.prototype);Object.defineProperty(_t,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===_t&&_t.isTable(e)}});function Ah(t){const e={},n=Object.entries(t);for(const[i,r]of n)e[i]=c0(r);return new _t(e)}var f0;const h0=Symbol.for("apache-arrow/RecordBatch");class rt{static isRecordBatch(e){return e?.[h0]===!0}constructor(...e){switch(e.length){case 3:case 2:{if([this.schema]=e,!(this.schema instanceof Be))throw new TypeError("RecordBatch constructor expects a [Schema, Data] pair.");if([,this.data=Ee({nullCount:0,type:new Tt(this.schema.fields),children:this.schema.fields.map(n=>Ee({type:n.type,nullCount:0}))}),this._metadata=new Map]=e,!(this.data instanceof ue))throw new TypeError("RecordBatch constructor expects a [Schema, Data] pair.");[this.schema,this.data]=Ch(this.schema,this.data.children,this.data.length);break}case 1:{const[n]=e,{fields:i,children:r,length:s}=Object.keys(n).reduce((c,l,u)=>(c.children[u]=n[l],c.length=Math.max(c.length,n[l].length),c.fields[u]=Ne.new({name:l,type:n[l].type,nullable:!0}),c),{length:0,fields:new Array,children:new Array}),o=new Be(i),a=Ee({type:new Tt(i),length:s,children:r,nullCount:0});[this.schema,this.data]=Ch(o,a.children,s),this._metadata=new Map;break}default:throw new TypeError("RecordBatch constructor expects an Object mapping names to child Data, or a [Schema, Data] pair.")}}get metadata(){return this._metadata}get dictionaries(){return this._dictionaries||(this._dictionaries=d0(this.schema.fields,this.data.children))}get numCols(){return this.schema.fields.length}get numRows(){return this.data.length}get nullCount(){return this.data.nullCount}isValid(e){return this.data.getValid(e)}get(e){return xt.visit(this.data,e)}at(e){return this.get(Gl(e,this.numRows))}set(e,n){return Ot.visit(this.data,e,n)}indexOf(e,n){return qs.visit(this.data,e,n)}[Symbol.iterator](){return Wl.visit(new ae([this.data]))}toArray(){return[...this]}concat(...e){return new _t(this.schema,[this,...e])}slice(e,n){const[i]=new ae([this.data]).slice(e,n).data;return new rt(this.schema,i,this._metadata)}getChild(e){var n;return this.getChildAt((n=this.schema.fields)===null||n===void 0?void 0:n.findIndex(i=>i.name===e))}getChildAt(e){return e>-1&&e<this.schema.fields.length?new ae([this.data.children[e]]):null}setChild(e,n){var i;return this.setChildAt((i=this.schema.fields)===null||i===void 0?void 0:i.findIndex(r=>r.name===e),n)}setChildAt(e,n){let i=this.schema,r=this.data;if(e>-1&&e<this.numCols){n||(n=new ae([Ee({type:new vr,length:this.numRows})]));const s=i.fields.slice(),o=r.children.slice(),a=s[e].clone({type:n.type});[s[e],o[e]]=[a,n.data[0]],i=new Be(s,new Map(this.schema.metadata)),r=Ee({type:new Tt(s),length:r.length,children:o})}return new rt(i,r,this._metadata)}select(e){const n=this.schema.select(e),i=new Tt(n.fields),r=[];for(const s of e){const o=this.schema.fields.findIndex(a=>a.name===s);~o&&(r[o]=this.data.children[o])}return new rt(n,Ee({type:i,length:this.numRows,children:r}),this._metadata)}selectAt(e){const n=this.schema.selectAt(e),i=e.map(s=>this.data.children[s]).filter(Boolean),r=Ee({type:new Tt(n.fields),length:this.numRows,children:i});return new rt(n,r,this._metadata)}}f0=Symbol.toStringTag;rt[f0]=(t=>(t._nullCount=-1,t[Symbol.isConcatSpreadable]=!0,t[h0]=!0,"RecordBatch"))(rt.prototype);Object.defineProperty(rt,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===rt&&rt.isRecordBatch(e)}});function Ch(t,e,n=e.reduce((i,r)=>Math.max(i,r.length),0)){var i;const r=[...t.fields],s=[...e],o=(n+63&-64)>>3;for(const[a,c]of t.fields.entries()){const l=e[a];(!l||l.length!==n)&&(r[a]=c.clone({nullable:!0}),s[a]=(i=l?._changeLengthAndBackfillNullBitmap(n))!==null&&i!==void 0?i:Ee({type:c.type,length:n,nullCount:n,nullBitmap:new Uint8Array(o)}))}return[t.assign(r),Ee({type:new Tt(r),length:n,children:s})]}function d0(t,e,n=new Map){var i,r;if(((i=t?.length)!==null&&i!==void 0?i:0)>0&&t?.length===e?.length)for(let s=-1,o=t.length;++s<o;){const{type:a}=t[s],c=e[s];for(const l of[c,...((r=c?.dictionary)===null||r===void 0?void 0:r.data)||[]])d0(a.children,l?.children,n);if(ie.isDictionary(a)){const{id:l}=a;if(!n.has(l))c?.dictionary&&n.set(l,c.dictionary);else if(n.get(l)!==c.dictionary)throw new Error("Cannot create Schema containing two different dictionaries with the same Id")}}return n}const Ih=new WeakMap;function Ur(t,e){let n=Ih.get(t);if(n||(n=new Array(t.length),Ih.set(t,n)),e in n)return n[e];const i=t.geometryColumn??"geometry",r={};for(const o of t.arrow.schema.fields){if(o.name===i)continue;const a=t.arrow.getChild(o.name)?.get(e);if(a!=null)if(o.type instanceof Tt&&o.name==="properties")for(const[c,l]of Object.entries(a))l!==null&&l!==""&&(r[c]=l);else r[o.name]=a}const s=Object.keys(r).length>0?r:null;return n[e]=s,s}function dC(t){return typeof t.build=="function"&&typeof t.draw=="function"&&typeof t.pick=="function"&&typeof t.destroy=="function"}function pC(t,e,n,i,{longitude:r,latitude:s}){const o=t.unproject(n),a=e.unproject(i);if(![...o,...a].every(Number.isFinite))return{};if(!t.projection){const[l,u]=Lt(o),[f,h]=Lt(a);if(!Eh(t,l,u)||!Eh(e,f,h))return{};const[d,p]=Lt([r,s]);return[r,s]=kn([d+l-f,p+u-h]),{longitude:r,latitude:s}}let c=o[0]-a[0];return t.projection==="globe"&&(c-=360*Math.round(c/360)),{longitude:r+c,latitude:s+o[1]-a[1]}}function Eh(t,e,n){const i=t.viewProjectionMatrix;return n>=0&&n<=512&&i[3]*e+i[7]*n+i[15]>0}function mC([[t,e],[n,i]],r,s){const o=r.width/r.dpr,a=r.height/r.dpr;if(r.projection!=="simple"&&n<t&&(n+=360),!r.projection){const f=new Ba({width:o,height:a}).fitBounds([[t,e],[n,i]],{padding:s});return{longitude:f.longitude,latitude:f.latitude,zoom:f.zoom,bearing:0,pitch:0}}const c={longitude:(t+n)/2,latitude:(e+i)/2,zoom:0,bearing:0,pitch:0};let l=n-t,u=i-e;if(r.projection==="globe"){const f=new xi(c,o,a,1);if(n-t>180||i-e>=180)l=u=2*f.radius;else{l=u=0;for(const h of[t,c.longitude,n])for(const d of[e,c.latitude,i]){const[p,m]=f.project([h,d]);l=Math.max(l,2*Math.abs(p-o/2)),u=Math.max(u,2*Math.abs(m-a/2))}}}return c.zoom=Math.min(24,Math.log2(Math.min(Math.max(1,o-s*2)/l,Math.max(1,a-s*2)/u))),c}function gC(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)&&"value"in t}function bC(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)&&"field"in t}function yC(t){const e=t.startsWith("properties.")?t.slice(11):t,n=e.split(".");if(e.length===0||n.some(i=>i.length===0))throw new Error("[l7] channel.field 必须是非空点路径");return n}function vC(t,e){let n=t;for(const i of e){if(typeof n!="object"||n===null)return;n=n[i]}return n}function qi(t){if("fallback"in t)return t.fallback;if(t.scale&&"unknown"in t.scale)return t.scale.unknown;throw new Error(`[l7] 字段 ${t.field} 的值无法映射，且未配置 fallback 或 scale.unknown`)}function _C(t,e){if(e){if(e.length!==2||e.some(r=>typeof r!="number"||!Number.isFinite(r)))throw new Error("[l7] 连续比例尺 domain 必须是两个有限数字");return[e[0],e[1]]}let n=1/0,i=-1/0;for(const r of t)typeof r!="number"||!Number.isFinite(r)||(r<n&&(n=r),r>i&&(i=r));if(!Number.isFinite(n))throw new Error("[l7] 数值比例尺没有可用数值");return[n,i]}function xC(t,e){let n=0,i=t.length;for(;n<i;){const r=n+i>>>1;e>=t[r]?n=r+1:i=r}return n}function ha(t,e){return e==="log"?Math.log(t):e==="sqrt"?Math.sign(t)*Math.sqrt(Math.abs(t)):t}function SC(t,e,n){if(typeof t=="number"&&typeof e=="number")return t+(e-t)*n;if((typeof t=="string"&&t.startsWith("#")||Array.isArray(t))&&(typeof e=="string"&&e.startsWith("#")||Array.isArray(e))){const r=Ct(t),s=Ct(e);return r.map((o,a)=>Math.max(0,Math.min(1,o+(s[a]-o)*n)))}return n<.5?t:e}function wC(t,e){if(t.length===0)throw new Error("[l7] scale.range 不能为空");if(t.length===1)return t[0];const n=e*(t.length-1),i=Math.max(0,Math.min(t.length-2,Math.floor(n)));return SC(t[i],t[i+1],n-i)}function MC(t,e){const n=e.scale;if(!n||n.type==null||n.type==="identity"){if(n?.domain||n?.range)throw new Error("[l7] identity 比例尺不接受 domain/range；请显式设置 scale.type");return t.map(l=>l??qi(e))}const i=n.type,r=n.range;if(!r||r.length===0)throw new Error(`[l7] ${i} 比例尺需要非空 range`);if(i==="ordinal"){const l=n.domain??[...new Set(t.filter(f=>f!=null))];if(l.some(f=>typeof f!="string"&&typeof f!="boolean"&&!(typeof f=="number"&&Number.isFinite(f))))throw new Error("[l7] ordinal 比例尺 domain 只能包含字符串、有限数字或布尔值");if(new Set(l).size!==l.length)throw new Error("[l7] ordinal 比例尺 domain 不能包含重复值");const u=new Map(l.map((f,h)=>[f,h]));return t.map(f=>{const h=u.get(f);return h===void 0?qi(e):r[h%r.length]})}if(i==="threshold"){const l=n.domain;if(!l||l.some(u=>typeof u!="number"||!Number.isFinite(u)))throw new Error("[l7] threshold 比例尺需要数字 domain");for(let u=1;u<l.length;u++)if(l[u]<=l[u-1])throw new Error("[l7] threshold 比例尺 domain 必须严格递增");if(r.length!==l.length+1)throw new Error("[l7] threshold 比例尺 range 长度必须等于 domain 长度 + 1");return t.map(u=>typeof u!="number"||!Number.isFinite(u)?qi(e):r[xC(l,u)])}const[s,o]=_C(t,n.domain);if(i==="log"&&(s<=0||o<=0))throw new Error("[l7] log 比例尺 domain 必须大于 0");const a=ha(s,i),c=ha(o,i);return t.map(l=>{if(typeof l!="number"||!Number.isFinite(l)||i==="log"&&l<=0)return qi(e);let u=c===a?.5:(ha(l,i)-a)/(c-a);if(n.clamp&&(u=Math.max(0,Math.min(1,u))),i==="quantize"){const f=Math.max(0,Math.min(r.length-1,Math.floor(u*r.length)));return r[f]}return wC(r,u)})}function Zl(t,e,n){if(e===0)return[];if(typeof n=="function")return Array.from({length:e},(s,o)=>{const a=t(o)??{};return n({properties:a,index:o},o)});const i=gC(n),r=bC(n);if(i&&r)throw new Error("[l7] ChannelSpec 不能同时配置 value 和 field");if(i)return new Array(e).fill(n.value);if(r){const s=yC(n.field),o=Array.from({length:e},(a,c)=>vC(t(c)??{},s));return MC(o,n)}return new Array(e).fill(n)}function kt(t,e){return Zl(n=>Ur(t,n),t.length,e)}function un(t,e,n=1){return Jl(i=>Ur(t,i),t.length,e,n)}function Jl(t,e,n,i=1){const r=Zl(t,e,n),s=new Float32Array(e*4);for(let o=0;o<e;o++){const[a,c,l,u]=Ct(r[o]);s[o*4]=a,s[o*4+1]=c,s[o*4+2]=l,s[o*4+3]=u*i}return s}function tt(t,e){return p0(kt(t,e))}function TC(t,e,n){return p0(Zl(t,e,n))}function p0(t){if(t.some(e=>typeof e!="number"||!Number.isFinite(e)))throw new Error("[l7] 数值通道只能产生有限数字");return Float32Array.from(t)}const St=`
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
`;function pt(t){const e=t;return{u_view_projection:e.viewProjectionMatrix,u_center_world_x:e.centerWorld[0],u_wrap_longitude:e.wrapLongitude!==!1,u_units_per_meter:e.unitsPerMeter,u_viewport:[e.width,e.height],u_dpr:e.dpr,u_projection:e.projection==="globe"?2:e.projection==="simple"?1:0}}const at={blend:!0,blendColorOperation:"add",blendColorSrcFactor:"src-alpha",blendColorDstFactor:"one-minus-src-alpha",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha",stencilReadMask:255,stencilWriteMask:0,stencilCompare:"equal"};function AC(t){const e=t;return e?[e.get(0),e.get(1)]:null}function m0(t){const e=[];for(let n=0;n<t.length;n++){const i=AC(t.get(n));i&&e.push(i)}return e}function Ql(t){const e=[];for(let n=0;n<t.length;n++){const i=t.get(n);i&&e.push(m0(i))}return e}function eu(t){if(t.length===0)return[];const e=t.arrow.getChild(t.geometryColumn??"geometry");if(!e)throw new Error("[l7] 图层需要含几何列的数据");const n=e.type.children[0].type;if(!(n instanceof In)&&!(n instanceof cn))throw new Error("[l7] line 图层需要 LineString / MultiLineString 几何");const i=[];for(let r=0;r<t.length;r++){const s=e.get(r);s?i.push(n instanceof In?[m0(s)]:Ql(s)):i.push([])}return i}function CC(t){const e=[];for(let n=0;n<t.length;n++){const i=t.get(n);i&&e.push(Ql(i))}return e}function g0(t){if(t.length===0)return[];const e=t.arrow.getChild(t.geometryColumn??"geometry");if(!e)throw new Error("[l7] 图层需要含几何列的数据");const n=e.type.children[0].type;if(!(n instanceof cn))throw new Error("[l7] fill 图层需要 Polygon / MultiPolygon 几何");const i=n.children[0].type instanceof In,r=[];for(let s=0;s<t.length;s++){const o=e.get(s);o?r.push(i?[Ql(o)]:CC(o)):r.push([])}return r}function Rn(t){if(t.length===0)return new Float32Array(0);const e=t.arrow.getChild(t.geometryColumn??"geometry");if(!(e?.type instanceof In)||e.type.listSize!==2)throw new Error("[l7] 点图层需要 Point 几何");const n=new Float32Array(t.length*2),i=e.getChildAt(0);for(let r=0;r<t.length*2;r++)n[r]=i.get(r);return n}var Ke={};Ke.Constants={};Ke.Math={};Ke.Accumulator={};(function(t){t.WGS84={a:6378137,f:1/298.257223563},t.version={major:2,minor:2,patch:0},t.version_string="2.2.0"})(Ke.Constants);(function(t){t.digits=53,t.epsilon=Math.pow(.5,t.digits-1),t.degree=Math.PI/180,t.sq=function(e){return e*e},t.hypot=function(e,n){return Math.sqrt(e*e+n*n)},t.cbrt=Math.cbrt||function(e){var n=Math.pow(Math.abs(e),.3333333333333333);return e>0?n:e<0?-n:e},t.log1p=Math.log1p||function(e){var n=1+e,i=n-1;return i===0?e:e*Math.log(n)/i},t.atanh=Math.atanh||function(e){var n=Math.abs(e);return n=t.log1p(2*n/(1-n))/2,e>0?n:e<0?-n:e},t.copysign=function(e,n){return Math.abs(e)*(n<0||n===0&&1/n<0?-1:1)},t.sum=function(e,n){var i=e+n,r=i-n,s=i-r,o;return r-=e,s-=n,o=i&&0-(r+s),{s:i,t:o}},t.polyval=function(e,n,i,r){for(var s=e<0?0:n[i++];--e>=0;)s=s*r+n[i++];return s},t.AngRound=function(e){var n=.0625,i=Math.abs(e);return i=i<n?n-(n-i):i,t.copysign(i,e)},t.remainder=function(e,n){return e%=n,e<-n/2?e+n:e<n/2?e:e-n},t.AngNormalize=function(e){var n=t.remainder(e,360);return Math.abs(n)===180?t.copysign(180,e):n},t.LatFix=function(e){return Math.abs(e)>90?NaN:e},t.AngDiff=function(e,n){var i=t.sum(t.remainder(-e,360),t.remainder(n,360)),r,s;return i=t.sum(t.remainder(i.s,360),i.t),r=i.s,s=i.t,(r===0||Math.abs(r)===180)&&(r=t.copysign(r,s===0?n-e:-s)),{d:r,e:s}},t.sincosd=function(e){var n,i,r,s,o,a,c;switch(n=e%360,r=Math.round(n/90),n-=90*r,i=n*this.degree,s=Math.sin(i),o=Math.cos(i),Math.abs(n)===45?(o=Math.sqrt(.5),s=t.copysign(o,i)):Math.abs(n)===30&&(o=Math.sqrt(.75),s=t.copysign(.5,i)),r&3){case 0:a=s,c=o;break;case 1:a=o,c=-s;break;case 2:a=-s,c=-o;break;default:a=-o,c=s;break}return c+=0,a===0&&(a=t.copysign(a,e)),{s:a,c}},t.sincosde=function(e,n){var i,r,s,o,a,c,l;switch(i=e%360,s=Math.round(i/90),i=t.AngRound(i-90*s+n),r=i*this.degree,o=Math.sin(r),a=Math.cos(r),Math.abs(i)===45?(a=Math.sqrt(.5),o=t.copysign(a,r)):Math.abs(i)===30&&(a=Math.sqrt(.75),o=t.copysign(.5,r)),s&3){case 0:c=o,l=a;break;case 1:c=a,l=-o;break;case 2:c=-o,l=-a;break;default:c=-a,l=o;break}return l+=0,c===0&&(c=t.copysign(c,e+n)),{s:c,c:l}},t.atan2d=function(e,n){var i=0,r;switch(Math.abs(e)>Math.abs(n)&&([e,n]=[n,e],i=2),t.copysign(1,n)<0&&(n=-n,++i),r=Math.atan2(e,n)/this.degree,i){case 1:r=t.copysign(180,e)-r;break;case 2:r=90-r;break;case 3:r=-90+r;break}return r}})(Ke.Math);(function(t,e){t.Accumulator=function(n){this.Set(n)},t.Accumulator.prototype.Set=function(n){n||(n=0),n.constructor===t.Accumulator?(this._s=n._s,this._t=n._t):(this._s=n,this._t=0)},t.Accumulator.prototype.Add=function(n){var i=e.sum(n,this._t),r=e.sum(i.s,this._s);i=i.t,this._s=r.s,this._t=r.t,this._s===0?this._s=i:this._t+=i},t.Accumulator.prototype.Sum=function(n){var i;return n?(i=new t.Accumulator(this),i.Add(n),i._s):this._s},t.Accumulator.prototype.Negate=function(){this._s*=-1,this._t*=-1},t.Accumulator.prototype.Remainder=function(n){this._s=e.remainder(this._s,n),this.Add(0)}})(Ke.Accumulator,Ke.Math);Ke.Geodesic={};Ke.GeodesicLine={};Ke.PolygonArea={};(function(t,e,n,i,r){var s=6,o=s,a=s,c=s,l=c,u,f,h=20,d=h+i.digits+10,p=i.epsilon,m=200*p,g=Math.sqrt(p),y=p,v=1e3*g,b=0,x=31,_=32640,w,I,L,R,P,D,B,U,k;t.tiny_=Math.sqrt(Number.MIN_VALUE/Number.EPSILON),t.nC1_=s,t.nC1p_=s,t.nC2_=s,t.nC3_=s,t.nC4_=s,u=t.nC3_*(t.nC3_-1)/2,f=t.nC4_*(t.nC4_+1)/2,t.CAP_C1=1,t.CAP_C1p=2,t.CAP_C2=4,t.CAP_C3=8,t.CAP_C4=16,t.NONE=0,t.ARC=64,t.LATITUDE=128|b,t.LONGITUDE=256|t.CAP_C3,t.AZIMUTH=512|b,t.DISTANCE=1024|t.CAP_C1,t.STANDARD=t.LATITUDE|t.LONGITUDE|t.AZIMUTH|t.DISTANCE,t.DISTANCE_IN=2048|t.CAP_C1|t.CAP_C1p,t.REDUCEDLENGTH=4096|t.CAP_C1|t.CAP_C2,t.GEODESICSCALE=8192|t.CAP_C1|t.CAP_C2,t.AREA=16384|t.CAP_C4,t.ALL=_|x,t.LONG_UNROLL=32768,t.OUT_MASK=_|t.LONG_UNROLL,t.SinCosSeries=function(T,C,E,N,M){if(M!==void 0){var A=M/2,V=Math.sin(A),z=Math.cos(A);return-2*t.SinCosSeries(!1,E*z-C*V,C*z+E*V,N.map(function(Z,F){return(F%2?-Z:Z)*Math.sin((2*F+1)*A)}))}var me=N.length,Y=me-(T?1:0),se=2*(E-C)*(E+C),$=Y&1?N[--me]:0,H=0;for(Y=Math.floor(Y/2);Y--;)H=se*$-H+N[--me],$=se*H-$+N[--me];return T?2*C*E*$:E*($-H)},w=function(T,C){var E,N=i.sq(T),M=i.sq(C),A=(N+M-1)/6,V,z,me,Y,se,$,H,Z,F,oe,ce;return M===0&&A<=0?E=0:(V=N*M/4,z=i.sq(A),me=A*z,Y=V*(V+2*me),se=A,Y>=0?($=V+me,$+=$<0?-Math.sqrt(Y):Math.sqrt(Y),H=i.cbrt($),se+=H+(H!==0?z/H:0)):(Z=Math.atan2(Math.sqrt(-Y),-(V+me)),se+=2*A*Math.cos(Z/3)),F=Math.sqrt(i.sq(se)+M),oe=se<0?M/(F-se):se+F,ce=(oe-M)/(2*F),E=oe/(Math.sqrt(oe+i.sq(ce))+ce)),E},I=[1,4,64,0,256],t.A1m1f=function(T){var C=Math.floor(o/2),E=i.polyval(C,I,0,i.sq(T))/I[C+1];return(E+T)/(1-T)},L=[-1,6,-16,32,-9,64,-128,2048,9,-16,768,3,-5,512,-7,1280,-7,2048],t.C1f=function(T,C){var E=i.sq(T),N=T,M=0,A,V;for(A=1;A<=t.nC1_;++A)V=Math.floor((t.nC1_-A)/2),C[A]=N*i.polyval(V,L,M,E)/L[M+V+1],M+=V+2,N*=T},R=[205,-432,768,1536,4005,-4736,3840,12288,-225,116,384,-7173,2695,7680,3467,7680,38081,61440],t.C1pf=function(T,C){var E=i.sq(T),N=T,M=0,A,V;for(A=1;A<=t.nC1p_;++A)V=Math.floor((t.nC1p_-A)/2),C[A]=N*i.polyval(V,R,M,E)/R[M+V+1],M+=V+2,N*=T},P=[-11,-28,-192,0,256],t.A2m1f=function(T){var C=Math.floor(a/2),E=i.polyval(C,P,0,i.sq(T))/P[C+1];return(E-T)/(1+T)},D=[1,2,16,32,35,64,384,2048,15,80,768,7,35,512,63,1280,77,2048],t.C2f=function(T,C){var E=i.sq(T),N=T,M=0,A,V;for(A=1;A<=t.nC2_;++A)V=Math.floor((t.nC2_-A)/2),C[A]=N*i.polyval(V,D,M,E)/D[M+V+1],M+=V+2,N*=T},t.Geodesic=function(T,C){if(this.a=T,this.f=C,this._f1=1-this.f,this._e2=this.f*(2-this.f),this._ep2=this._e2/i.sq(this._f1),this._n=this.f/(2-this.f),this._b=this.a*this._f1,this._c2=(i.sq(this.a)+i.sq(this._b)*(this._e2===0?1:(this._e2>0?i.atanh(Math.sqrt(this._e2)):Math.atan(Math.sqrt(-this._e2)))/Math.sqrt(Math.abs(this._e2))))/2,this._etol2=.1*g/Math.sqrt(Math.max(.001,Math.abs(this.f))*Math.min(1,1-this.f/2)/2),!(isFinite(this.a)&&this.a>0))throw new Error("Equatorial radius is not positive");if(!(isFinite(this._b)&&this._b>0))throw new Error("Polar semi-axis is not positive");this._A3x=new Array(l),this._C3x=new Array(u),this._C4x=new Array(f),this.A3coeff(),this.C3coeff(),this.C4coeff()},B=[-3,128,-2,-3,64,-1,-3,-1,16,3,-1,-2,8,1,-1,2,1,1],t.Geodesic.prototype.A3coeff=function(){var T=0,C=0,E,N;for(E=c-1;E>=0;--E)N=Math.min(c-E-1,E),this._A3x[C++]=i.polyval(N,B,T,this._n)/B[T+N+1],T+=N+2},U=[3,128,2,5,128,-1,3,3,64,-1,0,1,8,-1,1,4,5,256,1,3,128,-3,-2,3,64,1,-3,2,32,7,512,-10,9,384,5,-9,5,192,7,512,-14,7,512,21,2560],t.Geodesic.prototype.C3coeff=function(){var T=0,C=0,E,N,M;for(E=1;E<t.nC3_;++E)for(N=t.nC3_-1;N>=E;--N)M=Math.min(t.nC3_-N-1,N),this._C3x[C++]=i.polyval(M,U,T,this._n)/U[T+M+1],T+=M+2},k=[97,15015,1088,156,45045,-224,-4784,1573,45045,-10656,14144,-4576,-858,45045,64,624,-4576,6864,-3003,15015,100,208,572,3432,-12012,30030,45045,1,9009,-2944,468,135135,5792,1040,-1287,135135,5952,-11648,9152,-2574,135135,-64,-624,4576,-6864,3003,135135,8,10725,1856,-936,225225,-8448,4992,-1144,225225,-1440,4160,-4576,1716,225225,-136,63063,1024,-208,105105,3584,-3328,1144,315315,-128,135135,-2560,832,405405,128,99099],t.Geodesic.prototype.C4coeff=function(){var T=0,C=0,E,N,M;for(E=0;E<t.nC4_;++E)for(N=t.nC4_-1;N>=E;--N)M=t.nC4_-N-1,this._C4x[C++]=i.polyval(M,k,T,this._n)/k[T+M+1],T+=M+2},t.Geodesic.prototype.A3f=function(T){return i.polyval(l-1,this._A3x,0,T)},t.Geodesic.prototype.C3f=function(T,C){var E=1,N=0,M,A;for(M=1;M<t.nC3_;++M)A=t.nC3_-M-1,E*=T,C[M]=E*i.polyval(A,this._C3x,N,T),N+=A+1},t.Geodesic.prototype.C4f=function(T,C){var E=1,N=0,M,A;for(M=0;M<t.nC4_;++M)A=t.nC4_-M-1,C[M]=E*i.polyval(A,this._C4x,N,T),N+=A+1,E*=T},t.Geodesic.prototype.Lengths=function(T,C,E,N,M,A,V,z,me,Y,se,$,H){se&=t.OUT_MASK;var Z={},F=0,oe=0,ce=0,de=0,Se,Me,Ie,ke,Ye;if(se&(t.DISTANCE|t.REDUCEDLENGTH|t.GEODESICSCALE)&&(ce=t.A1m1f(T),t.C1f(T,$),se&(t.REDUCEDLENGTH|t.GEODESICSCALE)&&(de=t.A2m1f(T),t.C2f(T,H),F=ce-de,de=1+de),ce=1+ce),se&t.DISTANCE)Se=t.SinCosSeries(!0,A,V,$)-t.SinCosSeries(!0,E,N,$),Z.s12b=ce*(C+Se),se&(t.REDUCEDLENGTH|t.GEODESICSCALE)&&(Me=t.SinCosSeries(!0,A,V,H)-t.SinCosSeries(!0,E,N,H),oe=F*C+(ce*Se-de*Me));else if(se&(t.REDUCEDLENGTH|t.GEODESICSCALE)){for(Ie=1;Ie<=t.nC2_;++Ie)H[Ie]=ce*$[Ie]-de*H[Ie];oe=F*C+(t.SinCosSeries(!0,A,V,H)-t.SinCosSeries(!0,E,N,H))}return se&t.REDUCEDLENGTH?(Z.m0=F,Z.m12b=z*(N*A)-M*(E*V)-N*V*oe):Z.m12b=NaN,se&t.GEODESICSCALE&&(ke=N*V+E*A,Ye=this._ep2*(me-Y)*(me+Y)/(M+z),Z.M12=ke+(Ye*A-V*oe)*E/M,Z.M21=ke-(Ye*E-N*oe)*A/z),Z},t.Geodesic.prototype.InverseStart=function(T,C,E,N,M,A,V,z,me,Y,se){var $={},H=N*C-M*T,Z=M*C+N*T,F,oe,ce,de,Se,Me,Ie,ke,Ye,ge,pe,be,Oe,Ze,bn,yn,Bi,Gt,we,ct,nt,mt,wt;return $.sig12=-1,F=N*C,F+=M*T,oe=Z>=0&&H<.5&&M*V<.5,oe?(de=i.sq(T+N),de/=de+i.sq(C+M),$.dnm=Math.sqrt(1+this._ep2*de),ce=V/(this._f1*$.dnm),Se=Math.sin(ce),Me=Math.cos(ce)):(Se=z,Me=me),$.salp1=M*Se,$.calp1=Me>=0?H+M*T*i.sq(Se)/(1+Me):F-M*T*i.sq(Se)/(1-Me),ke=i.hypot($.salp1,$.calp1),Ye=T*N+C*M*Me,oe&&ke<this._etol2?($.salp2=C*Se,$.calp2=H-C*N*(Me>=0?i.sq(Se)/(1+Me):1-Me),Ie=i.hypot($.salp2,$.calp2),$.salp2/=Ie,$.calp2/=Ie,$.sig12=Math.atan2(ke,Ye)):Math.abs(this._n)>.1||Ye>=0||ke>=6*Math.abs(this._n)*Math.PI*i.sq(C)||(wt=Math.atan2(-z,-me),this.f>=0?(Ze=i.sq(T)*this._ep2,bn=Ze/(2*(1+Math.sqrt(1+Ze))+Ze),be=this.f*C*this.A3f(bn)*Math.PI,Oe=be*C,ge=wt/be,pe=F/Oe):(yn=M*C-N*T,Bi=Math.atan2(F,yn),ct=this.Lengths(this._n,Math.PI+Bi,T,-C,E,N,M,A,C,M,t.REDUCEDLENGTH,Y,se),Gt=ct.m12b,we=ct.m0,ge=-1+Gt/(C*M*we*Math.PI),Oe=ge<-.01?F/ge:-this.f*i.sq(C)*Math.PI,be=Oe/C,pe=V/be),pe>-m&&ge>-1-v?this.f>=0?($.salp1=Math.min(1,-ge),$.calp1=-Math.sqrt(1-i.sq($.salp1))):($.calp1=Math.max(ge>-m?0:-1,ge),$.salp1=Math.sqrt(1-i.sq($.calp1))):(nt=w(ge,pe),mt=be*(this.f>=0?-ge*nt/(1+nt):-pe*(1+nt)/nt),Se=Math.sin(mt),Me=-Math.cos(mt),$.salp1=M*Se,$.calp1=F-M*T*i.sq(Se)/(1-Me))),$.salp1<=0?($.salp1=1,$.calp1=0):(Ie=i.hypot($.salp1,$.calp1),$.salp1/=Ie,$.calp1/=Ie),$},t.Geodesic.prototype.Lambda12=function(T,C,E,N,M,A,V,z,me,Y,se,$,H,Z){var F={},oe,ce,de,Se,Me,Ie,ke,Ye,ge,pe,be,Oe,Ze;return T===0&&z===0&&(z=-t.tiny_),ce=V*C,de=i.hypot(z,V*T),F.ssig1=T,Se=ce*T,F.csig1=Me=z*C,oe=i.hypot(F.ssig1,F.csig1),F.ssig1/=oe,F.csig1/=oe,F.salp2=M!==C?ce/M:V,F.calp2=M!==C||Math.abs(N)!==-T?Math.sqrt(i.sq(z*C)+(C<-T?(M-C)*(C+M):(T-N)*(T+N)))/M:Math.abs(z),F.ssig2=N,Ie=ce*N,F.csig2=ke=F.calp2*M,oe=i.hypot(F.ssig2,F.csig2),F.ssig2/=oe,F.csig2/=oe,F.sig12=Math.atan2(Math.max(0,F.csig1*F.ssig2-F.ssig1*F.csig2),F.csig1*F.csig2+F.ssig1*F.ssig2),Ye=Math.max(0,Me*Ie-Se*ke),ge=Me*ke+Se*Ie,be=Math.atan2(Ye*Y-ge*me,ge*Y+Ye*me),Oe=i.sq(de)*this._ep2,F.eps=Oe/(2*(1+Math.sqrt(1+Oe))+Oe),this.C3f(F.eps,Z),pe=t.SinCosSeries(!0,F.ssig2,F.csig2,Z)-t.SinCosSeries(!0,F.ssig1,F.csig1,Z),F.domg12=-this.f*this.A3f(F.eps)*ce*(F.sig12+pe),F.lam12=be+F.domg12,se&&(F.calp2===0?F.dlam12=-2*this._f1*E/T:(Ze=this.Lengths(F.eps,F.sig12,F.ssig1,F.csig1,E,F.ssig2,F.csig2,A,C,M,t.REDUCEDLENGTH,$,H),F.dlam12=Ze.m12b,F.dlam12*=this._f1/(F.calp2*M))),F},t.Geodesic.prototype.Inverse=function(T,C,E,N,M){var A,V;return M||(M=t.STANDARD),M===t.LONG_UNROLL&&(M|=t.STANDARD),M&=t.OUT_MASK,A=this.InverseInt(T,C,E,N,M),V=A.vals,M&t.AZIMUTH&&(V.azi1=i.atan2d(A.salp1,A.calp1),V.azi2=i.atan2d(A.salp2,A.calp2)),V},t.Geodesic.prototype.InverseInt=function(T,C,E,N,M){var A={},V,z,me,Y,se,$,H,Z,F,oe,ce,de,Se,Me,Ie,ke,Ye,ge,pe,be,Oe,Ze,bn,yn,Bi,Gt,we,ct,nt,mt,wt,Vr,kr,qn,Nn,Oi,Di,Fi,Ui,$r,To,Xn,Ao,Gr,Co,Io,Eo,pu,Lo,zr,Ro,Hr,mu,Vi,gu,bu,ki,jr,$i,No,Po,Wr,Kr,Bo,Oo;if(A.lat1=T=i.LatFix(T),A.lat2=E=i.LatFix(E),T=i.AngRound(T),E=i.AngRound(E),V=i.AngDiff(C,N),z=V.e,V=V.d,M&t.LONG_UNROLL?(A.lon1=C,A.lon2=C+V+z):(A.lon1=i.AngNormalize(C),A.lon2=i.AngNormalize(N)),me=i.copysign(1,V),V*=me,z*=me,Ie=V*i.degree,Y=i.sincosde(V,z),ke=Y.s,Ye=Y.c,z=180-V-z,se=Math.abs(T)<Math.abs(E)||isNaN(E)?-1:1,se<0&&(me*=-1,[E,T]=[T,E]),$=i.copysign(1,-T),T*=$,E*=$,Y=i.sincosd(T),H=this._f1*Y.s,Z=Y.c,Y=i.hypot(H,Z),H/=Y,Z/=Y,Z=Math.max(t.tiny_,Z),Y=i.sincosd(E),F=this._f1*Y.s,oe=Y.c,Y=i.hypot(F,oe),F/=Y,oe/=Y,oe=Math.max(t.tiny_,oe),Z<-H?oe===Z&&(F=i.copysign(H,F)):Math.abs(F)===-H&&(oe=Z),Se=Math.sqrt(1+this._ep2*i.sq(H)),Me=Math.sqrt(1+this._ep2*i.sq(F)),bn=new Array(t.nC1_+1),yn=new Array(t.nC2_+1),Bi=new Array(t.nC3_),Gt=T===-90||ke===0,Gt&&(pe=Ye,be=ke,Oe=1,Ze=0,ct=H,nt=pe*Z,mt=F,wt=Oe*oe,ge=Math.atan2(Math.max(0,nt*mt-ct*wt),nt*wt+ct*mt),we=this.Lengths(this._n,ge,ct,nt,Se,mt,wt,Me,Z,oe,M|t.DISTANCE|t.REDUCEDLENGTH,bn,yn),ce=we.s12b,de=we.m12b,M&t.GEODESICSCALE&&(A.M12=we.M12,A.M21=we.M21),ge<g||de>=0?((ge<3*t.tiny_||ge<p&&(ce<0||de<0))&&(ge=de=ce=0),de*=this._b,ce*=this._b,A.a12=ge/i.degree):Gt=!1),ki=2,!Gt&&H===0&&(this.f<=0||z>=this.f*180))pe=Oe=0,be=Ze=1,ce=this.a*Ie,ge=kr=Ie/this._f1,de=this._b*Math.sin(ge),M&t.GEODESICSCALE&&(A.M12=A.M21=Math.cos(ge)),A.a12=V/this._f1;else if(!Gt)if(we=this.InverseStart(H,Z,Se,F,oe,Me,Ie,ke,Ye,bn,yn),ge=we.sig12,be=we.salp1,pe=we.calp1,ge>=0)Ze=we.salp2,Oe=we.calp2,qn=we.dnm,ce=ge*this._b*qn,de=i.sq(qn)*this._b*Math.sin(ge/qn),M&t.GEODESICSCALE&&(A.M12=A.M21=Math.cos(ge/qn)),A.a12=ge/i.degree,kr=Ie/(this._f1*qn);else{for(Nn=0,Oi=t.tiny_,Di=1,Fi=t.tiny_,Ui=-1,$r=!1,To=!1;we=this.Lambda12(H,Z,Se,F,oe,Me,be,pe,ke,Ye,Nn<h,bn,yn,Bi),Xn=we.lam12,Ze=we.salp2,Oe=we.calp2,ge=we.sig12,ct=we.ssig1,nt=we.csig1,mt=we.ssig2,wt=we.csig2,Vr=we.eps,$i=we.domg12,Ao=we.dlam12,!(To||!(Math.abs(Xn)>=($r?8:1)*p)||Nn==d);++Nn){if(Xn>0&&(Nn<h||pe/be>Ui/Fi)?(Fi=be,Ui=pe):Xn<0&&(Nn<h||pe/be<Di/Oi)&&(Oi=be,Di=pe),Nn<h&&Ao>0&&(Gr=-Xn/Ao,Math.abs(Gr)<Math.PI&&(Co=Math.sin(Gr),Io=Math.cos(Gr),Eo=be*Io+pe*Co,Eo>0))){pe=pe*Io-be*Co,be=Eo,Y=i.hypot(be,pe),be/=Y,pe/=Y,$r=Math.abs(Xn)<=16*p;continue}be=(Oi+Fi)/2,pe=(Di+Ui)/2,Y=i.hypot(be,pe),be/=Y,pe/=Y,$r=!1,To=Math.abs(Oi-be)+(Di-pe)<y||Math.abs(be-Fi)+(pe-Ui)<y}pu=M|(M&(t.REDUCEDLENGTH|t.GEODESICSCALE)?t.DISTANCE:t.NONE),we=this.Lengths(Vr,ge,ct,nt,Se,mt,wt,Me,Z,oe,pu,bn,yn),ce=we.s12b,de=we.m12b,M&t.GEODESICSCALE&&(A.M12=we.M12,A.M21=we.M21),de*=this._b,ce*=this._b,A.a12=ge/i.degree,M&t.AREA&&(Bo=Math.sin($i),Oo=Math.cos($i),ki=ke*Oo-Ye*Bo,jr=Ye*Oo+ke*Bo)}return M&t.DISTANCE&&(A.s12=0+ce),M&t.REDUCEDLENGTH&&(A.m12=0+de),M&t.AREA&&(Lo=be*Z,zr=i.hypot(pe,be*H),zr!==0&&Lo!==0?(ct=H,nt=pe*Z,mt=F,wt=Oe*oe,Hr=i.sq(zr)*this._ep2,Vr=Hr/(2*(1+Math.sqrt(1+Hr))+Hr),mu=i.sq(this.a)*zr*Lo*this._e2,Y=i.hypot(ct,nt),ct/=Y,nt/=Y,Y=i.hypot(mt,wt),mt/=Y,wt/=Y,Vi=new Array(t.nC4_),this.C4f(Vr,Vi),gu=t.SinCosSeries(!1,ct,nt,Vi),bu=t.SinCosSeries(!1,mt,wt,Vi),A.S12=mu*(ge<.01?t.SinCosSeries(!1,ct,nt,Vi,ge):bu-gu)):A.S12=0,!Gt&&ki==2&&(ki=Math.sin(kr),jr=Math.cos(kr)),!Gt&&jr>-.7071&&F-H<1.75?($i=1+jr,No=1+Z,Po=1+oe,Ro=2*Math.atan2(ki*(H*Po+F*No),$i*(H*F+No*Po))):(Wr=Ze*pe-Oe*be,Kr=Oe*pe+Ze*be,Wr===0&&Kr<0&&(Wr=t.tiny_*pe,Kr=-1),Ro=Math.atan2(Wr,Kr)),A.S12+=this._c2*Ro,A.S12*=se*me*$,A.S12+=0),se<0&&([Ze,be]=[be,Ze],[Oe,pe]=[pe,Oe],M&t.GEODESICSCALE&&([A.M21,A.M12]=[A.M12,A.M21])),be*=se*me,pe*=se*$,Ze*=se*me,Oe*=se*$,{vals:A,salp1:be,calp1:pe,salp2:Ze,calp2:Oe}},t.Geodesic.prototype.GenDirect=function(T,C,E,N,M,A){var V;return A?A===t.LONG_UNROLL&&(A|=t.STANDARD):A=t.STANDARD,N||(A|=t.DISTANCE_IN),V=new e.GeodesicLine(this,T,C,E,A),V.GenPosition(N,M,A)},t.Geodesic.prototype.Direct=function(T,C,E,N,M){return this.GenDirect(T,C,E,!1,N,M)},t.Geodesic.prototype.ArcDirect=function(T,C,E,N,M){return this.GenDirect(T,C,E,!0,N,M)},t.Geodesic.prototype.Line=function(T,C,E,N){return new e.GeodesicLine(this,T,C,E,N)},t.Geodesic.prototype.DirectLine=function(T,C,E,N,M){return this.GenDirectLine(T,C,E,!1,N,M)},t.Geodesic.prototype.ArcDirectLine=function(T,C,E,N,M){return this.GenDirectLine(T,C,E,!0,N,M)},t.Geodesic.prototype.GenDirectLine=function(T,C,E,N,M,A){var V;return A||(A=t.STANDARD|t.DISTANCE_IN),N||(A|=t.DISTANCE_IN),V=new e.GeodesicLine(this,T,C,E,A),V.GenSetDistance(N,M),V},t.Geodesic.prototype.InverseLine=function(T,C,E,N,M){var A,V,z;return M||(M=t.STANDARD|t.DISTANCE_IN),A=this.InverseInt(T,C,E,N,t.ARC),z=i.atan2d(A.salp1,A.calp1),M&(t.OUT_MASK&t.DISTANCE_IN)&&(M|=t.DISTANCE),V=new e.GeodesicLine(this,T,C,z,M,A.salp1,A.calp1),V.SetArc(A.vals.a12),V},t.Geodesic.prototype.Polygon=function(T){return new n.PolygonArea(this,T)},t.WGS84=new t.Geodesic(r.WGS84.a,r.WGS84.f)})(Ke.Geodesic,Ke.GeodesicLine,Ke.PolygonArea,Ke.Math,Ke.Constants);(function(t,e,n){e.GeodesicLine=function(i,r,s,o,a,c,l){var u,f,h,d,p,m;a||(a=t.STANDARD|t.DISTANCE_IN),this.a=i.a,this.f=i.f,this._b=i._b,this._c2=i._c2,this._f1=i._f1,this.caps=a|t.LATITUDE|t.AZIMUTH|t.LONG_UNROLL,this.lat1=n.LatFix(r),this.lon1=s,typeof c>"u"||typeof l>"u"?(this.azi1=n.AngNormalize(o),u=n.sincosd(n.AngRound(this.azi1)),this.salp1=u.s,this.calp1=u.c):(this.azi1=o,this.salp1=c,this.calp1=l),u=n.sincosd(n.AngRound(this.lat1)),h=this._f1*u.s,f=u.c,u=n.hypot(h,f),h/=u,f/=u,f=Math.max(t.tiny_,f),this._dn1=Math.sqrt(1+i._ep2*n.sq(h)),this._salp0=this.salp1*f,this._calp0=n.hypot(this.calp1,this.salp1*h),this._ssig1=h,this._somg1=this._salp0*h,this._csig1=this._comg1=h!==0||this.calp1!==0?f*this.calp1:1,u=n.hypot(this._ssig1,this._csig1),this._ssig1/=u,this._csig1/=u,this._k2=n.sq(this._calp0)*i._ep2,d=this._k2/(2*(1+Math.sqrt(1+this._k2))+this._k2),this.caps&t.CAP_C1&&(this._A1m1=t.A1m1f(d),this._C1a=new Array(t.nC1_+1),t.C1f(d,this._C1a),this._B11=t.SinCosSeries(!0,this._ssig1,this._csig1,this._C1a),p=Math.sin(this._B11),m=Math.cos(this._B11),this._stau1=this._ssig1*m+this._csig1*p,this._ctau1=this._csig1*m-this._ssig1*p),this.caps&t.CAP_C1p&&(this._C1pa=new Array(t.nC1p_+1),t.C1pf(d,this._C1pa)),this.caps&t.CAP_C2&&(this._A2m1=t.A2m1f(d),this._C2a=new Array(t.nC2_+1),t.C2f(d,this._C2a),this._B21=t.SinCosSeries(!0,this._ssig1,this._csig1,this._C2a)),this.caps&t.CAP_C3&&(this._C3a=new Array(t.nC3_),i.C3f(d,this._C3a),this._A3c=-this.f*this._salp0*i.A3f(d),this._B31=t.SinCosSeries(!0,this._ssig1,this._csig1,this._C3a)),this.caps&t.CAP_C4&&(this._C4a=new Array(t.nC4_),i.C4f(d,this._C4a),this._A4=n.sq(this.a)*this._calp0*this._salp0*i._e2,this._B41=t.SinCosSeries(!1,this._ssig1,this._csig1,this._C4a)),this.a13=this.s13=NaN},e.GeodesicLine.prototype.GenPosition=function(i,r,s,o={}){var a,c,l,u,f,h,d,p,m,g,y,v,b,x,_,w,I,L,R,P,D,B,U,k,T,C,E,N,M;return s?s===t.LONG_UNROLL&&(s|=t.STANDARD):s=t.STANDARD,s&=this.caps&t.OUT_MASK,o.lat1=this.lat1,o.azi1=this.azi1,o.lon1=s&t.LONG_UNROLL?this.lon1:n.AngNormalize(this.lon1),i?o.a12=r:o.s12=r,i||this.caps&t.DISTANCE_IN&t.OUT_MASK?(u=0,f=0,i?(a=r*n.degree,C=n.sincosd(r),c=C.s,l=C.c):(p=r/(this._b*(1+this._A1m1)),m=Math.sin(p),g=Math.cos(p),u=-t.SinCosSeries(!0,this._stau1*g+this._ctau1*m,this._ctau1*g-this._stau1*m,this._C1pa),a=p-(u-this._B11),c=Math.sin(a),l=Math.cos(a),Math.abs(this.f)>.01&&(h=this._ssig1*l+this._csig1*c,d=this._csig1*l-this._ssig1*c,u=t.SinCosSeries(!0,h,d,this._C1a),y=(1+this._A1m1)*(a+(u-this._B11))-r/this._b,a=a-y/Math.sqrt(1+this._k2*n.sq(h)),c=Math.sin(a),l=Math.cos(a))),h=this._ssig1*l+this._csig1*c,d=this._csig1*l-this._ssig1*c,B=Math.sqrt(1+this._k2*n.sq(h)),s&(t.DISTANCE|t.REDUCEDLENGTH|t.GEODESICSCALE)&&((i||Math.abs(this.f)>.01)&&(u=t.SinCosSeries(!0,h,d,this._C1a)),f=(1+this._A1m1)*(u-this._B11)),w=this._calp0*h,I=n.hypot(this._salp0,this._calp0*d),I===0&&(I=d=t.tiny_),P=this._salp0,D=this._calp0*d,i&&s&t.DISTANCE&&(o.s12=this._b*((1+this._A1m1)*a+f)),s&t.LONGITUDE&&(L=this._salp0*h,R=d,_=n.copysign(1,this._salp0),v=s&t.LONG_UNROLL?_*(a-(Math.atan2(h,d)-Math.atan2(this._ssig1,this._csig1))+(Math.atan2(_*L,R)-Math.atan2(_*this._somg1,this._comg1))):Math.atan2(L*this._comg1-R*this._somg1,R*this._comg1+L*this._somg1),b=v+this._A3c*(a+(t.SinCosSeries(!0,h,d,this._C3a)-this._B31)),x=b/n.degree,o.lon2=s&t.LONG_UNROLL?this.lon1+x:n.AngNormalize(n.AngNormalize(this.lon1)+n.AngNormalize(x))),s&t.LATITUDE&&(o.lat2=n.atan2d(w,this._f1*I)),s&t.AZIMUTH&&(o.azi2=n.atan2d(P,D)),s&(t.REDUCEDLENGTH|t.GEODESICSCALE)&&(U=t.SinCosSeries(!0,h,d,this._C2a),k=(1+this._A2m1)*(U-this._B21),T=(this._A1m1-this._A2m1)*a+(f-k),s&t.REDUCEDLENGTH&&(o.m12=this._b*(B*(this._csig1*h)-this._dn1*(this._ssig1*d)-this._csig1*d*T)),s&t.GEODESICSCALE&&(C=this._k2*(h-this._ssig1)*(h+this._ssig1)/(this._dn1+B),o.M12=l+(C*h-d*T)*this._ssig1/this._dn1,o.M21=l-(C*this._ssig1-this._csig1*T)*h/B)),s&t.AREA&&(E=t.SinCosSeries(!1,h,d,this._C4a),this._calp0===0||this._salp0===0?(N=P*this.calp1-D*this.salp1,M=D*this.calp1+P*this.salp1):(N=this._calp0*this._salp0*(l<=0?this._csig1*(1-l)+c*this._ssig1:c*(this._csig1*c/(1+l)+this._ssig1)),M=n.sq(this._salp0)+n.sq(this._calp0)*this._csig1*d),o.S12=this._c2*Math.atan2(N,M)+this._A4*(Math.abs(a)<.01?t.SinCosSeries(!1,this._ssig1,this._csig1,this._C4a,a):E-this._B41)),i||(o.a12=a/n.degree),o):(o.a12=NaN,o)},e.GeodesicLine.prototype.Position=function(i,r){return this.GenPosition(!1,i,r)},e.GeodesicLine.prototype.ArcPosition=function(i,r){return this.GenPosition(!0,i,r)},e.GeodesicLine.prototype.GenSetDistance=function(i,r){i?this.SetArc(r):this.SetDistance(r)},e.GeodesicLine.prototype.SetDistance=function(i){var r;this.s13=i,r=this.GenPosition(!1,this.s13,t.ARC),this.a13=0+r.a12},e.GeodesicLine.prototype.SetArc=function(i){var r;this.a13=i,r=this.GenPosition(!0,this.a13,t.DISTANCE),this.s13=0+r.s12}})(Ke.Geodesic,Ke.GeodesicLine,Ke.Math);const $n=Ke.Geodesic;class IC{constructor({semiMajorAxis:e,semiMinorAxis:n}){this.engine=EC({semiMajorAxis:e,semiMinorAxis:n})}get surfaceArea(){return 4*Math.PI*this.engine._c2}inverse(e,n,i,r,s={}){return da(e,n),da(i,r),this.engine.Inverse(e,n,i,r,Lh(s))}direct(e,n,i,r,s={}){return this.line(e,n,i,s).position(r)}arcDirect(e,n,i,r,s={}){return this.line(e,n,i,s).arcPosition(r)}line(e,n,i,r={}){da(e,n),cr(i);const s=Lh(r),o=this.engine.Line(e,n,i,s|$n.DISTANCE_IN);return{position(a,c,l,u){return cr(a),o.GenPosition(!1,a,s,u)},arcPosition(a){return cr(a),o.ArcPosition(a,s)}}}}function da(t,e){if(!(Number.isFinite(t)&&Math.abs(t)<=90&&Number.isFinite(e)))throw new Error("Invalid geodesic coordinates")}function Lh(t){return $n.ALL&~(t.area?0:$n.AREA)|(t.unrollLongitude?$n.LONG_UNROLL:0)}function cr(t){if(!Number.isFinite(t))throw new Error("Nonfinite axis, azimuth, distance or arc")}$n.ALL&~$n.AREA;function EC({semiMajorAxis:t,semiMinorAxis:e}){return cr(t),cr(e),new $n.Geodesic(t,(t-e)/t)}const LC=6378137,RC=6356752314245179e-9;let pa;class NC{constructor(e,n,i={}){if(Rh(e),Rh(n),e.length!==n.length)throw new RangeError("Geodesic endpoint dimensions must match");const r=i.geodesic||PC(),s=r.inverse(e[1],e[0],n[1],n[0],{unrollLongitude:!0});if(!Number.isFinite(s.s12)||s.s12<0||!Number.isFinite(s.azi1)||!Number.isFinite(s.lon2))throw new RangeError("Unresolved geodesic path");this.size=e.length,this.length=s.s12,this.first=Object.freeze(Array.from(e));const o=Array.from(n);o[0]=s.lon2,this.length===0&&(o[0]=e[0],o[1]=e[1]),this.last=Object.freeze(o),this.line=r.line(e[1],e[0],s.azi1,{unrollLongitude:!0})}get start(){return this.first.slice()}get end(){return this.last.slice()}sample(e,n=new Array(this.size)){if(!Number.isFinite(e)||e<0||e>1)throw new RangeError("Geodesic fraction must be in [0, 1]");if(n.length!==this.size)throw new RangeError("Invalid geodesic sample output length");let i,r;if(e===0||this.length===0)i=this.first[0],r=this.first[1];else if(e===1)i=this.last[0],r=this.last[1];else{const o=this.line.position(this.length*e);i=o.lon2,r=o.lat2}const s=this.size===3?this.first[2]*(1-e)+this.last[2]*e:0;if(![i,r,s].every(Number.isFinite)||n instanceof Float32Array&&![i,r,s].every(o=>Number.isFinite(Math.fround(o))))throw new RangeError("Unrepresentable geodesic sample");return n[0]=i,n[1]=r,this.size===3&&(n[2]=s),n}sampleByDistance(e,n=new Array(this.size)){if(!Number.isFinite(e)||e<0||e>this.length)throw new RangeError("Distance must be within the geodesic path");return this.sample(this.length===0?0:e/this.length,n)}}function Rh(t){if(t.length!==2&&t.length!==3||!Array.from(t).every(Number.isFinite)||Math.abs(t[1])>90)throw new RangeError("Expected finite longitude/latitude[/height], latitude in [-90, 90]")}function PC(){return pa||(pa=new IC({semiMajorAxis:LC,semiMinorAxis:RC})),pa}const BC=222e3;function OC(t,e){const n=new NC(t,e);if(n.length<7)return[t,e];const i=Math.min(64,Math.max(4,Math.round(n.length/BC)));return Array.from({length:i+1},(r,s)=>{const o=n.sample(s/i);return[o[0],o[1]]})}function DC(t){if(t.length<2)return t;const e=[];for(let n=0;n<t.length-1;n++){const i=OC(t[n],t[n+1]);e.push(...i.slice(0,-1))}return e.push(t[t.length-1]),e}function b0(t,e,n){const i=e[0]-t[0],r=e[1]-t[1],s=Math.max(1,Math.ceil(Math.hypot(i,r)/2));n(t,0);for(let o=1;o<s;o++){const a=o/s;n([t[0]+i*a,t[1]+r*a],a)}}const xr=new Set;let vc=!1;function FC(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;xr.size&&xr.clear();let s=y0(t,0,r,n,!0);const o=[];if(!s||s.next===s.prev)return o;let a=0,c=0,l=0;if(i&&(s=GC(t,e,s,n)),t.length>80*n){a=t[0],c=t[1];let u=a,f=c;for(let h=n;h<r;h+=n){const d=t[h],p=t[h+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>f&&(f=p)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return _c(s,o,a,c,l),o}function y0(t,e,n,i,r){let s=null;if(r===tI(t,e,n,i)>0)for(let o=e;o<n;o+=i)s=Bh(o/i|0,t[o],t[o+1],s);else for(let o=n-i;o>=e;o-=i)s=Bh(o/i|0,t[o],t[o+1],s);return s&&Sr(s,s.next)&&(Mr(s),s=s.next),s}function jn(t,e=t){const n=e===t;let i=t,r;do r=!1,i!==i.next&&(xr.size===0||!xr.has(i))&&(Sr(i,i.next)||Ge(i.prev,i,i.next)===0)?((n||i===e)&&(e=i.prev),vc=!0,Mr(i),i=i.prev,r=!0):(n||i!==e)&&(i=i.next,r=!n);while(r||i!==e);return e}function _c(t,e,n,i,r){r&&XC(t,n,i,r);let s=t,o=!1;for(;t.prev!==t.next;){const a=t.prev,c=t.next;if(Ge(a,t,c)<0&&(r?VC(t,n,i,r):UC(t))){e.push(a.i,t.i,c.i),Mr(t),t=c,s=c;continue}if(t=c,t===s){if(vc=!1,t=jn(t),vc){s=t;continue}if(!o){t=kC(t,e),s=t,o=!0;continue}$C(t,e,n,i,r);break}}}function UC(t){const e=t.prev,n=t,i=t.next,r=e.x,s=n.x,o=i.x,a=e.y,c=n.y,l=i.y,u=Math.min(r,s,o),f=Math.min(a,c,l),h=Math.max(r,s,o),d=Math.max(a,c,l);let p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&!(r===p.x&&a===p.y)&&Js(r,a,s,c,o,l,p.x,p.y)&&Ge(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function VC(t,e,n,i){const r=t.prev,s=t,o=t.next,a=r.x,c=s.x,l=o.x,u=r.y,f=s.y,h=o.y,d=Math.min(a,c,l),p=Math.min(u,f,h),m=Math.max(a,c,l),g=Math.max(u,f,h),y=Mc(d,p,e,n,i),v=Mc(m,g,e,n,i);let b=t.prevZ;for(;b&&b.z>=y;){if(b.x>=d&&b.x<=m&&b.y>=p&&b.y<=g&&b!==o&&!(a===b.x&&u===b.y)&&Js(a,u,c,f,l,h,b.x,b.y)&&Ge(b.prev,b,b.next)>=0)return!1;b=b.prevZ}let x=t.nextZ;for(;x&&x.z<=v;){if(x.x>=d&&x.x<=m&&x.y>=p&&x.y<=g&&x!==o&&!(a===x.x&&u===x.y)&&Js(a,u,c,f,l,h,x.x,x.y)&&Ge(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function kC(t,e){let n=t,i=!1;do{const r=n.prev,s=n.next.next;x0(r,n,n.next,s,!1)&&wr(r,s)&&wr(s,r)&&(e.push(r.i,n.i,s.i),Mr(n),Mr(n.next),n=t=s,i=!0),n=n.next}while(n!==t);return i?jn(n):n}function $C(t,e,n,i,r){let s=t;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&JC(s,o)){let a=S0(s,o);s=jn(s,s.next),a=jn(a,a.next),_c(s,e,n,i,r),_c(a,e,n,i,r);return}o=o.next}s=s.next}while(s!==t)}let xc=!1;function GC(t,e,n,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,c=s<o-1?e[s+1]*i:t.length,l=y0(t,a,c,i,!1);l===l.next&&xr.add(l),r.push(ZC(l))}r.sort(zC),jC(t.length/i,e.length),_0(n,n),xc=!0;for(let s=0;s<r.length;s++)n=HC(r[s],n);return xc=!1,jn(n)}function zC(t,e){return t.x-e.x||t.y-e.y||(t.next.y-t.y)/(t.next.x-t.x)-(e.next.y-e.y)/(e.next.x-e.x)}function HC(t,e){const n=KC(t,e);if(!n)return e;const i=S0(n,t),r=i.next;return _0(n,r.next),jn(i,i.next),jn(n,n.next)}const v0=16;let De=new Float64Array(0),Zs=0;const Sc=[],wc=[];function jC(t,e){const n=Math.ceil((t+2*e)/v0)+e+2;De.length<n*4&&(De=new Float64Array(n*4)),Zs=0}function _0(t,e){let n=t;do{const i=Zs++;Sc[i]=n;let r=n.x,s=n.y,o=n.x,a=n.y,c=0;do{const u=n.next;n.z=i,u.x<r&&(r=u.x),u.x>o&&(o=u.x),u.y<s&&(s=u.y),u.y>a&&(a=u.y),n=u}while(++c<v0&&n!==e);wc[i]=n;const l=i*4;De[l]=r,De[l+1]=s,De[l+2]=o,De[l+3]=a}while(n!==e)}function WC(t,e){const n=t.z*4;e.x<De[n]&&(De[n]=e.x),e.y<De[n+1]&&(De[n+1]=e.y),e.x>De[n+2]&&(De[n+2]=e.x),e.y>De[n+3]&&(De[n+3]=e.y)}function Nh(t){let e=wc[t];for(;e.prev.next!==e;)e=e.next;return wc[t]=e,e}function Ph(t){let e=Sc[t];for(;e.prev.next!==e;)e=e.next;return Sc[t]=e,e}function KC(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,o;if(Sr(t,n))return n;for(let h=0,d=0;h<Zs;h++,d+=4){if(r<De[d+1]||r>De[d+3]||De[d]>i||De[d+2]<=s)continue;const p=Nh(h);n=Ph(h);do{if(n.prev.next===n){if(Sr(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const m=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(m<=i&&m>s&&(s=m,o=n.x<n.next.x?n:n.next,m===i))return o}}n=n.next}while(n!==p)}if(!o)return null;const a=o.x,c=o.y,l=Math.min(r,c),u=Math.max(r,c);let f=1/0;for(let h=0,d=0;h<Zs;h++,d+=4){if(De[d+2]<a||De[d]>i||De[d+3]<l||De[d+1]>u)continue;const p=Nh(h);n=Ph(h);do{if(n.prev.next===n&&i>=n.x&&n.x>=a&&i!==n.x&&Js(r<c?i:s,r,a,c,r<c?s:i,r,n.x,n.y)){const m=Math.abs(r-n.y)/(i-n.x);(wr(n,t)||n.y===r&&n.next.y===r&&n.next.x>i)&&(m<f||m===f&&(n.x>o.x||n.x===o.x&&qC(o,n)))&&(o=n,f=m)}n=n.next}while(n!==p)}return o}function qC(t,e){return Ge(t.prev,t,e.prev)<0&&Ge(e.next,t,t.next)<0}const Mt=[];let ri=[],Bn=new Uint32Array(0),Xi=new Uint32Array(0);const Yi=new Uint32Array(256);function XC(t,e,n,i){let r=t,s=0;do r.z=Mc(r.x,r.y,e,n,i),Mt[s++]=r,r=r.next;while(r!==t);YC(s);let o=null;for(let a=0;a<s;a++){const c=Mt[a];c.prevZ=o,o&&(o.nextZ=c),o=c}o.nextZ=null,Mt.fill(null,0,s),ri.fill(null,0,s)}function YC(t){if(t<=32){for(let e=1;e<t;e++){const n=Mt[e],i=n.z;let r=e-1;for(;r>=0&&Mt[r].z>i;)Mt[r+1]=Mt[r],r--;Mt[r+1]=n}return}Bn.length<t&&(Bn=new Uint32Array(t),Xi=new Uint32Array(t),ri=new Array(t));for(let e=0;e<t;e++)Bn[e]=Mt[e].z;hs(t,Mt,Bn,ri,Xi,0),hs(t,ri,Xi,Mt,Bn,8),hs(t,Mt,Bn,ri,Xi,16),hs(t,ri,Xi,Mt,Bn,24)}function hs(t,e,n,i,r,s){Yi.fill(0);for(let a=0;a<t;a++)Yi[n[a]>>>s&255]++;let o=0;for(let a=0;a<256;a++){const c=Yi[a];Yi[a]=o,o+=c}for(let a=0;a<t;a++){const c=n[a],l=Yi[c>>>s&255]++;i[l]=e[a],r[l]=c}}function Mc(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function ZC(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Js(t,e,n,i,r,s,o,a){return(r-o)*(e-a)>=(t-o)*(s-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(s-a)>=(r-o)*(i-a)}function JC(t,e){const n=Sr(t,e)&&Ge(t.prev,t,t.next)>0&&Ge(e.prev,e,e.next)>0;return t.next.i!==e.i&&(n||wr(t,e)&&wr(e,t)&&(Ge(t.prev,t,e.prev)!==0||Ge(t,e.prev,e)!==0))&&!QC(t,e)&&(n||eI(t,e))}function Ge(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Sr(t,e){return t.x===e.x&&t.y===e.y}function x0(t,e,n,i,r=!0){const s=Ge(t,e,n),o=Ge(t,e,i),a=Ge(n,i,t),c=Ge(n,i,e);return(s>0&&o<0||s<0&&o>0)&&(a>0&&c<0||a<0&&c>0)?!0:r?!!(s===0&&ds(t,n,e)||o===0&&ds(t,i,e)||a===0&&ds(n,t,i)||c===0&&ds(n,e,i)):!1}function ds(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function QC(t,e){const n=Math.min(t.x,e.x),i=Math.max(t.x,e.x),r=Math.min(t.y,e.y),s=Math.max(t.y,e.y);let o=t;do{const a=o.next;if(o.x>i&&a.x>i||o.x<n&&a.x<n||o.y>s&&a.y>s||o.y<r&&a.y<r){o=a;continue}if(o.i!==t.i&&a.i!==t.i&&o.i!==e.i&&a.i!==e.i&&x0(o,a,t,e))return!0;o=a}while(o!==t);return!1}function wr(t,e){return Ge(t.prev,t,t.next)<0?Ge(t,e,t.next)>=0&&Ge(t,t.prev,e)>=0:Ge(t,e,t.prev)<0||Ge(t,t.next,e)<0}function eI(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do{const o=n.next;n.y>s!=o.y>s&&r<(o.x-n.x)*(s-n.y)/(o.y-n.y)+n.x&&(i=!i),n=o}while(n!==t);return i}function S0(t,e){const n=Tc(t.i,t.x,t.y),i=Tc(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Bh(t,e,n,i){const r=Tc(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Mr(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ),xc&&WC(t.prev,t.next)}function Tc(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function tI(t,e,n,i){let r=0;for(let s=e,o=n-i;s<n;s+=i)r+=(t[o]-t[s])*(t[s+1]+t[o+1]),o=s;return r}function nI(t){const e=[],n=[];for(const s of t)if(!(s.length<3)){e.length>0&&n.push(e.length/2);for(const o of s)e.push(o[0],o[1])}if(e.length===0)return[];const i=FC(e,n),r=[];for(let s=0;s<i.length;s+=3)r.push([[e[i[s]*2],e[i[s]*2+1]],[e[i[s+1]*2],e[i[s+1]*2+1]],[e[i[s+2]*2],e[i[s+2]*2+1]]]);return r}function iI(t,e){return t[0]===e[0]&&t[1]===e[1]}function ai(t,e,n,i){const r=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.hypot(n[0]-e[0],n[1]-e[1]),o=Math.hypot(t[0]-n[0],t[1]-n[1]);if(Math.max(r,s,o)<=8){i(t),i(e),i(n);return}if(s>r&&s>=o)return ai(e,n,t,i);if(o>r)return ai(n,t,e,i);const a=[(t[0]+e[0])/2,(t[1]+e[1])/2];ai(t,a,n,i),ai(a,e,n,i)}function w0(t,e,n,i=!1){const r=[],s=[],o=[],a=(c,l,u,f)=>{r.push(c[0],c[1],l),s.push(u),o.push(f)};for(let c=0;c<t.length;c++){const l=n?Math.max(0,e[c]??0):0;for(const u of t[c]){for(const f of nI(u))if(i)ai(f[0],f[1],f[2],h=>a(h,l,c,1));else for(const h of f)a(h,l,c,1);if(!(!n||l===0))for(const f of u){if(f.length<2)continue;const h=iI(f[0],f[f.length-1])?f.length-1:f.length;for(let d=0;d<h;d++){const p=f[d],m=f[(d+1)%h],g=m[0]-p[0],y=m[1]-p[1],v=Math.hypot(g,y)||1,b=Math.max(.48,Math.min(.86,.66+(y*-.4-g*.6)/v*.18));a(p,0,c,b),a(m,0,c,b),a(m,l,c,b),a(p,0,c,b),a(m,l,c,b),a(p,l,c,b)}}}}return{positions:Float32Array.from(r),featureIndexes:Uint32Array.from(s),shades:Float32Array.from(o)}}function M0(t,e,n){return n.projection==="globe"?Ac(t,n.unproject(e)):Ac(t,e,i=>n.project(i))}function Ac(t,e,n){if(t.length<3)return!1;let i=!1;const r=t[t.length-1];let[s,o]=n?n(r):r;for(const a of t){const[c,l]=n?n(a):a;o>e[1]!=l>e[1]&&e[0]<s+(c-s)*(e[1]-o)/(l-o)&&(i=!i),s=c,o=l}return i}function T0(t,e,n){let i=!1;for(const r of t)M0(r,e,n)&&(i=!i);return i}const Qs=40075016686e-3,Oh=85.05112878;function rI(t,e){const n=Math.max(-Oh,Math.min(Oh,e)),i=(t+180)/360*Qs,r=Qs/(2*Math.PI)*(Math.PI-Math.asinh(Math.tan(n*Math.PI/180)));return[i,r]}function sI(t,e){const n=t/Qs*360-180,i=Math.atan(Math.sinh(Math.PI-2*Math.PI*e/Qs))*180/Math.PI;return[n,i]}function oI(t,e,n,i){const r=new Map;for(let o=0;o<t.length;o+=2){const[a,c]=rI(t[o],t[o+1]),l=n(a,c);let u=r.get(l);u||r.set(l,u={count:0,weightSum:0}),u.count++,u.weightSum+=e[o/2]}const s=[];for(const[o,a]of r){const c=i(o).map(([u,f])=>sI(u,f)),l=c.reduce((u,[f])=>u+f,0)/c.length;s.push({ring:c,stats:a,centerLongitude:l})}return s}function aI(t,e,n=!1){const i=[],r=[];for(let s=0;s<t.length;s++){const o=t[s].ring,a=[e[s*4],e[s*4+1],e[s*4+2],e[s*4+3]],c=l=>{i.push(l[0],l[1]),r.push(a[0],a[1],a[2],a[3])};for(let l=1;l<o.length-1;l++)n?ai(o[0],o[l],o[l+1],c):(c(o[0]),c(o[l]),c(o[l+1]))}return{positions:Float32Array.from(i),vertColors:Float32Array.from(r)}}function cI(t,e,n){if(n.projection==="globe"){const[i,r]=n.unproject(e);if(!Number.isFinite(i))return null;for(let s=0;s<t.length;s++){const{ring:o,centerLongitude:a}=t[s],c=i+360*Math.round((a-i)/360);if(Ac(o,[c,r]))return s}return null}for(let i=0;i<t.length;i++)if(M0(t[i].ring,e,n))return i;return null}const A0=`#version 300 es
in vec2 a_pos;
in float a_size;
in vec4 a_color;
out vec4 v_color;
#ifdef POINT_STROKE
in float a_stroke_width;
in vec4 a_stroke_color;
out float v_inner_radius;
out vec4 v_stroke_color;
#endif
${St}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  gl_PointSize = a_size * u_dpr;
  v_color = a_color;
#ifdef POINT_STROKE
  v_inner_radius = max(0.0, 0.5 - a_stroke_width / max(a_size, 0.001));
  v_stroke_color = a_stroke_color;
#endif
}
`,C0=`#version 300 es
precision highp float;
in vec4 v_color;
#ifdef POINT_STROKE
in float v_inner_radius;
in vec4 v_stroke_color;
#endif
out vec4 fragColor;
void main(void) {
  vec2 offset = gl_PointCoord - 0.5;
#if defined(POINT_SQUARE)
  float radius = max(abs(offset.x), abs(offset.y));
#elif defined(POINT_DIAMOND)
  float radius = abs(offset.x) + abs(offset.y);
#else
  float radius = length(offset);
#endif
  if (radius > 0.5) discard;
#ifdef POINT_STROKE
  fragColor = radius > v_inner_radius ? v_stroke_color : v_color;
#else
  fragColor = v_color;
#endif
}
`;function lI(t,e,n,i){const r=new Float32Array(t.length*4),s=new Float32Array(t.length*3);return t.forEach((o,a)=>{const c=e[o];if(!c)throw new Error(`[l7] iconMapping 不包含图标：${o}`);if(c.width<=0||c.height<=0)throw new Error(`[l7] iconMapping.${o} 的 width/height 必须大于 0`);r.set([c.x/n,c.y/i,(c.x+c.width)/n,(c.y+c.height)/i],a*4),s.set([c.width/c.height,(c.anchorX??c.width/2)/c.width,(c.anchorY??c.height/2)/c.height],a*3)}),{uvRects:r,layouts:s}}function Wn(t,e){return new Promise((n,i)=>{const r=new Image,s=()=>{r.onload=null,r.onerror=null,e?.removeEventListener("abort",o)},o=()=>{s(),r.src="",i(new DOMException("图片加载已取消","AbortError"))};if(e?.aborted){o();return}r.crossOrigin="anonymous",r.onload=()=>{s(),n(r)},r.onerror=()=>{s(),i(new Error(`图片加载失败: ${t}`))},e?.addEventListener("abort",o,{once:!0}),r.src=t})}const uI=Symbol.for("@antv/l7@3/loaders");function tu(){const t=globalThis;return t[uI]??={}}function fI(t,e,n){const i=Math.min(1,n/Math.max(t,e));return[Math.max(1,Math.round(t*i)),Math.max(1,Math.round(e*i))]}async function hI(t,e){const n=await t.getImageCount();let i=await t.getImage();for(let r=1;r<n;r++){const s=await t.getImage(r);Math.abs(s.getWidth()-e)<Math.abs(i.getWidth()-e)&&(i=s)}return i}function dI(t){return[t[0],t[1],t[2],t[3]]}async function nu(t,e,n){const i=tu().cog;if(!i)throw new Error('[l7] 使用 COG URL 前请先 import "@antv/l7/loaders/cog"');const r=i.fromUrl,s=await r(t,{},n),o=await s.getImage(),[a,c]=fI(o.getWidth(),o.getHeight(),e),l=await hI(s,a);return{base:o,image:l,width:a,height:c,bounds:dI(o.getBoundingBox())}}async function pI(t,e,n){const{image:i,width:r,height:s,bounds:o}=await nu(t,e,n),a=await i.readRGB({width:r,height:s,interleave:!0,resampleMethod:"bilinear",signal:n}),c=Math.max(3,Math.floor(a.length/(r*s))),l=new Uint8Array(r*s*4);for(let u=0;u<r*s;u++)l[u*4]=a[u*c],l[u*4+1]=a[u*c+1],l[u*4+2]=a[u*c+2],l[u*4+3]=c>3?a[u*c+3]:255;return{bounds:o,width:r,height:s,pixels:l}}async function mI(t,e,n,i){const{base:r,image:s,width:o,height:a,bounds:c}=await nu(t,e,i),l=await s.readRasters({samples:n,width:o,height:a,resampleMethod:"nearest",signal:i});return{bounds:c,width:o,height:a,bands:l,noData:s.getGDALNoData()??r.getGDALNoData()}}async function gI(t,e,n){const{image:i,width:r,height:s,bounds:o}=await nu(t,e,n),a=await i.readRasters({samples:[0],width:r,height:s,interleave:!0,resampleMethod:"bilinear",signal:n}),c=i.getGDALNoData(),l=Float32Array.from(a,u=>Number.isFinite(u)&&u!==c?u:0);return{bounds:o,width:r,height:s,elevations:l}}function I0(t,e,n,i){if(!Number.isFinite(e)||e===i)return null;if(t==="band")return e;if(!Number.isFinite(n)||n===i)return null;let r;switch(t){case"add":r=e+n;break;case"subtract":r=e-n;break;case"multiply":r=e*n;break;case"divide":r=e/n;break;case"normalizedDifference":r=(e-n)/(e+n);break}return Number.isFinite(r)?r:null}function bI(t,e){const{bounds:n,width:i,height:r,bands:[s,o],noData:a}=t,[c,l]=e.domain??(e.operation==="normalizedDifference"?[-1,1]:[0,255]);if(!(c<l))throw new Error("[l7] 栅格分析 domain 必须按升序排列");const u=new Uint8Array(i*r*4);for(let f=0;f<i*r;f++){const h=I0(e.operation,s[f],o?.[f],a);if(h===null)continue;const d=Math.round(255*Math.max(0,Math.min(1,(h-c)/(l-c)))),p=f*4;u[p]=d,u[p+1]=d,u[p+2]=d,u[p+3]=255}return{bounds:n,width:i,height:r,pixels:u}}function yI(){const t=[{shade:1,vertices:[[-1,-1,1],[1,-1,1],[1,1,1],[-1,-1,1],[1,1,1],[-1,1,1]]},{shade:.82,vertices:[[-1,-1,0],[1,-1,0],[1,-1,1],[-1,-1,0],[1,-1,1],[-1,-1,1]]},{shade:.7,vertices:[[1,-1,0],[1,1,0],[1,1,1],[1,-1,0],[1,1,1],[1,-1,1]]},{shade:.62,vertices:[[1,1,0],[-1,1,0],[-1,1,1],[1,1,0],[-1,1,1],[1,1,1]]},{shade:.74,vertices:[[-1,1,0],[-1,-1,0],[-1,-1,1],[-1,1,0],[-1,-1,1],[-1,1,1]]}],e=[],n=[];for(const i of t)for(const r of i.vertices)e.push(...r),n.push(i.shade);return{corners:Float32Array.from(e),shades:Float32Array.from(n)}}function vI(t){const[e,n,i,r]=t.bounds,s=new Float32Array((t.width-1)*(t.height-1)*6*3),o=new Float32Array((t.width-1)*(t.height-1)*6*2);let a=0,c=0;const l=(u,f)=>{const h=u/(t.width-1),d=f/(t.height-1);s[a++]=e+h*(i-e),s[a++]=r-d*(r-n),s[a++]=t.elevations[f*t.width+u],o[c++]=h,o[c++]=d};for(let u=0;u<t.height-1;u++)for(let f=0;f<t.width-1;f++)l(f,u),l(f+1,u),l(f+1,u+1),l(f,u),l(f+1,u+1),l(f,u+1);return{positions:s,uvs:o}}function _I(t){const e=Array.isArray(t)?t:t&&typeof t=="object"&&"length"in t&&"get"in t?Array.from({length:t.length},(n,i)=>t.get(i)):[];if(e.some(n=>typeof n!="number"||!Number.isFinite(n)))throw new Error("[l7] trips 时间数组只能包含有限数字");return e}function on(t,e){this.x=t,this.y=e}on.prototype={clone(){return new on(this.x,this.y)},add(t){return this.clone()._add(t)},sub(t){return this.clone()._sub(t)},multByPoint(t){return this.clone()._multByPoint(t)},divByPoint(t){return this.clone()._divByPoint(t)},mult(t){return this.clone()._mult(t)},div(t){return this.clone()._div(t)},rotate(t){return this.clone()._rotate(t)},rotateAround(t,e){return this.clone()._rotateAround(t,e)},matMult(t){return this.clone()._matMult(t)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(t){return this.x===t.x&&this.y===t.y},dist(t){return Math.sqrt(this.distSqr(t))},distSqr(t){const e=t.x-this.x,n=t.y-this.y;return e*e+n*n},angle(){return Math.atan2(this.y,this.x)},angleTo(t){return Math.atan2(this.y-t.y,this.x-t.x)},angleWith(t){return this.angleWithSep(t.x,t.y)},angleWithSep(t,e){return Math.atan2(this.x*e-this.y*t,this.x*t+this.y*e)},_matMult(t){const e=t[0]*this.x+t[1]*this.y,n=t[2]*this.x+t[3]*this.y;return this.x=e,this.y=n,this},_add(t){return this.x+=t.x,this.y+=t.y,this},_sub(t){return this.x-=t.x,this.y-=t.y,this},_mult(t){return this.x*=t,this.y*=t,this},_div(t){return this.x/=t,this.y/=t,this},_multByPoint(t){return this.x*=t.x,this.y*=t.y,this},_divByPoint(t){return this.x/=t.x,this.y/=t.y,this},_unit(){return this._div(this.mag()),this},_perp(){const t=this.y;return this.y=this.x,this.x=-t,this},_rotate(t){const e=Math.cos(t),n=Math.sin(t),i=e*this.x-n*this.y,r=n*this.x+e*this.y;return this.x=i,this.y=r,this},_rotateAround(t,e){const n=Math.cos(t),i=Math.sin(t),r=e.x+n*(this.x-e.x)-i*(this.y-e.y),s=e.y+i*(this.x-e.x)+n*(this.y-e.y);return this.x=r,this.y=s,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:on};on.convert=function(t){if(t instanceof on)return t;if(Array.isArray(t))return new on(+t[0],+t[1]);if(t.x!==void 0&&t.y!==void 0)return new on(+t.x,+t.y);throw new Error("Expected [x, y] or {x, y} point format")};class E0{constructor(e,n,i,r,s){for(this.properties=Object.create(null),this.extent=i,this.type=0,this.id=void 0,this._pbf=e,this._geometry=-1,this._keys=r,this._values=s;e.pos<n;){const o=e.readVarint();if(o===8)this.id=e.readVarint();else if(o===18){const a=e.readVarint()+e.pos;for(;e.pos<a;){const c=r[e.readVarint()],l=s[e.readVarint()];this.properties[c]=l}}else o===24?this.type=e.readVarint():(o===34&&(this._geometry=e.pos),e.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");const e=this._pbf;e.pos=this._geometry;const n=e.readVarint()+e.pos,i=[];let r,s=1,o=0,a=0,c=0;for(;e.pos<n;){if(o<=0){const l=e.readVarint();if(s=l&7,o=l>>3,o===0)continue}if(o--,s===1)a+=e.readSVarint(),c+=e.readSVarint(),r&&i.push(r),r=[new on(a,c)];else if(s===2)a+=e.readSVarint(),c+=e.readSVarint(),r&&r.push(new on(a,c));else if(s===7)r&&r.push(r[0].clone());else throw new Error(`unknown command ${s}`)}return r&&i.push(r),i}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");const e=this._pbf;e.pos=this._geometry;const n=e.readVarint()+e.pos;let i=1,r=0,s=0,o=0,a=1/0,c=-1/0,l=1/0,u=-1/0;for(;e.pos<n;){if(r<=0){const f=e.readVarint();if(i=f&7,r=f>>3,r===0)continue}if(r--,i===1||i===2)s+=e.readSVarint(),o+=e.readSVarint(),s<a&&(a=s),s>c&&(c=s),o<l&&(l=o),o>u&&(u=o);else if(i!==7)throw new Error(`unknown command ${i}`)}return[a,l,c,u]}toGeoJSON(e,n,i){const r=this.extent*Math.pow(2,i),s=this.extent*e,o=this.extent*n,a=this.loadGeometry();function c(h){return[(h.x+s)*360/r-180,360/Math.PI*Math.atan(Math.exp((1-(h.y+o)*2/r)*Math.PI))-90]}function l(h){return h.map(c)}let u;if(this.type===1){const h=[];for(const p of a)h.push(p[0]);const d=l(h);u=h.length===1?{type:"Point",coordinates:d[0]}:{type:"MultiPoint",coordinates:d}}else if(this.type===2){const h=a.map(l);u=h.length===1?{type:"LineString",coordinates:h[0]}:{type:"MultiLineString",coordinates:h}}else if(this.type===3){const h=xI(a),d=[];for(const p of h)d.push(p.map(l));u=d.length===1?{type:"Polygon",coordinates:d[0]}:{type:"MultiPolygon",coordinates:d}}else throw new Error("unknown feature type");const f={type:"Feature",geometry:u,properties:this.properties};return this.id!=null&&(f.id=this.id),f}}E0.types=["Unknown","Point","LineString","Polygon"];function xI(t){const e=t.length;if(e<=1)return[t];const n=[];let i,r;for(let s=0;s<e;s++){const o=SI(t[s]);o!==0&&(r===void 0&&(r=o<0),r===o<0?(i&&n.push(i),i=[t[s]]):i&&i.push(t[s]))}return i&&n.push(i),n}function SI(t){let e=0;for(let n=0,i=t.length,r=i-1,s,o;n<i;r=n++)s=t[n],o=t[r],e+=(o.x-s.x)*(s.y+o.y);return e}class wI{constructor(e,n){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=e,this._keys=[],this._values=[],this._features=[],n===void 0&&(n=e.length);e.pos<n;){const i=e.readVarint();i===10?this.name=e.readString():i===18?(this._features.push(e.pos),e.skip(i)):i===26?this._keys.push(e.readString()):i===34?this._values.push(MI(e)):i===40?this.extent=e.readVarint():i===120?this.version=e.readVarint():e.skip(i)}this.length=this._features.length}feature(e){if(e<0||e>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[e];const n=this._pbf.readVarint()+this._pbf.pos;return new E0(this._pbf,n,this.extent,this._keys,this._values)}}function MI(t){let e=null;const n=t.readVarint()+t.pos;for(;t.pos<n;){const i=t.readVarint();e=i===10?t.readString():i===21?t.readFloat():i===25?t.readDouble():i===32?t.readVarint(!0):i===40?t.readVarint():i===48?t.readSVarint():i===56?t.readBoolean():(t.skip(i),null)}if(e==null)throw new Error("unknown feature value");return e}class TI{constructor(e,n=e.length){const i=Object.create(null);for(;e.pos<n;){const r=e.readVarint();if(r===26){const s=new wI(e,e.readVarint()+e.pos);s.length&&(i[s.name]=s)}else e.skip(r)}this.layers=i}}const Dh=65536*65536,AI=12,CI=32,L0=new TextDecoder,II=0,EI=1,Fh=2,LI=5;class RI{constructor(e){this.buf=ArrayBuffer.isView(e)?e:new Uint8Array(e),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(e,n,i=this.length){let r;for(;r=this.nextField(i);)e(r,n,this);return n}readMessage(e,n){return this.readFields(e,n,this.readVarint()+this.pos)}readFixed32(){const e=this.dataView.getUint32(this.pos,!0);return this.pos+=4,e}readSFixed32(){const e=this.dataView.getInt32(this.pos,!0);return this.pos+=4,e}readFixed64(){const e=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*Dh;return this.pos+=8,e}readSFixed64(){const e=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*Dh;return this.pos+=8,e}readFloat(){const e=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,e}readDouble(){const e=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,e}readVarint(e){const n=this.buf,i=n[this.pos++];if(i<128)return i;let r=i&127,s;return s=n[this.pos++],r|=(s&127)<<7,s<128||(s=n[this.pos++],r|=(s&127)<<14,s<128)||(s=n[this.pos++],r|=(s&127)<<21,s<128)?r:(s=n[this.pos],r|=(s&15)<<28,NI(r,e,this))}readSVarint(){const e=this.readVarint();return e<4294967296?e>>>1^-(e&1):e%2===1?(e+1)/-2:e/2}readBoolean(){return!!this.readVarint()}readString(){const e=this.readVarint()+this.pos,n=this.pos;return this.pos=e,e-n>=(this.buf[n]<128?AI:CI)?L0.decode(this.buf.subarray(n,e)):PI(this.buf,n,e)}readBytes(){const e=this.readVarint()+this.pos,n=this.buf.subarray(this.pos,e);return this.pos=e,n}readPackedVarint(e=[],n){const i=this.readPackedEnd(),r=this.buf;let s=this.pos;for(;s<i;){const o=r[s];if(o<128){e.push(o),s++;continue}const a=r[s+1];if(a<128){e.push(o&127|a<<7),s+=2;continue}this.pos=s,e.push(this.readVarint(n)),s=this.pos}return this.pos=s,e}readPackedSVarint(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readSVarint());return e}readPackedBoolean(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readBoolean());return e}readPackedFloat(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readFloat());return e}readPackedDouble(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readDouble());return e}readPackedFixed32(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readFixed32());return e}readPackedSFixed32(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readSFixed32());return e}readPackedFixed64(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readFixed64());return e}readPackedSFixed64(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readSFixed64());return e}readPackedEnd(){return this.type===Fh?this.readVarint()+this.pos:this.pos+1}nextField(e=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=e)return 0;const n=this.readVarint();return this.type=n&7,this._valueStart=this.pos,n>>>3}skip(e){const n=e&7;if(n===II)for(;this.buf[this.pos++]>127;);else if(n===Fh)this.pos=this.readVarint()+this.pos;else if(n===LI)this.pos+=4;else if(n===EI)this.pos+=8;else throw new Error(`Unimplemented type: ${n}`)}}function NI(t,e,n){const i=n.buf;let r,s;if(s=i[n.pos++],r=(s&112)>>4,s<128||(s=i[n.pos++],r|=(s&127)<<3,s<128)||(s=i[n.pos++],r|=(s&127)<<10,s<128)||(s=i[n.pos++],r|=(s&127)<<17,s<128)||(s=i[n.pos++],r|=(s&127)<<24,s<128)||(s=i[n.pos++],r|=(s&1)<<31,s<128))return ei(t,r,e);throw new Error("Expected varint not more than 10 bytes")}function ei(t,e,n){return n?e*4294967296+(t>>>0):(e>>>0)*4294967296+(t>>>0)}function PI(t,e,n){let i="";for(let r=e;r<n;r++){let s=t[r];if(s>127){const o=t[r+1]^128,a=t[r+2]^128;if(s>=194&&s<224&&o<64&&r+1<n)s=(s&31)<<6|o,r++;else if((s&240)===224&&o<64&&a<64&&r+2<n&&(s=(s&15)<<12|o<<6|a)>=2048&&(s<55296||s>57343))r+=2;else return L0.decode(t.subarray(e,n))}i+=String.fromCharCode(s)}return i}function BI(t,e,n){const i=new TI(new RI(t)),r={points:[],lines:[],polygons:[]},s=n??Object.keys(i.layers);for(const o of s){const a=i.layers[o];if(a)for(let c=0;c<a.length;c++){const l=a.feature(c).toGeoJSON(e.x,e.y,e.z),u={...l.properties??{},sourceLayer:o,...l.id===void 0?{}:{id:l.id}},f=l.geometry;if(f.type==="Point")r.points.push({geometry:f,properties:u});else if(f.type==="MultiPoint")for(const h of f.coordinates)r.points.push({geometry:{type:"Point",coordinates:h},properties:u});else f.type==="LineString"?r.lines.push({geometry:{type:"MultiLineString",coordinates:[f.coordinates]},properties:u}):f.type==="MultiLineString"?r.lines.push({geometry:f,properties:u}):f.type==="Polygon"?r.polygons.push({geometry:{type:"MultiPolygon",coordinates:[f.coordinates]},properties:u}):f.type==="MultiPolygon"&&r.polygons.push({geometry:f,properties:u})}}return r}const Uh=200;function OI(t,e){const n=[...e.filter((o,a)=>a%16===0),...e.filter((o,a)=>a%4===0&&a%16!==0),...e.filter((o,a)=>a%4!==0)],i=new Float32Array(n.length*3),r=new Float32Array(n.length*4),s=[0,0,0];for(let o=0;o<n.length;o++){const a=n[o];i.set(t.positions.subarray(a*3,a*3+3),o*3),r.set(t.colors.subarray(a*4,a*4+4),o*4),s[0]+=t.positions[a*3],s[1]+=t.positions[a*3+1],s[2]+=t.positions[a*3+2]}return n.length&&(s[0]/=n.length,s[1]/=n.length,s[2]/=n.length),{positions:i,colors:r,center:s,counts:[Math.ceil(n.length/16),Math.ceil(n.length/4),n.length]}}function DI(t,e){if(!e||t.pointCount===0)return[{positions:t.positions,colors:t.colors,center:[0,0,0],counts:[t.pointCount,t.pointCount,t.pointCount]}];const n=new Map;for(let i=0;i<t.pointCount;i++){const r=t.positions[i*3],s=t.positions[i*3+1],o=`${Math.floor(r/Uh)},${Math.floor(s/Uh)}`,a=n.get(o);a?a.push(i):n.set(o,[i])}return[...n.values()].map(i=>OI(t,i))}function FI(t,e,n){return e<.03||n>.45?t[0]:e<.1||n>.22?t[1]:t[2]}function UI(t,e){const n=t[1]+e[1]/111320;return[t[0]+e[0]/(111320*Math.cos(t[1]*Math.PI/180)),n]}async function VI(t,e){const n=tu().pointCloud;if(!n)throw new Error('[l7] 使用点云 URL 前请先 import "@antv/l7/loaders/point-cloud"');const i=n.load,r=await i(t,[n.PLYLoader,n.LASLoader],{core:{worker:!0,fetch:{signal:e}}}),s=r.attributes.POSITION?.value;if(!s)throw new Error("[l7] 点云文件缺少 POSITION 属性");const o=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let l=0;l<s.length;l+=3)o[0]=Math.min(o[0],s[l]),o[1]=Math.min(o[1],s[l+1]),o[2]=Math.min(o[2],s[l+2]),o[3]=Math.max(o[3],s[l]),o[4]=Math.max(o[4],s[l+1]),o[5]=Math.max(o[5],s[l+2]);const a=[(o[0]+o[3])/2,(o[1]+o[4])/2,o[2]],c=new Float32Array(s.length);for(let l=0;l<s.length;l+=3)c[l]=s[l]-a[0],c[l+1]=s[l+1]-a[1],c[l+2]=s[l+2]-a[2];return{positions:c,colors:r.attributes.COLOR_0?.value}}function kI(t,e,n){if(t.positions.length%3!==0)throw new Error("[l7] point-cloud.positions 长度必须是 3 的倍数");const i=t.positions.length/3,r=t.positions instanceof Float32Array?t.positions:Float32Array.from(t.positions),s=new Float32Array(i*4),o=Ct(e);if(!t.colors){for(let c=0;c<i;c++)s.set([o[0],o[1],o[2],o[3]*n],c*4);return{positions:r,colors:s,pointCount:i}}const a=t.colors.length/i;if(a!==3&&a!==4)throw new Error("[l7] point-cloud.colors 必须为逐点 RGB 或 RGBA");for(let c=0;c<i;c++){const l=c*a,u=c*4;s[u]=t.colors[l]/255,s[u+1]=t.colors[l+1]/255,s[u+2]=t.colors[l+2]/255,s[u+3]=(a===4?t.colors[l+3]/255:1)*n}return{positions:r,colors:s,pointCount:i}}function ps(t){return Array.isArray(t)&&t.length===2&&t.every(e=>typeof e=="number"&&Number.isFinite(e))}function R0(t){if(Array.isArray(t)){if(t.length!==4||t.some(s=>typeof s!="number"||!Number.isFinite(s)))throw new Error("[l7] bitmap.bounds 必须是四个有限数字");const[e,n,i,r]=t;return[[e,r],[i,r],[i,n],[e,n]]}if(!t||!ps(t.topLeft)||!ps(t.topRight)||!ps(t.bottomRight)||!ps(t.bottomLeft))throw new Error("[l7] bitmap.bounds 具名四角必须都是有限经纬度坐标");return[t.topLeft,t.topRight,t.bottomRight,t.bottomLeft]}function eo(t,e=1,n){const[i,r,s,o]=t,a=new Float32Array(e*e*12),c=new Float32Array(a.length),l=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];let u=0;for(let f=0;f<e;f++)for(let h=0;h<e;h++)for(const[d,p]of l){const m=(h+d)/e,g=(f+p)/e,y=(1-g)*(1-m),v=(1-g)*m;a[u]=y*i[0]+v*r[0]+g*(m*s[0]+(1-m)*o[0]),a[u+1]=n?.(g)??y*i[1]+v*r[1]+g*(m*s[1]+(1-m)*o[1]),c[u]=m,c[u+1]=g,u+=2}return{positions:a,uvs:c}}const N0=`
in vec2 a_pos;
in vec2 a_uv;
out vec2 v_uv;
${St}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  v_uv = a_uv;
}
`,$I=`#version 300 es${N0}`,GI=`#version 300 es
#define PROJECT_UNWRAPPED${N0}`,zI=`#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_texture;
uniform float u_opacity;
out vec4 fragColor;
void main(void) {
  vec4 c = texture(u_texture, v_uv);
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`;function P0(t,e,n,i,r,s=$I){const o=e.add(B0(t,`${n}-texture`,r));return O0(t,e,n,i,o,s)}function B0(t,e,n){return t.createTexture({id:e,data:"pixels"in n?n.pixels:n,width:n.width,height:n.height,format:"rgba8unorm",sampler:{magFilter:"linear",minFilter:"linear"}})}function O0(t,e,n,i,r,s){return e.add(new qe(t,{id:n,vs:s,fs:zI,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_uv",stepMode:"vertex",format:"float32x2"}],vertexCount:i.positions.length/2,attributes:{a_pos:e.add(t.createBuffer({data:i.positions})),a_uv:e.add(t.createBuffer({data:i.uvs}))},bindings:{u_texture:r},parameters:at}))}function iu(t,e,n,i){t.props.uniforms={...pt(n),u_opacity:i},t.draw(e)}const ms=85.05112878,HI=256;function D0(t,e,n){const i=2**t,r=e/i*360-180,s=(e+1)/i*360-180,o=Cc(n,t),a=Cc(n+1,t);return[[r,o],[s,o],[s,a],[r,a]]}function jI({z:t,x:e,y:n},i,r=t){const s=D0(t,e,n),o=2**Math.max(0,6-t),a=i?eo(s,o,c=>Cc(n+c,t)):eo(s);if(r<t){const c=2**(t-r),l=su(e,c),u=n%c;for(let f=0;f<a.uvs.length;f+=2)a.uvs[f]=(l+a.uvs[f])/c,a.uvs[f+1]=(u+a.uvs[f+1])/c}return a}function Tr(t,e){const n=2**(t.z-e);return{z:e,x:Math.floor(t.x/n),y:Math.floor(t.y/n)}}function So(t,e=22,n=!1,i=1/0,r=0){const s=Math.max(0,Math.min(e,Math.floor(t.zoom)+r));if(t instanceof xi)return F0(t,s);if(t.projection)return[];const o=2**s;let a=1/0,c=-1/0,l=1/0,u=-1/0;for(const[y,v]of[[0,0],[t.width,0],[0,t.height],[t.width,t.height]]){const[b,x]=t.unproject([y,v]);a=Math.min(a,b),c=Math.max(c,b),l=Math.min(l,Math.max(-ms,Math.min(ms,x))),u=Math.max(u,Math.max(-ms,Math.min(ms,x)))}const f=Math.max(0,Math.floor(Vh(u,o))-1),h=Math.min(o-1,Math.floor(Vh(l,o))+1);let d=Math.floor((a+180)/360*o)-1,p=Math.floor((c+180)/360*o)+1;if(Number.isFinite(i)&&(t.wrapLongitude===!1&&(d=Math.max(0,d),p=Math.min(o-1,p)),(p-d+1)*(h-f+1)>i)){if(s>0)return So(t,s-1,n,i,r);const y=Math.floor(t.centerWorld[0]/512);d=Math.max(d,y-Math.floor(i/2)),p=Math.min(p,d+i-1)}const m=new Set;if(n)for(let y=d;y<=p;y++)m.add(y);else if(c-a>=360)for(let y=0;y<o;y++)m.add(y);else for(let y=d;y<=p;y++)m.add(su(y,o));const g=[];for(const y of m)for(let v=f;v<=h;v++)g.push({z:s,x:y,y:v});return g}function WI(t,e){if(!(t instanceof xi))return So(t,e,!0);const n=2*Math.PI*t.radius,i=Math.max(0,Math.min(Math.floor(e),Math.round(Math.log2(n/HI))));return F0(t,i)}function F0(t,e){const n=[],i=(r,s,o)=>{const[a,,c]=D0(r,s,o),[l,u]=a,[f,h]=c,d=(u+h)/2,p=[(l+f)/2,d],m=(u-h+(f-l)*Math.cos(d*Math.PI/180))*Math.PI/360,g=2*Math.sin(Math.min(Math.PI,m)/2)+1e-12;if(t.projectDepth(p)>1+g)return;const[y,v]=t.project(p),b=g*t.radius;if(!(y+b<0||y-b>t.width||v+b<0||v-b>t.height)){if(r===e){n.push({z:r,x:s,y:o});return}for(let x=0;x<2;x++)for(let _=0;_<2;_++)i(r+1,s*2+_,o*2+x)}};return i(0,0,0),n}function Cc(t,e){return Math.atan(Math.sinh(Math.PI*(1-2*t/2**e)))*180/Math.PI}function Vh(t,e){const n=t*Math.PI/180;return(1-Math.asinh(Math.tan(n))/Math.PI)/2*e}function Le(t){return`${t.z}/${t.x}/${t.y}`}function ru(t){const[e,n,i]=t.split("/").map(Number);return{z:e,x:n,y:i}}function Is(t){return{...t,x:su(t.x,2**t.z)}}function su(t,e){return(t%e+e)%e}function He(t,e){return t.id??e}function je(t){return t.visible??!0}function ze(t){return t.opacity??1}function en(t){return t.pickable??!!(t.onHover||t.onClick)}function U0(t,e,n,i,r="circle"){let s=-1,o=1/0;for(let a=0;a<t.length;a+=2){const c=(typeof i=="number"?i:i[a/2]/2+2)*n.dpr,l=[t[a],t[a+1]];if((n.projectDepth?.(l)??0)>1)continue;const[u,f]=n.project(l),h=u-e[0],d=f-e[1],p=h*h+d*d;(r==="square"?Math.max(Math.abs(h),Math.abs(d))<=c:r==="diamond"?Math.abs(h)+Math.abs(d)<=c:p<=c*c)&&p<o&&(s=a/2,o=p)}return s>=0?s:null}class Xe{constructor(){this.resources=[]}add(e){return this.resources.push(e),e}destroy(){for(let e=this.resources.length-1;e>=0;e--)this.resources[e].destroy();this.resources.length=0}}class V0{constructor(e,n={}){this.resources=new Xe,this.model=null,this.id=He(n,"point-layer"),this.data=e,this.shape=n.shape??"circle",this.positions=Rn(e);const i=tt(e,n.radius??5);for(let r=0;r<i.length;r++)i[r]=i[r]*2;this.sizes=i,this.colors=un(e,n.fill??"#3873d9",ze(n)),n.strokeWidth!==void 0&&(this.stroke={widths:tt(e,n.strokeWidth),colors:un(e,n.stroke??"#000000",ze(n))}),this.visible=je(n),this.pickable=en(n),this.onHover=n.onHover,this.onClick=n.onClick}build({device:e}){if(this.positions.length===0)return;this.resources.destroy();const n=this.stroke;this.model=this.resources.add(new qe(e,{id:this.id,vs:A0,fs:C0,defines:{...n&&{POINT_STROKE:!0},...this.shape==="square"&&{POINT_SQUARE:!0},...this.shape==="diamond"&&{POINT_DIAMOND:!0}},topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_size",stepMode:"vertex",format:"float32"},{name:"a_color",stepMode:"vertex",format:"float32x4"},...n?[{name:"a_stroke_width",format:"float32"},{name:"a_stroke_color",format:"float32x4"}]:[]],vertexCount:this.positions.length/2,attributes:{a_pos:this.resources.add(e.createBuffer({data:this.positions})),a_size:this.resources.add(e.createBuffer({data:this.sizes})),a_color:this.resources.add(e.createBuffer({data:this.colors})),...n&&{a_stroke_width:this.resources.add(e.createBuffer({data:n.widths})),a_stroke_color:this.resources.add(e.createBuffer({data:n.colors}))}},parameters:at}))}draw(e,n){const i=this.model;i&&(i.props.uniforms=pt(n),i.draw(e))}pick(e,n){return U0(this.positions,e,n,this.sizes,this.shape)}destroy(){this.resources.destroy(),this.model=null}}function kh(t,e,n){const i=n[0]-e[0],r=n[1]-e[1],s=t[0]-e[0],o=t[1]-e[1],a=i*i+r*r,c=a===0?0:Math.max(0,Math.min(1,(s*i+o*r)/a)),l=s-c*i,u=o-c*r;return l*l+u*u}const k0=`
bool crossesWrapCut(vec2 a, vec2 b) {
  if (u_projection != 0.0 || !u_wrap_longitude) return false;
  float center = (u_center_world_x / 512.0 - 0.5) * 360.0;
  return floor((a.x - center) / 360.0 + 0.5) != floor((b.x - center) / 360.0 + 0.5);
}
`;function lr(t,e,n){if(!(n instanceof fn)||!n.wrapLongitude)return!1;const i=(n.centerWorld[0]/512-.5)*360;return Math.round((t[0]-i)/360)!==Math.round((e[0]-i)/360)}const KI=`
float cross2(vec2 a, vec2 b) {
  return a.x * b.y - a.y * b.x;
}

vec2 lineJoin(vec2 incoming, vec2 outgoing, vec2 direction, float radius) {
  vec2 normal = vec2(direction.y, -direction.x);
  float incomingLength = length(incoming);
  float outgoingLength = length(outgoing);
  float sharedLength = min(incomingLength, outgoingLength);
  if (sharedLength < 1e-6) return normal * radius;
  vec2 from = incoming / incomingLength;
  vec2 to = outgoing / outgoingLength;
  if (dot(from, to) < -0.999) return normal * radius;
  vec2 tangent = normalize(from + to);
  vec2 miter = vec2(tangent.y, -tangent.x);
  float scale = radius / max(dot(miter, vec2(to.y, -to.x)), 0.25);
  // Keep the join within the neighboring segments, including tightly spaced vertices.
  float limit = 0.5 * sharedLength / max(abs(dot(miter, to)), 1e-6);
  return miter * min(scale, limit);
}
`;function $0(t){const e=t[t.length-1];return t.length>2&&t[0][0]===e[0]&&t[0][1]===e[1]}function qI(t,e){return t!==void 0&&t.width===e.width&&t.height===e.height&&t.dpr===e.dpr&&t.projection===e.projection&&t.wrapLongitude===e.wrapLongitude&&t.centerWorld[0]===e.centerWorld[0]&&t.viewProjectionMatrix.every((n,i)=>n===e.viewProjectionMatrix[i])}function XI(t,e,n,i){let r=0;for(const[s,o]of t.entries()){const a=n[s];for(const c of o){if(c.length<2)continue;if(!a){r+=(c.length-1)*2;continue}const l=a[0]+a[1];let u=0,f=i.project(c[0]);for(let h=1;h<c.length;h++){const d=i.project(c[h]),p=lr(c[h-1],c[h],i)?0:Math.hypot(d[0]-f[0],d[1]-f[1])/i.dpr;e[r++]=u,e[r++]=p,u=(u+p)%l,f=d}}}}function $h(t,e,n,i){const r=Math.hypot(...t),s=Math.hypot(...e),o=Math.min(r,s),a=[n[1]*i,-n[0]*i];if(o<1e-6)return a;const c=t[0]/r,l=t[1]/r,u=e[0]/s,f=e[1]/s;if(c*u+l*f<-.999)return a;const h=Math.hypot(c+u,l+f),d=(l+f)/h,p=-(c+u)/h,m=i/Math.max(d*f-p*u,.25),g=.5*o/Math.max(Math.abs(d*u+p*f),1e-6);return[d*Math.min(m,g),p*Math.min(m,g)]}function ma(t,e,n,i){const r=n[0]-e[0],s=n[1]-e[1],o=i[0]-e[0],a=i[1]-e[1],c=t[0]-e[0],l=t[1]-e[1],u=r*a-s*o;if(Math.abs(u)<1e-6)return;const f=(c*a-l*o)/u,h=(r*l-s*c)/u;if(f>=0&&h>=0&&f+h<=1)return h}function YI(t,e,n,i,r,s="butt",o="miter"){const a=t.map(d=>i.project(d)),c=n*i.dpr*.5,l=4*Math.abs(c),u=r?r[0]+r[1]:1,f=$0(t);let h=0;for(let d=0;d<a.length-1;d++){if(lr(t[d],t[d+1],i))continue;const p=a[d],m=a[d+1],g=m[0]-p[0],y=m[1]-p[1],v=Math.hypot(g,y),b=v/i.dpr,x=h;if(h=(h+b)%u,v<1e-6||e[0]<Math.min(p[0],m[0])-l||e[0]>Math.max(p[0],m[0])+l||e[1]<Math.min(p[1],m[1])-l||e[1]>Math.max(p[1],m[1])+l)continue;const _=[g/v,y/v],w=d>0?d-1:f?a.length-2:-1,I=d+2<a.length?d+2:f?1:-1,L=w>=0&&!lr(t[w],t[d],i)?a[w]:p,R=I>=0&&!lr(t[d+1],t[I],i)?a[I]:m,P=[g,y],D=[p[0]-L[0],p[1]-L[1]],B=[R[0]-m[0],R[1]-m[1]],U=$h(D,P,_,c),k=$h(P,B,_,c),T=D[0]*y-D[1]*g,C=g*B[1]-y*B[0],E=[_[1]*c,-_[0]*c],N=($,H,Z,F)=>{const oe=o!=="miter"&&Z*F>0?E:H;return[$[0]+F*oe[0],$[1]+F*oe[1]]},M=N(p,U,T,-1),A=N(p,U,T,1),V=N(m,k,C,-1),z=N(m,k,C,1),me=ma(e,M,A,V),Y=me===void 0?ma(e,V,z,A):void 0;let se=me??(Y===void 0?void 0:1-Y);if(se===void 0&&s!=="butt")for(const[$,H]of[[p,0],[m,1]]){if(H===0?w>=0:I>=0)continue;const Z=e[0]-$[0],F=e[1]-$[1],oe=(Z*_[0]+F*_[1])*(H===0?-1:1),ce=Z*_[1]-F*_[0];oe>=0&&oe<=c&&Math.abs(ce)<=c&&(s==="square"||Math.hypot(Z,F)<=c)&&(se=H)}if(se===void 0&&o!=="miter"&&T!==0){const $=Math.sign(T),H=Math.atan2(-D[0]*$,D[1]*$),Z=Math.atan2(-g*$,y*$),F=Math.atan2(Math.sin(Z-H),Math.cos(Z-H)),oe=N(p,U,T,-$),ce=o==="round"?8:1;for(let de=0;de<ce;de++){const Se=Me=>[p[0]+Math.cos(H+F*Me)*c,p[1]+Math.sin(H+F*Me)*c];ma(e,oe,Se(de/ce),Se((de+1)/ce))!==void 0&&(se=0)}}if(se!==void 0&&(!r||(x+se*b)%u<r[0])){const $=i.projectDepth?.(t[d])??0,H=i.projectDepth?.(t[d+1])??0;if($+(H-$)*se<=1)return!0}}return!1}function G0(t,e,n,i){if(t.length<2)return!1;let r=i.project(t[0]),s=i.projectDepth?.(t[0])??0;for(let o=1;o<t.length;o++){const a=i.project(t[o]),c=i.projectDepth?.(t[o])??0;if((s<=1||c<=1)&&!lr(t[o-1],t[o],i)){if(s>1||c>1){const l=(1-s)/(c-s),u=[r[0]+(a[0]-r[0])*l,r[1]+(a[1]-r[1])*l];if(kh(e,s>1?u:r,c>1?u:a)<=n)return!0}else if(kh(e,r,a)<=n)return!0}r=a,s=c}return!1}class z0{constructor(e,n,i,r){this.baseColors=i,this.opacity=r,this.states=new Map,this.offsets=new Uint32Array,this.colors=new Float32Array,this.ids=n===void 0?e.featureIds:kt(e,n)}idAt(e){return this.ids?.[e]??e}visibleAt(e){return this.states.get(this.idAt(e))?.visible!==!1}build(e,n){this.offsets=n,this.colors=new Float32Array(n[n.length-1]*4);for(let i=0;i<n.length-1;i++)this.paint(i);return this.buffer=e.createBuffer({data:this.colors,usage:j.VERTEX|j.COPY_DST}),this.buffer}detach(){this.buffer=void 0}set(e,n){if(e.size===0)return;const i=this.baseColors.length/4;if(this.ids&&!this.rows){this.rows=new Map;for(let o=0;o<i;o++){const a=this.idAt(o),c=this.rows.get(a);c?c.push(o):this.rows.set(a,[o])}}let r=1/0,s=0;for(const[o,a]of e){let c=this.rows?.get(o);if(!this.rows&&typeof o=="number"&&Number.isInteger(o)&&o>=0&&o<i&&(c=[o]),!!c){if(a===null){if(!this.states.delete(o))continue}else{const l=a[n];this.states.set(o,{visible:a.visible,color:Array.isArray(l)?[...l]:l})}if(this.buffer)for(const l of c)this.paint(l),r=Math.min(r,this.offsets[l]),s=Math.max(s,this.offsets[l+1])}}r<s&&this.buffer?.write(this.colors.subarray(r*4,s*4),r*4*Float32Array.BYTES_PER_ELEMENT)}paint(e){const n=this.states.get(this.idAt(e)),[i,r,s,o]=n?.color===void 0?this.baseColors.subarray(e*4,e*4+4):Ct(n.color),a=n?.visible===!1?-1:n?.color===void 0?o:o*this.opacity;for(let c=this.offsets[e]*4;c<this.offsets[e+1]*4;c+=4)this.colors[c]=i,this.colors[c+1]=r,this.colors[c+2]=s,this.colors[c+3]=a}}const ga=new Float32Array([0,-1,1,-1,0,1,1,-1,1,1,0,1]),ZI=`#version 300 es
in vec2 a_start;
in vec2 a_end;
in vec4 a_neighbors;
in vec2 a_corner;
in vec4 a_color;
in float a_width;
out vec4 v_color;
#ifdef ROUND_CAP
out vec2 v_cap;
#endif
#ifdef DASHED
in vec2 a_dash_distance;
in vec2 a_dash_array;
out float v_distance;
flat out vec2 v_dash_array;
#endif
${St}
${KI}
${k0}
void main(void) {
  if (crossesWrapCut(a_start, a_end)) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    return;
  }
  vec3 start = projectToScreen(a_start);
  vec3 end = projectToScreen(a_end);
  vec2 s = start.xy;
  vec2 e = end.xy;
  vec2 dir = e - s;
  float segmentLength = length(dir);
  vec2 direction = dir / max(segmentLength, 1e-6);
  float radius = a_width * 0.5 * u_dpr;
  vec2 previous = crossesWrapCut(a_neighbors.xy, a_start) ? s : projectToScreen(a_neighbors.xy).xy;
  vec2 next = crossesWrapCut(a_end, a_neighbors.zw) ? e : projectToScreen(a_neighbors.zw).xy;
  float progress = a_corner.x;
  vec2 incoming = progress == 0.0 ? s - previous : dir;
  vec2 outgoing = progress == 0.0 ? dir : next - e;
  vec2 normal = vec2(direction.y, -direction.x) * radius;
  vec2 offset = lineJoin(incoming, outgoing, direction, radius);
#ifdef CUSTOM_JOIN
  if (cross2(incoming, outgoing) * a_corner.y > 0.0) offset = normal;
#endif
  vec2 pos = mix(s, e, progress) + a_corner.y * offset;
#ifdef ROUND_CAP
  v_cap = vec2(0.0);
#endif
#ifdef CUSTOM_CAP
  if (gl_VertexID >= 6 && gl_VertexID < 18) {
    progress = gl_VertexID < 12 ? 0.0 : 1.0;
    bool endpoint = progress == 0.0 ? all(equal(a_neighbors.xy, a_start)) : all(equal(a_neighbors.zw, a_end));
    float extension = endpoint && segmentLength > 1e-6 ? a_corner.x : 0.0;
    pos = mix(s, e, progress) + a_corner.y * normal + (2.0 * progress - 1.0) * extension * direction * radius;
#ifdef ROUND_CAP
    v_cap = vec2(extension, a_corner.y);
#endif
  }
#endif
#ifdef CUSTOM_JOIN
  if (gl_VertexID >= JOIN_START) {
    progress = 0.0;
    pos = s;
    vec2 from = s - previous;
    float side = sign(cross2(from, dir));
    if (side != 0.0) {
      vec2 normalFrom = side * normalize(vec2(from.y, -from.x));
      vec2 normalTo = side * vec2(direction.y, -direction.x);
      float angle = atan(cross2(normalFrom, normalTo), dot(normalFrom, normalTo)) * a_corner.x;
      vec2 arc = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * normalFrom * radius;
      pos += a_corner.y == 0.0 ? -side * lineJoin(from, dir, direction, radius) : arc;
    }
  }
#endif
  gl_Position = screenToNdc(vec3(pos, mix(start.z, end.z, progress)));
  v_color = a_color;
#ifdef DASHED
  v_distance = a_dash_distance.x + progress * a_dash_distance.y;
  v_dash_array = a_dash_array;
#endif
}
`,JI=`#version 300 es
precision highp float;
in vec4 v_color;
#ifdef ROUND_CAP
in vec2 v_cap;
#endif
#ifdef DASHED
in float v_distance;
flat in vec2 v_dash_array;
#endif
out vec4 fragColor;
void main(void) {
  if (v_color.a < 0.0) discard;
#ifdef ROUND_CAP
  if (dot(v_cap, v_cap) > 1.0) discard;
#endif
#ifdef DASHED
  if (v_dash_array.x > 0.0 && mod(v_distance, v_dash_array.x + v_dash_array.y) >= v_dash_array.x) discard;
#endif
  fragColor = v_color;
}
`;class wo{constructor(e,n={}){this.device=null,this.globe=!1,this.resources=new Xe,this.model=null,this.id=He(n,"line-layer"),this.data=e,this.visible=je(n),this.pickable=en(n),this.onHover=n.onHover,this.onClick=n.onClick,this.cap=n.strokeLinecap??"butt",this.join=n.strokeLinejoin??"miter";const i=eu(e);this.greatCircle=n.curve==="great-circle",this.sourcePaths=i.map(s=>s.map(o=>{const a=o.filter(([c,l],u)=>u===0||c!==o[u-1][0]||l!==o[u-1][1]);return this.greatCircle?DC(a):a})),this.paths=this.sourcePaths,this.widths=tt(e,n.strokeWidth??1);const r=ze(n);this.styles=new z0(e,n.featureId,un(e,n.stroke??"#1890ff",r),r),n.strokeDasharray&&(this.dashArrays=kt(e,n.strokeDasharray).map(s=>{if(s==null)return null;const[o,a]=s;if(!(o>0&&a>0&&Number.isFinite(o+a)))throw new RangeError("strokeDasharray requires two positive finite lengths");return[o,a]}))}build({device:e,viewport:n,invalidate:i}){this.invalidate=i,this.device=e,this.buildModel(e,n.projection==="globe")}buildModel(e,n){this.resources.destroy(),this.styles.detach(),this.model=null,this.dashBuffer=void 0,this.dashViewport=void 0,this.globe=n,this.paths=n&&!this.greatCircle?this.sourcePaths.map(d=>d.map(p=>{if(p.length<2)return p;const m=[];for(let g=1;g<p.length;g++)b0(p[g-1],p[g],y=>m.push(y));return m.push(p[p.length-1]),m})):this.sourcePaths;let i=0;for(const d of this.paths)for(const p of d)i+=Math.max(p.length-1,0);if(i===0)return;const r=new Float32Array(i*2),s=new Float32Array(i*2),o=new Float32Array(i*4),a=new Float32Array(i),c=new Uint32Array(this.paths.length+1),l=this.dashArrays&&new Float32Array(i*2);this.dashDistances=this.dashArrays&&new Float32Array(i*2);let u=0;for(let d=0;d<this.paths.length;d++){const p=this.widths[d];for(const m of this.paths[d]){const g=$0(m);for(let y=0;y<m.length-1;y++){const v=u*2;r[v]=m[y][0],r[v+1]=m[y][1],s[v]=m[y+1][0],s[v+1]=m[y+1][1];const b=u*4;o.set(m[y-1]??(g?m[m.length-2]:m[y]),b),o.set(m[y+2]??(g?m[1]:m[y+1]),b+2),a[u]=p;const x=this.dashArrays?.[d];x&&l.set(x,v),u++}}c[d+1]=u}this.dashBuffer=this.dashDistances&&this.resources.add(e.createBuffer({data:this.dashDistances,usage:j.VERTEX|j.COPY_DST}));const f=[...ga];this.cap!=="butt"&&f.push(...ga,...ga);const h=f.length/2;if(this.join!=="miter"){const d=this.join==="round"?8:1;for(let p=0;p<d;p++)f.push(0,0,p/d,1,(p+1)/d,1)}this.model=this.resources.add(new qe(e,{id:this.id,vs:ZI,fs:JI,defines:{...this.dashBuffer&&{DASHED:!0},...this.cap!=="butt"&&{CUSTOM_CAP:!0},...this.cap==="round"&&{ROUND_CAP:!0},...this.join!=="miter"&&{CUSTOM_JOIN:!0,JOIN_START:h}},topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_start",stepMode:"instance",format:"float32x2"},{name:"a_end",stepMode:"instance",format:"float32x2"},{name:"a_neighbors",stepMode:"instance",format:"float32x4"},{name:"a_corner",stepMode:"vertex",format:"float32x2"},{name:"a_color",stepMode:"instance",format:"float32x4"},{name:"a_width",stepMode:"instance",format:"float32"},...this.dashBuffer?[{name:"a_dash_distance",stepMode:"instance",format:"float32x2"},{name:"a_dash_array",stepMode:"instance",format:"float32x2"}]:[]],vertexCount:f.length/2,instanceCount:i,attributes:{a_start:this.resources.add(e.createBuffer({data:r})),a_end:this.resources.add(e.createBuffer({data:s})),a_neighbors:this.resources.add(e.createBuffer({data:o})),a_corner:this.resources.add(e.createBuffer({data:Float32Array.from(f)})),a_color:this.resources.add(this.styles.build(e,c)),a_width:this.resources.add(e.createBuffer({data:a})),...this.dashBuffer&&{a_dash_distance:this.dashBuffer,a_dash_array:this.resources.add(e.createBuffer({data:l}))}},parameters:at}))}draw(e,n){const i=n.projection==="globe";this.device&&!this.greatCircle&&i!==this.globe&&this.buildModel(this.device,i);const r=this.model;if(!r)return;const s=pt(n);if(this.dashArrays&&this.dashDistances&&this.dashBuffer){const o=n;qI(this.dashViewport,o)||(XI(this.paths,this.dashDistances,this.dashArrays,n),this.dashBuffer.write(this.dashDistances),this.dashViewport=o)}r.props.uniforms=s,r.draw(e)}pick(e,n){for(let i=0;i<this.paths.length;i++){if(!this.styles.visibleAt(i)||this.widths[i]<=0)continue;const r=this.dashArrays?.[i]??void 0,s=this.cap!=="butt"||this.join!=="miter",o=((this.widths[i]/2+2)*n.dpr)**2;for(const a of this.paths[i])if(!s&&!r&&G0(a,e,o,n)||(s||r||a.length>2)&&YI(a,e,this.widths[i],n,r,this.cap,this.join))return i}return null}getFeatureId(e){return this.styles.idAt(e)}setFeatureStates(e){this.styles.set(e,"stroke"),this.invalidate?.()}destroy(){this.resources.destroy(),this.device=null,this.styles.detach(),this.model=null,this.invalidate=void 0,this.dashBuffer=void 0,this.dashViewport=void 0}}class QI extends wo{constructor(e,n={}){super(e,{...n,id:n.id??"arc-layer",curve:"great-circle"})}}class ou{constructor(e){this.options=e,this.cache=new Map,this.inflight=new Map,this.visible=new Set}setVisible(e){if(this.visible=new Set(e),this.options.cancelInvisibleRequests)for(const[n,i]of this.inflight)this.visible.has(n)||(i.abort(),this.inflight.delete(n));this.evict()}has(e){return this.cache.has(e)}get(e){const n=this.cache.get(e);if(n!==void 0)return this.cache.delete(e),this.cache.set(e,n),n}ensure(e){if(this.cache.has(e)||this.inflight.has(e)||this.inflight.size>=(this.options.maxConcurrentRequests??1/0))return;const n=new AbortController;this.inflight.set(e,n),this.options.load(e,n.signal).then(i=>{n.signal.aborted||(this.cache.delete(e),this.cache.set(e,i),this.evict(),this.options.maxConcurrentRequests===void 0&&this.options.invalidate())}).catch(i=>{n.signal.aborted||i instanceof DOMException&&i.name==="AbortError"||this.options.onError?.(e,i)}).finally(()=>{this.inflight.get(e)===n&&(this.inflight.delete(e),this.options.maxConcurrentRequests!==void 0&&this.options.invalidate())})}clear(){for(const e of this.inflight.values())e.abort();this.inflight.clear(),this.cache.clear(),this.visible.clear()}evict(){for(;this.cache.size>this.options.maxCacheSize;){const e=[...this.cache.keys()].find(n=>!this.visible.has(n));if(!e)return;this.cache.delete(e)}}}const H0=new In(2,new Ne("xy",new mo)),j0=new cn(new Ne("coords",H0)),W0=new cn(new Ne("paths",j0)),e2=new cn(new Ne("rings",W0));function t2(t){switch(t){case"Point":return H0;case"LineString":return j0;case"MultiLineString":case"Polygon":return W0;case"MultiPolygon":return e2;default:throw new Error(`[l7] 不支持的 GeoJSON 几何：${t}`)}}function mi(t){const e=t.features.flatMap(o=>o.geometry.type==="MultiPoint"?o.geometry.coordinates.map(a=>({...o,geometry:{type:"Point",coordinates:a}})):[o]);if(e.length===0)return{arrow:Ah({}),length:0};let n=e[0].geometry.type;for(const o of e){const a=o.geometry.type;if(!(a===n||`Multi${a}`===n))if(a===`Multi${n}`)n=a;else throw new Error(`[l7] 一个集合只能包含同类几何：${n} 与 ${a} 混用`)}const i=c0(e.map(({geometry:o})=>o.type===n?o.coordinates:[o.coordinates]),t2(n)),r=Ah({geometry:i,properties:e.map(o=>o.properties??{})}),s=e.some(({id:o})=>o!==void 0)?e.map(({id:o})=>o):void 0;return{arrow:r,geometryColumn:"geometry",length:r.numRows,...s&&{featureIds:s}}}const n2=async t=>{const e=typeof t=="string"?await(await fetch(t)).text():new TextDecoder().decode(t);return mi(JSON.parse(e))};function i2(t){return typeof t=="object"&&t!==null&&"arrow"in t&&"length"in t}async function gt(t){return i2(t)?t:typeof t=="string"||t instanceof Uint8Array?n2(t):mi(t)}const r2=`#version 300 es
in vec3 a_pos;
in vec4 a_color;
in float a_shade;
out vec4 v_color;
${St}
void main(void) {
  gl_Position = projectPosition(a_pos.xy, a_pos.z);
  v_color = vec4(a_color.rgb * a_shade, a_color.a);
}
`,s2=`#version 300 es
precision highp float;
in vec4 v_color;
#ifdef PATTERN
uniform sampler2D u_pattern;
uniform vec2 u_pattern_size;
uniform vec2 u_pattern_viewport;
#endif
out vec4 fragColor;
void main(void) {
  if (v_color.a < 0.0) discard;
#ifdef PATTERN
  vec2 pixel = vec2(gl_FragCoord.x, u_pattern_viewport.x - gl_FragCoord.y);
  fragColor = v_color * texture(u_pattern, pixel / (u_pattern_size * u_pattern_viewport.y));
#else
  fragColor = v_color;
#endif
}
`;class K0{constructor(e,n={}){this.resources=new Xe,this.device=null,this.globe=!1,this.model=null,this.id=He(n,"polygon-layer"),this.data=e,this.visible=je(n),this.pickable=en(n),this.onHover=n.onHover,this.onClick=n.onClick,this.polygons=g0(e),this.extruded=n.extruded??n.elevation!==void 0;const i=ze(n);if(this.patternUrl=this.extruded?void 0:n.fillPatternUrl,this.patternSize=n.fillPatternSize,this.styles=new z0(e,n.featureId,un(e,n.fill??(this.patternUrl?"#ffffff":"#1890ff"),i),i),this.elevations=tt(e,n.elevation??0),!this.extruded&&n.strokeWidth!==void 0){const r=tt(e,n.strokeWidth),s=kt(e,n.stroke??"#000000"),o=mi({features:this.polygons.map((a,c)=>({id:this.styles.idAt(c),geometry:{type:"MultiLineString",coordinates:a.flat()}}))});this.outline=new wo(o,{id:this.id+"-outline",opacity:i,strokeWidth:(a,c)=>r[c],stroke:(a,c)=>s[c]})}}build(e,n){const{device:i,viewport:r,invalidate:s}=e;if(this.device=i,this.invalidate=s,this.patternUrl&&this.data.length>0)return Wn(this.patternUrl,n).then(o=>{n?.throwIfAborted(),this.pattern?.destroy(),this.pattern=i.createTexture({id:this.id+"-pattern",data:o,width:o.width,height:o.height,sampler:{addressModeU:"repeat",addressModeV:"repeat",magFilter:"linear",minFilter:"linear"}}),this.patternSize??=[o.width,o.height],this.buildModel(i,r.projection==="globe"),this.outline?.build(e)});this.buildModel(i,r.projection==="globe"),this.outline?.build(e)}buildModel(e,n){this.resources.destroy(),this.styles.detach(),this.model=null,this.globe=n;const i=w0(this.polygons,this.elevations,this.extruded,n);if(i.positions.length===0)return;const r=new Uint32Array(this.data.length+1);for(const s of i.featureIndexes)r[s+1]++;for(let s=1;s<r.length;s++)r[s]+=r[s-1];this.model=this.resources.add(new qe(e,{id:this.id,vs:r2,fs:s2,defines:this.pattern?{PATTERN:!0}:{},...this.pattern&&{bindings:{u_pattern:this.pattern}},topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x3"},{name:"a_color",stepMode:"vertex",format:"float32x4"},{name:"a_shade",stepMode:"vertex",format:"float32"}],vertexCount:i.positions.length/3,attributes:{a_pos:this.resources.add(e.createBuffer({data:i.positions})),a_color:this.resources.add(this.styles.build(e,r)),a_shade:this.resources.add(e.createBuffer({data:i.shades}))},parameters:{...at,depthWriteEnabled:this.extruded,depthCompare:"less-equal"}}))}draw(e,n){const i=n.projection==="globe";this.device&&i!==this.globe&&this.buildModel(this.device,i);const r=this.model;r&&(r.props.uniforms={...pt(n),...this.pattern&&{u_pattern_size:this.patternSize,u_pattern_viewport:[n.height,n.dpr]}},r.draw(e),this.outline?.draw(e,n))}pick(e,n){for(let i=0;i<this.polygons.length;i++){if(!this.styles.visibleAt(i))continue;let r=!1;for(const s of this.polygons[i])T0(s,e,n)&&(r=!r);if(r)return i}return this.outline?.pick(e,n)??null}getFeatureId(e){return this.styles.idAt(e)}setFeatureStates(e){this.styles.set(e,"fill"),this.outline?.setFeatureStates(new Map([...e].map(([n,i])=>[n,i?.visible===!1?{visible:!1}:null]))),this.invalidate?.()}destroy(){this.outline?.destroy(),this.resources.destroy(),this.pattern?.destroy(),this.pattern=void 0,this.styles.detach(),this.device=null,this.invalidate=void 0,this.model=null}}const o2=["#0000ff00","#0000ff","#00ffff","#00ff00","#ffff00","#ff0000"];function a2(t){if(t.length<2)throw new Error("[l7] heatmap.colorRamp 至少需要两个颜色");const e=t.map(r=>Ct(r)),n=e.map((r,s)=>`const vec4 RAMP_${s} = vec4(${r.map(o=>o.toFixed(4)).join(", ")});`).join(`
`),i=e.slice(1).map((r,s)=>`c = mix(c, RAMP_${s+1}, clamp(s - ${s}.0, 0.0, 1.0));`).join(`
  `);return`#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_density;
uniform float u_opacity;
uniform vec2 u_viewport;
uniform float u_globe_radius;
out vec4 fragColor;
${n}
void main(void) {
  if (u_globe_radius > 0.0 && distance(gl_FragCoord.xy, u_viewport * 0.5) > u_globe_radius) discard;
  float density = texture(u_density, v_uv).r;
  if (density <= 0.0) discard;
  float s = clamp(density, 0.0, 1.0) * ${e.length-1}.0;
  vec4 c = RAMP_0;
  ${i}
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`}const c2=`#version 300 es
in vec2 a_pos;
in float a_weight;
uniform float u_radius;
out float v_weight;
${St}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  gl_PointSize = u_radius * u_dpr * 2.0;
  v_weight = a_weight;
}
`,l2=`#version 300 es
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
`,u2=`#version 300 es
out vec2 v_uv;
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  v_uv = (pos + 1.0) * 0.5;
  gl_Position = vec4(pos, 0.0, 1.0);
}
`;class f2{constructor(e,n={}){this.pickable=!1,this.splatResources=new Xe,this.targetResources=new Xe,this.device=null,this.fbo=null,this.splatModel=null,this.colorizeModel=null,this.id=He(n,"heatmap-layer"),this.data=e,this.positions=Rn(e),this.weights=tt(e,n.weight??1),this.radius=n.radiusPixels??30,this.intensity=n.intensity??.05,this.opacity=ze(n),this.visible=je(n),this.colorizeFragment=a2(n.colorRamp??o2)}build({device:e}){this.splatResources.destroy(),this.targetResources.destroy(),this.fbo=null,this.colorizeModel=null,this.device=e,this.positions.length!==0&&(this.splatModel=this.splatResources.add(new qe(e,{id:`${this.id}-splat`,vs:c2,fs:l2,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_weight",stepMode:"vertex",format:"float32"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.splatResources.add(e.createBuffer({data:this.positions})),a_weight:this.splatResources.add(e.createBuffer({data:this.weights}))},parameters:{blend:!0,blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one"}})))}draw(e,n){const i=this.device,r=this.splatModel;if(!i||!r)return;const s=n;(!this.fbo||this.fbo.width!==s.width||this.fbo.height!==s.height)&&this.rebuildTargets(i,s.width,s.height);const o=i.beginRenderPass({framebuffer:this.fbo,clearColor:[0,0,0,0]});r.props.uniforms={...pt(s),u_radius:this.radius,u_intensity:this.intensity},r.draw(o),o.end();const a=this.colorizeModel;a.props.uniforms={u_opacity:this.opacity,u_viewport:[s.width,s.height],u_globe_radius:s instanceof xi?s.radius:0},a.draw(e)}pick(){return null}rebuildTargets(e,n,i){this.targetResources.destroy(),this.fbo=this.targetResources.add(e.createFramebuffer({width:n,height:i,colorAttachments:["rgba8unorm"]})),this.colorizeModel=this.targetResources.add(new qe(e,{id:`${this.id}-colorize`,vs:u2,fs:this.colorizeFragment,topology:"triangle-list",vertexCount:3,bindings:{u_density:this.fbo.colorAttachments[0]},parameters:at}))}destroy(){this.targetResources.destroy(),this.colorizeModel=null,this.splatResources.destroy(),this.splatModel=null,this.fbo=null,this.device=null}}function h2(t,e,n){const i=[...new Set(Array.from({length:e.length},(u,f)=>t[f*2]))].sort((u,f)=>u-f),r=[...new Set(Array.from({length:n.length},(u,f)=>t[f*2+1]))].sort((u,f)=>u-f),s=new Map(i.map((u,f)=>[u,f])),o=new Map(r.map((u,f)=>[u,f])),a=new Float32Array(i.length*r.length).fill(Number.NaN),c=new Float32Array(a.length).fill(Number.NaN);for(let u=0;u<e.length;u++){const f=s.get(t[u*2]),h=o.get(t[u*2+1]);a[h*i.length+f]=e[u],c[h*i.length+f]=n[u]}let l=!1;for(let u=0;u<r.length-1&&!l;u++)for(let f=0;f<i.length-1;f++)if([u*i.length+f,u*i.length+f+1,(u+1)*i.length+f,(u+1)*i.length+f+1].every(d=>Number.isFinite(a[d])&&Number.isFinite(c[d]))){l=!0;break}if(!l)throw new Error("[l7] wind 图层至少需要一个完整的 2×2 经纬网格");return{units:"m/s",west:i[0],south:r[0],east:i[i.length-1],north:r[r.length-1],columns:i.length,rows:r.length,longitudes:i,latitudes:r,u:a,v:c}}function to(t,e,n){if(e<t.west||e>t.east||n<t.south||n>t.north)return null;const i=Gh(t.longitudes,e),r=Gh(t.latitudes,n);if(!i||!r)return null;const[s,o]=i,[a,c]=r,l=[a*t.columns+s,a*t.columns+s+1,(a+1)*t.columns+s,(a+1)*t.columns+s+1];if(l.some(f=>!Number.isFinite(t.u[f])||!Number.isFinite(t.v[f])))return null;const u=f=>{const h=f[l[0]]*(1-o)+f[l[1]]*o,d=f[l[2]]*(1-o)+f[l[3]]*o;return h*(1-c)+d*c};return[u(t.u),u(t.v)]}function Ic(t,e,n,i){const r=ky([t,e],[n,i]);return[r[0],r[1]]}function d2(t,e,n,i,r){const s=to(t,e,n);if(!s)return null;const o=Ic(e,n,s[0]*i*r*.5,s[1]*i*r*.5),a=to(t,o[0],o[1]);return a?Ic(e,n,a[0]*i*r,a[1]*i*r):null}function Gh(t,e){if(t.length<2||e<t[0]||e>t[t.length-1])return null;let n=0,i=t.length-1;for(;n+1<i;){const s=n+i>>1;t[s]<=e?n=s:i=s}const r=t[n+1]-t[n];return[n,r===0?0:(e-t[n])/r]}function ba(t,e){const n=Math.sin((t+1)*(12.9898+e*17.23))*43758.5453;return n-Math.floor(n)}const p2=`#version 300 es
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
${St}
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
`,m2=`#version 300 es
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
`;class g2{constructor(e,n={}){this.pickable=!1,this.seedIndex=0,this.lastFrame=0,this.resources=new Xe,this.positionBuffer=null,this.velocityBuffer=null,this.opacityBuffer=null,this.model=null,this.invalidate=()=>{},this.id=He(n,"wind-layer"),this.data=e,this.visible=je(n);const i=Rn(e),r=tt(e,n.u??{field:"u",fallback:0}),s=tt(e,n.v??{field:"v",fallback:0}),o=tt(e,n.strokeWidth??2),a=un(e,n.stroke??"#47a3ff",ze(n));this.field=e.length===0?null:h2(i,r,s);const c=this.field?n.particleCount??1200:0;if(this.positions=new Float32Array(c*2),this.velocities=new Float32Array(c*2),this.sizes=new Float32Array(c),this.colors=new Float32Array(c*4),this.opacities=new Float32Array(c),this.ages=new Float32Array(c),this.maxAges=new Float32Array(c),this.speedFactor=n.speedFactor??1e4,this.trailLength=n.trailLengthPixels??12,!!this.field)for(let l=0;l<c;l++){const u=l%e.length;this.sizes[l]=o[u],this.colors.set(a.subarray(u*4,u*4+4),l*4),this.maxAges[l]=4+ba(l,3)*8,this.seedParticle(l,this.field)}}build({device:e,invalidate:n}){this.field&&(this.invalidate=n,this.resources.destroy(),this.positionBuffer=this.resources.add(e.createBuffer({data:this.positions,usage:j.VERTEX|j.COPY_DST})),this.velocityBuffer=this.resources.add(e.createBuffer({data:this.velocities,usage:j.VERTEX|j.COPY_DST})),this.opacityBuffer=this.resources.add(e.createBuffer({data:this.opacities,usage:j.VERTEX|j.COPY_DST})),this.model=this.resources.add(new qe(e,{id:this.id,vs:p2,fs:m2,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_velocity",stepMode:"vertex",format:"float32x2"},{name:"a_size",stepMode:"vertex",format:"float32"},{name:"a_color",stepMode:"vertex",format:"float32x4"},{name:"a_opacity",stepMode:"vertex",format:"float32"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.positionBuffer,a_velocity:this.velocityBuffer,a_size:this.resources.add(e.createBuffer({data:this.sizes})),a_color:this.resources.add(e.createBuffer({data:this.colors})),a_opacity:this.opacityBuffer},parameters:at})))}draw(e,n){const i=this.model;!i||!this.field||(this.advance(performance.now(),this.field),i.props.uniforms={...pt(n),u_trail_length:this.trailLength},i.draw(e),this.invalidate())}pick(){return null}destroy(){this.resources.destroy(),this.model=null,this.positionBuffer=null,this.velocityBuffer=null,this.opacityBuffer=null,this.invalidate=()=>{}}advance(e,n){if(this.lastFrame===0){this.lastFrame=e;return}const i=Math.min((e-this.lastFrame)/1e3,.05);this.lastFrame=e;for(let r=0;r<this.positions.length/2;r++){if(this.ages[r]<0){this.ages[r]-=i,this.opacities[r]=Math.max(0,1+this.ages[r]/.8),this.ages[r]<=-.8&&this.seedParticle(r,n);continue}const s=r*2,o=to(n,this.positions[s],this.positions[s+1]);if(!o||Math.hypot(o[0],o[1])<.01){this.startFadeOut(r);continue}const a=d2(n,this.positions[s],this.positions[s+1],i,this.speedFactor);if(!a){this.startFadeOut(r);continue}this.velocities[s]=a[0]-this.positions[s],this.velocities[s+1]=a[1]-this.positions[s+1],this.positions[s]=a[0],this.positions[s+1]=a[1],this.ages[r]+=i,this.opacities[r]=Math.max(0,Math.min(this.ages[r]/.3,(this.maxAges[r]-this.ages[r])/.8)),this.ages[r]>=this.maxAges[r]&&this.seedParticle(r,n)}this.positionBuffer?.write(this.positions),this.velocityBuffer?.write(this.velocities),this.opacityBuffer?.write(this.opacities)}seedParticle(e,n){const i=e*2,r=this.seedIndex++;this.positions[i]=n.west+(n.east-n.west)*ba(r,1),this.positions[i+1]=n.south+(n.north-n.south)*ba(r,2);const s=to(n,this.positions[i],this.positions[i+1]),o=s?Ic(this.positions[i],this.positions[i+1],s[0],s[1]):null;this.velocities[i]=o?o[0]-this.positions[i]:0,this.velocities[i+1]=o?o[1]-this.positions[i+1]:0,this.ages[e]=0,this.opacities[e]=0}startFadeOut(e){this.ages[e]=Math.min(-1e-6,(this.opacities[e]-1)*.8)}}const b2=`#version 300 es
in vec2 a_pos;
in vec4 a_color;
out vec4 v_color;
${St}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  v_color = a_color;
}
`,y2=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`;class q0{constructor(e,n,i,r){this.device=null,this.globe=!1,this.resources=new Xe,this.model=null,this.id=He(n,i),this.data=e,this.visible=je(n),this.pickable=en(n),this.onHover=n.onHover,this.onClick=n.onClick,this.cells=oI(Rn(e),tt(e,n.weight??1),r.key,r.ring),this.colors=Jl(s=>this.cells[s].stats,this.cells.length,n.fill??"#1890ff",ze(n))}build({device:e,viewport:n}){this.device=e,this.buildModel(e,n.projection==="globe")}buildModel(e,n){this.resources.destroy(),this.model=null,this.globe=n;const{positions:i,vertColors:r}=aI(this.cells,this.colors,n);i.length!==0&&(this.model=this.resources.add(new qe(e,{id:this.id,vs:b2,fs:y2,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:i.length/2,attributes:{a_pos:this.resources.add(e.createBuffer({data:i})),a_color:this.resources.add(e.createBuffer({data:r}))},parameters:at})))}draw(e,n){const i=n.projection==="globe";this.device&&i!==this.globe&&this.buildModel(this.device,i);const r=this.model;r&&(r.props.uniforms=pt(n),r.draw(e))}pick(e,n){return cI(this.cells,e,n)}getFeatureProperties(e){return this.cells[e].stats}destroy(){this.resources.destroy(),this.device=null,this.model=null}}class v2 extends q0{constructor(e,n={}){const i=n.cellSizeMeters??5e4;super(e,n,"grid-layer",{key:(r,s)=>`${Math.floor(r/i)}:${Math.floor(s/i)}`,ring:r=>{const[s,o]=r.split(":").map(Number),a=s*i,c=o*i,l=(s+1)*i,u=(o+1)*i;return[[a,c],[l,c],[l,u],[a,u]]}})}}function _2(t,e,n){const i=(Math.sqrt(3)/3*t-e/3)/n,r=2/3*e/n,s=i,o=r,a=-s-o;let c=Math.round(s);const l=Math.round(a);let u=Math.round(o);const f=Math.abs(c-s),h=Math.abs(l-a),d=Math.abs(u-o);return f>h&&f>d?c=-l-u:d>=h&&(u=-c-l),`${c}:${u}`}function x2(t,e){const[n,i]=t.split(":").map(Number);return[e*Math.sqrt(3)*(n+i/2),e*1.5*i]}function S2(t,e,n){const i=[];for(let r=0;r<6;r++){const s=Math.PI/6+Math.PI/3*r;i.push([t+n*Math.cos(s),e+n*Math.sin(s)])}return i}class w2 extends q0{constructor(e,n={}){const i=n.radiusMeters??5e4;super(e,n,"hexagon-layer",{key:(r,s)=>_2(r,s,i),ring:r=>{const[s,o]=x2(r,i);return S2(s,o,i)}})}}const zh=[Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array],ya=1,Zi=8,Pe=new Uint32Array(96);class au{static from(e){if(!e||e.byteLength===void 0||e.buffer)throw new Error("Data must be an instance of ArrayBuffer or SharedArrayBuffer.");const[n,i]=new Uint8Array(e,0,2);if(n!==219)throw new Error("Data does not appear to be in a KDBush format.");const r=i>>4;if(r!==ya)throw new Error(`Got v${r} data when expected v${ya}.`);const s=zh[i&15];if(!s)throw new Error("Unrecognized array type.");const[o]=new Uint16Array(e,2,1),[a]=new Uint32Array(e,4,1);return new au(a,o,s,void 0,e)}constructor(e,n=64,i=Float64Array,r=ArrayBuffer,s){if(isNaN(e)||e<0)throw new Error(`Unexpected numItems value: ${e}.`);this.numItems=+e,this.nodeSize=Math.min(Math.max(+n,2),65535),this.ArrayType=i,this.IndexArrayType=e<65536?Uint16Array:Uint32Array;const o=zh.indexOf(this.ArrayType),a=e*2*this.ArrayType.BYTES_PER_ELEMENT,c=e*this.IndexArrayType.BYTES_PER_ELEMENT,l=(8-c%8)%8;if(o<0)throw new Error(`Unexpected typed array class: ${i}.`);if(s)this.data=s,this.ids=new this.IndexArrayType(s,Zi,e),this.coords=new i(s,Zi+c+l,e*2),this._pos=e*2,this._finished=!0;else{const u=this.data=new r(Zi+a+c+l);this.ids=new this.IndexArrayType(u,Zi,e),this.coords=new i(u,Zi+c+l,e*2),this._pos=0,this._finished=!1,new Uint8Array(u,0,2).set([219,(ya<<4)+o]),new Uint16Array(u,2,1)[0]=n,new Uint32Array(u,4,1)[0]=e}}add(e,n){const i=this._pos>>1;return this.ids[i]=i,this.coords[this._pos++]=e,this.coords[this._pos++]=n,i}finish(){const e=this._pos>>1;if(e!==this.numItems)throw new Error(`Added ${e} items when expected ${this.numItems}.`);return Ec(this.ids,this.coords,this.nodeSize,0,this.numItems-1,0),this._finished=!0,this}range(e,n,i,r){if(!this._finished)throw new Error("Data not yet indexed - call index.finish().");const{ids:s,coords:o,nodeSize:a}=this;Pe[0]=0,Pe[1]=s.length-1,Pe[2]=0;let c=3;const l=[];for(;c>0;){const u=Pe[--c],f=Pe[--c],h=Pe[--c];if(f-h<=a){for(let g=h;g<=f;g++){const y=o[2*g],v=o[2*g+1];y>=e&&y<=i&&v>=n&&v<=r&&l.push(s[g])}continue}const d=h+f>>1,p=o[2*d],m=o[2*d+1];p>=e&&p<=i&&m>=n&&m<=r&&l.push(s[d]),(u===0?e<=p:n<=m)&&(Pe[c++]=h,Pe[c++]=d-1,Pe[c++]=1-u),(u===0?i>=p:r>=m)&&(Pe[c++]=d+1,Pe[c++]=f,Pe[c++]=1-u)}return l}within(e,n,i){const r=[];return this.withinInto(e,n,i,r),r}withinInto(e,n,i,r){if(!this._finished)throw new Error("Data not yet indexed - call index.finish().");const{ids:s,coords:o,nodeSize:a}=this;Pe[0]=0,Pe[1]=s.length-1,Pe[2]=0;let c=3,l=0;const u=i*i;for(;c>0;){const f=Pe[--c],h=Pe[--c],d=Pe[--c];if(h-d<=a){for(let y=d;y<=h;y++)Hh(o[2*y],o[2*y+1],e,n)<=u&&(r[l++]=s[y]);continue}const p=d+h>>1,m=o[2*p],g=o[2*p+1];Hh(m,g,e,n)<=u&&(r[l++]=s[p]),(f===0?e-i<=m:n-i<=g)&&(Pe[c++]=d,Pe[c++]=p-1,Pe[c++]=1-f),(f===0?e+i>=m:n+i>=g)&&(Pe[c++]=p+1,Pe[c++]=h,Pe[c++]=1-f)}return l}}function Ec(t,e,n,i,r,s){if(r-i<=n)return;const o=i+r>>1;X0(t,e,o,i,r,s),Ec(t,e,n,i,o-1,1-s),Ec(t,e,n,o+1,r,1-s)}function X0(t,e,n,i,r,s){for(;r>i;){if(r-i>600){const l=r-i+1,u=n-i+1,f=Math.log(l),h=.5*Math.exp(2*f/3),d=.5*Math.sqrt(f*h*(l-h)/l)*(u-l/2<0?-1:1),p=Math.max(i,Math.floor(n-u*h/l+d)),m=Math.min(r,Math.floor(n+(l-u)*h/l+d));X0(t,e,n,p,m,s)}const o=e[2*n+s];let a=i,c=r;for(Ji(t,e,i,n),e[2*r+s]>o&&Ji(t,e,i,r);a<c;){for(Ji(t,e,a,c),a++,c--;e[2*a+s]<o;)a++;for(;e[2*c+s]>o;)c--}e[2*i+s]===o?Ji(t,e,i,c):(c++,Ji(t,e,c,r)),c<=n&&(i=c+1),n<=c&&(r=c-1)}}function Ji(t,e,n,i){va(t,n,i),va(e,2*n,2*i),va(e,2*n+1,2*i+1)}function va(t,e,n){const i=t[e];t[e]=t[n],t[n]=i}function Hh(t,e,n,i){const r=t-n,s=e-i;return r*r+s*s}const M2={minZoom:0,maxZoom:16,minPoints:2,radius:40,extent:512,nodeSize:64,log:!1,generateId:!1,reduce:null,map:t=>t},no=1073741824,T2=1/no,bt=t=>(t-.5)*no,gs=t=>t*T2+.5,tn=2,On=3,Qi=4,nn=5,Lc=6;class A2{constructor(e){const n=this.options=Object.assign(Object.create(M2),e);n.maxZoom=Math.min(n.maxZoom,30),n.minZoom=Math.min(n.minZoom,n.maxZoom),this.trees=new Array(n.maxZoom+1),this.stride=n.reduce?7:6,this.clusterProps=[]}load(e){const{log:n,minZoom:i,maxZoom:r}=this.options;n&&console.time("total time");const s=r+1,o=`z${s}: ${e.length} points`;n&&console.time(o);const a=this.stride;let c=e.length;for(const v of e){const b=v.geometry;b&&b.type==="MultiPoint"&&(c+=b.coordinates.length-1)}this.numPoints=c;const l=this.props=new Array(c),u=this.coords=new Float64Array(c*2);let f=null;const h=new Int32Array(c*a);let d=0,p=0;for(const v of e){const b=v.geometry;if(!b){p++;continue}const x=b.coordinates,_=b.type==="MultiPoint";for(let w=0,I=_?x.length:1;w<I;w++,p++){const[L,R]=_?x[w]:x,P=_a(L),D=xa(R);u[2*p]=P,u[2*p+1]=D,h[d]=bt(P),h[d+1]=bt(D),h[d+tn]=s,h[d+On]=p,h[d+Qi]=-1,h[d+nn]=1,l[p]=v.properties,v.id!==void 0&&(f||(f=new Array(c)),f[p]=v.id),d+=a}}this.ids=f;let m=d===h.length?h:h.subarray(0,d),g=d/a;this.trees[r+1]=this._createTree(m,g),n&&console.timeEnd(o);let y=null;for(let v=r;v>=i;v--){const b=performance.now(),x=y||new Int32Array(g*a);y=null;const _=this._cluster(m,g,v,x);_===g?(this.trees[v]=this.trees[v+1],y=x):(this.trees[v]=this._createTree(x,_),m=x,g=_),n&&console.log(`z${v}: ${this.trees[v].numItems} clusters in ${(performance.now()-b).toFixed(2)}ms`)}return n&&console.timeEnd("total time"),this}getClusters(e,n){let i=((e[0]+180)%360+360)%360-180;const r=Math.max(-90,Math.min(90,e[1]));let s=e[2]===180?180:((e[2]+180)%360+360)%360-180;const o=Math.max(-90,Math.min(90,e[3]));if(e[2]-e[0]>=360)i=-180,s=180;else if(i>s){const f=this.getClusters([i,r,180,o],n),h=this.getClusters([-180,r,s,o],n);return f.concat(h)}const a=this.trees[this._limitZoom(n)],c=a.range(bt(_a(i)),bt(xa(o)),bt(_a(s)),bt(xa(r))),l=a.data,u=[];for(const f of c)u.push(this._featureJSON(l,this.stride*f));return u}getChildren(e){const n=this._getOriginId(e),i=this._getOriginZoom(e),r="No cluster with the specified id.",s=this.trees[i];if(!s)throw new Error(r);const o=s.data;if(n>=s.numItems)throw new Error(r);const a=this.options.radius/(this.options.extent*Math.pow(2,i-1)),c=o[n*this.stride],l=o[n*this.stride+1],u=s.within(c,l,a*no),f=[];for(const h of u){const d=h*this.stride;o[d+Qi]===e&&f.push(this._featureJSON(o,d))}if(f.length===0)throw new Error(r);return f}getLeaves(e,n,i){n=n||10,i=i||0;const r=[];return this._appendLeaves(r,e,n,i,0),r}getTile(e,n,i){return this._getTile(e,n,i,!1)}getTileRaw(e,n,i){return this._getTile(e,n,i,!0)}_getTile(e,n,i,r){const s=this.trees[this._limitZoom(e)],o=Math.pow(2,e),{extent:a,radius:c}=this.options,l=c/a,u=bt((i-l)/o),f=bt((i+1+l)/o),h={features:[]};return this._addTileFeatures(s.range(bt((n-l)/o),u,bt((n+1+l)/o),f),s.data,n,i,o,h,r),n===0&&this._addTileFeatures(s.range(bt(1-l/o),u,bt(1),f),s.data,o,i,o,h,r),n===o-1&&this._addTileFeatures(s.range(bt(0),u,bt(l/o),f),s.data,-1,i,o,h,r),h.features.length?h:null}getClusterExpansionZoom(e){let n=this._getOriginZoom(e)-1;for(;n<=this.options.maxZoom;){const i=this.getChildren(e);if(n++,i.length!==1)break;e=i[0].properties.cluster_id}return n}_appendLeaves(e,n,i,r,s){const o=this.getChildren(n);for(const a of o){const c=a.properties;if(c&&c.cluster?s+c.point_count<=r?s+=c.point_count:s=this._appendLeaves(e,c.cluster_id,i,r,s):s<r?s++:e.push(a),e.length===i)break}return s}_createTree(e,n){const i=new au(n,this.options.nodeSize,Int32Array),r=this.stride;for(let s=0;s<n;s++)i.add(e[s*r],e[s*r+1]);return i.finish(),i.data=e,i}_addTileFeatures(e,n,i,r,s,o,a){for(const c of e){const l=c*this.stride,u=n[l+nn]>1;let f,h,d;if(u)f=jh(n,l,this.clusterProps),h=gs(n[l]),d=gs(n[l+1]);else{const b=n[l+On];f=this.props[b],h=this.coords[2*b],d=this.coords[2*b+1]}const p=Math.round(this.options.extent*(h*s-i)),m=Math.round(this.options.extent*(d*s-r)),g=a?{type:4,x:p,y:m,tags:f}:{type:1,geometry:[[p,m]],tags:f},y=n[l+On],v=u||this.options.generateId?y:this.ids?this.ids[y]:void 0;v!==void 0&&(g.id=v),o.features.push(g)}}_limitZoom(e){return Math.max(this.options.minZoom,Math.min(Math.floor(+e),this.options.maxZoom+1))}_cluster(e,n,i,r){const{radius:s,extent:o,reduce:a,minPoints:c,maxZoom:l}=this.options,u=s/(o*(1<<i))*no,f=l+1,h=this.trees[i+1],d=this.stride,p=n*d,m=new Uint32Array(n);let g=0;for(let y=0;y<p;y+=d){if(e[y+tn]<=i)continue;e[y+tn]=i;const v=e[y],b=e[y+1],x=h.withinInto(v,b,u,m),_=e[y+nn];let w=_;for(let I=0;I<x;I++){const L=m[I]*d;e[L+tn]>i&&(w+=e[L+nn])}if(w>_&&w>=c){let I=v*_,L=b*_,R,P=-1;const D=((y/d|0)<<5)+(i+1)+this.numPoints;for(let B=0;B<x;B++){const U=m[B]*d;if(e[U+tn]<=i)continue;e[U+tn]=i;const k=e[U+nn];I+=e[U]*k,L+=e[U+1]*k,e[U+Qi]=D,a&&(R||(R=this._map(e,y,!0),P=this.clusterProps.length,this.clusterProps.push(R)),a(R,this._map(e,U)))}e[y+Qi]=D,r[g]=I/w,r[g+1]=L/w,r[g+tn]=f,r[g+On]=D,r[g+Qi]=-1,r[g+nn]=w,a&&(r[g+Lc]=P),g+=d}else{for(let I=0;I<d;I++)r[g+I]=e[y+I];if(g+=d,w>1)for(let I=0;I<x;I++){const L=m[I]*d;if(!(e[L+tn]<=i)){e[L+tn]=i;for(let R=0;R<d;R++)r[g+R]=e[L+R];g+=d}}}}return g/d}_getOriginId(e){return e-this.numPoints>>5}_getOriginZoom(e){return(e-this.numPoints)%32}_featureJSON(e,n){const i=e[n+On],r=e[n+nn]>1,s=r?i:this.ids?this.ids[i]:void 0,o=r?jh(e,n,this.clusterProps):this.props[i],a=r?[Wh(gs(e[n])),Kh(gs(e[n+1]))]:[Wh(this.coords[2*i]),Kh(this.coords[2*i+1])],c={type:"Feature",properties:o,geometry:{type:"Point",coordinates:a}};return s!==void 0&&(c.id=s),c}_map(e,n,i){if(e[n+nn]>1){const o=this.clusterProps[e[n+Lc]];return i?Object.assign({},o):o}const r=this.props[e[n+On]],s=this.options.map(r);return i&&s===r?Object.assign({},s):s}}function jh(t,e,n){const i=t[e+nn],r=i>=1e4?`${Math.round(i/1e3)}k`:i>=1e3?`${Math.round(i/100)/10}k`:i,s=t[e+Lc],o=s===-1?{}:Object.assign({},n[s]);return Object.assign(o,{cluster:!0,cluster_id:t[e+On],point_count:i,point_count_abbreviated:r})}function _a(t){return t/360+.5}function xa(t){const e=Math.sin(t*Math.PI/180),n=.5-.25*Math.log((1+e)/(1-e))/Math.PI;return n<0?0:n>1?1:n}function Wh(t){return(t-.5)*360}function Kh(t){const e=(180-t*360)*Math.PI/180;return 360*Math.atan(Math.exp(e))/Math.PI-90}const C2=[-180,-85,180,85];class I2{constructor(e,n={}){this.features=[],this.positions=new Float32Array(0),this.sizes=new Float32Array(0),this.colors=new Float32Array(0),this.clusteredZoom=-1,this.modelResources=new Xe,this.device=null,this.model=null,this.id=He(n,"cluster-layer"),this.data=e,this.visible=je(n),this.pickable=en(n),this.onHover=n.onHover,this.onClick=n.onClick,this.maxZoom=n.maxClusterZoom??16,this.radiusOption=n.radius??5,this.colorOption=n.fill??"#3873d9",this.opacity=ze(n);const i=Rn(e),r=[];for(let s=0;s<e.length;s++)r.push({type:"Feature",geometry:{type:"Point",coordinates:[i[s*2],i[s*2+1]]},properties:Ur(e,s)??{}});this.index=new A2({radius:n.clusterRadiusPixels??40,maxZoom:this.maxZoom,minPoints:n.minPoints??2}),this.index.load(r),this.applyClusters(0)}build({device:e}){this.modelResources.destroy(),this.device=e,this.model=this.createModel(e)}draw(e,n){const i=n,r=Math.max(0,Math.min(this.maxZoom,Math.floor(i.zoom)));r!==this.clusteredZoom&&this.applyClusters(r);const s=this.model;s&&(s.props.uniforms=pt(i),s.draw(e))}pick(e,n){return U0(this.positions,e,n,this.sizes)}getFeatureProperties(e){return this.features[e].properties}destroy(){this.modelResources.destroy(),this.model=null,this.device=null}applyClusters(e){this.clusteredZoom=e,this.features=this.index.getClusters(C2,e).map(r=>{const o={...r.properties??{}},a=o.cluster,c=o.cluster_id,l=o.point_count;return delete o.cluster,delete o.cluster_id,delete o.point_count,delete o.point_count_abbreviated,{...r,properties:a?{...o,isCluster:!0,clusterId:c,pointCount:l}:{...o,isCluster:!1}}});const n=this.features.length;this.positions=new Float32Array(n*2);for(let r=0;r<n;r++){const[s,o]=this.features[r].geometry.coordinates;this.positions[r*2]=s,this.positions[r*2+1]=o}const i=TC(r=>this.features[r].properties,n,this.radiusOption);for(let r=0;r<i.length;r++)i[r]=i[r]*2;this.sizes=i,this.colors=Jl(r=>this.features[r].properties,n,this.colorOption,this.opacity),this.modelResources.destroy(),this.model=null,this.device&&(this.model=this.createModel(this.device))}createModel(e){return this.positions.length===0?null:this.modelResources.add(new qe(e,{id:this.id,vs:A0,fs:C0,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_size",stepMode:"vertex",format:"float32"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.modelResources.add(e.createBuffer({data:this.positions})),a_size:this.modelResources.add(e.createBuffer({data:this.sizes})),a_color:this.modelResources.add(e.createBuffer({data:this.colors}))},parameters:at}))}}class E2{constructor(e){this.pickable=!1,this.resources=new Xe,this.device=null,this.image=null,this.globe=!1,this.model=null,this.id=He(e,"bitmap-layer"),this.visible=je(e),this.url=e.image,this.opacity=ze(e),this.coordinates=R0(e.bounds)}async build({device:e,viewport:n},i){this.destroy();const r=await Wn(this.url,i);this.device=e,this.image=r,this.buildModel(e,r,n.projection==="globe")}buildModel(e,n,i){this.resources.destroy(),this.globe=i;const r=eo(this.coordinates,i?64:1);this.model=P0(e,this.resources,this.id,r,n)}draw(e,n){const i=n.projection==="globe";this.device&&this.image&&i!==this.globe&&this.buildModel(this.device,this.image,i),this.model&&iu(this.model,e,n,this.opacity)}pick(){return null}destroy(){this.resources.destroy(),this.device=null,this.image=null,this.model=null}}const L2=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]),R2=`#version 300 es
in vec2 a_pos;
in vec2 a_uv;
in vec4 a_uv_rect;
in vec3 a_layout;
in vec4 a_transform;
in float a_size;
in vec4 a_color;
#ifdef COLLISION
in float a_visible;
#endif
out vec2 v_uv;
out vec4 v_color;
${St}
void main(void) {
#ifdef COLLISION
  if (a_visible == 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
#endif
  vec3 screen = projectToScreen(a_pos);
  vec2 size = vec2(a_layout.x, 1.0) * a_size;
  vec2 p = (a_uv - a_layout.yz) * size;
  float c = a_transform.z;
  float s = a_transform.w;
  screen.xy += (vec2(c * p.x - s * p.y, s * p.x + c * p.y) + a_transform.xy) * u_dpr;
  gl_Position = screenToNdc(screen);
  v_uv = mix(a_uv_rect.xy, a_uv_rect.zw, a_uv);
  v_color = a_color;
}
`,N2=`#version 300 es
precision highp float;
in vec2 v_uv;
in vec4 v_color;
uniform sampler2D u_icon;
out vec4 fragColor;
void main(void) {
  vec4 c = texture(u_icon, v_uv);
  fragColor = vec4(c.rgb * v_color.rgb, c.a * v_color.a);
}
`;class P2{constructor(e,n){this.resources=new Xe,this.model=null,this.id=He(n,"icon-layer"),this.data=e;const i=n.iconAtlasUrl??n.iconUrl;if(!i)throw new Error("[l7] icon 图层需要 iconUrl 或 iconAtlasUrl");if(n.iconAtlasUrl&&(!n.iconMapping||Object.keys(n.iconMapping).length===0))throw new Error("[l7] iconAtlasUrl 需要非空 iconMapping");this.atlas=i,this.iconMapping=n.iconMapping;const r=n.iconMapping?Object.keys(n.iconMapping)[0]:"__single__";if(this.iconNames=kt(e,n.iconKey??r),this.iconNames.some(a=>typeof a!="string"||a.length===0))throw new Error("[l7] icon.iconKey 只能产生非空字符串");this.visible=je(n),this.pickable=en(n),this.onHover=n.onHover,this.onClick=n.onClick,this.positions=Rn(e),this.collisionGroup=n.collisionGroup,this.sizes=tt(e,n.height??16),this.colors=un(e,n.tint??"#ffffff",ze(n)),this.anchors=n.anchor===void 0?void 0:kt(e,n.anchor);const s=kt(e,n.offset??[0,0]),o=tt(e,n.rotation??0);if(this.transforms=new Float32Array(e.length*4),s.forEach(([a,c],l)=>{const u=o[l]*Math.PI/180;this.transforms.set([a,c,Math.cos(u),Math.sin(u)],l*4)}),n.collision||this.collisionGroup!==void 0){const a=tt(e,n.collisionPriority??0);this.getCollisionSymbols=()=>this.bounds?.flatMap((c,l)=>this.sizes[l]<=0||this.colors[l*4+3]<=0?[]:[{index:l,position:[this.positions[l*2],this.positions[l*2+1]],bounds:lT(c,this.transforms,l),priority:a[l],featureId:e.featureIds?.[l]}])??[]}}async build({device:e},n){if(this.positions.length===0)return;this.resources.destroy();const i=await Wn(this.atlas,n),r=this.iconMapping??{__single__:{x:0,y:0,width:i.width,height:i.height}},s=lI(this.iconNames,r,i.width,i.height);this.bounds=this.iconNames.map((a,c)=>{const l=c*3,u=this.sizes[c],f=s.layouts[l]*u;this.anchors&&s.layouts.set(this.anchors[c],l+1);const h=-s.layouts[l+1]*f,d=-s.layouts[l+2]*u;return[h,d,h+f,d+u]});const o=this.resources.add(e.createTexture({id:`${this.id}-texture`,data:i,width:i.width,height:i.height,sampler:{magFilter:"linear",minFilter:"linear"}}));this.getCollisionSymbols&&(this.visibilityBuffer=this.resources.add(e.createBuffer({data:new Float32Array(this.data.length).fill(1),usage:j.VERTEX|j.COPY_DST}))),this.model=this.resources.add(new qe(e,{id:this.id,vs:R2,fs:N2,defines:this.visibilityBuffer?{COLLISION:!0}:{},topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_pos",stepMode:"instance",format:"float32x2"},{name:"a_uv",stepMode:"vertex",format:"float32x2"},{name:"a_uv_rect",stepMode:"instance",format:"float32x4"},{name:"a_layout",stepMode:"instance",format:"float32x3"},{name:"a_transform",stepMode:"instance",format:"float32x4"},{name:"a_size",stepMode:"instance",format:"float32"},{name:"a_color",stepMode:"instance",format:"float32x4"},...this.visibilityBuffer?[{name:"a_visible",stepMode:"instance",format:"float32"}]:[]],vertexCount:6,instanceCount:this.data.length,attributes:{a_pos:this.resources.add(e.createBuffer({data:this.positions})),a_uv:this.resources.add(e.createBuffer({data:L2})),a_uv_rect:this.resources.add(e.createBuffer({data:s.uvRects})),a_layout:this.resources.add(e.createBuffer({data:s.layouts})),a_transform:this.resources.add(e.createBuffer({data:this.transforms})),a_size:this.resources.add(e.createBuffer({data:this.sizes})),a_color:this.resources.add(e.createBuffer({data:this.colors})),...this.visibilityBuffer&&{a_visible:this.visibilityBuffer}},bindings:{u_icon:o},parameters:at}))}draw(e,n){const i=this.model;i&&(i.props.uniforms=pt(n),i.draw(e))}pick(e,n){const i=this.visibleBounds??this.bounds;return i?oc(this.positions,i,e,n,this.transforms):null}applyCollisionSymbols(e){if(!this.bounds||!this.visibilityBuffer)return;this.visibleBounds=this.bounds.map((i,r)=>e.has(r)?i:void 0);const n=new Float32Array(this.bounds.length);for(const i of e.keys())n[i]=1;this.visibilityBuffer.write(n)}destroy(){this.resources.destroy(),this.model=null,this.bounds=void 0,this.visibleBounds=void 0,this.visibilityBuffer=void 0}}const ur=1e20,cu=new Float64Array(256);for(let t=0;t<256;t++){const e=.5-Math.pow(t/255,.45454545454545453);cu[t]=e*Math.abs(e)}cu[255]=-ur;class B2{constructor({fontSize:e=24,buffer:n=3,radius:i=8,cutoff:r=.25,fontFamily:s="sans-serif",fontWeight:o="normal",fontStyle:a="normal",lang:c=null}={}){n=this.buffer=Math.round(n),this.radius=i,this.cutoff=r,this.lang=c;const l=this.size=Math.ceil(e)+n*4,u=this._createCanvas(l),f=this.ctx=u.getContext("2d",{willReadFrequently:!0});f.font=`${a} ${o} ${e}px ${s}`,f.textBaseline="alphabetic",f.textAlign="left",f.fillStyle="black",c&&(f.lang=c);const d=(this.maxGlyphDim=l-n)+2*n;this.gridOuter=new Float64Array(d*d),this.gridInner=new Float64Array(d*d),this.f=new Float64Array(d),this.z=new Float64Array(d+1),this.v=new Uint16Array(d)}_createCanvas(e){if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(e,e);const n=document.createElement("canvas");return n.width=n.height=e,n}draw(e){const{width:n,actualBoundingBoxAscent:i,actualBoundingBoxDescent:r,actualBoundingBoxLeft:s,actualBoundingBoxRight:o}=this.ctx.measureText(e),a=Math.ceil(i),c=Math.floor(-s),l=Math.max(0,Math.min(this.maxGlyphDim,Math.ceil(o)-c)),u=Math.max(0,Math.min(this.maxGlyphDim,a+Math.ceil(r))),f=l+2*this.buffer,h=u+2*this.buffer,d=f*h,p=new Uint8ClampedArray(d),m={data:p,width:f,height:h,glyphWidth:l,glyphHeight:u,glyphTop:a,glyphLeft:c,glyphAdvance:n};if(l===0||u===0)return m;const{ctx:g,buffer:y,gridInner:v,gridOuter:b}=this;g.clearRect(y,y,l,u),g.fillText(e,y-c,y+a);const x=g.getImageData(y,y,l,u);b.fill(ur,0,d),v.fill(0,0,d);let _=3;for(let R=0;R<u;R++){let P=(R+y)*f+y;for(let D=0;D<l;D++,_+=4,P++){const B=x.data[_];if(B===0)continue;const U=cu[B];b[P]=Math.max(0,U),v[P]=Math.max(0,-U)}}qh(b,0,0,f,h,f,this.f,this.v,this.z,y);const w=Math.min(y,1);qh(v,y-w,y-w,l+2*w,u+2*w,f,this.f,this.v,this.z);const I=255/this.radius,L=255*(1-this.cutoff);for(let R=0;R<d;R++){const P=Math.sqrt(b[R])-Math.sqrt(v[R]);p[R]=L-I*P}return m}}function qh(t,e,n,i,r,s,o,a,c,l=0){for(let u=e+l;u<e+i-l;u++)Xh(t,n*s+u,s,r,o,a,c);for(let u=n;u<n+r;u++)Xh(t,u*s+e,1,i,o,a,c)}function Xh(t,e,n,i,r,s,o){s[0]=0,o[0]=-ur,o[1]=ur,r[0]=t[e];for(let a=1,c=0;a<i;a++){const l=r[a]=t[e+a*n],u=a*a;let f;do{const h=s[c];f=(l-r[h]+u-h*h)/(a-h)/2}while(f<=o[c]&&--c>-1);c++,s[c]=a,o[c]=f,o[c+1]=ur}for(let a=0,c=0;a<i;a++){for(;o[c+1]<a;)c++;const l=s[c],u=a-l;t[e+a*n]=r[l]+u*u}}function O2(t,e){const n=[];let i=0,r=0,s=0;for(const o of t)i+o.width>e&&i>0&&(i=0,r+=s,s=0),n.push([i,r]),i+=o.width,s=Math.max(s,o.height);return{positions:n,atlasHeight:r+s}}function D2(t,e,n=512){const i=Math.ceil(e.fontSize/8),r=new B2({fontSize:e.fontSize,buffer:i,radius:8,cutoff:.25,fontFamily:e.fontFamily,fontWeight:e.fontWeight}),s=[...new Set(t)],o=s.map(h=>r.draw(h)),{positions:a,atlasHeight:c}=O2(o.map(h=>({width:h.width,height:h.height})),n),l=document.createElement("canvas");l.width=n,l.height=Math.max(1,c);const u=l.getContext("2d"),f=new Map;return s.forEach((h,d)=>{const p=o[d],[m,g]=a[d],y=u.createImageData(p.width,p.height);for(let v=0;v<p.data.length;v++){const b=p.data[v];y.data[v*4]=b,y.data[v*4+1]=b,y.data[v*4+2]=b,y.data[v*4+3]=255}u.putImageData(y,m,g),f.set(h,{x:m,y:g,width:p.width,height:p.height,glyphLeft:p.glyphLeft,glyphTop:p.glyphTop,glyphHeight:p.glyphHeight,advance:p.glyphAdvance})}),{cells:f,width:l.width,height:l.height,buffer:i,texture:l}}function Sa(t,e){let n=0;for(const i of t)n+=e.get(i)?.advance??0;return n}function wa(t,e,n=.5){let i=0,r=0;for(const s of t){const o=e.get(s);o&&(i=Math.max(i,o.glyphTop),r=Math.max(r,o.glyphHeight-o.glyphTop))}return i-(i+r)*n}function F2(t,e,n,i){let r=0,s=1;for(const[o,a]of[[-e,t[0]],[e,i.width/i.dpr-t[0]],[-n,t[1]],[n,i.height/i.dpr-t[1]]])if(o<0)r=Math.max(r,a/o);else if(o>0)s=Math.min(s,a/o);else if(a<0)return;return r<s?[r,s]:void 0}function U2(t,e,n){let i;for(const u of t){const f=u.map(g=>{const[y,v]=n.project(g);return{screen:[y/n.dpr,v/n.dpr],depth:n.projectDepth?.(g)??0}});let h=[],d=0,p=0;const m=g=>(d>=e&&h.length&&(!g||d>g.length)&&(g={anchor:u[p],segments:h,length:d}),h=[],d=0,g);for(let g=1;g<f.length;g++){const y=f[g-1],v=f[g];if(y.depth>1||v.depth>1){i=m(i),p=g;continue}const b=v.screen[0]-y.screen[0],x=v.screen[1]-y.screen[1],_=Math.hypot(b,x);if(!Number.isFinite(_)||_<1e-6)continue;const w=F2(y.screen,b,x,n);if(!w){i=m(i),p=g;continue}const[I,L]=w,R=L-I,P=v.depth-y.depth;h.push({start:[y.screen[0]+b*I,y.screen[1]+x*I],depth:y.depth+P*I,endDepth:y.depth+P*L,dx:b*R,dy:x*R,length:_*R,offset:d}),d+=_*R,L<1&&(i=m(i),p=g)}i=m(i)}if(!i)return;const{anchor:r,segments:s,length:o}=i,a=s.find(u=>u.offset+u.length>=o/2),c=a.dx<0||a.dx===0&&a.dy>0;let l=c?s.length-1:0;return{anchor:r,at(u){const f=(o-e)/2+(c?e-u:u);for(;l>0&&f<s[l].offset;)l--;for(;l<s.length-1&&f>s[l].offset+s[l].length;)l++;const{start:h,depth:d,endDepth:p,dx:m,dy:g,length:y,offset:v}=s[l],b=(f-v)/y,x=c?-1:1;return{x:h[0]+m*b,y:h[1]+g*b,cos:x*m/y,sin:x*g/y,depth:d+(p-d)*b}}}}const V2=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]),Ma=24,k2=`#version 300 es
#ifndef LINE_PLACEMENT
in vec2 a_pos;
#endif
in vec4 a_rect;   // 相对锚点 [x, y, w, h]（atlas 字号系）
in vec2 a_uv;     // 角点 0/1
in vec4 a_tlbr;   // 图集 UV
in vec3 a_transform;
#ifdef LINE_PLACEMENT
in vec3 a_path;
#endif
in vec4 a_color;
#ifdef COLLISION
in float a_visible;
#endif
out vec2 v_uv;
out vec4 v_color;
${St}
void main(void) {
#ifdef COLLISION
  if (a_visible == 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
#endif
  vec2 px = a_rect.xy + a_uv * a_rect.zw;
#ifdef LINE_PLACEMENT
  mat2 rotation = mat2(a_path.x, a_path.y, -a_path.y, a_path.x);
  vec3 screen = vec3((rotation * px * a_transform.z + a_transform.xy) * u_dpr, a_path.z);
#else
  vec3 screen = projectToScreen(a_pos);
  screen.xy += (px * a_transform.z + a_transform.xy) * u_dpr;
#endif
  gl_Position = screenToNdc(screen);
  v_uv = mix(a_tlbr.xy, a_tlbr.zw, a_uv);
  v_color = a_color;
}
`,$2=`#version 300 es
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
`;class G2{constructor(e,n){if(this.pathGlyphs=[],this.anchorOffsets=[],this.visibleBounds=[],this.bounds=[],this.resources=new Xe,this.model=null,this.id=He(n,"text-layer"),this.data=e,this.visible=je(n),this.pickable=en(n),this.onHover=n.onHover,this.onClick=n.onClick,this.fontFamily=n.fontFamily??"sans-serif",this.fontWeight=n.fontWeight??"normal",this.texts=kt(e,n.text),this.texts.some(r=>typeof r!="string"))throw new Error("[l7] text.text 只能产生字符串");this.paths=n.placement==="line"?eu(e):void 0,this.positions=this.paths?new Float32Array(e.length*2):Rn(e),this.pathWidths=new Float32Array(this.paths?e.length:0),this.paths&&(this.texts=this.texts.map(r=>r.replace(/[\r\n]+/g," "))),this.sizes=tt(e,n.fontSize??14),this.colors=un(e,n.fill??"#333333",ze(n)),this.anchors=kt(e,n.anchor??[.5,.5]),this.offsets=kt(e,n.offset??[0,0]),this.maxWidth=n.wrapWidth??1/0,this.lineHeight=n.lineHeight??1.2,this.anchorCandidates=this.paths?void 0:n.anchorCandidates,this.collisionGroup=n.collisionGroup;const i=n.collision||this.collisionGroup!==void 0||this.anchorCandidates?.length;if(this.glyphOffsets=new Uint32Array(i||this.paths?e.length+1:0),i){const r=tt(e,n.collisionPriority??0);this.collisionOrder=Array.from(r.keys()).sort((s,o)=>r[o]-r[s]),(this.collisionGroup!==void 0||this.anchorCandidates?.length)&&(this.getCollisionSymbols=s=>(this.updatePathLayout(s),this.bounds.flatMap((o,a)=>o&&this.colors[a*4+3]>0?[{index:a,bounds:o,position:[this.positions[a*2],this.positions[a*2+1]],priority:r[a],featureId:this.paths?void 0:e.featureIds?.[a],alternatives:this.anchorOffsets[a]?.map(([c,l])=>[o[0]+c,o[1]+l,o[2]+c,o[3]+l])}]:[])))}this.outline=Ct(n.haloColor??"#00000000"),this.charSet=[...new Set(this.texts.join("").replace(/[\r\n]/g,""))]}async build({device:e}){if(this.charSet.length===0)return;this.resources.destroy(),this.collisionViewport=void 0,this.pathViewport=void 0,this.pathGlyphs.length=0;const n=D2(this.charSet,{fontSize:Ma,fontFamily:this.fontFamily,fontWeight:this.fontWeight}),i=this.resources.add(e.createTexture({id:`${this.id}-atlas`,data:n.texture,width:n.width,height:n.height,sampler:{magFilter:"linear",minFilter:"linear"}})),r=[],s=[],o=[],a=[],c=[];this.bounds=[],this.anchorOffsets=[];for(let u=0;u<this.texts.length;u++){this.glyphOffsets.length&&(this.glyphOffsets[u]=a.length/3);const f=this.texts[u];if(!f)continue;const h=this.sizes[u]/Ma,[d,p]=this.anchors[u],[m,g]=this.offsets[u],[y,v,b,x]=[this.colors[u*4],this.colors[u*4+1],this.colors[u*4+2],this.colors[u*4+3]],_=this.paths?[f]:uT(f,this.maxWidth/h,R=>n.cells.get(R).advance),w=this.lineHeight*Ma,I=wa(f,n.cells,p)-(_.length-1)*w*p;if(this.paths&&(this.pathWidths[u]=Sa(f,n.cells)*h),this.anchorCandidates?.length){const R=Math.max(..._.map(D=>Sa(D,n.cells))),P=wa(f,n.cells,0)-wa(f,n.cells,1)+(_.length-1)*w;this.anchorOffsets[u]=this.anchorCandidates.map(([D,B])=>[(d-D)*R*h,(p-B)*P*h])}const L=[1/0,1/0,-1/0,-1/0];for(const[R,P]of _.entries()){let D=this.paths?0:-Sa(P,n.cells)*d;for(const B of P){const U=n.cells.get(B),T=(this.paths?-U.advance/2:D)+U.glyphLeft-n.buffer,C=I+R*w-U.glyphTop-n.buffer,E=U.x/n.width,N=U.y/n.height,M=(U.x+U.width)/n.width,A=(U.y+U.height)/n.height;this.paths||r.push(this.positions[u*2],this.positions[u*2+1]),s.push(T,C,U.width,U.height),o.push(E,N,M,A),a.push(m,g,h),c.push(y,v,b,x),this.paths&&this.pathGlyphs.push({advance:(D+U.advance/2)*h,bounds:[(T+n.buffer)*h,(C+n.buffer)*h,(T+U.width-n.buffer)*h,(C+U.height-n.buffer)*h]}),U.glyphHeight>0&&(L[0]=Math.min(L[0],(T+n.buffer)*h+m),L[1]=Math.min(L[1],(C+n.buffer)*h+g),L[2]=Math.max(L[2],(T+U.width-n.buffer)*h+m),L[3]=Math.max(L[3],(C+U.height-n.buffer)*h+g)),D+=U.advance}}L[0]!==1/0&&(this.bounds[u]=L)}this.glyphOffsets.length&&(this.glyphOffsets[this.texts.length]=a.length/3),this.collisionOrder&&(this.visibility=new Float32Array(a.length/3),this.visibilityBuffer=this.resources.add(e.createBuffer({data:this.visibility,usage:j.VERTEX|j.COPY_DST})));const l=Float32Array.from(a);(this.paths||this.anchorCandidates?.length)&&(this.transforms=l),this.transformBuffer=this.resources.add(e.createBuffer({data:l,...this.transforms&&{usage:j.VERTEX|j.COPY_DST}})),this.paths&&(this.pathTransforms=new Float32Array(a.length),this.pathBuffer=this.resources.add(e.createBuffer({data:this.pathTransforms,usage:j.VERTEX|j.COPY_DST}))),this.model=this.resources.add(new qe(e,{id:this.id,vs:k2,fs:$2,defines:{...this.visibilityBuffer&&{COLLISION:!0},...this.pathBuffer&&{LINE_PLACEMENT:!0}},topology:"triangle-list",isInstanced:!0,bufferLayout:[...this.paths?[]:[{name:"a_pos",stepMode:"instance",format:"float32x2"}],{name:"a_rect",stepMode:"instance",format:"float32x4"},{name:"a_uv",stepMode:"vertex",format:"float32x2"},{name:"a_tlbr",stepMode:"instance",format:"float32x4"},{name:"a_transform",stepMode:"instance",format:"float32x3"},...this.pathBuffer?[{name:"a_path",stepMode:"instance",format:"float32x3"}]:[],{name:"a_color",stepMode:"instance",format:"float32x4"},...this.visibilityBuffer?[{name:"a_visible",stepMode:"instance",format:"float32"}]:[]],vertexCount:6,instanceCount:a.length/3,attributes:{...!this.paths&&{a_pos:this.resources.add(e.createBuffer({data:Float32Array.from(r)}))},a_rect:this.resources.add(e.createBuffer({data:Float32Array.from(s)})),a_uv:this.resources.add(e.createBuffer({data:V2})),a_tlbr:this.resources.add(e.createBuffer({data:Float32Array.from(o)})),a_transform:this.transformBuffer,...this.pathBuffer&&{a_path:this.pathBuffer},a_color:this.resources.add(e.createBuffer({data:Float32Array.from(c)})),...this.visibilityBuffer&&{a_visible:this.visibilityBuffer}},bindings:{u_atlas:i},parameters:at}))}draw(e,n){const i=this.model;i&&(this.updatePathLayout(n),this.updateCollision(n),i.props.uniforms={...pt(n),u_outline:this.outline},i.draw(e))}pick(e,n){return this.updatePathLayout(n),this.updateCollision(n),this.paths?this.pickPath(e,n):this.collisionOrder?oc(this.positions,this.visibleBounds,e,n):oc(this.positions,this.bounds,e,n)}destroy(){this.resources.destroy(),this.model=null,this.bounds=[],this.visibleBounds=[],this.visibility=void 0,this.visibilityBuffer=void 0,this.transforms=void 0,this.transformBuffer=void 0,this.anchorOffsets=[],this.collisionViewport=void 0,this.pathViewport=void 0,this.pathBuffer=void 0,this.pathTransforms=void 0}updateCollision(e){!this.collisionOrder||!this.visibility||this.collisionViewport===e||(this.visibleBounds=fT(this.positions,this.bounds,this.collisionOrder,e),this.writeCollision(e))}applyCollisionSymbols(e,n){this.visibleBounds=this.bounds.map((i,r)=>{const s=e.get(r);if(!i||s===void 0)return;const[o,a]=this.anchorOffsets[r]?.[s-1]??[0,0];if(this.transforms&&!this.paths){const[c,l]=this.offsets[r];for(let u=this.glyphOffsets[r];u<this.glyphOffsets[r+1];u++)this.transforms[u*3]=c+o,this.transforms[u*3+1]=l+a}return[i[0]+o,i[1]+a,i[2]+o,i[3]+a]}),this.transforms&&!this.paths&&this.transformBuffer?.write(this.transforms),this.writeCollision(n)}writeCollision(e){if(this.visibility){this.collisionViewport=e;for(let n=0;n<this.texts.length;n++)this.visibility.fill(this.visibleBounds[n]?1:0,this.glyphOffsets[n],this.glyphOffsets[n+1]);this.visibilityBuffer?.write(this.visibility)}}updatePathLayout(e){if(!(!this.paths||!this.transforms||!this.pathTransforms||this.pathViewport===e)){this.pathViewport=e,this.bounds=[];for(let n=0;n<this.paths.length;n++){const i=this.glyphOffsets[n],r=this.glyphOffsets[n+1];if(i===r)continue;const s=U2(this.paths[n],this.pathWidths[n],e);if(!s){for(let f=i;f<r;f++)this.pathTransforms[f*3+2]=2;continue}this.positions.set(s.anchor,n*2);const[o,a]=e.project([this.positions[n*2],this.positions[n*2+1]]),[c,l]=this.offsets[n],u=[1/0,1/0,-1/0,-1/0];for(let f=i;f<r;f++){const{advance:h,bounds:[d,p,m,g]}=this.pathGlyphs[f],{x:y,y:v,cos:b,sin:x,depth:_}=s.at(h),w=y+c*b-l*x,I=v+c*x+l*b;if(this.transforms[f*3]=w,this.transforms[f*3+1]=I,this.pathTransforms.set([b,x,_],f*3),g<=p)continue;const L=w-o/e.dpr+(d+m)/2*b-(p+g)/2*x,R=I-a/e.dpr+(d+m)/2*x+(p+g)/2*b,P=(m-d)/2*Math.abs(b)+(g-p)/2*Math.abs(x),D=(m-d)/2*Math.abs(x)+(g-p)/2*Math.abs(b);u[0]=Math.min(u[0],L-P),u[1]=Math.min(u[1],R-D),u[2]=Math.max(u[2],L+P),u[3]=Math.max(u[3],R+D)}u[0]!==1/0&&(this.bounds[n]=u)}this.transformBuffer?.write(this.transforms),this.pathBuffer?.write(this.pathTransforms)}}pickPath(e,n){const[i,r]=e.map(o=>o/n.dpr),s=this.collisionOrder?this.visibleBounds:this.bounds;for(let o=0;o<s.length;o++)if(s[o])for(let a=this.glyphOffsets[o];a<this.glyphOffsets[o+1];a++){const c=a*3,[l,u]=this.pathTransforms.subarray(c,c+2),f=i-this.transforms[c],h=r-this.transforms[c+1],d=f*l+h*u,p=-f*u+h*l,[m,g,y,v]=this.pathGlyphs[a].bounds;if(v>g&&d>=m&&d<=y&&p>=g&&p<=v)return o}return null}}const z2=`#version 300 es
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(pos, 0.0, 1.0);
}
`,H2=`#version 300 es
precision highp float;
uniform vec4 u_color;
out vec4 fragColor;
void main(void) {
  fragColor = u_color;
}
`,j2=`#version 300 es
in vec3 a_pos;
${St}
void main(void) {
  gl_Position = projectPosition(a_pos.xy, 0.0);
}
`,W2=`#version 300 es
precision highp float;
out vec4 fragColor;
void main(void) {
  fragColor = vec4(0.0);
}
`;class K2{constructor(e,n={}){this.pickable=!1,this.resources=new Xe,this.device=null,this.globe=!1,this.veilModel=null,this.maskModel=null,this.id=He(n,"mask-layer"),this.data=e,this.visible=je(n);const i=g0(e);if(e.length>0&&!i[0]?.length)throw new Error("[l7] mask 图层需要至少一个 Polygon 要素");this.polygons=i[0]??[],this.veil=Ct(n.overlayColor??"#00000080");const r=ze(n);if(this.veil[3]*=r,n.targetLayerIds){if(n.targetLayerIds.length===0||n.targetLayerIds.some(s=>s.trim().length===0))throw new Error("[l7] mask.targetLayerIds 需要至少一个非空图层 id");this.maskTargets=[...new Set(n.targetLayerIds)],this.maskMode=n.clipMode??"inside"}}build({device:e,viewport:n}){this.polygons.length!==0&&(this.device=e,this.buildModels(e,n.projection==="globe"))}buildModels(e,n){this.resources.destroy(),this.globe=n;const i=this.maskTargets?this.polygons:[[this.polygons[0][0]]],{positions:r}=w0([i],[0],!1,n);this.maskModel=this.resources.add(new qe(e,{id:`${this.id}-stencil`,vs:j2,fs:W2,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x3"}],vertexCount:r.length/3,attributes:{a_pos:this.resources.add(e.createBuffer({data:r}))},parameters:{colorMask:0,depthWriteEnabled:!1,depthCompare:"always",stencilReadMask:255,stencilWriteMask:this.maskTargets?1:2,stencilCompare:"always",stencilPassOperation:this.maskTargets?"replace":"invert"}})),!this.maskTargets&&(this.veilModel=this.resources.add(new qe(e,{id:this.id,vs:z2,fs:H2,topology:"triangle-list",vertexCount:3,parameters:at,uniforms:{u_color:this.veil}})))}draw(e,n){this.veilModel&&(this.drawMask(e,n),this.veilModel.draw(e),this.drawMask(e,n))}drawMask(e,n){const i=n.projection==="globe";this.device&&i!==this.globe&&this.buildModels(this.device,i),this.maskModel&&(this.maskModel.props.uniforms=pt(n),this.maskModel.draw(e))}containsMaskPoint(e,n){return this.polygons.some(i=>T0(i,e,n))}pick(){return null}destroy(){this.resources.destroy(),this.device=null,this.veilModel=null,this.maskModel=null}}class q2{constructor(e){if(this.pickable=!1,this.retryAt=new Map,this.retryTimers=new Map,this.models=new Map,this.textures=new Map,this.device=null,this.lastKey="",this.invalidate=()=>{},this.id=He(e,"raster-tile-layer"),this.visible=je(e),this.templates=Array.isArray(e.data)?e.data:[e.data],this.templates.length===0||this.templates.some(n=>typeof n!="string"||n.trim().length===0||!["{z}","{x}","{y}"].every(i=>n.includes(i))))throw new Error("[l7] raster-tile.data 需要非空 XYZ URL 模板");if(this.minZoom=e.minTileZoom??0,this.maxZoom=e.maxTileZoom??20,this.maxZoom<this.minZoom)throw new Error("[l7] maxTileZoom 不能小于 minTileZoom");this.opacity=ze(e),this.source=new ou({maxCacheSize:e.maxCacheSize??128,load:(n,i)=>this.loadTile(n,i),invalidate:()=>this.invalidate(),onError:(n,i)=>this.onTileError(n,i)})}build({device:e,invalidate:n}){this.device=e,this.invalidate=n}draw(e,n){const i=this.device;if(!i)return;const r=n,s=r.projection==="globe",o=Math.max(0,r.zoom)<this.minZoom?[]:WI(r,this.maxZoom),a=o.map(Is),c=new Set,l=new Set(a.map(Le)),u=[],f=Math.max(0,Math.floor(this.minZoom));for(let p=0;p<o.length;p++){const m=a[p],g=this.loadedAncestor(m,f);if(g)l.add(Le(g)),u.push({tile:o[p],source:g});else if(m.z>f){const y=Le(Tr(m,f));c.add(y),l.add(y)}}this.source.setVisible(l);for(const p of a)c.add(Le(p));const h=Date.now();for(const p of c)h>=(this.retryAt.get(p)??0)&&this.source.ensure(p);const d=`${s}:`+u.map(({tile:p,source:m})=>`${Le(p)}:${Le(m)}`).join("|");d!==this.lastKey&&(this.syncModels(i,u,s),this.lastKey=d);for(const{model:p}of this.models.values())iu(p,e,n,this.opacity)}pick(){return null}destroy(){this.source.clear();for(const e of this.retryTimers.values())clearTimeout(e);this.retryTimers.clear();for(const{resources:e}of this.models.values())e.destroy();this.models.clear();for(const e of this.textures.values())e.destroy();this.textures.clear(),this.retryAt.clear(),this.lastKey="",this.device=null,this.invalidate=()=>{}}async loadTile(e,n){const i=ru(e),r=this.templates[(i.x+i.y)%this.templates.length].replace("{z}",String(i.z)).replace("{x}",String(i.x)).replace("{y}",String(i.y)),s=await Wn(r,n);return this.retryAt.delete(e),s}onTileError(e,n){this.retryAt.set(e,Date.now()+5e3);const i=setTimeout(()=>{this.retryTimers.delete(e),this.invalidate()},5e3);this.retryTimers.set(e,i),console.warn("[l7] 瓦片加载失败:",e,n)}loadedAncestor(e,n){for(let i=e.z;i>=Math.min(n,e.z);i--){const r=Tr(e,i);if(this.source.has(Le(r)))return r}}syncModels(e,n,i){const r=new Set,s=new Set;for(const{tile:o,source:a}of n){const c=Le(a),l=`${i}:${Le(o)}:${c}`;if(r.add(l),s.add(c),!this.models.has(l)){let u=this.textures.get(c);u||(u=B0(e,`${this.id}-${c}-texture`,this.source.get(c)).transferOwnershipTo(null),this.textures.set(c,u)),this.models.set(l,this.createModel(e,o,u,a.z,l,i))}}for(const[o,a]of this.models)r.has(o)||(a.resources.destroy(),this.models.delete(o));for(const[o,a]of this.textures)s.has(o)||(a.destroy(),this.textures.delete(o))}createModel(e,n,i,r,s,o){const a=new Xe;try{const c=jI(n,o,r);return{model:O0(e,a,`${this.id}-${s}`,c,i,GI),resources:a}}catch(c){throw a.destroy(),c}}}const X2=`
in vec3 a_pos;
in vec2 a_uv;
uniform float u_elevation_scale;
uniform float u_reference_elevation;
out vec3 v_world;
out vec2 v_uv;
#ifdef TERRAIN_TILE
in vec2 a_slope;
out vec3 v_normal;
#endif
${St}
void main(void) {
#ifdef TERRAIN_TILE
  v_world = vec3(a_pos.xy, (a_pos.z - u_reference_elevation) * u_elevation_scale * u_units_per_meter);
  v_normal = vec3(a_slope * u_elevation_scale * u_units_per_meter, 1.0);
#else
  v_world = worldPosition(a_pos.xy, (a_pos.z - u_reference_elevation) * u_elevation_scale);
#endif
  gl_Position = u_view_projection * vec4(v_world, 1.0);
  v_uv = a_uv;
}
`,Y2=`
precision highp float;
in vec3 v_world;
in vec2 v_uv;
#ifdef TERRAIN_TILE
in vec3 v_normal;
#endif
uniform vec4 u_color;
uniform sampler2D u_image;
uniform float u_has_image;
uniform float u_lighting;
out vec4 fragColor;
void main(void) {
#ifdef TERRAIN_TILE
  vec3 normal = normalize(v_normal);
#else
  vec3 normal = normalize(cross(dFdx(v_world), dFdy(v_world)));
#endif
  float light = 0.55 + 0.45 * abs(dot(normal, normalize(vec3(-0.4, 0.6, 1.0))));
  vec4 imageColor = texture(u_image, v_uv);
  vec4 base = mix(u_color, vec4(imageColor.rgb, imageColor.a * u_color.a), u_has_image);
  fragColor = vec4(base.rgb * mix(1.0, light, u_lighting), base.a);
}
`;function Y0(t,e,n,i,r){const s=`#version 300 es
${i.slopes?`#define TERRAIN_TILE
`:""}`,o=e.add(t.createTexture({id:`${n}-image`,data:r&&"pixels"in r?Uint8Array.from(r.pixels):r??new Uint8Array([255,255,255,255]),width:r?.width??1,height:r?.height??1,sampler:{magFilter:"linear",minFilter:"linear"}}));return e.add(new qe(t,{id:n,vs:s+X2,fs:s+Y2,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x3"},{name:"a_uv",stepMode:"vertex",format:"float32x2"},...i.slopes?[{name:"a_slope",stepMode:"vertex",format:"float32x2"}]:[]],vertexCount:i.positions.length/3,indexCount:i.indices?.length,indexBuffer:i.indices&&e.add(t.createBuffer({usage:j.INDEX,data:i.indices})),attributes:{a_pos:e.add(t.createBuffer({data:i.positions})),a_uv:e.add(t.createBuffer({data:i.uvs})),...i.slopes&&{a_slope:e.add(t.createBuffer({data:i.slopes}))}},bindings:{u_image:o},parameters:{...at,depthWriteEnabled:!0,depthCompare:"less-equal"}}))}function Z0(t,e,n,i,r,s,o=0,a=1,c){t.props.uniforms={...pt(n),...c&&{u_view_projection:c},u_elevation_scale:i,u_reference_elevation:o,u_lighting:a,u_color:r,u_has_image:s?1:0},t.draw(e)}const Re=32,$e=Re+3;function Z2(){const t=new Float32Array($e*$e*2),e=new Uint16Array(($e-1)**2*6);let n=0;for(let i=0;i<$e;i++)for(let r=0;r<$e;r++){const s=i*$e+r;t[s*2]=Math.max(0,Math.min(Re,r-1))/Re,t[s*2+1]=Math.max(0,Math.min(Re,i-1))/Re,!(i===$e-1||r===$e-1)&&(e.set([s,s+1,s+$e+1,s,s+$e+1,s+$e],n),n+=6)}return{uvs:t,indices:e}}const J2=Z2();function Q2(t,e){const n=512/2**e.z,i=e.x*n,r=512-e.y*n,s=t.slice();for(let o=0;o<4;o++)s[12+o]+=t[o]*i+t[4+o]*r;return s}function eE(t,e,n){const i=e*Re,r=n*Re,s=Math.min(Math.floor(i),Re-1),o=Math.min(Math.floor(r),Re-1),a=i-s,c=r-o,l=o*(Re+1)+s,u=t[l],f=t[l+Re+2];return a>=c?(1-a)*u+(a-c)*t[l+1]+c*f:(1-c)*u+(c-a)*t[l+Re+1]+a*f}function tE({data:t,width:e,height:n}){const i=new Float32Array((Re+1)**2),r=(s,o)=>{const a=(o*e+s)*4;return t[a]*256+t[a+1]+t[a+2]/256-32768};for(let s=0;s<=Re;s++){const o=Math.max(0,Math.min(n-1,s/Re*n-.5)),a=Math.floor(o),c=Math.min(n-1,a+1),l=o-a;for(let u=0;u<=Re;u++){const f=Math.max(0,Math.min(e-1,u/Re*e-.5)),h=Math.floor(f),d=Math.min(e-1,h+1),p=f-h,m=r(h,a)*(1-p)+r(d,a)*p,g=r(h,c)*(1-p)+r(d,c)*p;i[s*(Re+1)+u]=m*(1-l)+g*l}}return i}function nE(t,e){const n=new Float32Array($e*$e*3),i=new Float32Array($e*$e*2),r=512/2**t.z,s=r/Re,o=Math.max(30,16e4/2**t.z),a=(c,l)=>e[l*(Re+1)+c];for(let c=0;c<$e;c++){const l=Math.max(0,Math.min(Re,c-1)),u=l/Re,f=Math.max(0,l-1),h=Math.min(Re,l+1);for(let d=0;d<$e;d++){const p=Math.max(0,Math.min(Re,d-1)),m=p/Re,g=Math.max(0,p-1),y=Math.min(Re,p+1),v=c*$e+d,b=c===0||d===0||c===$e-1||d===$e-1;n[v*3]=m*r,n[v*3+1]=-u*r,n[v*3+2]=a(p,l)-(b?o:0),i[v*2]=(a(g,l)-a(y,l))/((y-g)*s),i[v*2+1]=(a(p,h)-a(p,f))/((h-f)*s)}}return{positions:n,slopes:i,...J2}}function iE(t,e){const n=new Map;for(let i of t)for(;;){if(e(Le(i))){n.set(Le(i),i);break}if(i.z===0)break;i=Tr(i,i.z-1)}return[...n.values()].filter(i=>{for(;i.z>0;)if(i=Tr(i,i.z-1),n.has(Le(i)))return!1;return!0})}const Yh=128,rE=3;class sE{constructor(e){this.options=e,this.pickable=!1,this.models=new Map,this.retries=new Map,this.candidates=new Map,this.requests=new Set,this.tileKey="",this.displayed=[],this.selectionDirty=!0,this.context=null,this.demContext=null,this.uploadFrame=null,this.id=He(e,"terrain-tile-layer"),this.visible=je(e),this.elevationScale=e.elevationScale??1;const[n,i,r,s]=Ct(e.fill??"#6c9f5d");this.color=[n,i,r,s*ze(e)],this.source=new ou({maxCacheSize:128,maxConcurrentRequests:8,cancelInvisibleRequests:!0,load:(o,a)=>this.loadTile(ru(o),a),invalidate:()=>this.context?.invalidate(),onError:o=>{this.retries.set(o,setTimeout(()=>{this.retries.delete(o),this.context?.invalidate()},5e3))}})}build(e){this.context=e,this.uploadFrame=new vl(()=>{this.prepareModels(e.device,this.candidates),e.invalidate()})}setElevationScale(e){e!==this.elevationScale&&(this.elevationScale=e,this.context?.invalidate())}draw(e,n){if(!this.context)return;const i=n instanceof fn?n:null,r=i?So(i,this.options.maxTileZoom??15,!0,96,1):[],s=r.map(Le).join("|");if(s!==this.tileKey&&this.updateRequests(r,s,i?.centerWorld),!i)return;for(const l of this.requests)this.retries.has(l)||this.source.ensure(l);for(const[l,u]of this.candidates)if(!(this.models.has(l)||!this.source.has(Le(Is(u))))){this.uploadFrame?.invalidate();break}if(this.selectionDirty){this.displayed=iE(r,l=>this.models.has(l)),this.selectionDirty=!1;for(const l of this.displayed){const u=Le(l),f=this.models.get(u);this.models.delete(u),this.models.set(u,f)}}const o=this.options.centerOnTerrain&&this.elevationScale!==0?this.elevationAtWorld(i.centerWorld[0],i.centerWorld[1])??0:0,a=Math.min(1,Math.abs(this.elevationScale)),c=this.options.centerOnTerrain&&a>0?i.terrainViewProjectionMatrix():i.viewProjectionMatrix;for(const l of this.displayed){const{model:u}=this.models.get(Le(l));Z0(u,e,n,this.elevationScale,this.color,!!this.options.image,o,a,Q2(c,l))}if(this.models.size>Yh){const l=new Set(this.displayed.map(Le));for(const[u,f]of this.models){if(this.models.size<=Yh)break;this.candidates.has(u)||l.has(u)||(f.resources.destroy(),this.models.delete(u))}}}queryElevation([e,n]){const[i,r]=Lt([e,Math.max(-wn,Math.min(wn,n))]);return this.elevationAtWorld(i,r,!0)}elevationAtWorld(e,n,i=!1){for(const r of this.displayed){const s=2**r.z,o=e*s/512,a=o-r.x+(i?Math.round((r.x+.5-o)/s)*s:0),c=(1-n/512)*s-r.y;if(!(a<0||a>1||c<0||c>1))return eE(this.models.get(Le(r)).elevations,a,c)}return null}pick(){return null}destroy(){this.context=null,this.demContext=null,this.uploadFrame?.destroy(),this.uploadFrame=null,this.candidates.clear(),this.requests.clear(),this.tileKey="",this.displayed=[],this.selectionDirty=!0,this.source.clear();for(const e of this.retries.values())clearTimeout(e);this.retries.clear();for(const{resources:e}of this.models.values())e.destroy();this.models.clear()}updateRequests(e,n,i){this.tileKey=n,this.selectionDirty=!0,this.candidates.clear(),this.requests.clear();const r=e[0]?.z??0;if(i){const s=i[0]*2**r/512,o=(1-i[1]/512)*2**r,a=({x:c,y:l})=>(c+.5-s)**2+(l+.5-o)**2;e.sort((c,l)=>a(c)-a(l))}for(const s of new Set([0,Math.max(0,r-3),Math.max(0,r-1),r]))for(const o of e){const a=Tr(o,s);this.candidates.set(Le(a),a),this.requests.add(Le(Is(a)))}this.source.setVisible(this.requests);for(const[s,o]of this.retries)this.requests.has(s)||(clearTimeout(o),this.retries.delete(s))}async loadTile(e,n){const i=o=>o.replace("{z}",String(e.z)).replace("{x}",String(e.x)).replace("{y}",String(e.y)),r=new AbortController,s=()=>r.abort();n.addEventListener("abort",s,{once:!0});try{const[o,a]=await Promise.all([Wn(i(this.options.data),r.signal),this.options.image?Wn(i(this.options.image),r.signal):void 0]);n.throwIfAborted();const c=this.demContext??=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),{naturalWidth:l,naturalHeight:u}=o;return c.canvas.width!==l&&(c.canvas.width=l),c.canvas.height!==u&&(c.canvas.height=u),c.clearRect(0,0,l,u),c.drawImage(o,0,0),{elevations:tE(c.getImageData(0,0,l,u)),image:a}}finally{n.removeEventListener("abort",s),r.abort()}}prepareModels(e,n){let i=0;for(const[r,s]of n){if(this.models.has(r))continue;const o=Le(Is(s));if(!this.source.has(o))continue;if(i===rE)break;const a=this.source.get(o),c=new Xe;try{const l=nE(s,a.elevations),u=Y0(e,c,`${this.id}-${r}`,l,a.image);this.models.set(r,{model:u,resources:c,elevations:a.elevations}),this.selectionDirty=!0,i++}catch(l){throw c.destroy(),l}}}}class oE{constructor(e){this.children=[],this.context=null,this.lastKey="",this.id=He(e,"mvt-layer"),this.visible=je(e),this.pickable=en(e),this.onHover=e.onHover,this.onClick=e.onClick,this.template=e.data,this.sourceLayers=e.sourceLayer?Array.isArray(e.sourceLayer)?e.sourceLayer:[e.sourceLayer]:void 0,this.minZoom=e.minTileZoom??0,this.maxZoom=e.maxTileZoom??20,this.options=e,this.source=new ou({maxCacheSize:e.maxCacheSize??64,cancelInvisibleRequests:!0,load:(n,i)=>this.loadTile(n,i),invalidate:()=>this.context?.invalidate(),onError:(n,i)=>console.warn("[l7] MVT 瓦片加载失败:",n,i)})}build(e){this.context=e}draw(e,n){const i=this.context;if(!i)return;const r=n,s=Math.max(0,r.zoom)<this.minZoom?[]:So(r,this.maxZoom);this.source.setVisible(s.map(Le));for(const a of s)this.source.ensure(Le(a));const o=s.map(a=>`${Le(a)}:${this.source.has(Le(a))?1:0}`).join("|");o!==this.lastKey&&(this.lastKey=o,this.syncChildren({...i,viewport:n},s));for(const a of this.children)a.layer.draw(e,n)}pick(e,n){for(let i=this.children.length-1;i>=0;i--){const r=this.children[i],s=r.layer.pick(e,n);if(s!==null)return r.offset+s}return null}getFeatureProperties(e){for(const n of this.children)if(e>=n.offset&&e<n.offset+n.data.length)return Ur(n.data,e-n.offset);return null}destroy(){this.source.clear(),this.destroyChildren(),this.lastKey="",this.context=null}async loadTile(e,n){const i=ru(e),r=this.template.replace("{z}",String(i.z)).replace("{x}",String(i.x)).replace("{y}",String(i.y)),s=await fetch(r,{signal:n});if(!s.ok)throw new Error(`${s.status} ${s.statusText}`);const o=await s.arrayBuffer();return BI(new Uint8Array(o),i,this.sourceLayers)}syncChildren(e,n){const i={points:[],lines:[],polygons:[]};for(const s of n){const o=this.source.get(Le(s));o&&(i.points.push(...o.points),i.lines.push(...o.lines),i.polygons.push(...o.polygons))}this.destroyChildren();let r=0;r=this.addPolygonChild(e,i.polygons,r),r=this.addLineChild(e,i.lines,r),this.addPointChild(e,i.points,r)}addPolygonChild(e,n,i){if(n.length===0)return i;const r=mi({features:n}),s=new K0(r,{id:`${this.id}-polygons`,pickable:this.pickable,fill:this.options.polygonFill??"#6f8faf"});return s.build(e),this.children.push({layer:s,data:r,offset:i}),i+r.length}addLineChild(e,n,i){if(n.length===0)return i;const r=mi({features:n}),s=new wo(r,{id:`${this.id}-lines`,pickable:this.pickable,strokeWidth:this.options.lineStrokeWidth??1,stroke:this.options.lineStroke??"#667788"});return s.build(e),this.children.push({layer:s,data:r,offset:i}),i+r.length}addPointChild(e,n,i){if(n.length===0)return;const r=mi({features:n}),s=new V0(r,{id:`${this.id}-points`,pickable:this.pickable,radius:this.options.pointRadius??3,fill:this.options.pointFill??"#3873d9"});s.build(e),this.children.push({layer:s,data:r,offset:i})}destroyChildren(){for(const e of this.children)e.layer.destroy();this.children.length=0}}class aE{constructor(e){this.pickable=!1,this.resources=new Xe,this.device=null,this.globe=!1,this.model=null,this.image=null,this.raster=null,this.id=He(e,"cog-layer"),this.visible=je(e),this.input=e.data,this.maxSize=e.maxSize??2048,this.bounds=e.bounds,this.opacity=ze(e),this.analysis=e.analysis??(typeof this.input!="string"&&"bands"in this.input?{operation:"band",bands:[0]}:void 0)}async build({device:e,viewport:n},i){this.destroy();const{analysis:r,input:s}=this;let o=null,a;if(r){if(typeof s=="string")o=await mI(s,this.maxSize,r.bands,i);else if("bands"in s){const c=r.bands.map(l=>s.bands[l]);if(c.some(l=>!l))throw new Error("[l7] 栅格分析波段索引超出范围");o={...s,bands:c}}else throw new Error("[l7] 栅格分析需要 COG URL 或原始波段数据");a=bI(o,r)}else a=typeof s=="string"?await pI(s,this.maxSize,i):s;i?.throwIfAborted(),this.bounds&&(a={...a,bounds:this.bounds}),this.device=e,this.image=a,this.raster=o,this.buildModel(e,a,n.projection==="globe")}buildModel(e,n,i){this.resources.destroy(),this.globe=i;const r=eo(R0(n.bounds),i?64:1);this.model=P0(e,this.resources,this.id,r,n)}draw(e,n){const i=n.projection==="globe";this.device&&this.image&&i!==this.globe&&this.buildModel(this.device,this.image,i),this.model&&iu(this.model,e,n,this.opacity)}pick(){return null}queryPixel([e,n]){if(!this.image)return null;const{bounds:[i,r,s,o],width:a,height:c,pixels:l}=this.image,u=e>=i&&e<=s?e:e-360*Math.round((e-(i+s)/2)/360);if(!(u>=i&&u<=s&&n>=r&&n<=o))return null;const f=Math.min(a-1,Math.floor(a*(u-i)/(s-i))),h=Math.min(c-1,Math.floor(c*(o-n)/(o-r))),d=h*a+f,p=d*4,m=[l[p],l[p+1],l[p+2],l[p+3]];if(!this.raster||!this.analysis)return{column:f,row:h,rgba:m};const g=this.raster.bands.map(v=>v[d]),y=I0(this.analysis.operation,g[0],g[1],this.raster.noData);return{column:f,row:h,rgba:m,bands:g,value:y}}destroy(){this.resources.destroy(),this.device=null,this.model=null,this.image=null,this.raster=null}}const cE=new Float32Array([0,-1,1,-1,0,1,1,-1,1,1,0,1]),lE=`#version 300 es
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
${St}
${k0}

vec2 joinOffset(vec2 incoming, vec2 outgoing, float side, float radius) {
  vec2 incomingNormal = vec2(incoming.y, -incoming.x);
  vec2 outgoingNormal = vec2(outgoing.y, -outgoing.x);
  vec2 sum = incomingNormal + outgoingNormal;
  vec2 miter = length(sum) > 1e-6 ? normalize(sum) : outgoingNormal;
  float scale = radius / max(abs(dot(miter, outgoingNormal)), 0.25);
  return miter * side * scale;
}

void main(void) {
  if (crossesWrapCut(a_start, a_end)) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    return;
  }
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
  vec2 incoming = a_start_cap > 0.5 || crossesWrapCut(a_previous, a_start)
    ? unitDir
    : normalize(incomingVector);
  vec2 outgoing = a_end_cap > 0.5 || crossesWrapCut(a_end, a_next)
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
`,uE=`#version 300 es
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
`;class fE{constructor(e,n={}){this.device=null,this.globe=!1,this.startedAt=performance.now(),this.resources=new Xe,this.model=null,this.invalidate=()=>{},this.id=He(n,"trips-layer"),this.data=e,this.visible=je(n),this.pickable=en(n),this.onHover=n.onHover,this.onClick=n.onClick,this.sourcePaths=eu(e),this.paths=this.sourcePaths,this.widths=tt(e,n.strokeWidth??2),this.featureColors=un(e,n.stroke??"#47a3ff",ze(n)),this.timestamps=kt(e,n.timestamps??{field:"timestamps",fallback:[]}).map(_I);let i=1/0,r=-1/0;for(let s=0;s<this.paths.length;s++){if(this.paths[s].length!==1)throw new Error("[l7] TripsLayer v1 仅支持 LineString");const o=this.paths[s][0],a=this.timestamps[s];if(a.length!==o.length)throw new Error("[l7] trips 时间数组长度必须与路径点数一致");for(const c of a)i=Math.min(i,c),r=Math.max(r,c)}this.minTime=i,this.loopLength=Math.max(r-i,1e-6),this.trailLength=n.trailDuration??this.loopLength*.2,this.speed=n.speed??1,this.manualTime=n.currentTime}setTime(e){this.manualTime=e,this.invalidate()}build({device:e,viewport:n,invalidate:i}){this.invalidate=i,this.device=e,this.buildModel(e,n.projection==="globe")}buildModel(e,n){this.resources.destroy(),this.model=null,this.globe=n;const i=this.timestamps.slice();this.paths=n?this.sourcePaths.map(([g],y)=>{if(g.length<2)return[g];const v=[],b=this.timestamps[y],x=[];for(let _=1;_<g.length;_++)b0(g[_-1],g[_],(w,I)=>{v.push(w),x.push(b[_-1]+(b[_]-b[_-1])*I)});return v.push(g[g.length-1]),x.push(b[b.length-1]),i[y]=x,[v]}):this.sourcePaths;const r=this.paths.reduce((g,[y])=>g+Math.max(0,y.length-1),0);if(r===0)return;const s=new Float32Array(r*2),o=new Float32Array(r*2),a=new Float32Array(r*2),c=new Float32Array(r*2),l=new Float32Array(r*4),u=new Float32Array(r),f=new Float32Array(r),h=new Float32Array(r),d=new Float32Array(r),p=new Float32Array(r);let m=0;for(let g=0;g<this.paths.length;g++){const y=this.paths[g][0],v=i[g];for(let b=0;b<y.length-1;b++)s.set(y[Math.max(0,b-1)],m*2),o.set(y[b],m*2),a.set(y[b+1],m*2),c.set(y[Math.min(y.length-1,b+2)],m*2),l.set(this.featureColors.subarray(g*4,g*4+4),m*4),u[m]=this.widths[g],f[m]=v[b],h[m]=v[b+1],d[m]=b===0?1:0,p[m]=b===y.length-2?1:0,m++}this.model=this.resources.add(new qe(e,{id:this.id,vs:lE,fs:uE,topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_previous",stepMode:"instance",format:"float32x2"},{name:"a_start",stepMode:"instance",format:"float32x2"},{name:"a_end",stepMode:"instance",format:"float32x2"},{name:"a_next",stepMode:"instance",format:"float32x2"},{name:"a_corner",stepMode:"vertex",format:"float32x2"},{name:"a_color",stepMode:"instance",format:"float32x4"},{name:"a_width",stepMode:"instance",format:"float32"},{name:"a_start_time",stepMode:"instance",format:"float32"},{name:"a_end_time",stepMode:"instance",format:"float32"},{name:"a_start_cap",stepMode:"instance",format:"float32"},{name:"a_end_cap",stepMode:"instance",format:"float32"}],vertexCount:6,instanceCount:r,attributes:{a_previous:this.resources.add(e.createBuffer({data:s})),a_start:this.resources.add(e.createBuffer({data:o})),a_end:this.resources.add(e.createBuffer({data:a})),a_next:this.resources.add(e.createBuffer({data:c})),a_corner:this.resources.add(e.createBuffer({data:cE})),a_color:this.resources.add(e.createBuffer({data:l})),a_width:this.resources.add(e.createBuffer({data:u})),a_start_time:this.resources.add(e.createBuffer({data:f})),a_end_time:this.resources.add(e.createBuffer({data:h})),a_start_cap:this.resources.add(e.createBuffer({data:d})),a_end_cap:this.resources.add(e.createBuffer({data:p}))},parameters:at}))}draw(e,n){const i=n.projection==="globe";if(this.device&&i!==this.globe&&this.buildModel(this.device,i),!this.model)return;const r=(performance.now()-this.startedAt)/1e3*this.speed,s=this.manualTime??this.minTime+r%this.loopLength,o={...pt(n),u_current_time:s,u_loop_length:this.loopLength,u_trail_length:Math.max(this.trailLength,1e-6)};this.model.props.uniforms=o,this.model.draw(e),this.manualTime===void 0&&this.invalidate()}pick(e,n){for(let i=0;i<this.paths.length;i++){const r=((this.widths[i]/2+2)*n.dpr)**2,s=this.paths[i][0];if(G0(s,e,r,n))return i}return null}destroy(){this.resources.destroy(),this.device=null,this.model=null,this.invalidate=()=>{}}}const hE=`#version 300 es
in vec2 a_pos;
in float a_elevation;
in float a_radius;
in vec4 a_color;
in vec3 a_corner;
in float a_shade;
out vec4 v_color;
${St}
void main(void) {
  gl_Position = projectOffset(a_pos, vec3(a_corner.xy * a_radius, a_corner.z * a_elevation));
  v_color = vec4(a_color.rgb * a_shade, a_color.a);
}
`,dE=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`;class pE{constructor(e,n={}){this.resources=new Xe,this.model=null,this.id=He(n,"column-layer"),this.data=e,this.visible=je(n),this.pickable=en(n),this.onHover=n.onHover,this.onClick=n.onClick,this.positions=Rn(e),this.elevations=tt(e,n.elevation??100),this.radii=tt(e,n.radius??50),this.colors=un(e,n.fill??"#1890ff",ze(n))}build({device:e}){if(this.positions.length===0)return;this.resources.destroy();const n=yI();this.model=this.resources.add(new qe(e,{id:this.id,vs:hE,fs:dE,topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_pos",stepMode:"instance",format:"float32x2"},{name:"a_elevation",stepMode:"instance",format:"float32"},{name:"a_radius",stepMode:"instance",format:"float32"},{name:"a_color",stepMode:"instance",format:"float32x4"},{name:"a_corner",stepMode:"vertex",format:"float32x3"},{name:"a_shade",stepMode:"vertex",format:"float32"}],vertexCount:n.shades.length,instanceCount:this.data.length,attributes:{a_pos:this.resources.add(e.createBuffer({data:this.positions})),a_elevation:this.resources.add(e.createBuffer({data:this.elevations})),a_radius:this.resources.add(e.createBuffer({data:this.radii})),a_color:this.resources.add(e.createBuffer({data:this.colors})),a_corner:this.resources.add(e.createBuffer({data:n.corners})),a_shade:this.resources.add(e.createBuffer({data:n.shades}))},parameters:{...at,depthWriteEnabled:!0,depthCompare:"less-equal"}}))}draw(e,n){this.model&&(this.model.props.uniforms=pt(n),this.model.draw(e))}pick(e,n){for(let i=this.data.length-1;i>=0;i--){const r=this.positions[i*2],s=this.positions[i*2+1];if((n.projectDepth?.([r,s])??0)>1)continue;const o=n.project([r,s]),a=n.projection==="simple"?this.radii[i]:this.radii[i]/(111320*Math.max(Math.cos(s*Math.PI/180),.01)),c=n.project([r+a,s]),l=Math.max(3,Math.hypot(c[0]-o[0],c[1]-o[1]));if(Math.hypot(e[0]-o[0],e[1]-o[1])<=l)return i}return null}destroy(){this.resources.destroy(),this.model=null}}class mE{constructor(e){this.pickable=!1,this.resources=new Xe,this.model=null,this.id=He(e,"terrain-layer"),this.visible=je(e),this.input=e.data,this.elevationScale=e.elevationScale??1,this.maxSize=e.maxSize??128,this.image=e.image;const n=Ct(e.fill??"#6c9f5d");this.color=[n[0],n[1],n[2],n[3]*ze(e)]}async build({device:e},n){this.resources.destroy();const i=typeof this.input=="string"?await gI(this.input,this.maxSize,n):this.input,r=vI(i),s=typeof this.image=="string"?await Wn(this.image,n):this.image;this.model=Y0(e,this.resources,this.id,r,s)}draw(e,n){this.model&&Z0(this.model,e,n,this.elevationScale,this.color,!!this.image)}pick(){return null}destroy(){this.resources.destroy(),this.model=null}}class lu extends qe{windingPath;instanceMirrored=!1;sharedWinding=!1;skeletonWinding=!1;windingBatchBounds;mirrored=!1;baseline;reflectedParameters;get usesSkin(){return!!this.props.defines.HAS_SKIN}draw(e,n){return this.updateWinding(),super.draw(e,n)}drawIndirect(e,n,i=0,r){return this.updateWinding(),super.drawIndirect(e,n,i,r)}_getDrawParameters(){return this.mirrored?((this.baseline!==this.parameters||!this.reflectedParameters)&&(this.baseline=this.parameters,this.reflectedParameters={...this.parameters,frontFace:this.parameters.frontFace==="cw"?"ccw":"cw"}),this.reflectedParameters):this.parameters}updateWinding(){if(!this.windingPath)return;let e=this.instanceMirrored;const n=this.skeletonWinding||this.userData.gltfAnimatedCrowd?void 0:this.shaderInputs.getUniformValues().pbrProjection?.modelMatrix;if(n&&typeof n=="object"&&"length"in n&&n.length===16){const i=new J(n).determinant()<0;e=e!==i}else if(!this.sharedWinding)for(const i of this.windingPath)i.matrix.determinant()<0&&(e=!e);this.mirrored!==e&&(this.mirrored=e,this.device.type!=="webgl"&&this._setPipelineNeedsUpdate("front face"))}}function gE(t){const e=new vM,i=t.extensions?.KHR_xmp_json_ld?.packets||[],r=[["asset",[t.asset]],["scene",t.scenes||[]],["node",t.nodes||[]],["mesh",t.meshes||[]],["material",t.materials||[]],["image",t.images||[]],["animation",t.animations||[]]];for(const[s,o]of r)o.forEach((a,c)=>{const l=a?.extensions?.KHR_xmp_json_ld;if(!l)return;const u=l.packet;if(!Number.isInteger(u)||u<0||u>=i.length)throw new Error(`glTF: invalid XMP packet index ${u}`);const f=i[u];if(!f||typeof f!="object"||Array.isArray(f))throw new Error(`glTF: invalid XMP packet ${u}`);e.set(s,c,f)});return e}const Ta="KHR_physics_rigid_bodies";function ti(t){if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Expected joint object");return t}function bs(t,e){for(const n of Object.keys(t))if(!e.includes(n)&&!["extras","name"].includes(n))throw new Error(`Unsupported joint field: ${n}`)}function It(t){if(t!==void 0){if(typeof t!="number"||!Number.isFinite(t))throw new Error("Expected joint number");return t}}function ys(t){if(t===void 0)return[];if(!Array.isArray(t))throw new Error("Expected joint list");return t}function bE(t,e){const n=t.nodes??[],i=ti(t.extensions?.[Ta]??{}),r=ys(i.physicsJoints),s=[],o=[];for(const a of e.keys()){const c=n[a].extensions?.[Ta],l=c===void 0?void 0:ti(c).joint;if(l!==void 0)try{const u=ti(l);bs(u,["joint","connectedNode","enableCollision"]);const f=It(u.joint),h=It(u.connectedNode);if(f===void 0||!Number.isInteger(f)||!r[f]||h===void 0)throw new Error("Invalid joint reference");if(u.enableCollision!==void 0&&typeof u.enableCollision!="boolean")throw new Error("Invalid connected collision flag");const d=ti(r[f]);bs(d,["limits","drives"]);const p=e.get(a),m=e.get(h);if(!p||!m)throw new Error("Joint attachment must be in the selected scene");const g=[],y=[];for(const v of ys(d.limits)){const b=ti(v);if(bs(b,["linearAxes","angularAxes","min","max","stiffness","damping"]),b.linearAxes===void 0==(b.angularAxes===void 0))throw new Error("A limit needs exactly one axis kind");const x=ys(b.linearAxes??b.angularAxes).map(_=>{if(typeof _!="number")throw new Error("Invalid limit axis");return _});g.push({axes:x,angular:b.angularAxes!==void 0,minimum:It(b.min),maximum:It(b.max),stiffness:It(b.stiffness),damping:It(b.damping)})}for(const v of ys(d.drives)){const b=ti(v);if(bs(b,["type","mode","axis","maxForce","positionTarget","velocityTarget","stiffness","damping"]),!["linear","angular"].includes(String(b.type))||b.mode!=="force"&&b.mode!=="acceleration")throw new Error("Invalid drive type");if(b.positionTarget===void 0!=(b.stiffness===void 0)||b.velocityTarget===void 0!=(b.damping===void 0))throw new Error("Drive targets require matching response coefficients");const x=It(b.axis);if(x===void 0)throw new Error("Missing drive axis");y.push({angular:b.type==="angular",axis:x,mode:b.mode==="acceleration"?"acceleration":"force",maximumForce:It(b.maxForce),positionTarget:It(b.positionTarget),velocityTarget:It(b.velocityTarget),stiffness:It(b.stiffness),damping:It(b.damping)})}s.push({nodeIndex:a,connectedNodeIndex:h,jointIndex:f,joint:{id:n[a].name??`node-${a}`,first:p,second:m,limits:g,drives:y,collideConnected:u.enableCollision===!0}})}catch(u){o.push({code:"unsupported-or-invalid-joint",path:`/nodes/${a}/extensions/${Ta}/joint`,message:u instanceof Error?u.message:String(u)})}}return{declarations:s,issues:o}}const Ar=3;class uu{device;modules;_materialBindingNames;_materialModuleNames;constructor(e,n={}){this.device=e,this.modules=n.modules||[];const i=new ml(Object.fromEntries(this.modules.map(r=>[r.name,r])));this._materialBindingNames=yE(i),this._materialModuleNames=vE(i)}createMaterial(e={}){return new _E(this.device,{...e,factory:this})}getBindingNames(){return Array.from(this._materialBindingNames)}ownsBinding(e){if(this._materialBindingNames.has(e))return!0;const n=J0(e);return n?this._materialModuleNames.has(n):!1}ownsModule(e){return this._materialModuleNames.has(e)}getBindingsByGroup(e){return Object.keys(e).length>0?{[Ar]:e}:{}}}function J0(t){return t.endsWith("Uniforms")?t.slice(0,-8):null}function yE(t){const e=new Set;for(const n of Object.values(t.modules))for(const i of n.bindingLayout||[])i.group===Ar&&e.add(i.name);return e}function vE(t){const e=new Set;for(const n of Object.values(t.modules))n.name&&n.bindingLayout?.some(i=>i.group===Ar&&i.name===n.name)&&e.add(n.name);return e}class _E extends ft{id;metadata={};device;factory;shaderInputs;bindings={};_uniformStore;_bindGroupCacheToken={};_dynamicResourceGenerations={};constructor(e,n={}){super(),this.id=n.id||lo("material"),this.device=e,this.factory=n.factory||new uu(e,{modules:n.modules||n.shaderInputs?.getModules()||[]});const i=Object.fromEntries((n.shaderInputs?.getModules()||this.factory.modules).map(r=>[r.name,r]));this.shaderInputs=n.shaderInputs||new ml(i),this._uniformStore=new za(this.device,this.shaderInputs.modules,{owner:this});for(const[r,s]of Object.entries(this.shaderInputs.modules))if(this.ownsModule(r)&&dl(s)){const o=this._uniformStore.getManagedUniformBuffer(r);this.bindings[`${r}Uniforms`]=o}this.updateShaderInputs(),n.bindings&&this._replaceOwnedBindings(n.bindings)}clone(e={}){const n=this.factory.createMaterial({id:e.id,shaderInputs:e.shaderInputs,bindings:{...this.getResourceBindings(),...e.bindings}});return e.shaderInputs||n.setProps(this.shaderInputs.getUniformValues()),e.moduleProps&&n.setProps(e.moduleProps),n.metadata={...this.metadata},n.updateShaderInputs(),n}ownsBinding(e){return this.factory.ownsBinding(e)}ownsModule(e){return this.factory.ownsModule(e)}setProps(e){this.shaderInputs.setProps(e)}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e),this._setOwnedBindings(this.shaderInputs.getBindingValues())&&(this._bindGroupCacheToken={})}getResourceBindings(){const e={};for(const[n,i]of Object.entries(this.bindings))J0(n)||(e[n]=i);return e}getBindings(e={bindings:[]}){this._syncDynamicResourceGenerations();const n={},i=n;for(const[r,s]of Object.entries(this.bindings))if(Gn(s)){const o=kp(e,r,{fallbackGroup:Ar}),a=o?s.resolveTextureBinding(o):null;a&&(i[r]=a)}else s instanceof vt?i[r]=s.buffer:_i(s)?i[r]=Rp(s):i[r]=s;return this._syncDynamicResourceGenerations(),n}getBindingsByGroup(e={bindings:[]}){return this.factory.getBindingsByGroup(this.getBindings(e))}getBindGroupCacheKey(e){return this._syncDynamicResourceGenerations(),e===Ar?this._bindGroupCacheToken:null}getBindingsUpdateTimestamp(){let e=0;for(const n of Object.values(this.bindings))n instanceof Lr?e=Math.max(e,n.texture.updateTimestamp):n instanceof j||n instanceof fe||n instanceof co||n instanceof vt?e=Math.max(e,n.updateTimestamp):Gn(n)?e=n.isReady?Math.max(e,n.updateTimestamp):1/0:_i(n)&&(e=Math.max(e,(n.buffer instanceof vt,n.buffer.updateTimestamp)));return e}_replaceOwnedBindings(e){this._setOwnedBindings(e)&&(this._bindGroupCacheToken={})}_setOwnedBindings(e){let n=!1;for(const[i,r]of Object.entries(e))r!==void 0&&this.ownsBinding(i)&&this.bindings[i]!==r&&(this.bindings[i]=r,n=!0);return n}_syncDynamicResourceGenerations(){const e={};let n=!1;for(const[i,r]of Object.entries(this.bindings)){const s=xE(r);s!==null&&(e[i]=s,this._dynamicResourceGenerations[i]!==s&&(n=!0))}Object.keys(e).length!==Object.keys(this._dynamicResourceGenerations).length&&(n=!0),this._dynamicResourceGenerations=e,n&&(this._bindGroupCacheToken={})}}function xE(t){return Gn(t)?t.generation:Dw(t)?.generation??null}function SE(t){return{scenes:t.scenes,bindings:wE(t)}}function wE(t){const{gltf:e,gltfNodeIndexToNodeMap:n}=t,i=[],r=e.skins||[],s=new Set;for(const o of t.scenes)o.preorderTraversal(a=>{a instanceof Ce&&s.add(a)});for(const[o,a]of e.nodes.entries()){const c=a.skin;if(c===void 0||!a.mesh)continue;const l=Q0(e,c),u=r[l],f=n.get(o);if(!u||!f||!s.has(f))continue;const h=u.joints.flatMap(_=>{const w=n.get(_);return w?[w]:[]});if(h.length!==u.joints.length)continue;const d=a.mesh,p=f.userData.gltfMesh,m=p instanceof Ce?p:f.children.find(_=>_ instanceof Ce&&_.id===(d.name||d.id));if(!(m instanceof Ce))continue;const g=[];m.preorderTraversal(_=>{_ instanceof an&&g.push(_)});const y=u.inverseBindMatrices?.value,v=new Float32Array(h.length*16),b=g.some(_=>_.userData.gltfLargeSkinPalette===!0)&&(t.device.type==="webgpu"||h.length>sn);let x;b&&(x=xM(t.device,f.id,v)),i.push({node:f,joints:h,...y instanceof Float32Array?{inverseBindMatrices:y}:{},jointMatrices:v,...x?{skinJointMatrices:x}:{},models:g})}return i}function Q0(t,e){return typeof e=="number"?e:(t.skins||[]).findIndex(n=>{if(n===e||e.id&&n.id===e.id)return!0;if(n.joints.length!==e.joints?.length||!n.joints.every((i,r)=>i===e.joints?.[r]))return!1;if(typeof e.inverseBindMatrices=="number"){const i=t.accessors[e.inverseBindMatrices];return!n.inverseBindMatrices||n.inverseBindMatrices===i}return!0})}const ME=`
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
  normal = normalize(normalTransform_direction(mat3x3f(
    instanceMatrix[0].xyz,
    instanceMatrix[1].xyz,
    instanceMatrix[2].xyz
  ), normal));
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
  pbr_setFrontFacing(frontFacing);
  var tangentFrame = mat3x3f();
#ifdef HAS_TANGENTS
  let tangent = normalize(inputs.pbrTangent.xyz);
  let bitangent = normalize(cross(inputs.pbrNormal, tangent)) * inputs.pbrTangent.w;
  tangentFrame = mat3x3f(tangent, bitangent, inputs.pbrNormal);
#endif
  pbr_setSurfaceInputs(inputs.pbrPosition, inputs.pbrNormal, tangentFrame, inputs.pbrUV0, inputs.pbrUV1);
  return pbr_filterColorWithCamera(vec4f(1.0), pbrProjection.camera);
}
`,TE=`#version 300 es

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
`,AE=`#version 300 es
  out vec4 fragmentColor;

  void main(void) {
    vec3 pos = pbr_vPosition;
    fragmentColor = pbr_filterColor(vec4(1.0));
  }
`;function fu(t,e){const n=e.materialFactory||new uu(t,{modules:[hl]}),i={...e.parsedPPBRMaterial.uniforms};delete i.camera,delete i.environmentIntensity,delete i.environmentRotation,delete i.environmentMipCount;const r=Object.fromEntries(Object.entries({...i,...e.parsedPPBRMaterial.bindings}).filter(([o,a])=>n.ownsBinding(o)&&LE(a))),s=n.createMaterial({id:e.id,bindings:r});return e.resourceOwner&&s.transferOwnershipTo(e.resourceOwner),s.setProps({pbrMaterial:i}),s}class CE extends ft{}function IE(t,e){const n=new CE;try{return EE(t,e,n)}catch(i){throw n.destroy(),i}}function EE(t,e,n){const{id:i,geometry:r,parsedPPBRMaterial:s,vertexCount:o,modelOptions:a={},instanceMatrices:c,usesLargeSkinPalette:l=!1,morphTargets:u=[]}=e;if(e.publishedTransforms&&t.type!=="webgpu")throw new Error("Published transforms require WebGPU");const f=a.userData?.gltfAnimatedCrowd;if(f&&c)throw new Error("Nested glTF crowd instancing is unsupported");O.info(4,"createGLTFModel defines: ",s.defines)();const h={depthWriteEnabled:!0,depthCompare:"less",depthFormat:"depth24plus",cullMode:"back"},d={},p=[],m=[],g=[],y=e.scenegraphGPUAnimation,v=y?.layout||f?.gpuAnimation,b=!!v,x=!!(c||f||y);if(x)for(let $=0;$<4;$++){const H=new Float32Array((f?.capacity||c?.length||1)*4);c?.forEach((oe,ce)=>{for(let de=0;de<4;de++)H[ce*4+de]=oe[$*4+de]}),y&&(H[$]=1);const Z=`instanceModelMatrixCol${$}`,F=t.createBuffer({id:`${i||"gltf"}-${Z}`,data:H,usage:j.VERTEX|j.COPY_DST});d[Z]=F,p.push({name:Z,format:"float32x4",stepMode:"instance"}),n.adopt(F),m.push(F),g.push(H)}const _=!!s.defines.HAS_SKIN,w=!!(l&&_&&!f&&!b),I=!!(f&&_&&!b);let L,R;f&&I&&(R=new Float32Array(f.capacity*f.jointsPerInstance*16),L=t.type==="webgpu"?t.createBuffer({id:`${i||"gltf"}-crowd-joint-matrices`,byteLength:R.byteLength,usage:j.STORAGE|j.COPY_DST}):t.createTexture({id:`${i||"gltf"}-crowd-joint-matrices`,format:"rgba32float",width:f.jointsPerInstance*4,height:f.capacity,usage:fe.SAMPLE|fe.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}}),n.adopt(L));const P=u.length,D=Math.floor((r.attributes.POSITION?.value.length||0)/3);let B,U,k;if(P>0&&D>0){const $=new Float32Array(P*3*D*4);for(const[H,Z]of u.entries())for(const[F,oe]of["POSITION","NORMAL","TANGENT"].entries()){const ce=Z[oe];if(!ce)continue;const de=oe==="TANGENT"&&ce.length===D*4?4:3;for(let Se=0;Se<D;Se++){const Me=((H*3+F)*D+Se)*4,Ie=Se*de;$[Me]=ce[Ie]||0,$[Me+1]=ce[Ie+1]||0,$[Me+2]=ce[Ie+2]||0}}if(B=Ka(t,`${i||"gltf"}-crowd-morph-targets`,$,D,P*3),n.adopt(B),!b){const H=Math.ceil(P/4),Z=f?.capacity||1;U=new Float32Array(Z*H*4),k=Ka(t,`${i||"gltf"}-crowd-morph-weights`,U,H,Z),n.adopt(k)}}const T=_&&(y?.jointCount||f?.jointsPerInstance)||0,C=Kc(T,P),E=v?new N1(t,v,T,P,f?.capacity||1,i):void 0,N=E?.animationFrames;E&&(Object.assign(d,E.attributes),p.push(...E.bufferLayout),n.adopt(E));let M=ME;for(const[$,H]of[["CROWD_JOINTS_PER_INSTANCE",f?.jointsPerInstance||0],["CROWD_MORPH_VERTEX_COUNT",D],["CROWD_MORPH_TARGET_COUNT",P],["CROWD_ANIMATION_JOINT_COUNT",T],["CROWD_ANIMATION_FRAME_STRIDE",C]])M=M.replaceAll(`u32(${$})`,`u32(${H})`);const A={id:i,source:M,vs:TE,fs:AE,geometry:e.gpuGeometry??r,...e.gpuGeometry?{sourceGeometry:r}:{},topology:r.topology,vertexCount:o,modules:[hl,qS,...E||B?[JS]:[],...e.publishedTransforms?[LM]:[]],...a,...x?{attributes:{...a.attributes,...d},bufferLayout:[...a.bufferLayout||[],...p],instanceCount:y?1:c?.length||0,isInstanced:!0}:{},defines:{...s.defines,...e.publishedTransforms?{HAS_PUBLISHED_TRANSFORMS:!0}:{},...a.defines,...x?{HAS_GLTF_INSTANCING:!0}:{},...I?{HAS_INSTANCED_SKIN:!0,CROWD_JOINTS_PER_INSTANCE:f.jointsPerInstance}:{},...w?{HAS_LARGE_SKIN:!0}:{},...E?.defines,...B?{HAS_INSTANCED_MORPH:!0,CROWD_MORPH_TARGET_COUNT:P}:{},...E||B?{CROWD_ANIMATION_JOINT_COUNT:T}:{}},parameters:{...h,...s.parameters,...a.parameters}};x&&t.type==="webgpu"&&A.source===M&&!A.modules?.some($=>$.name===Ef.name)&&(A.modules=[...A.modules??[],Ef]);const V=e.material||fu(t,{id:i?`${i}-material`:void 0,parsedPPBRMaterial:s,resourceOwner:e.resourceOwner});A.material=V;const z=n.adopt(new lu(t,A)),me={...s.uniforms,...a.uniforms,...s.bindings,...a.bindings},Y=RE(z.shaderInputs.getModules(),V,me);z.shaderInputs.setProps(Y),e.publishedTransforms&&z.shaderInputs.setProps({publishedTransforms:{publishedBodyMatrices:e.publishedTransforms,bodyIndex:-1}}),L&&z.shaderInputs.setProps({skin:{jointMatrices:[],skinJointMatrices:L}}),(N||B||k)&&z.shaderInputs.setProps({gpuAnimation:{...E?.bindings,...B?{gpuMorphTargets:B}:{},...k?{gpuMorphWeights:k}:{}}});const se=new an({owner:e.nodeOwner,gpuAnimation:E,model:z,bounds:e.bounds,instanceMatrices:c});return se.userData.gltfLargeSkinPalette=w,U&&k&&!f&&(se.userData.morphWeightTransport={values:U,data:k,packedTargetCount:Math.ceil(P/4)}),f&&(se.userData.gltfAnimatedCrowd={transformBuffers:m,transformColumns:g,skinJointMatrices:L,jointMatrices:R,jointsPerInstance:f.jointsPerInstance,morphTargetCount:P,morphTargetData:B,morphWeights:U,morphWeightData:k,animationFrames:N,animationFrameValues:E?.animationFrameValues,animationFrameStride:C,animationJointCount:T,animationParameters:E?.animationParameters,animationParameterBuffer:E?.animationParameterBuffer,animationBlend:E?.animationBlend,animationBlendBuffer:E?.animationBlendBuffer}),se.takeOwnershipOf(z),se.takeOwnershipOf(n),se}function LE(t){return t instanceof j||t instanceof pl||t instanceof bi||t instanceof fe||t instanceof Lr}function RE(t,e,n){const i=new Map;for(const s of t){for(const o of Object.keys(s.uniformTypes||{}))i.set(o,s.name);for(const o of s.bindingLayout||[])i.set(o.name,s.name)}const r={};for(const[s,o]of Object.entries(n)){if(o===void 0)continue;const a=i.get(s);!a||e.ownsModule(a)||(r[a]||={},r[a][s]=o)}return r}function NE(t,e){const n=e.extensions?.EXT_mesh_gpu_instancing?.attributes;if(!n||typeof n!="object")return null;const i={};let r;for(const[o,a]of Object.entries(n)){const c=typeof a=="number"?t.accessors[a]:a;if(!c||!ArrayBuffer.isView(c.value))throw new Error(`Invalid glTF instance accessor for ${o}`);if(r!==void 0&&c.count!==r)throw new Error("glTF instance attributes must have matching accessor counts");r=c.count,i[o]={value:c.value,size:c.components||PE(c.type),count:c.count,normalized:!!c.normalized}}const s=[];for(let o=0;o<(r||0);o++){const a=Aa(i.TRANSLATION,o,[0,0,0]),c=Aa(i.ROTATION,o,[0,0,0,1]),l=Aa(i.SCALE,o,[1,1,1]),u=Math.hypot(...c);if(u>0)for(let f=0;f<c.length;f++)c[f]/=u;s.push(new J().translate(a).multiplyRight(new J().fromQuaternion(c)).scale(l))}return{matrices:s,attributes:i}}function Aa(t,e,n){if(!t)return[...n];const i=t.value;return n.map((r,s)=>{const o=i[e*t.size+s];return o===void 0?r:t.normalized?t.value instanceof Int8Array?Math.max(o/127,-1):t.value instanceof Int16Array?Math.max(o/32767,-1):t.value instanceof Uint8Array?o/255:t.value instanceof Uint16Array?o/65535:o:o})}function PE(t){switch(t){case"VEC2":return 2;case"VEC3":return 3;case"VEC4":return 4;default:return 1}}function Zh(t,e){const{matrices:n,attributes:i}=t,r=n.length>0&&n[0].determinant()<0;if(n.every(c=>c.determinant()<0===r))return[t];const s=[],o=[[],[]];let a=-1;for(const[c,l]of n.entries()){const u=+(l.determinant()<0);e?(u!==a&&s.push([]),s[s.length-1].push(c)):(o[u].length||s.push(o[u]),o[u].push(c)),a=u}return s.map(c=>({matrices:c.map(l=>n[l]),sourceIndices:c,attributes:Object.fromEntries(Object.entries(i).map(([l,u])=>{const f=u.value,h=f.slice(0,c.length*u.size);for(const[d,p]of c.entries())h.set(f.subarray(p*u.size,(p+1)*u.size),d*u.size);return[l,{...u,count:c.length,value:h}]}))}))}const hu=[Ue("baseColor","pbr_baseColorSampler","baseColorTexture",["pbrMetallicRoughness","baseColorTexture"]),Ue("metallicRoughness","pbr_metallicRoughnessSampler","metallicRoughnessTexture",["pbrMetallicRoughness","metallicRoughnessTexture"]),Ue("normal","pbr_normalSampler","normalTexture",["normalTexture"]),Ue("occlusion","pbr_occlusionSampler","occlusionTexture",["occlusionTexture"]),Ue("emissive","pbr_emissiveSampler","emissiveTexture",["emissiveTexture"]),Ue("specularColor","pbr_specularColorSampler","KHR_materials_specular.specularColorTexture",["extensions","KHR_materials_specular","specularColorTexture"]),Ue("specularIntensity","pbr_specularIntensitySampler","KHR_materials_specular.specularTexture",["extensions","KHR_materials_specular","specularTexture"]),Ue("transmission","pbr_transmissionSampler","KHR_materials_transmission.transmissionTexture",["extensions","KHR_materials_transmission","transmissionTexture"]),Ue("thickness","pbr_thicknessSampler","KHR_materials_volume.thicknessTexture",["extensions","KHR_materials_volume","thicknessTexture"]),Ue("clearcoat","pbr_clearcoatSampler","KHR_materials_clearcoat.clearcoatTexture",["extensions","KHR_materials_clearcoat","clearcoatTexture"]),Ue("clearcoatRoughness","pbr_clearcoatRoughnessSampler","KHR_materials_clearcoat.clearcoatRoughnessTexture",["extensions","KHR_materials_clearcoat","clearcoatRoughnessTexture"]),Ue("clearcoatNormal","pbr_clearcoatNormalSampler","KHR_materials_clearcoat.clearcoatNormalTexture",["extensions","KHR_materials_clearcoat","clearcoatNormalTexture"]),Ue("sheenColor","pbr_sheenColorSampler","KHR_materials_sheen.sheenColorTexture",["extensions","KHR_materials_sheen","sheenColorTexture"]),Ue("sheenRoughness","pbr_sheenRoughnessSampler","KHR_materials_sheen.sheenRoughnessTexture",["extensions","KHR_materials_sheen","sheenRoughnessTexture"]),Ue("iridescence","pbr_iridescenceSampler","KHR_materials_iridescence.iridescenceTexture",["extensions","KHR_materials_iridescence","iridescenceTexture"]),Ue("iridescenceThickness","pbr_iridescenceThicknessSampler","KHR_materials_iridescence.iridescenceThicknessTexture",["extensions","KHR_materials_iridescence","iridescenceThicknessTexture"]),Ue("anisotropy","pbr_anisotropySampler","KHR_materials_anisotropy.anisotropyTexture",["extensions","KHR_materials_anisotropy","anisotropyTexture"]),Ue("bump","pbr_bumpSampler","EXT_materials_bump.bumpTexture",["extensions","EXT_materials_bump","bumpTexture"]),Ue("diffuseTransmission","pbr_diffuseTransmissionSampler","KHR_materials_diffuse_transmission.diffuseTransmissionTexture",["extensions","KHR_materials_diffuse_transmission","diffuseTransmissionTexture"]),Ue("diffuseTransmissionColor","pbr_diffuseTransmissionColorSampler","KHR_materials_diffuse_transmission.diffuseTransmissionColorTexture",["extensions","KHR_materials_diffuse_transmission","diffuseTransmissionColorTexture"]),Ue("multiscatterColor","pbr_multiscatterColorSampler","KHR_materials_volume_scatter.multiscatterColorTexture",["extensions","KHR_materials_volume_scatter","multiscatterColorTexture"])],BE=new Map(hu.map(t=>[t.slot,t]));function Ue(t,e,n,i){return{slot:t,binding:e,displayName:n,pathSegments:i,colorSpace:t==="baseColor"||t==="emissive"||t==="specularColor"||t==="sheenColor"||t==="diffuseTransmissionColor"||t==="multiscatterColor"?"srgb":"linear",uvSetUniform:`${t}UVSet`,uvTransformUniform:`${t}UVTransform`}}function OE(){return hu}function du(t){const e=BE.get(t);if(!e)throw new Error(`Unknown PBR texture transform slot ${t}`);return e}function Mo(t){const e=t?.extensions?.KHR_texture_transform;return{offset:e?.offset?[e.offset[0],e.offset[1]]:[0,0],rotation:e?.rotation??0,scale:e?.scale?[e.scale[0],e.scale[1]]:[1,1]}}function Pi(t){return t?.extensions?.KHR_texture_transform?.texCoord??t?.texCoord??0}function DE(t){if(t[0]==="extensions"&&t[1]==="KHR_materials_scatter"){const e=t[2]==="scatterStrengthTexture"?"diffuseTransmission":t[2]==="multiscatterColorTexture"?"multiscatterColor":null;if(e&&t.length===3)return{...du(e),pathSegments:t}}return hu.find(e=>e.pathSegments.length===t.length&&e.pathSegments.every((n,i)=>t[i]===n))||null}function FE(t,e){G(t.lightmaps.length>0);const n=new Set;for(const i of t.lightmaps)G(Number.isInteger(i.primitive)&&i.primitive>=0&&i.primitive<e),G(!n.has(i.primitive)),n.add(i.primitive)}function Jh(t,e={}){const n=t.intensity??1,i=e.intensity??1;G(Number.isFinite(n)&&n>=0),G(Number.isFinite(i)&&i>=0);const r=new Vn(gr({offset:e.offset??[0,0],rotation:e.rotation??0,scale:e.scale??[1,1]})),s=gr(Mo(t.lightmapTexture));return{textureIndex:t.lightmapTexture.index,texCoord:Pi(t.lightmapTexture),transform:r.multiplyRight(s),intensity:n*i}}function UE(t){const e=["_LIGHTMAP_OFFSET","_LIGHTMAP_SCALE","_LIGHTMAP_ROTATION","_LIGHTMAP_INTENSITY"];if(!e.some(i=>t.attributes[i]))return null;const n=[2,2,1,1];for(const[i,r]of e.entries()){const s=t.attributes[r];s&&(G(s.value instanceof Float32Array&&!s.normalized),G(s.size===n[i]),G(s.count===t.matrices.length),G(s.value.length===s.count*s.size),G(s.value.every(o=>Number.isFinite(o)&&(r!=="_LIGHTMAP_INTENSITY"||o>=0))))}return t.matrices.map((i,r)=>{const s=t.attributes._LIGHTMAP_OFFSET?.value,o=t.attributes._LIGHTMAP_SCALE?.value,a=t.attributes._LIGHTMAP_ROTATION?.value,c=t.attributes._LIGHTMAP_INTENSITY?.value;return{offset:s?[s[r*2],s[r*2+1]]:[0,0],scale:o?[o[r*2],o[r*2+1]]:[1,1],rotation:a?.[r]??0,intensity:c?.[r]??1}})}var ye;(function(t){t[t.POINTS=0]="POINTS",t[t.LINES=1]="LINES",t[t.LINE_LOOP=2]="LINE_LOOP",t[t.LINE_STRIP=3]="LINE_STRIP",t[t.TRIANGLES=4]="TRIANGLES",t[t.TRIANGLE_STRIP=5]="TRIANGLE_STRIP",t[t.TRIANGLE_FAN=6]="TRIANGLE_FAN",t[t.ONE=1]="ONE",t[t.SRC_ALPHA=770]="SRC_ALPHA",t[t.ONE_MINUS_SRC_ALPHA=771]="ONE_MINUS_SRC_ALPHA",t[t.FUNC_ADD=32774]="FUNC_ADD",t[t.LINEAR=9729]="LINEAR",t[t.NEAREST=9728]="NEAREST",t[t.NEAREST_MIPMAP_NEAREST=9984]="NEAREST_MIPMAP_NEAREST",t[t.LINEAR_MIPMAP_NEAREST=9985]="LINEAR_MIPMAP_NEAREST",t[t.NEAREST_MIPMAP_LINEAR=9986]="NEAREST_MIPMAP_LINEAR",t[t.LINEAR_MIPMAP_LINEAR=9987]="LINEAR_MIPMAP_LINEAR",t[t.TEXTURE_MAG_FILTER=10240]="TEXTURE_MAG_FILTER",t[t.TEXTURE_MIN_FILTER=10241]="TEXTURE_MIN_FILTER",t[t.TEXTURE_WRAP_S=10242]="TEXTURE_WRAP_S",t[t.TEXTURE_WRAP_T=10243]="TEXTURE_WRAP_T",t[t.REPEAT=10497]="REPEAT",t[t.CLAMP_TO_EDGE=33071]="CLAMP_TO_EDGE",t[t.MIRRORED_REPEAT=33648]="MIRRORED_REPEAT",t[t.UNPACK_FLIP_Y_WEBGL=37440]="UNPACK_FLIP_Y_WEBGL"})(ye||(ye={}));function VE(t){switch(t){case ye.POINTS:return"point-list";case ye.LINES:return"line-list";case ye.LINE_STRIP:return"line-strip";case ye.TRIANGLES:return"triangle-list";case ye.TRIANGLE_STRIP:return"triangle-strip";default:throw new Error(String(t))}}function kE(t,e,n){if(t!==ye.LINE_LOOP&&t!==ye.TRIANGLE_FAN)return{topology:VE(t)};const i=e?.length??n,r=t===ye.LINE_LOOP?i>=2?i*2:0:i>=3?(i-2)*3:0,s=e instanceof Uint32Array||!e&&n>65536?Uint32Array:Uint16Array,o=new s(r),a=c=>e?.[c]??c;if(t===ye.LINE_LOOP){for(let c=0;c<i;c++)o[c*2]=a(c),o[c*2+1]=a((c+1)%i);return{topology:"line-list",indices:o}}for(let c=0;c<i-2;c++)o[c*3]=a(0),o[c*3+1]=a(c+1),o[c*3+2]=a(c+2);return{topology:"triangle-list",indices:o}}function $E(t){const{diffuseTexture:e,specularTexture:n,brdfLUTTexture:i}=t;return G(!e.destroyed&&!n.destroyed&&!i.destroyed&&e.device===n.device&&e.device===i.device&&e.dimension==="cube"&&n.dimension==="cube"&&i.dimension==="2d"),{pbr_diffuseEnvSampler:e,pbr_specularEnvSampler:n,pbr_brdfLUT:i}}function GE(t){return{environmentIntensity:t.intensity??1,environmentRotation:t.rotation??0,environmentMipCount:t.specularTexture.mipLevels}}function zE(t={}){const e=t.wrapS??t.parameters?.[ye.TEXTURE_WRAP_S],n=t.wrapT??t.parameters?.[ye.TEXTURE_WRAP_T],i=t.magFilter??t.parameters?.[ye.TEXTURE_MAG_FILTER],r=t.minFilter??t.parameters?.[ye.TEXTURE_MIN_FILTER],s=Qh(e),o=Qh(n),a=HE(i);return{...s?{addressModeU:s}:{},...o?{addressModeV:o}:{},...a?{magFilter:a}:{},...jE(r)}}function Qh(t){switch(t){case ye.CLAMP_TO_EDGE:return"clamp-to-edge";case ye.REPEAT:return"repeat";case ye.MIRRORED_REPEAT:return"mirror-repeat";default:return}}function HE(t){switch(t){case ye.NEAREST:return"nearest";case ye.LINEAR:return"linear";default:return}}function jE(t){switch(t){case ye.NEAREST:return{minFilter:"nearest"};case ye.LINEAR:return{minFilter:"linear"};case ye.NEAREST_MIPMAP_NEAREST:return{minFilter:"nearest",mipmapFilter:"nearest"};case ye.LINEAR_MIPMAP_NEAREST:return{minFilter:"linear",mipmapFilter:"nearest"};case ye.NEAREST_MIPMAP_LINEAR:return{minFilter:"nearest",mipmapFilter:"linear"};case ye.LINEAR_MIPMAP_LINEAR:return{minFilter:"linear",mipmapFilter:"linear"};default:return{}}}const WE={NORMAL:["NORMAL","normals"],TANGENT:["TANGENT"],TEXCOORD_0:["TEXCOORD_0","texCoords"],TEXCOORD_1:["TEXCOORD_1","texCoords1"],JOINTS_0:["JOINTS_0"],WEIGHTS_0:["WEIGHTS_0"],JOINTS_1:["JOINTS_1"],WEIGHTS_1:["WEIGHTS_1"],COLOR_0:["COLOR_0","colors"]};function KE(t){return"specularTexture"in t}function qE(t,e,n,i){const r={defines:{MANUAL_SRGB:!0},bindings:{},uniforms:{camera:[0,0,0],metallicRoughnessValues:[1,1]},parameters:{},glParameters:{},textureCache:i.textureCache,textureOwner:i.textureOwner,generatedTextures:[]};r.defines.USE_TEX_LOD=!0;const{imageBasedLightingEnvironment:s}=i;if(s&&(KE(s)?(Object.assign(r.bindings,$E(s)),Object.assign(r.uniforms,GE(s)),r.defines.USE_SCENE_ENVIRONMENT=!0):(r.bindings.pbr_diffuseEnvSampler=s.diffuseEnvSampler.texture,r.bindings.pbr_specularEnvSampler=s.specularEnvSampler.texture,r.bindings.pbr_brdfLUT=s.brdfLutTexture.texture),r.uniforms.IBLenabled=!0,r.uniforms.scaleIBLAmbient=[1,1]),i?.pbrDebug&&(r.defines.PBR_DEBUG=!0,r.uniforms.scaleDiffBaseMR=[0,0,0,0],r.uniforms.scaleFGDSpec=[0,0,0,0]),yt(n,"NORMAL")&&(r.defines.HAS_NORMALS=!0),yt(n,"TANGENT")&&i?.useTangents&&(r.defines.HAS_TANGENTS=!0),yt(n,"TEXCOORD_0")&&(r.defines.HAS_UV=!0),yt(n,"TEXCOORD_1")&&(r.defines.HAS_UV_1=!0),yt(n,"JOINTS_0")&&yt(n,"WEIGHTS_0")&&(r.defines.HAS_SKIN=!0),r.defines.HAS_SKIN&&yt(n,"JOINTS_1")&&yt(n,"WEIGHTS_1")&&(r.defines.HAS_SKIN_1=!0),yt(n,"COLOR_0")&&(r.defines.HAS_COLORS=!0),i?.imageBasedLightingEnvironment&&(r.defines.USE_IBL=!0),i?.lights&&(r.defines.USE_LIGHTS=!0),e){if(i.validateAttributes!==!1){XE(e,n);const o=e.extensions?.KHR_lightmap;if(o&&i.validateLightmapAttributes!==!1){const a=Pi(o.lightmapTexture);G((a===0||a===1)&&yt(n,a===0?"TEXCOORD_0":"TEXCOORD_1"))}}i.transmissionFramebuffer&&e.extensions?.KHR_materials_transmission&&(r.defines.USE_TRANSMISSION_FRAMEBUFFER=!0),ZE(t,e,r,n,i.gltf,i.materialResourcesOnly)}return r}function XE(t,e){const n=ed(t,0);n.length>0&&!yt(e,"TEXCOORD_0")&&O.warn(`glTF material uses ${n.join(", ")} but primitive is missing TEXCOORD_0; textured shading will sample the default UV coordinates`)();const i=ed(t,1);if(i.length>0&&!yt(e,"TEXCOORD_1")&&O.warn(`glTF material uses ${i.join(", ")} with TEXCOORD_1 but primitive is missing TEXCOORD_1; those textures will be skipped`)(),!!(t.unlit||t.extensions?.KHR_materials_unlit)||yt(e,"NORMAL"))return;const s=t.normalTexture?"lit PBR shading with normalTexture":"lit PBR shading";O.warn(`glTF primitive is missing NORMAL while using ${s}; shading will fall back to geometric normals`)()}function ed(t,e){const n=[];for(const i of OE()){const r=YE(t,i.pathSegments);r&&Pi(r)===e&&n.push(i.displayName)}return n}function yt(t,e){return WE[e].some(n=>!!t[n])}function YE(t,e){let n=t;for(const i of e)if(n=n?.[i],!n)return null;return n}function ZE(t,e,n,i,r,s=!1){if(n.parameters.cullMode=e.doubleSided?"none":"back",n.defines.DOUBLE_SIDED=!!e.doubleSided,n.uniforms.unlit=!!(e.unlit||e.extensions?.KHR_materials_unlit),e.pbrMetallicRoughness&&e3(t,e.pbrMetallicRoughness,n,i,r),e.normalTexture){Fe(t,e.normalTexture,"pbr_normalSampler",n,{featureOptions:{define:"HAS_NORMALMAP",enabledUniformName:"normalMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"normal"});const{scale:o=1}=e.normalTexture;n.uniforms.normalScale=o}if(e.occlusionTexture){Fe(t,e.occlusionTexture,"pbr_occlusionSampler",n,{featureOptions:{define:"HAS_OCCLUSIONMAP",enabledUniformName:"occlusionMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"occlusion"});const{strength:o=1}=e.occlusionTexture;n.uniforms.occlusionStrength=o}switch(n.uniforms.emissiveFactor=e.emissiveFactor||[0,0,0],e.emissiveTexture&&Fe(t,e.emissiveTexture,"pbr_emissiveSampler",n,{featureOptions:{define:"HAS_EMISSIVEMAP",enabledUniformName:"emissiveMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"emissive"}),t3(t,e.extensions,n,r,i,s),e.alphaMode||"OPAQUE"){case"OPAQUE":break;case"MASK":{const{alphaCutoff:o=.5}=e;n.defines.ALPHA_CUTOFF=!0,n.uniforms.alphaCutoffEnabled=!0,n.uniforms.alphaCutoff=o;break}case"BLEND":O.warn("glTF BLEND alphaMode might not work well because it requires mesh sorting")(),JE(n);break}}function JE(t){t.parameters.blend=!0,t.parameters.depthWriteEnabled=!1,t.parameters.blendColorOperation="add",t.parameters.blendColorSrcFactor="src-alpha",t.parameters.blendColorDstFactor="one-minus-src-alpha",t.parameters.blendAlphaOperation="add",t.parameters.blendAlphaSrcFactor="one",t.parameters.blendAlphaDstFactor="one-minus-src-alpha",t.glParameters.blend=!0,t.glParameters.depthMask=!1,t.glParameters.blendEquation=ye.FUNC_ADD,t.glParameters.blendFunc=[ye.SRC_ALPHA,ye.ONE_MINUS_SRC_ALPHA,ye.ONE,ye.ONE_MINUS_SRC_ALPHA]}function QE(t){t.parameters.blend=!0,t.parameters.depthWriteEnabled=!1,t.parameters.blendColorOperation="add",t.parameters.blendColorSrcFactor="one",t.parameters.blendColorDstFactor="one-minus-src-alpha",t.parameters.blendAlphaOperation="add",t.parameters.blendAlphaSrcFactor="one",t.parameters.blendAlphaDstFactor="one-minus-src-alpha",t.glParameters.blend=!0,t.glParameters.depthMask=!1,t.glParameters.blendEquation=ye.FUNC_ADD,t.glParameters.blendFunc=[ye.ONE,ye.ONE_MINUS_SRC_ALPHA,ye.ONE,ye.ONE_MINUS_SRC_ALPHA]}function e3(t,e,n,i,r){e.baseColorTexture&&Fe(t,e.baseColorTexture,"pbr_baseColorSampler",n,{featureOptions:{define:"HAS_BASECOLORMAP",enabledUniformName:"baseColorMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"baseColor"}),n.uniforms.baseColorFactor=e.baseColorFactor||[1,1,1,1],e.metallicRoughnessTexture&&Fe(t,e.metallicRoughnessTexture,"pbr_metallicRoughnessSampler",n,{featureOptions:{define:"HAS_METALROUGHNESSMAP",enabledUniformName:"metallicRoughnessMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"metallicRoughness"});const{metallicFactor:s=1,roughnessFactor:o=1}=e;n.uniforms.metallicRoughnessValues=[s,o]}function t3(t,e,n,i,r={},s=!1){if(!e)return;const o=e.KHR_lightmap;if(o){const c=o.intensity??1;G(Number.isFinite(c)&&c>=0),n.uniforms.lightmapIntensity=c,n.uniforms.lightmapUVSet=Pi(o.lightmapTexture),n.uniforms.lightmapUVTransform=new Vn(gr(Mo(o.lightmapTexture))),!s&&Object.keys(r).length>0&&Fe(t,o.lightmapTexture,"pbr_lightmapSampler",n,{gltf:i,attributes:r,featureOptions:{define:"HAS_LIGHTMAP",enabledUniformName:"lightmapMapEnabled"}})}n3(e)&&(n.defines.USE_MATERIAL_EXTENSIONS=!0),i3(t,e.KHR_materials_specular,n,i,r),r3(e.KHR_materials_ior,n),o3(t,e.EXT_materials_bump,n,i,r),s3(t,e.KHR_materials_transmission,n,i,r),td(t,e.KHR_materials_diffuse_transmission,n,i,r),a3(t,e.KHR_materials_volume,n,i,r),nd(t,e.KHR_materials_volume_scatter,e.KHR_materials_volume,n,i,r);const a=e.KHR_materials_scatter;if(a&&e.KHR_materials_transmission){a.scatterStrengthTexture&&td(t,{diffuseTransmissionTexture:a.scatterStrengthTexture},n,i,r),G(!e.KHR_materials_unlit&&!e.KHR_materials_diffuse_transmission&&!e.KHR_materials_pbrSpecularGlossiness);const c=a.scatterStrengthFactor??0,l=a.scatterAnisotropy??0;G(Number.isFinite(c)&&c>=0&&c<=1),G(Number.isFinite(l)&&l>-1&&l<1),n.defines.HAS_MATERIAL_SCATTER=!0,n.uniforms.scatterStrengthFactor=c,nd(t,a,{},n,i,r),n.uniforms.scatterAnisotropy=l,n.uniforms.multiscatterColorFactor=a.multiscatterColorFactor??a.multiscatterColor??[1,1,1]}c3(e.KHR_materials_dispersion,n),l3(t,e.KHR_materials_clearcoat,n,i,r),u3(t,e.KHR_materials_sheen,n,i,r),f3(t,e.KHR_materials_iridescence,n,i,r),h3(t,e.KHR_materials_anisotropy,n,i,r),d3(e.KHR_materials_emissive_strength,n)}function n3(t){return!!(t.KHR_materials_specular||t.KHR_materials_ior||t.EXT_materials_bump||t.KHR_materials_transmission||t.KHR_materials_diffuse_transmission||t.KHR_materials_volume||t.KHR_materials_volume_scatter||t.KHR_materials_dispersion||t.KHR_materials_clearcoat||t.KHR_materials_sheen||t.KHR_materials_iridescence||t.KHR_materials_anisotropy)}function i3(t,e,n,i,r={}){e&&(e.specularColorFactor&&(n.uniforms.specularColorFactor=e.specularColorFactor),e.specularFactor!==void 0&&(n.uniforms.specularIntensityFactor=e.specularFactor),e.specularColorTexture&&Fe(t,e.specularColorTexture,"pbr_specularColorSampler",n,{featureOptions:{define:"HAS_SPECULARCOLORMAP",enabledUniformName:"specularColorMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"specularColor"}),e.specularTexture&&Fe(t,e.specularTexture,"pbr_specularIntensitySampler",n,{featureOptions:{define:"HAS_SPECULARINTENSITYMAP",enabledUniformName:"specularIntensityMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"specularIntensity"}))}function r3(t,e){t?.ior!==void 0&&(e.uniforms.ior=t.ior)}function s3(t,e,n,i,r={}){e&&(e.transmissionFactor!==void 0&&(n.uniforms.transmissionFactor=e.transmissionFactor),e.transmissionTexture&&Fe(t,e.transmissionTexture,"pbr_transmissionSampler",n,{featureOptions:{define:"HAS_TRANSMISSIONMAP",enabledUniformName:"transmissionMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"transmission"}),!n.defines.USE_TRANSMISSION_FRAMEBUFFER&&((e.transmissionFactor??0)>0||e.transmissionTexture)&&(O.warn("KHR_materials_transmission uses a premultiplied-alpha blending approximation and may require mesh sorting")(),QE(n)))}function o3(t,e,n,i,r={}){e&&(n.uniforms.bumpFactor=Math.max(e.bumpFactor??1,0),e.bumpTexture&&Fe(t,e.bumpTexture,"pbr_bumpSampler",n,{featureOptions:{define:"HAS_BUMPMAP",enabledUniformName:"bumpMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"bump"}))}function td(t,e,n,i,r={}){e&&(n.uniforms.diffuseTransmissionFactor=Math.min(Math.max(e.diffuseTransmissionFactor??0,0),1),n.uniforms.diffuseTransmissionColorFactor=e.diffuseTransmissionColorFactor||[1,1,1],e.diffuseTransmissionTexture&&Fe(t,e.diffuseTransmissionTexture,"pbr_diffuseTransmissionSampler",n,{featureOptions:{define:"HAS_DIFFUSETRANSMISSIONMAP",enabledUniformName:"diffuseTransmissionMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"diffuseTransmission"}),e.diffuseTransmissionColorTexture&&Fe(t,e.diffuseTransmissionColorTexture,"pbr_diffuseTransmissionColorSampler",n,{featureOptions:{define:"HAS_DIFFUSETRANSMISSIONCOLORMAP",enabledUniformName:"diffuseTransmissionColorMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"diffuseTransmissionColor"}))}function a3(t,e,n,i,r={}){e&&(e.thicknessFactor!==void 0&&(n.uniforms.thicknessFactor=e.thicknessFactor),e.thicknessTexture&&Fe(t,e.thicknessTexture,"pbr_thicknessSampler",n,{featureOptions:{define:"HAS_THICKNESSMAP"},gltf:i,attributes:r,textureTransformSlot:"thickness"}),e.attenuationDistance!==void 0&&(n.uniforms.attenuationDistance=e.attenuationDistance),e.attenuationColor&&(n.uniforms.attenuationColor=e.attenuationColor))}function nd(t,e,n,i,r,s={}){!e||!n||(i.uniforms.multiscatterColorFactor=e.multiscatterColorFactor||e.multiscatterColor||[0,0,0],i.uniforms.scatterAnisotropy=Math.min(Math.max(e.scatterAnisotropy??0,-.999),.999),e.multiscatterColorTexture&&Fe(t,e.multiscatterColorTexture,"pbr_multiscatterColorSampler",i,{featureOptions:{define:"HAS_MULTISCATTERCOLORMAP",enabledUniformName:"multiscatterColorMapEnabled"},gltf:r,attributes:s,textureTransformSlot:"multiscatterColor"}))}function c3(t,e){t?.dispersion!==void 0&&(e.uniforms.dispersion=Math.max(t.dispersion,0))}function l3(t,e,n,i,r={}){e&&(e.clearcoatFactor!==void 0&&(n.uniforms.clearcoatFactor=e.clearcoatFactor),e.clearcoatRoughnessFactor!==void 0&&(n.uniforms.clearcoatRoughnessFactor=e.clearcoatRoughnessFactor),e.clearcoatTexture&&Fe(t,e.clearcoatTexture,"pbr_clearcoatSampler",n,{featureOptions:{define:"HAS_CLEARCOATMAP",enabledUniformName:"clearcoatMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"clearcoat"}),e.clearcoatRoughnessTexture&&Fe(t,e.clearcoatRoughnessTexture,"pbr_clearcoatRoughnessSampler",n,{featureOptions:{define:"HAS_CLEARCOATROUGHNESSMAP",enabledUniformName:"clearcoatRoughnessMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"clearcoatRoughness"}),e.clearcoatNormalTexture&&Fe(t,e.clearcoatNormalTexture,"pbr_clearcoatNormalSampler",n,{featureOptions:{define:"HAS_CLEARCOATNORMALMAP"},gltf:i,attributes:r,textureTransformSlot:"clearcoatNormal"}))}function u3(t,e,n,i,r={}){e&&(e.sheenColorFactor&&(n.uniforms.sheenColorFactor=e.sheenColorFactor),e.sheenRoughnessFactor!==void 0&&(n.uniforms.sheenRoughnessFactor=e.sheenRoughnessFactor),e.sheenColorTexture&&Fe(t,e.sheenColorTexture,"pbr_sheenColorSampler",n,{featureOptions:{define:"HAS_SHEENCOLORMAP",enabledUniformName:"sheenColorMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"sheenColor"}),e.sheenRoughnessTexture&&Fe(t,e.sheenRoughnessTexture,"pbr_sheenRoughnessSampler",n,{featureOptions:{define:"HAS_SHEENROUGHNESSMAP",enabledUniformName:"sheenRoughnessMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"sheenRoughness"}))}function f3(t,e,n,i,r={}){e&&(e.iridescenceFactor!==void 0&&(n.uniforms.iridescenceFactor=e.iridescenceFactor),e.iridescenceIor!==void 0&&(n.uniforms.iridescenceIor=e.iridescenceIor),(e.iridescenceThicknessMinimum!==void 0||e.iridescenceThicknessMaximum!==void 0)&&(n.uniforms.iridescenceThicknessRange=[e.iridescenceThicknessMinimum??100,e.iridescenceThicknessMaximum??400]),e.iridescenceTexture&&Fe(t,e.iridescenceTexture,"pbr_iridescenceSampler",n,{featureOptions:{define:"HAS_IRIDESCENCEMAP",enabledUniformName:"iridescenceMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"iridescence"}),e.iridescenceThicknessTexture&&Fe(t,e.iridescenceThicknessTexture,"pbr_iridescenceThicknessSampler",n,{featureOptions:{define:"HAS_IRIDESCENCETHICKNESSMAP"},gltf:i,attributes:r,textureTransformSlot:"iridescenceThickness"}))}function h3(t,e,n,i,r={}){e&&(e.anisotropyStrength!==void 0&&(n.uniforms.anisotropyStrength=e.anisotropyStrength),e.anisotropyRotation!==void 0&&(n.uniforms.anisotropyRotation=e.anisotropyRotation),e.anisotropyTexture&&Fe(t,e.anisotropyTexture,"pbr_anisotropySampler",n,{featureOptions:{define:"HAS_ANISOTROPYMAP",enabledUniformName:"anisotropyMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"anisotropy"}))}function d3(t,e){t?.emissiveStrength!==void 0&&(e.uniforms.emissiveStrength=t.emissiveStrength)}function Fe(t,e,n,i,r={}){const{featureOptions:s={},gltf:o,attributes:a={},textureTransformSlot:c}=r,{define:l,enabledUniformName:u}=s,f=Pi(e);if(f>1){O.warn(`Skipping ${String(n)} because ${f} is not supported; only TEXCOORD_0 and TEXCOORD_1 are currently available`)();return}if(f===1&&!yt(a,"TEXCOORD_1")){O.warn(`Skipping ${String(n)} because it requires TEXCOORD_1 but the primitive does not provide TEXCOORD_1`)();return}const h=m3(e,o),d=h.texture?.source?.image;if(!d){O.warn(`Skipping unresolved glTF texture for ${String(n)}`)();return}const p={id:h.uniformName||h.id,sampler:{addressModeU:"repeat",addressModeV:"repeat",minFilter:"linear",magFilter:"linear",...zE(h.texture.sampler)}},m=h.texture;let g=i.textureCache?.get(m);if(g||(g=p3(t,d,p),i.textureOwner&&g.transferOwnershipTo(i.textureOwner),i.textureCache?.set(m,g),i.generatedTextures.push(g)),i.bindings[n]=g,l&&(i.defines[l]=!0),u&&(i.uniforms[u]=!0),c){const y=du(c);i.uniforms[y.uvSetUniform]=f,i.uniforms[y.uvTransformUniform]=gr(Mo(e))}}function p3(t,e,n){if("compressed"in e)return b3(t,e,{id:n.id,sampler:n.sampler});const i=n.width!==void 0&&n.height!==void 0?{width:n.width,height:n.height}:t.getExternalImageSize(e),r=n.sampler.mipmapFilter==="nearest"||n.sampler.mipmapFilter==="linear",s=r?t.getMipLevelCount(i.width,i.height):1,o=t.createTexture({id:n.id,sampler:n.sampler,width:i.width,height:i.height,mipLevels:s,...r?{usage:fe.SAMPLE|fe.RENDER|fe.COPY_DST|fe.COPY_SRC}:{},...n.colorSpace?{format:n.colorSpace==="srgb"?"rgba8unorm-srgb":"rgba8unorm"}:{},data:e});return s>1&&(t.type==="webgl"?o.generateMipmapsWebGL():t.type==="webgpu"&&t.generateMipmapsWebGPU(o)),o}function m3(t,e){if(t.texture||t.index===void 0||!e?.textures)return t;const n=e.textures[t.index];return n?"texture"in n&&n.texture?{...n,...t,texture:n.texture}:"source"in n?{...t,texture:n}:t:t}function vs(t,e){return t.createTexture({...e,format:"rgba8unorm",width:1,height:1,mipLevels:1})}function id(t){return t.textureFormat}function g3(t,e,n){const{blockWidth:i=1,blockHeight:r=1}=Yt.getInfo(n);let s=1;for(let o=1;;o++){const a=Math.max(1,t>>o),c=Math.max(1,e>>o);if(a<i||c<r)break;s++}return s}function b3(t,e,n){let i;if(Array.isArray(e.data)&&e.data[0]?.data?i=e.data:"mipmaps"in e&&Array.isArray(e.mipmaps)?i=e.mipmaps:i=[],i.length===0||!i[0]?.data)return O.warn("createCompressedTexture: compressed image has no valid mip levels, creating fallback")(),vs(t,n);const r=i[0],s=r.width??e.width??0,o=r.height??e.height??0;if(s<=0||o<=0)return O.warn("createCompressedTexture: base level has invalid dimensions, creating fallback")(),vs(t,n);const a=id(r);if(!a)return O.warn("createCompressedTexture: compressed image has no textureFormat, creating fallback")(),vs(t,n);if(!t.isTextureFormatSupported(a))return O.warn(`createCompressedTexture: ${t.type} device does not support '${a}', creating fallback`)(),vs(t,n);const c=g3(s,o,a),l=Math.min(i.length,c);let u=1;for(let h=1;h<l;h++){const d=i[h];if(!d.data||d.width<=0||d.height<=0){O.warn(`createCompressedTexture: mip level ${h} has invalid data/dimensions, truncating`)();break}const p=id(d);if(p&&p!==a){O.warn(`createCompressedTexture: mip level ${h} format '${p}' differs from base '${a}', truncating`)();break}const m=Math.max(1,s>>h),g=Math.max(1,o>>h);if(d.width!==m||d.height!==g){O.warn(`createCompressedTexture: mip level ${h} dimensions ${d.width}x${d.height} don't match expected ${m}x${g}, truncating`)();break}u++}const f=t.createTexture({...n,format:a,usage:fe.TEXTURE|fe.COPY_DST,width:s,height:o,mipLevels:u,data:r.data});for(let h=1;h<u;h++)f.writeData(i[h].data,{width:i[h].width,height:i[h].height,mipLevel:h});return f}const y3={properties:null,billboards:null,publishedTransforms:null,storageSkinPalettes:!1,modelOptions:{},scenegraphGPUAnimation:null,pbrDebug:!1,transmissionFramebuffer:!1,imageBasedLightingEnvironment:void 0,lights:!0,useTangents:!1,useByteColors:!0,strictExtensions:!1,excludeGaussianSplatPrimitives:!1};function v3(t,e,n={},i,r){const s=new Set,o=new Map,a={...y3,...n,generatedTextures:s,textureCache:new Map,geometryOwner:i,nodeOwner:r,geometryCache:new Map,materialInstances:o},c=!!a.modelOptions?.userData?.gltfAnimatedCrowd,l=new uu(t,{modules:[hl]}),u=(e.materials||[]).map((b,x)=>fu(t,{id:A3(b,x),parsedPPBRMaterial:Rc(t,b,{TEXCOORD_1:!0},{...a,gltf:e,validateAttributes:!1,materialResourcesOnly:!0}),materialFactory:l,resourceOwner:i})),f=new Map;(e.materials||[]).forEach((b,x)=>{f.set(b.id,u[x])});const h=new Map;e.meshes.forEach((b,x)=>{const _=Nc(t,b,e,f,{...a,validateLightmapAttributes:!1});h.set(b.id,_)});const d=new Map,p=new Map,m=new Set,g=new Set,y=new Map;e.nodes.forEach((b,x)=>{const _=_3(t,b,a);d.set(x,_),p.set(b.id,_)}),e.nodes.forEach((b,x)=>{if(d.get(x).add((b.children??[]).map(({id:_})=>{const w=p.get(_);if(!w)throw new Error(`Cannot find child ${_} of node ${x}`);return y.set(w,d.get(x)),w})),b.mesh){const _=b.mesh,w=NE(e,b),I=b.extensions?.KHR_lightmap;I&&FE(I,_.primitives.length);for(const[k,T]of _.primitives.entries()){const C=I?.lightmaps.find(E=>E.primitive===k)||T.material?.extensions?.KHR_lightmap;if(C){const E=Pi(C.lightmapTexture);G((E===0||E===1)&&!!T.attributes[`TEXCOORD_${E}`])}}const L=_.primitives.some(k=>!!k.targets?.length),P=m.has(_.id)&&(t.type==="webgpu"||c||L||a.scenegraphGPUAnimation||b.skin!==void 0||g.has(_.id)),D=h.get(_.id),B=I||w||P?Nc(t,_,e,f,a,w||void 0,I):D;if(!B)throw new Error(`Cannot find mesh child ${_.id} of node ${x}`);const U=d.get(x);if(U.add(B),U.userData.gltfMesh=B,B===D&&(m.add(_.id),b.skin!==void 0&&g.add(_.id)),L){const k=_.primitives.find(C=>C.targets?.length)?.targets?.length||0,T=b.weights||_.weights||new Array(k).fill(0);U.userData.morphMeshes=[B],a.scenegraphGPUAnimation||c?U.userData.morphWeights=[...T]:op(U,T)}}});const v=e.scenes.map(b=>{const x=(b.nodes||[]).map(({id:_})=>{const w=p.get(_);if(!w)throw new Error(`Cannot find child ${_} of scene ${b.name||b.id}`);return w});return new Ce({owner:r,id:b.name||b.id,children:x})});for(const[b,x]of e.nodes.entries()){const _=d.get(b),w=_.userData.gltfMesh;if(!(w instanceof Ce))continue;const I=Ca(_,y),L=x.skin===void 0?void 0:e.skins?.[Q0(e,x.skin)];let R;if(L?.joints.length)if(L.skeleton!==void 0){const P=d.get(L.skeleton);P&&(R=Ca(P,y))}else for(const P of L.joints){const D=d.get(P);if(!D)continue;const B=Ca(D,y);if(!R)R=B;else{let U=0;for(;U<R.length&&R[U]===B[U];)U++;R.length=U}}eb(w,I,R,I.length)}return{scenes:v,materials:u,gltfMeshIdToNodeMap:h,gltfNodeIdToNodeMap:p,gltfNodeIndexToNodeMap:d,generatedTextures:s,materialInstances:o}}function Ca(t,e){const n=[t];let i=e.get(t);for(;i;)n.push(i),i=e.get(i);return n.reverse()}function eb(t,e,n,i){const r=[...e,t];if(t instanceof Ce)for(const s of t.children)eb(s,r,n,i);else t instanceof an&&t.model instanceof lu&&t.model.topology.startsWith("triangle")&&(t.model.windingPath?t.model.sharedWinding=!0:(t.model.skeletonWinding=!!(t.model.usesSkin&&n),t.model.windingPath=t.model.usesSkin&&n?[...n,...r.slice(i)]:r),t.model.instanceMirrored=!!(t.instanceMatrices?.length&&new J(t.instanceMatrices[0]).determinant()<0))}function Rc(t,e,n,i){const r=qE(t,e,n,{...i,textureOwner:i.geometryOwner});for(const s of r.generatedTextures)i.generatedTextures.add(s);return r}function _3(t,e,n){return new Ce({owner:n.nodeOwner,id:e.name||e.id,children:[],matrix:e.matrix,display:e.extensions?.KHR_node_visibility?.visible!==!1,selectable:e.extensions?.KHR_node_selectability?.selectable!==!1,hoverable:e.extensions?.KHR_node_hoverability?.hoverable!==!1,position:e.translation,rotation:e.rotation,scale:e.scale})}function Nc(t,e,n,i,r,s,o,a){const c=e.primitives||[],l=s&&UE(s);if(l)return G(!!o?.lightmaps.length||c.some(m=>m.material?.extensions?.KHR_lightmap)),new Ce({owner:r.nodeOwner,id:e.name||e.id,children:l.map((m,g)=>new Ce({owner:r.nodeOwner,matrix:s.matrices[g],children:[Nc(t,e,n,i,r,void 0,o,m)]}))});let u,f;const h=m=>!s||(m.mode??4)<4?[s]:r.modelOptions?.parameters?.blend||m.material?.alphaMode==="BLEND"||m.material?.extensions?.KHR_materials_transmission||m.extensions?.KHR_materials_variants?(f??=Zh(s,!0),f):(u??=Zh(s,!1),u),d=c.flatMap((m,g)=>{if(r.excludeGaussianSplatPrimitives&&m.extensions?.KHR_gaussian_splatting)return[];const y=h(m).map(v=>x3({device:t,gltfPrimitive:m,primitiveIndex:g,gltfMesh:e,gltf:n,gltfMaterialIdToMaterialMap:i,options:r,instancing:v,nodeLightmap:o,lightmapInstance:a}));if(y.length>1){const v=uo(),b=new J;for(const x of y){const _=x.getBounds();_&&fo(v,_,b)}if(qc(v))for(const x of y)x.model instanceof lu&&(x.model.windingBatchBounds=v)}return y});return new Ce({owner:r.nodeOwner,id:e.name||e.id,children:d})}function x3({device:t,gltfPrimitive:e,primitiveIndex:n,gltfMesh:i,gltf:r,gltfMaterialIdToMaterialMap:s,options:o,instancing:a,nodeLightmap:c,lightmapInstance:l}){const u=e.name||`${i.name||i.id}-primitive-${n}`,f=M3(e.attributes),h=kE(e.mode??4,e.indices?.value,f),d=T3(u,e,h),p=d.vertexCount,m=w3(e,r,d),g=c?.lightmaps.find(I=>I.primitive===n),y=g?{...e.material,extensions:{...e.material?.extensions,KHR_lightmap:g}}:e.material,v=Rc(t,y,d.attributes,{...o,gltf:r});if(l&&y?.extensions?.KHR_lightmap){const I=Jh(y.extensions.KHR_lightmap,l);v.uniforms.lightmapUVTransform=I.transform,v.uniforms.lightmapIntensity=I.intensity}const b=e.extensions?.KHR_materials_variants?.mappings||[],x=b.map(I=>typeof I.material=="number"?r.materials[I.material]:I.material);o.transmissionFramebuffer&&x.some(I=>I?.extensions?.KHR_materials_transmission)&&(v.defines.USE_MATERIAL_EXTENSIONS=!0,v.defines.USE_TRANSMISSION_FRAMEBUFFER=!0);let _;o.geometryOwner&&!m&&o.modelOptions?.geometry===void 0&&(_=o.geometryCache.get(e),_||(_=rc(t,d,{owner:o.geometryOwner}),o.geometryCache.set(e,_)));const w=IE(t,{id:u,geometry:d,gpuGeometry:_,resourceOwner:o.geometryOwner,nodeOwner:o.nodeOwner,material:!y?.extensions?.KHR_lightmap&&e.material&&s.get(e.material.id)||null,parsedPPBRMaterial:v,modelOptions:o.modelOptions,scenegraphGPUAnimation:o.scenegraphGPUAnimation??void 0,publishedTransforms:o.publishedTransforms??void 0,vertexCount:p,bounds:[e.attributes.POSITION.min,e.attributes.POSITION.max],instanceMatrices:a?.matrices,usesLargeSkinPalette:o.storageSkinPalettes&&t.type==="webgpu"||S3(e.attributes.JOINTS_0,e.attributes.JOINTS_1),morphTargets:m?.targets});if(v.defines.USE_TRANSMISSION_FRAMEBUFFER&&(w.userData.gltfTransmissionFramebuffer=!0),e.material&&w.model.material){const I=r.materials.findIndex(L=>L.id===e.material.id);rd(o.materialInstances,I,w.model.material)}if(a&&(w.userData.gltfInstancing=a),b.length){const I=new Map;for(const[L,R]of b.entries()){const P=x[L],D=g?{...P,extensions:{...P?.extensions,KHR_lightmap:g}}:P;let B=D&&s.get(D.id);if(!B)continue;const U=Rc(t,D,d.attributes,{...o,gltf:r});if(D.extensions?.KHR_lightmap){if(l){const k=Jh(D.extensions.KHR_lightmap,l);U.uniforms.lightmapUVTransform=k.transform,U.uniforms.lightmapIntensity=k.intensity}B=fu(t,{parsedPPBRMaterial:U,resourceOwner:o.geometryOwner})}rd(o.materialInstances,r.materials.indexOf(P),B);for(const k of R.variants||[])I.set(k,{material:B,parameters:{...w.model.parameters,...U.parameters,depthWriteEnabled:D.alphaMode!=="BLEND",cullMode:D.doubleSided?"none":"back"}})}w.userData.gltfMaterialVariants={defaultMaterial:w.model.material,defaultParameters:{...w.model.parameters},mappings:I}}return m&&(w.userData.morphTargets=m),w}function S3(...t){for(const e of t)if(e){if(e.max?.some(n=>n>=sn))return!0;for(let n=0;n<(e.value?.length||0);n++)if(e.value[n]>=sn)return!0}return!1}function w3(t,e,n){if(!t.targets?.length)return;const i={};for(const s of["POSITION","NORMAL","TANGENT"]){const o=n.attributes[s]?.value;o instanceof Float32Array&&(i[s]=new Float32Array(o))}const r=t.targets.map(s=>{const o={};for(const a of["POSITION","NORMAL","TANGENT"]){const c=s[a],l=typeof c=="number"?e.accessors[c]:c;l?.value&&ArrayBuffer.isView(l.value)&&(o[a]=Yc(l))}return o});return{geometry:n,baseAttributes:i,targets:r}}function M3(t){let e=1/0;for(const n of Object.values(t))if(n){const{value:i,size:r,components:s}=n,o=r??s;i?.length!==void 0&&o>=1&&(e=Math.min(e,i.length/o))}if(!Number.isFinite(e))throw new Error("Could not determine vertex count from attributes");return e}function T3(t,e,n){const i={};for(const[r,s]of Object.entries(e.attributes)){const{components:o,size:a,value:c,normalized:l}=s,u=r==="POSITION"||r==="NORMAL"||r==="TANGENT",f=!!(e.targets?.length&&u);i[r]={size:a??o,value:f?Yc({value:c,normalized:l}):c,normalized:f?!1:l}}return new Xc({id:t,topology:n.topology,indices:n.indices??e.indices?.value,attributes:i})}function A3(t,e){return t.name||t.id||`material-${e}`}function rd(t,e,n){if(e<0)return;const i=t.get(e)||[];i.includes(n)||i.push(n),t.set(e,i)}function C3(t,e,n){if(!n.length)return[];const i=E3(t),r=[];for(const s of t){const o=I3(s),a=o===void 0?void 0:n[o];if(!a)continue;const c=[];let l=s;for(;l&&c.length<t.length;){const u=e.get(l.id);if(!u)break;c.push(u),l=i.get(l.id)}l||r.push({path:c.reverse(),definition:a})}return r}function I3(t){return t.light??t.extensions?.KHR_lights_punctual?.light}function E3(t){const e=new Map;for(const n of t)for(const i of n.children||[])e.set(i.id,n);return e}class L3 extends cM{animation;sourceClip;materials;materialTextureTransformState;constructor(e){const n=new Map,i=e.animation.name||"unnamed",r=new jc({name:i,tracks:e.animation.channels.map(s=>R3(s,e,n))});super(e.evaluateNodeTransforms===!1?P1(r):r,e.mixer),this.sourceClip=r,this.animation=e.animation,this.materials=e.materials||[],this.materialTextureTransformState=n}}function R3(t,e,n){const i=B3(t.sampler.interpolation);if(t.type==="property"){if(!e.properties)throw new Error(`Missing runtime property adapter for ${t.pointer}`);return new tr({name:t.pointer,times:t.sampler.input,values:t.sampler.output,interpolation:i,valueType:t.pointer.endsWith("/inertiaOrientation")?"quaternion":"vector",binding:yM(e.properties,t.pointer)})}if(t.type==="node")return new tr({name:`${t.targetNodeId}.${t.path}`,times:t.sampler.input,values:t.sampler.output,interpolation:i,valueType:t.path==="rotation"?"quaternion":"vector",binding:ap(N3(e.gltfNodeIdToNodeMap,t.targetNodeId),t.path,{id:`node:${t.targetNodeId}:${t.path}`,onVisibilityChange:e.onVisibilityChange})});if(t.type==="camera"||t.type==="light"){const s=t.type==="camera"?(e.cameras||[])[t.targetCameraIndex]?.[t.projection]:(e.lightDefinitions||[])[t.targetLightIndex];if(!s)throw new Error(`Cannot find animation target ${t.pointer}`);let o=s;return t.type==="light"&&(t.property==="innerConeAngle"||t.property==="outerConeAngle")&&(s.spot||={},o=s.spot),new tr({name:t.pointer,times:t.sampler.input,values:t.sampler.output,interpolation:i,binding:fM(o,t.property,{id:t.pointer,component:t.type==="light"?t.component:void 0,onChange:t.type==="light"?e.onLightChange:void 0})})}const r=(e.materials||[])[t.targetMaterialIndex];if(!r)throw new Error(`Cannot find animation target material ${t.targetMaterialIndex} for ${t.pointer}`);return new tr({name:t.pointer,times:t.sampler.input,values:t.sampler.output,interpolation:i,binding:t.type==="material"?lM([...new Set([r,...e.materialInstances?.get(t.targetMaterialIndex)||[]])],t,t.pointer):uM([...new Set([r,...e.materialInstances?.get(t.targetMaterialIndex)||[]])],{...t,uniform:du(t.textureSlot).uvTransformUniform},n,t.pointer)})}function N3(t,e){const n=t.get(e);if(!n)throw new Error(`Cannot find animation target node ${e}`);return n}class P3 extends aM{constructor(e){const n=new Wc;super(e.animations.map((i,r)=>{const s=i.name||`Animation-${r}`;return new L3({properties:e.properties,gltfNodeIdToNodeMap:e.gltfNodeIdToNodeMap,onVisibilityChange:e.onVisibilityChange,cameras:e.cameras,lightDefinitions:e.lightDefinitions,onLightChange:e.onLightChange,materials:e.materials,materialInstances:e.materialInstances,evaluateNodeTransforms:e.evaluateNodeTransforms,mixer:n,animation:{name:s,channels:i.channels}})}),n,e)}}function B3(t){switch(t){case"STEP":case"LINEAR":case"CUBICSPLINE":return t;default:throw new Error(`Unsupported animation interpolation: ${t}`)}}const Ia=[.5,.2,.01],O3="MSFT_lod";function D3(t,e){const n=typeof e=="number"?e:t.nodes.findIndex(u=>u===e),i=t.nodes[n];if(!i)return null;const r=i.extensions?.[O3];if(!r)return null;G(Array.isArray(r.ids)&&r.ids.length>0);const s=[n,...r.ids],o=new Set;for(const u of s)G(Number.isSafeInteger(u)&&u>=0&&u<t.nodes.length&&!o.has(u)),o.add(u);const c=F3(i.extras)?.MSFT_screencoverage,l=V3(s.length,Array.isArray(c)?c:void 0);return s.map((u,f)=>({level:f,nodeIndex:u,node:t.nodes[u],screenCoverage:l[f]}))}function F3(t){return U3(t)?t:typeof t=="string"?Object.fromEntries(Object.entries(t)):{}}function U3(t){return typeof t=="object"&&t!==null}function V3(t,e){return Array.from({length:t},(n,i)=>{const r=e?.[i]??Ia[i]??Ia[Ia.length-1]/2**(i-2);return G(Number.isFinite(r)&&r>0&&r<=1),r})}function tb(t){const e=/^(.*)\/(0|[1-9]\d*)$/.exec(t);if(e){const n=/\/(centerOfMass|inertiaDiagonal|linearVelocity|angularVelocity|size)$/.test(e[1])?3:/\/inertiaOrientation$/.test(e[1])?4:0;if(Number(e[2])<n)return tb(e[1])}return/^(?:\/extensions\/KHR_implicit_shapes)?\/shapes\/\d+\/(sphere\/radius|box\/size|(?:capsule|cylinder)\/(height|radiusBottom|radiusTop)|plane\/(sizeX|sizeZ|doubleSided))$/.test(t)||/^\/nodes\/\d+\/extensions\/KHR_physics_rigid_bodies\/(motion\/(isKinematic|mass|centerOfMass|inertiaDiagonal|inertiaOrientation|linearVelocity|angularVelocity|gravityFactor)|joint\/enableCollision)$/.test(t)||/^\/extensions\/KHR_physics_rigid_bodies\/physicsMaterials\/\d+\/(staticFriction|dynamicFriction|restitution)$/.test(t)||/^\/extensions\/KHR_physics_rigid_bodies\/physicsJoints\/\d+\/(limits\/\d+\/(min|max|stiffness|damping)|drives\/\d+\/(maxForce|positionTarget|velocityTarget|stiffness|damping))$/.test(t)}const k3={supportLevel:"none",standardStatus:"unknown",comment:"Not currently listed in the luma.gl glTF extension support registry."},nb={KHR_physics_rigid_bodies:{supportLevel:"none",standardStatus:"draft",comment:"The optional @luma.gl/engine/gltf/physics adapter validates a pinned subset; ordinary scenegraph loading does not execute physics."},KHR_implicit_shapes:{supportLevel:"none",standardStatus:"draft",comment:"The optional physics adapter supports sphere/box colliders; shapes alone do not define rendering or simulation."},EXT_lights_area:{supportLevel:"loader-only",standardStatus:"draft",comment:"Opt-in AreaLightController feeds the shared Light API. PBR supports four rect/disk lights with LTC diffuse, isotropic GGX and clearcoat; disks use a 32-gon and other lobes retain numerical integration. No shadows or indirect light; strict loading does not claim full draft conformance."},KHR_lightmap:{supportLevel:"loader-only",standardStatus:"draft",comment:"Draft irradiance rendering supports UV0/UV1, node overrides and atlas instances through individual draws. Strict required-extension loading does not claim full draft conformance."},KHR_billboard:{supportLevel:"loader-only",standardStatus:"draft",comment:"Optional BillboardController supports an explicit full-axis profile. Constrained-axis semantics remain ambiguous; strict required-extension loading does not claim full support."},KHR_audio_emitter:{supportLevel:"parsed-and-wired",standardStatus:"draft",comment:"Opt-in AudioController provides Web Audio playback; the application owns context activation and listener updates."},KHR_audio_environment:{supportLevel:"loader-only",standardStatus:"draft",comment:"Opt-in listener selection, environment zones, emitter sends and impulse-response or approximate parametric reverb. Doppler, air absorption and listener graph hooks remain unsupported."},KHR_audio_graph:{supportLevel:"loader-only",standardStatus:"draft",comment:"Opt-in AudioController implements a processing and scheduled-source profile; animation pointers and general pulse-width synthesis remain unsupported."},KHR_draco_mesh_compression:{supportLevel:"built-in",standardStatus:"ratified",comment:"Decoded by loaders.gl before luma.gl builds the scenegraph."},EXT_meshopt_compression:{supportLevel:"built-in",standardStatus:"ratified",comment:"EXT meshopt-compressed buffer views are decoded by loaders.gl before rendering."},KHR_meshopt_compression:{supportLevel:"built-in",standardStatus:"release-candidate",comment:"Decoded by loaders.gl v5 before luma.gl builds the scenegraph."},KHR_mesh_quantization:{supportLevel:"built-in",standardStatus:"ratified",comment:"Loader-materialized quantized accessors retain their typed values and normalization."},EXT_mesh_features:{supportLevel:"loader-only",standardStatus:"unknown",comment:"Feature identifiers are decoded by loaders.gl; automatic rendering and picking are application-owned."},EXT_structural_metadata:{supportLevel:"loader-only",standardStatus:"unknown",comment:"Structural metadata is decoded by loaders.gl; automatic rendering and querying are application-owned."},KHR_gaussian_splatting:{supportLevel:"none",standardStatus:"ratified",comment:"A splat adapter exists, but ordinary glTF scene creation does not integrate it."},KHR_interactivity:{supportLevel:"none",standardStatus:"ratified",comment:"The subset interpreter is not integrated into ordinary glTF scene creation."},KHR_node_selectability:{supportLevel:"none",standardStatus:"ratified",comment:"Authored selection semantics are not wired into scene picking."},KHR_node_hoverability:{supportLevel:"none",standardStatus:"ratified",comment:"Authored hover semantics are not wired into pointer dispatch."},KHR_lights_punctual:{supportLevel:"built-in",standardStatus:"ratified",comment:"Parsed into luma.gl Light objects."},KHR_materials_unlit:{supportLevel:"built-in",standardStatus:"ratified",comment:"Unlit materials bypass the default lighting path."},KHR_materials_emissive_strength:{supportLevel:"built-in",standardStatus:"ratified",comment:"Applied by the stock PBR shader."},KHR_texture_basisu:{supportLevel:"built-in",standardStatus:"ratified",comment:"BasisU / KTX2 textures pass through when the device supports them."},KHR_texture_transform:{supportLevel:"built-in",standardStatus:"ratified",comment:"Per-slot UV transforms and animated pointers are applied at runtime; avoid duplicate legacy loader-side baking."},EXT_texture_webp:{supportLevel:"loader-only",standardStatus:"ratified",comment:"Texture source is resolved during load; final support depends on browser and device decode support."},EXT_texture_avif:{supportLevel:"none",standardStatus:"unknown",comment:"Source selection depends on the loaders.gl version and decoder; luma.gl does not independently resolve AVIF sources."},KHR_materials_specular:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now applies specular factors and textures to the dielectric F0 term."},KHR_materials_ior:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now drives dielectric reflectance from the glTF IOR value."},KHR_materials_transmission:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now applies transmission to the base layer and exposes transparency through alpha, without a scene-color refraction buffer."},KHR_materials_volume:{supportLevel:"built-in",standardStatus:"ratified",comment:"Thickness and attenuation now tint transmitted light in the stock shader."},KHR_materials_clearcoat:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now adds a secondary clearcoat specular lobe."},KHR_materials_sheen:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now adds a sheen lobe for cloth-like materials."},KHR_materials_iridescence:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now tints specular response with a view-dependent thin-film iridescence approximation."},KHR_materials_anisotropy:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now shapes highlights and IBL response with an anisotropy-direction approximation."},KHR_materials_pbrSpecularGlossiness:{supportLevel:"loader-only",standardStatus:"archived",comment:"Extension data can be loaded, but it is not translated into the default metallic-roughness material path."},KHR_materials_variants:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Primitive material variants can be selected and restored on the generated scenegraph."},EXT_mesh_gpu_instancing:{supportLevel:"built-in",standardStatus:"ratified",comment:"Accessor-backed instance transforms use one instanced draw per source primitive."},KHR_node_visibility:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Recursive node visibility controls rendered geometry, punctual lights, and animation."},KHR_animation_pointer:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Node transforms, morph weights and visibility, material factors, texture transforms, camera projections, and punctual lights are wired to runtime updates."},EXT_materials_bump:{supportLevel:"built-in",standardStatus:"draft",comment:"The experimental bump-map draft perturbs the canonical surface normal from a linear height texture."},KHR_materials_diffuse_transmission:{supportLevel:"built-in",standardStatus:"release-candidate",comment:"The Khronos release candidate adds energy-conserving back-lit diffuse transmission and independent color/factor textures."},KHR_materials_dispersion:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"The canonical PBR shader separates red, green, and blue transmission using wavelength-dependent refraction."},KHR_materials_scatter:{supportLevel:"loader-only",standardStatus:"draft",comment:"Thin-wall rendering supports transmission-gated forward/backward diffuse scattering, alpha strength textures and sRGB scatter color. Volumes use the draft-permitted surface approximation with sampled thickness; strict required-extension loading does not claim full draft conformance."},KHR_materials_volume_scatter:{supportLevel:"parsed-and-wired",standardStatus:"draft",comment:"The unratified volume-scattering draft is approximated per surface; random-walk and screen-space diffusion are not implemented."},KHR_xmp:{supportLevel:"none",standardStatus:"archived",comment:"Metadata payloads remain in the loaded glTF, but luma.gl does not interpret them."},KHR_xmp_json_ld:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"XMP packet references are available through scene metadata."},EXT_lights_image_based:{supportLevel:"none",standardStatus:"multi-vendor",comment:"Use loadPBREnvironment() or custom environment setup instead."},EXT_texture_video:{supportLevel:"none",standardStatus:"multi-vendor",comment:"Video textures are not created automatically by the stock pipeline."},MSFT_lod:{supportLevel:"parsed-and-wired",standardStatus:"vendor",comment:"Node levels are parsed and selected by opt-in animated crowds; material LOD and GPU-driven selection are not implemented."}};function ib(t,e){const n=Array.from(j3(t)).sort(),i=new Set(t.extensionsRequired||[]),r=n.map(s=>{const o=nb[s]||k3,a=z3(s,o,t,e);return[s,{extensionName:s,required:i.has(s),supported:W3(a.supportLevel),supportLevel:a.supportLevel,standardStatus:o.standardStatus,comment:a.comment}]});return new Map(r)}function $3(t,e){return Array.from(ib(t,e).values()).filter(n=>n.required&&!n.supported)}function G3(t,e){const n=$3(t,e);if(n.length)throw new Error(`Unsupported required glTF extensions: ${n.map(i=>i.extensionName).join(", ")}. ${n.map(i=>`${i.extensionName}: ${i.comment}`).join(" ")}`)}function z3(t,e,n,i){if(t!=="KHR_texture_basisu"||!i)return e;const s=H3(n).find(o=>o===null||!i.isTextureFormatSupported(o));return s===void 0?e:{supportLevel:"none",comment:s===null?`The ${i.type} device cannot use a BasisU texture whose transcoded GPU format is missing.`:`The ${i.type} device does not support the transcoded BasisU texture format '${s}'.`}}function H3(t){const e=[];for(const n of t.textures||[]){const i=n?.source?.image;if(!i?.compressed)continue;const r=Array.isArray(i.data)?i.data[0]:Array.isArray(i.mipmaps)?i.mipmaps[0]:void 0;e.push(r?.textureFormat??null)}return e}function rb(t){return nb[t]||null}function j3(t){const e=t,n=new Set;return _s(n,t.extensionsUsed),_s(n,t.extensionsRequired),_s(n,e.extensionsRemoved),_s(n,Object.keys(t.extensions||{})),(e.lights?.length||(t.nodes||[]).some(i=>"light"in i))&&n.add("KHR_lights_punctual"),(t.materials||[]).some(i=>{const r=i;return r.unlit||r.extensions?.KHR_materials_unlit})&&n.add("KHR_materials_unlit"),n}function _s(t,e=[]){for(const n of e)t.add(n)}function W3(t){return t==="built-in"||t==="parsed-and-wired"}function K3(t){const e=t.animations||[],n=new Map,i=new Map;return e.flatMap((r,s)=>{const o=r.name||`Animation-${s}`,a=new Map,c=r.channels.flatMap(({sampler:l,target:u})=>{const f=Q3(t,u),h=`${l}:${f??0}`;let d=a.get(h);if(!d){const m=r.samplers[l];if(!m)throw new Error(`Cannot find animation sampler ${l}`);const{input:g,interpolation:y="LINEAR",output:v}=m,b=aL(t.accessors[g],n),x=cL(t.accessors[v],i);d={input:b,interpolation:y,output:f!==void 0?eL(x,b.length,y,f):x},a.set(h,d)}const p=q3(t,u,d);return p?[p]:[]});return c.length?[{name:o,channels:c}]:[]})}function q3(t,e,n){if(e.path==="pointer")return X3(t,e,n);const i=sb(e.path);if(!i)return null;const r=t.nodes[e.node??0];if(!r)throw new Error(`Cannot find animation target ${e.node}`);return{type:"node",sampler:n,targetNodeId:r.id,path:i}}function X3(t,e,n){const i=e.extensions?.KHR_animation_pointer?.pointer;if(typeof i!="string"||!i.startsWith("/"))return O.warn("KHR_animation_pointer channel is missing a valid JSON pointer and will be skipped")(),null;if(tb(i)){if(/(isKinematic|enableCollision)$/.test(i)&&n.interpolation!=="STEP")throw new Error("Boolean physics channels require STEP interpolation");return{type:"property",pointer:i,sampler:n}}const r=sL(i);switch(r[0]){case"nodes":return J3(t,r,n,i);case"materials":return tL(t,r,n,i);case"cameras":return Y3(t,r,n,i);case"extensions":if(r[1]==="KHR_lights_punctual")return Z3(t,r,n,i);break}return Mn(i,`top-level target "${r[0]}" has no runtime animation mapping`),null}function Y3(t,e,n,i){const r=Number(e[1]),s=t.cameras?.[r],o=e[2],a=e[3],c=["aspectRatio","yfov","znear","zfar"],l=["xmag","ymag","znear","zfar"];return e.length!==4||!Number.isInteger(r)||!s||o!=="perspective"&&o!=="orthographic"||s.type!==o||!(o==="perspective"?c:l).includes(a)?(Mn(i,"camera pointers must target a supported projection property"),null):{type:"camera",sampler:n,pointer:i,targetCameraIndex:r,projection:o,property:a}}function Z3(t,e,n,i){const r=Number(e[3]),s=t.lights||t.extensions?.KHR_lights_punctual?.lights,o=e[4]==="spot",a=o?e[5]:e[4],c=!o&&a==="color"?e[5]:void 0,l=["color","intensity","range","innerConeAngle","outerConeAngle"],u=o||c!==void 0?6:5;return e[2]!=="lights"||e.length!==u||!Number.isInteger(r)||!Array.isArray(s)||!s[r]||!l.includes(a)||o&&a!=="innerConeAngle"&&a!=="outerConeAngle"||c!==void 0&&(!/^[0-2]$/.test(c)||a!=="color")?(Mn(i,"punctual-light pointers must target supported typed light properties"),null):{type:"light",sampler:n,pointer:i,targetLightIndex:r,property:a,...c===void 0?{}:{component:Number(c)}}}function J3(t,e,n,i){const r=e.length===5&&e[2]==="extensions"&&e[3]==="KHR_node_visibility"&&e[4]==="visible",s=e.length===5&&e[2]==="extensions"&&e[3]==="KHR_node_selectability"&&e[4]==="selectable",o=e.length===5&&e[2]==="extensions"&&e[3]==="KHR_node_hoverability"&&e[4]==="hoverable",a=r||s||o;if(e.length!==3&&!a)return Mn(i,"node pointers must target transforms, morph weights, visibility, selectability, or hoverability"),null;const c=Number(e[1]),l=t.nodes[c];if(!Number.isInteger(c)||!l)return O.warn(`KHR_animation_pointer target ${i} references a missing node and will be skipped`)(),null;if(a&&n.interpolation!=="STEP")return Mn(i,"boolean node animation requires STEP interpolation"),null;const u=r?"visibility":s?"selectable":o?"hoverable":sb(e[2]);return u?{type:"node",sampler:n,targetNodeId:l.id,path:u}:(Mn(i,`node property "${e[2]}" has no runtime animation mapping`),null)}function Q3(t,e){let n;if(e.path==="weights")n=e.node;else if(e.path==="pointer"){const s=e.extensions?.KHR_animation_pointer?.pointer,o=typeof s=="string"?/^\/nodes\/(\d+)\/weights$/.exec(s):null;if(!o)return;n=Number(o[1])}else return;const i=t.nodes[n??0],r=typeof i?.mesh=="number"?t.meshes[i.mesh]:i?.mesh;return i?.weights?.length||r?.weights?.length||r?.primitives?.[0]?.targets?.length||1}function eL(t,e,n,i){const r=n==="CUBICSPLINE"?3:1,s=t.length/(Math.max(e,1)*r),o=i>1?i:Number.isInteger(s)&&s>1?s:i;if(o<=1)return t;const a=t.flat(),c=[];for(let l=0;l<a.length;l+=o)c.push(a.slice(l,l+o));return c}function tL(t,e,n,i){if(e.length<3)return Mn(i,"material pointers must include a material index and target property path"),null;const r=Number(e[1]),s=t.materials[r];if(!Number.isInteger(r)||!s)return O.warn(`KHR_animation_pointer target ${i} references a missing material and will be skipped`)(),null;const o=nL(s,e.slice(2));return"reason"in o?(Mn(i,o.reason),null):{sampler:n,pointer:i,targetMaterialIndex:r,...o}}function sb(t){switch(t){case"translation":case"rotation":case"scale":case"weights":return t;default:return null}}function nL(t,e){const n=iL(t,e);if(!("reason"in n)||n.reason!=="not-a-texture-transform-target")return n;switch(e.join("/")){case"pbrMetallicRoughness/baseColorFactor":return t.pbrMetallicRoughness?{type:"material",property:"baseColorFactor"}:{reason:xe(e)};case"pbrMetallicRoughness/metallicFactor":return t.pbrMetallicRoughness?{type:"material",property:"metallicRoughnessValues",component:0}:{reason:xe(e)};case"pbrMetallicRoughness/roughnessFactor":return t.pbrMetallicRoughness?{type:"material",property:"metallicRoughnessValues",component:1}:{reason:xe(e)};case"normalTexture/scale":return t.normalTexture?{type:"material",property:"normalScale"}:{reason:xe(e)};case"occlusionTexture/strength":return t.occlusionTexture?{type:"material",property:"occlusionStrength"}:{reason:xe(e)};case"emissiveFactor":return{type:"material",property:"emissiveFactor"};case"alphaCutoff":return{type:"material",property:"alphaCutoff"};case"extensions/KHR_materials_specular/specularFactor":return t.extensions?.KHR_materials_specular?{type:"material",property:"specularIntensityFactor"}:{reason:xe(e)};case"extensions/KHR_materials_specular/specularColorFactor":return t.extensions?.KHR_materials_specular?{type:"material",property:"specularColorFactor"}:{reason:xe(e)};case"extensions/KHR_materials_ior/ior":return t.extensions?.KHR_materials_ior?{type:"material",property:"ior"}:{reason:xe(e)};case"extensions/EXT_materials_bump/bumpFactor":return t.extensions?.EXT_materials_bump?{type:"material",property:"bumpFactor"}:{reason:xe(e)};case"extensions/KHR_materials_diffuse_transmission/diffuseTransmissionFactor":return t.extensions?.KHR_materials_diffuse_transmission?{type:"material",property:"diffuseTransmissionFactor"}:{reason:xe(e)};case"extensions/KHR_materials_diffuse_transmission/diffuseTransmissionColorFactor":return t.extensions?.KHR_materials_diffuse_transmission?{type:"material",property:"diffuseTransmissionColorFactor"}:{reason:xe(e)};case"extensions/KHR_materials_scatter/scatterStrengthFactor":return t.extensions?.KHR_materials_scatter?{type:"material",property:"scatterStrengthFactor"}:{reason:xe(e)};case"extensions/KHR_materials_scatter/multiscatterColorFactor":case"extensions/KHR_materials_scatter/multiscatterColor":return t.extensions?.KHR_materials_scatter?{type:"material",property:"multiscatterColorFactor"}:{reason:xe(e)};case"extensions/KHR_materials_scatter/scatterAnisotropy":return t.extensions?.KHR_materials_scatter?{type:"material",property:"scatterAnisotropy"}:{reason:xe(e)};case"extensions/KHR_materials_volume_scatter/multiscatterColorFactor":case"extensions/KHR_materials_volume_scatter/multiscatterColor":return t.extensions?.KHR_materials_volume_scatter?{type:"material",property:"multiscatterColorFactor"}:{reason:xe(e)};case"extensions/KHR_materials_volume_scatter/scatterAnisotropy":return t.extensions?.KHR_materials_volume_scatter?{type:"material",property:"scatterAnisotropy"}:{reason:xe(e)};case"extensions/KHR_materials_dispersion/dispersion":return t.extensions?.KHR_materials_dispersion?{type:"material",property:"dispersion"}:{reason:xe(e)};case"extensions/KHR_materials_transmission/transmissionFactor":return t.extensions?.KHR_materials_transmission?{type:"material",property:"transmissionFactor"}:{reason:xe(e)};case"extensions/KHR_materials_volume/thicknessFactor":return t.extensions?.KHR_materials_volume?{type:"material",property:"thicknessFactor"}:{reason:xe(e)};case"extensions/KHR_materials_volume/attenuationDistance":return t.extensions?.KHR_materials_volume?{type:"material",property:"attenuationDistance"}:{reason:xe(e)};case"extensions/KHR_materials_volume/attenuationColor":return t.extensions?.KHR_materials_volume?{type:"material",property:"attenuationColor"}:{reason:xe(e)};case"extensions/KHR_materials_clearcoat/clearcoatFactor":return t.extensions?.KHR_materials_clearcoat?{type:"material",property:"clearcoatFactor"}:{reason:xe(e)};case"extensions/KHR_materials_clearcoat/clearcoatRoughnessFactor":return t.extensions?.KHR_materials_clearcoat?{type:"material",property:"clearcoatRoughnessFactor"}:{reason:xe(e)};case"extensions/KHR_materials_sheen/sheenColorFactor":return t.extensions?.KHR_materials_sheen?{type:"material",property:"sheenColorFactor"}:{reason:xe(e)};case"extensions/KHR_materials_sheen/sheenRoughnessFactor":return t.extensions?.KHR_materials_sheen?{type:"material",property:"sheenRoughnessFactor"}:{reason:xe(e)};case"extensions/KHR_materials_iridescence/iridescenceFactor":return t.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceFactor"}:{reason:xe(e)};case"extensions/KHR_materials_iridescence/iridescenceIor":return t.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceIor"}:{reason:xe(e)};case"extensions/KHR_materials_iridescence/iridescenceThicknessMinimum":return t.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceThicknessRange",component:0}:{reason:xe(e)};case"extensions/KHR_materials_iridescence/iridescenceThicknessMaximum":return t.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceThicknessRange",component:1}:{reason:xe(e)};case"extensions/KHR_materials_anisotropy/anisotropyStrength":return t.extensions?.KHR_materials_anisotropy?{type:"material",property:"anisotropyStrength"}:{reason:xe(e)};case"extensions/KHR_materials_anisotropy/anisotropyRotation":return t.extensions?.KHR_materials_anisotropy?{type:"material",property:"anisotropyRotation"}:{reason:xe(e)};case"extensions/KHR_materials_emissive_strength/emissiveStrength":return t.extensions?.KHR_materials_emissive_strength?{type:"material",property:"emissiveStrength"}:{reason:xe(e)};default:return{reason:xe(e)}}}function iL(t,e){const n=e.lastIndexOf("extensions");if(n<0||e[n+1]!=="KHR_texture_transform"||n<1)return{reason:"not-a-texture-transform-target"};const i=DE(e.slice(0,n));if(!i)return{reason:oL(e.slice(0,n))};const r=rL(t,i.pathSegments);if(!r)return{reason:`texture-transform target "${e.slice(0,n).join("/")}" does not exist on the referenced material`};const s=e[n+2];if(s==="texCoord")return{reason:"animated KHR_texture_transform.texCoord is unsupported because texCoord selection is structural, not a runtime float/vector update"};if(s!=="offset"&&s!=="rotation"&&s!=="scale")return{reason:`KHR_texture_transform property "${s}" is not animatable; supported properties are offset, rotation, and scale`};const o=e[n+3];if(e.length>n+4)return{reason:`KHR_texture_transform.${s} does not support nested property paths`};let a;if(o!==void 0){if(a=Number(o),s==="rotation")return{reason:"KHR_texture_transform.rotation does not support component indices"};if(!Number.isInteger(a)||a<0||a>1)return{reason:`KHR_texture_transform.${s} component index "${o}" is invalid; only 0 and 1 are supported`}}return{type:"textureTransform",textureSlot:i.slot,path:s,component:a,baseTransform:Mo(r)}}function rL(t,e){let n=t;for(const i of e)if(n=n?.[i],!n)return null;return n}function sL(t){return t.slice(1).split("/").map(e=>e.replace(/~1/g,"/").replace(/~0/g,"~"))}function xe(t){const e=ob(t);if(e){const n=rb(e);if(n?.supportLevel==="none")return`${e} is referenced by this pointer, but ${n.comment.charAt(0).toLowerCase()}${n.comment.slice(1)}`}return`no runtime target exists for material property "${t.join("/")}"`}function oL(t){const e=ob(t);if(e){const n=rb(e);if(n?.supportLevel==="none")return`${e} is referenced by this pointer, but ${n.comment.charAt(0).toLowerCase()}${n.comment.slice(1)}`}return`texture-transform target "${t.join("/")}" has no runtime texture-slot mapping`}function ob(t){const e=t.indexOf("extensions"),n=t[e+1];return e>=0&&n?n:null}function Mn(t,e){O.warn(`KHR_animation_pointer target ${t} will be skipped because ${e}`)()}function aL(t,e){if(e.has(t))return e.get(t);const{value:n,components:i}=ab(t);fr(i===1,"accessorToJsArray1D must have exactly 1 component");const r=Array.from(n);return e.set(t,r),r}function cL(t,e){if(e.has(t))return e.get(t);const{value:n,components:i}=ab(t);fr(i>=1,"accessorToJsArray2D must have at least 1 component");const r=[];for(let s=0;s<n.length;s+=i)r.push(Array.from(n.slice(s,s+i)));return e.set(t,r),r}function ab(t){if(t.value)return fr(!(t.value instanceof BigInt64Array)&&!(t.value instanceof BigUint64Array),"glTF animation accessors cannot use BigInt component arrays"),{value:t.value,components:t.components};const e=t.bufferView?.data;fr(e!==void 0),fr(t.componentType===5126);const n=t.type==="SCALAR"?1:Number(t.type.slice(3));return{value:new Float32Array(e.buffer,e.byteOffset+(t.byteOffset||0),t.count*n),components:n}}function fr(t,e){if(!t)throw new Error(e)}function lL(t,e,n){if(e.enabled===!1||!t.animations?.length)return uf([],[],e,n);const i=t.animations.map((a,c)=>{let l=0;for(const u of a.samplers||[])for(const f of t.accessors[u.input]?.value||[]){const h=Number(f);if(!Number.isFinite(h)||h<0)return{name:a.name||`Animation-${c}`,duration:NaN};l=Math.max(l,h)}return{name:a.name||`Animation-${c}`,duration:l}}),r=Math.max(0,...(t.skins||[]).map(a=>a.joints.length)),s=new Map;for(const a of t.nodes)a.mesh&&s.set(a.mesh.id,(s.get(a.mesh.id)||0)+1);const o=t.meshes.flatMap(a=>a.primitives.map(c=>({jointCount:c.attributes.JOINTS_0&&c.attributes.WEIGHTS_0?r:0,morphTargetCount:c.targets?.length||0,count:Math.max(1,s.get(a.id)||0)})));return uf(i,o,e,n)}function uL(t,e){const n=new Map,i=new Set;for(const s of t.nodes){if(s.extensions?.EXT_mesh_gpu_instancing||s.scale?.some(o=>o===0)||s.matrix&&new J(s.matrix).determinant()===0)return!1;(s.camera||typeof s.light=="number"||s.extensions?.KHR_lights_punctual)&&i.add(s.id);for(const o of s.children||[]){const a=n.get(o.id)||[];a.push(s.id),n.set(o.id,a)}}for(const s of i)for(const o of n.get(s)||[])i.add(o);const r=new Map(t.nodes.map(s=>[s.id,s]));return!e.some(s=>s.channels.some(o=>o.type==="node"&&o.path!=="weights"&&o.path!=="visibility"&&(i.has(o.targetNodeId)||o.path==="scale"&&(o.sampler.interpolation==="CUBICSPLINE"||o.sampler.output.some(a=>a.some((c,l)=>Math.sign(c)!==Math.sign(r.get(o.targetNodeId)?.scale?.[l]??1)))))))}function fL(t,e){const n=new Set;for(const a of t.scenes)a.preorderTraversal(c=>{c instanceof Ce&&n.add(c)});const i=[...n].flatMap(a=>{const c=a.userData.gltfMesh;return c instanceof Ce?c.children.flatMap(l=>l instanceof an&&l.gpuAnimation?[{node:a,resources:l.gpuAnimation,relativeToBindPose:!0}]:[]):[]}),{animator:r}=t,s=B1({scenes:t.scenes,clips:r.getAnimations().map(a=>a.sourceClip),skins:t.skins.bindings,layout:e,targets:i}),o=()=>s(r);o(),r.setUpdateHandler(o)}function hL(t,e){const i=(t.extensions?.KHR_materials_variants?.variants||[]).map((o,a)=>({name:o.name||`Variant-${a}`,index:a})),r=new Set,s=[];for(const o of e)o.preorderTraversal(a=>{if(!(a instanceof an)||r.has(a))return;const c=a.userData.gltfMaterialVariants;c&&(r.add(a),s.push({modelNode:a,...c}))});return{variants:i,bindings:s}}function sd(t){const e=[];return t.gltf.nodes.forEach((n,i)=>{const r=n.extensions?.KHR_billboard;if(!r)return;const s=t.gltfNodeIndexToNodeMap.get(i);G(s);const o=r.rotationAxis||["X","Y","Z"];G(o==="y"?t.allowLegacyYAxis===!0:o.length===3&&new Set(o).size===3&&o.every(a=>["X","Y","Z"].includes(a))),e.push({node:s,definition:{...r,...r.viewDirection?{viewDirection:[...r.viewDirection]}:{},...r.up?{up:[...r.up]}:{},rotationAxis:r.rotationAxis==="y"?"y":"all"},matrixAuthored:!!n.matrix})}),{scenes:t.scenes,bindings:e}}class dL extends RM{nodeOwner=new class extends ft{}({owner:this});constructor(e){super();try{e(this,this.nodeOwner)}catch(n){try{this.destroy()}catch(i){throw new AggregateError([n,i],"glTF conversion and cleanup failed")}throw n}}onBeforeDestroy(){try{this.skins?.destroy()}finally{try{this.billboards?.destroy()}finally{this.destroyResourceIfOwned(this.nodeOwner)}}}}function pL(t,e,n){return new dL((i,r)=>mL(i,r,t,e,n))}function mL(t,e,n,i,r){const s=gE(i);r?.strictExtensions&&G3(i,n);for(const M of i.nodes)if(M.boundingVolume&&!i.shapes?.[M.boundingVolume.shape])throw new Error("glTF boundingVolume refers to a missing shape");if(r?.billboards){const M=new Map;i.nodes.forEach((V,z)=>{V.extensions?.KHR_billboard&&M.set(z,new Ce)}),new Yf(sd({gltf:i,scenes:[],gltfNodeIndexToNodeMap:M,allowLegacyYAxis:r.billboards.allowLegacyYAxis})).destroy()}const o=K3(i),a=r?.gpuAnimation?lL(i,r.gpuAnimation,n):null;a?.layout&&(!uL(i,o)||a.layout.clips.length!==o.length||new Set(o.map(M=>M.name)).size!==o.length)&&(a.layout=null,a.fallbackReason="unsupported-scene");const c=a?.layout,l=c?{...r,scenegraphGPUAnimation:{layout:c,jointCount:Math.max(0,...(i.skins||[]).map(M=>M.joints.length))}}:r,{scenes:u,materials:f,gltfMeshIdToNodeMap:h,gltfNodeIdToNodeMap:d,gltfNodeIndexToNodeMap:p,materialInstances:m}=v3(n,i,l,t,e);t.scenes=u,t.defaultSceneIndex=Math.max(0,i.scenes.indexOf(i.scene)),t.nodesByIndex=p,t.nodesById=d;const g=new Map;for(const[M,A]of p){const V=A.userData.gltfMesh;V instanceof Ce&&g.set(A,{group:V,primitiveIndexCounts:i.nodes[M].mesh?.primitives.map(z=>z.indices?.count||z.indices?.value?.length)})}if(t.meshesByNode=g,r?.compileNodeLODs){const M=new Map;for(const A of p.keys()){const V=D3(i,A);V&&M.set(A,V.map(({nodeIndex:z,screenCoverage:me})=>({nodeIndex:z,screenCoverage:me})))}t.lodLevelsByNodeIndex=M}const y=r?.billboards?new Yf(sd({gltf:i,scenes:u,gltfNodeIndexToNodeMap:p,allowLegacyYAxis:r.billboards.allowLegacyYAxis})):null;t.billboards=y,u.forEach((M,A)=>{const V=s.get("scene",A);V&&(M.metadata.xmp=V);const z=i.scenes[A]?.extensions?.FB_geometry_metadata;z&&(M.metadata["fb:geometry"]=z)});const v=new Map;i.meshes.forEach((M,A)=>{const V=s.get("mesh",A);if(!V)return;v.set(M.id,V);const z=h.get(M.id);z&&(z.metadata.xmp=V)}),p.forEach((M,A)=>{const V=s.get("node",A);V&&(M.metadata.xmp=V);const z=i.nodes[A]?.boundingVolume;if(z){const $=i.shapes[z.shape];M.metadata.boundingVolume=structuredClone({volume:z,shape:$})}if(!v.size)return;const me=i.nodes[A]?.mesh,Y=me&&v.get(me.id),se=M.userData.gltfMesh;Y&&se instanceof Ce&&(se.metadata.xmp=Y)}),f.forEach((M,A)=>{const V=s.get("material",A);if(V){M.metadata.xmp=V;for(const z of m.get(A)||[])z.metadata.xmp=V}});const b=bE(i,p),x=new EM(b.declarations.map(M=>M.joint)),w=(i.lights||i.extensions?.KHR_lights_punctual?.lights||[]).map(M=>({...M,...Array.isArray(M.color)?{color:[...M.color]}:{},...M.spot?{spot:{...M.spot}}:{}})),I=(i.cameras||[]).map(M=>{const A={...M};return M.perspective&&(A.perspective={...M.perspective}),M.orthographic&&(A.orthographic={...M.orthographic}),A}),L=C3(i.nodes,d,w),R=new wM(L,r?.useByteColors??!0),P=R.lights,D=()=>R.update(),B=new P3({onVisibilityChange:D,onLightChange:D,properties:r?.properties??void 0,cameras:I,lightDefinitions:w,animations:o,gltfNodeIdToNodeMap:t.nodesById,materials:f,materialInstances:m,...c?{autoplay:"first",evaluateNodeTransforms:!1}:{}}),U=new SM(hL(i,u)),k=ib(i,n),T=new _M(SE({device:n,gltf:i,scenes:u,gltfNodeIndexToNodeMap:p}));t.skins=T;for(const M of T.bindings)for(const A of M.models){if(!A.bounds||!M.joints.length)continue;const V=uo();for(let z=0;z<M.joints.length;z++)fo(V,A.bounds,M.jointMatrices.subarray(z*16,z*16+16));A.bounds=V}const C=u.map(M=>cb(M.getBounds())),E=gL(C);B.setUpdateHandler(()=>{T.update(),L.length&&D()});const N=new Set;for(const M of u)M.preorderTraversal(A=>{A instanceof an&&A.userData.morphTargets&&N.add(A)});Object.assign(t,{metadata:s,materials:f,billboards:y,variants:U,joints:x,jointIssues:b.issues,cameras:I,animator:B,animations:o,animationStats:{mode:c?"gpu":"cpu",...c?{sampleRate:c.sampleRate}:{},frameCount:c?.frameCount||0,clipCount:c?.clips.length||0,morphGroupCount:N.size,estimatedByteLength:a?.estimatedByteLength||0,...a?.fallbackReason?{fallbackReason:a.fallbackReason}:{}},lights:P,punctualLights:R,extensionSupport:k,sceneBounds:C,modelBounds:E,gltfMeshIdToNodeMap:h,gltfNodeIdToNodeMap:d,gltfNodeIndexToNodeMap:p,skins:T,gltf:i}),c&&fL(t,c)}function cb(t){if(!t)return{bounds:null,center:[0,0,0],size:[0,0,0],radius:.5,recommendedOrbitDistance:1};const e=[[t[0][0],t[0][1],t[0][2]],[t[1][0],t[1][1],t[1][2]]],n=[e[1][0]-e[0][0],e[1][1]-e[0][1],e[1][2]-e[0][2]],i=[e[0][0]+n[0]*.5,e[0][1]+n[1]*.5,e[0][2]+n[2]*.5],r=Math.max(n[0],n[1],n[2])*.5,s=Math.max(.5*Math.hypot(n[0],n[1],n[2]),.001);return{bounds:e,center:i,size:n,radius:s,recommendedOrbitDistance:Math.max(Math.max(r,.001)/Math.tan(Math.PI/6)*1.15,s*1.1)}}function gL(t){let e=null;for(const n of t)if(n.bounds){if(!e){e=[[...n.bounds[0]],[...n.bounds[1]]];continue}for(let i=0;i<3;i++)e[0][i]=Math.min(e[0][i],n.bounds[0][i]),e[1][i]=Math.max(e[1][i],n.bounds[1][i])}return cb(e)}const bL={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5124:Int32Array,5125:Uint32Array,5126:Float32Array,5130:Float64Array,5131:kd(),5134:BigInt64Array,5135:BigUint64Array};function lb(t,e){const n=bL[t.componentType];G(n);const i=t.count*t.components*n.BYTES_PER_ELEMENT;return G(i>=0&&i<=e.byteLength),{ArrayType:n,byteLength:i}}function yL(t,e,n){return new Uint8Array(t,e,n).slice().buffer}function od(t,e,n=t.byteOffset||0,i=t.count){const{ArrayType:r}=lb(t,e),o={MAT2:2,MAT3:3,MAT4:4}[t.type],a=o||1,c=t.components/a*t.bytesPerComponent,l=o?Math.ceil(c/4)*4:c,u=e.byteStride||a*l,f=i>0?(i-1)*u+(a-1)*l+c:0;G(n>=0&&n+f<=e.byteLength);const h=e.buffer,d=e.byteOffset||0;G(d>=0&&d+e.byteLength<=h.byteLength);const p=new Uint8Array(h.arrayBuffer,h.byteOffset+d+n,f),m=new Uint8Array(i*t.bytesPerElement);for(let g=0;g<i;g++)for(let y=0;y<a;y++){const v=g*u+y*l,b=g*t.bytesPerElement+y*c;m.set(p.subarray(v,v+c),b)}return new r(m.buffer)}const vL={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_L={5120:1,5121:1,5122:2,5123:2,5124:4,5125:4,5126:4,5130:8,5131:2,5134:8,5135:8},Et={TEXTURE_MAG_FILTER:10240,TEXTURE_MIN_FILTER:10241,TEXTURE_WRAP_S:10242,TEXTURE_WRAP_T:10243,REPEAT:10497,LINEAR:9729,NEAREST_MIPMAP_LINEAR:9986},ad={magFilter:Et.TEXTURE_MAG_FILTER,minFilter:Et.TEXTURE_MIN_FILTER,wrapS:Et.TEXTURE_WRAP_S,wrapT:Et.TEXTURE_WRAP_T},xL={[Et.TEXTURE_MAG_FILTER]:Et.LINEAR,[Et.TEXTURE_MIN_FILTER]:Et.NEAREST_MIPMAP_LINEAR,[Et.TEXTURE_WRAP_S]:Et.REPEAT,[Et.TEXTURE_WRAP_T]:Et.REPEAT};function SL(){return{id:"default-sampler",parameters:xL}}function cd(t){return _L[t]}function ld(t){return vL[t]}class wL{json;buffers=[];images=[];postProcess(e){const{json:n,buffers:i=[],images:r=[]}=e;G(n);const s=Math.max(n.buffers?.length||0,i.length);return this.buffers=Array.from({length:s},(o,a)=>({...n.buffers?.[a]||{},...i[a]||{}})),this.images=r,this.json=this._resolveTree(e.json),this.json.buffers=this.buffers,this.json.gaussianSplatPrimitives=e.gaussianSplatPrimitives,this.json}_resolveTree(e){const n={...e,accessors:e.accessors??[],animations:e.animations??[],buffers:e.buffers??[],bufferViews:e.bufferViews??[],cameras:e.cameras??[],images:e.images??[],materials:e.materials??[],meshes:e.meshes??[],nodes:e.nodes??[],samplers:e.samplers??[],scenes:e.scenes??[],skins:e.skins??[],textures:e.textures??[],extensionsUsed:e.extensionsUsed??[],extensionsRequired:e.extensionsRequired??[]};return this.json=n,e.bufferViews&&(n.bufferViews=e.bufferViews.map((i,r)=>this._resolveBufferView(i,r))),e.cameras&&(n.cameras=e.cameras.map((i,r)=>this._resolveCamera(i,r))),e.images&&(n.images=e.images.map((i,r)=>this._resolveImage(i,r))),n.asset=this._resolveAsset(e.asset),e.samplers&&(n.samplers=e.samplers.map((i,r)=>this._resolveSampler(i,r))),e.textures&&(n.textures=e.textures.map((i,r)=>this._resolveTexture(i,r))),e.accessors&&(n.accessors=e.accessors.map((i,r)=>this._resolveAccessor(i,r))),e.materials&&(n.materials=e.materials.map((i,r)=>this._resolveMaterial(i,r))),e.meshes&&(n.meshes=e.meshes.map((i,r)=>this._resolveMesh(i,r))),e.nodes&&(n.nodes=e.nodes.map((i,r)=>this._resolveNode(i,r)),n.nodes=n.nodes.map(i=>this._resolveNodeChildren(i))),e.skins&&(n.skins=e.skins.map((i,r)=>this._resolveSkin(i,r)),e.nodes?.forEach((i,r)=>{i.skin!==void 0&&(n.nodes[r].skin=this.getSkin(i.skin))})),e.scenes&&(n.scenes=e.scenes.map((i,r)=>this._resolveScene(i,r))),typeof this.json.scene=="number"&&n.scenes&&(n.scene=n.scenes[this.json.scene]),n}getScene(e){return this._get(this.json.scenes,e)}getNode(e){return this._get(this.json.nodes,e)}getSkin(e){return this._get(this.json.skins,e)}getMesh(e){return this._get(this.json.meshes,e)}getMaterial(e){return this._get(this.json.materials,e)}getAccessor(e){const n=this._get(this.json.accessors,e);if(typeof e=="object"){const i=ld(n.type),r=cd(n.componentType);return{...n,components:i,bytesPerComponent:r,bytesPerElement:i*r}}return n}getCamera(e){return this._get(this.json.cameras,e)}getTexture(e){return this._get(this.json.textures,e)}getSampler(e){return this._get(this.json.samplers,e)}getImage(e){return this._get(this.json.images,e)}getBufferView(e){return this._get(this.json.bufferViews,e)}getBuffer(e){return this._get(this.json.buffers,e)}_get(e,n){if(typeof n=="object")return n;const i=e&&e[n];return G(i),i}_resolveAsset(e){return{...e,thumbnail:e.thumbnail!==void 0?this.getImage(e.thumbnail):void 0}}_resolveScene(e,n){return{...e,id:e.id||`scene-${n}`,nodes:(e.nodes||[]).map(i=>this.getNode(i))}}_resolveNode(e,n){const i={...e,id:e?.id||`node-${n}`};return e.mesh!==void 0&&(i.mesh=this.getMesh(e.mesh)),e.camera!==void 0&&(i.camera=this.getCamera(e.camera)),e.skin!==void 0&&(i.skin=this.getSkin(e.skin)),i}_resolveNodeChildren(e){return e.children&&(e.children=e.children.map(n=>this.getNode(n))),e}_resolveSkin(e,n){const i=typeof e.inverseBindMatrices=="number"?this.getAccessor(e.inverseBindMatrices):void 0;return{...e,id:e.id||`skin-${n}`,inverseBindMatrices:i}}_resolveMesh(e,n){const i={...e,id:e.id||`mesh-${n}`,primitives:[]};return e.primitives&&(i.primitives=e.primitives.map((r,s)=>{const o={...r,attributes:{},indices:void 0,material:void 0},a=r.attributes;for(const c in a)o.attributes[c]=this.getAccessor(a[c]);return r.indices!==void 0&&(o.indices=this.getAccessor(r.indices)),r.material!==void 0&&(o.material=this.getMaterial(r.material)),ML(o,i.id,s)})),i}_resolveMaterial(e,n){const i={...e,id:e.id||`material-${n}`};if(i.normalTexture&&(i.normalTexture={...i.normalTexture},i.normalTexture.texture=this.getTexture(i.normalTexture.index)),i.occlusionTexture&&(i.occlusionTexture={...i.occlusionTexture},i.occlusionTexture.texture=this.getTexture(i.occlusionTexture.index)),i.emissiveTexture&&(i.emissiveTexture={...i.emissiveTexture},i.emissiveTexture.texture=this.getTexture(i.emissiveTexture.index)),i.emissiveFactor||(i.emissiveFactor=[0,0,0]),i.pbrMetallicRoughness){i.pbrMetallicRoughness={...i.pbrMetallicRoughness};const r=i.pbrMetallicRoughness;r.baseColorTexture&&(r.baseColorTexture={...r.baseColorTexture},r.baseColorTexture.texture=this.getTexture(r.baseColorTexture.index)),r.metallicRoughnessTexture&&(r.metallicRoughnessTexture={...r.metallicRoughnessTexture},r.metallicRoughnessTexture.texture=this.getTexture(r.metallicRoughnessTexture.index))}return i}_resolveAccessor(e,n){const i=cd(e.componentType),r=ld(e.type),s=i*r,o={...e,id:e.id||`accessor-${n}`,bytesPerComponent:i,components:r,bytesPerElement:s,value:void 0,bufferView:void 0,sparse:void 0};if(e.bufferView!==void 0&&(o.bufferView=this.getBufferView(e.bufferView)),e.value)G(e.value.length===o.count*o.components),o.value=e.sparse?Uint8Array.prototype.slice.call(e.value):e.value;else if(o.bufferView)o.value=od(o,o.bufferView);else{const{ArrayType:a}=lb(o,{byteLength:o.count*o.bytesPerElement});o.value=new a(o.count*o.components)}return e.sparse&&this._applySparseAccessor(o,e.sparse),o}_applySparseAccessor(e,n){const i=TL(n.indices.componentType),r=this._getTypedArrayFromBufferView(i,this.getBufferView(n.indices.bufferView),n.indices.byteOffset||0,n.count),s=od({...e,count:n.count},this.getBufferView(n.values.bufferView),n.values.byteOffset||0,n.count);for(let o=0;o<n.count;o++){const a=Number(r[o]);G(Number.isInteger(a)&&a>=0&&a<e.count);for(let c=0;c<e.components;c++){const l=a*e.components+c,u=o*e.components+c;Reflect.set(e.value,l,s[u])}}}_getTypedArrayFromBufferView(e,n,i,r){const s=r*e.BYTES_PER_ELEMENT;G(i>=0&&s>=0&&i+s<=n.byteLength);const o=n.buffer,a=o.byteOffset+(n.byteOffset||0)+i,c=yL(o.arrayBuffer,a,s);return new e(c)}_resolveTexture(e,n){return{...e,id:e.id||`texture-${n}`,sampler:typeof e.sampler=="number"?this.getSampler(e.sampler):SL(),source:typeof e.source=="number"?this.getImage(e.source):void 0}}_resolveSampler(e,n){const i={id:e.id||`sampler-${n}`,...e,parameters:{}};for(const r of Object.keys(ad)){const s=e[r];s!==void 0&&(i.parameters[ad[r]]=s)}return i}_resolveImage(e,n){return{...e,id:e.id||`image-${n}`,image:this.images[n]??null,bufferView:e.bufferView!==void 0?this.getBufferView(e.bufferView):void 0}}_resolveBufferView(e,n){const i=e.buffer,r=this.buffers[i];G(r),G(r.byteOffset>=0&&r.byteLength>=0&&r.byteOffset+r.byteLength<=r.arrayBuffer.byteLength);const s=e.byteOffset||0;G(s>=0&&e.byteLength>=0&&s+e.byteLength<=r.byteLength);const o=r.byteOffset+s;return{id:`bufferView-${n}`,...e,buffer:this.buffers[i],data:new Uint8Array(r.arrayBuffer,o,e.byteLength)}}_resolveCamera(e,n){return{...e,id:e.id||`camera-${n}`}}}function ML(t,e,n){if(t.mode!==2&&t.mode!==6)return t;const i=t.indices?.value,r=t.indices?.count??AL(t),s=CL(i,r),o=s<=65535?Uint16Array:Uint32Array,a=t.mode===2?EL(i,r,o):LL(i,r,o);return t.mode=t.mode===2?1:4,t.indices={id:`${e}-primitive-${n}-portable-indices`,components:1,bytesPerComponent:o.BYTES_PER_ELEMENT,bytesPerElement:o.BYTES_PER_ELEMENT,componentType:o===Uint16Array?5123:5125,normalized:!1,count:a.length,type:"SCALAR",min:a.length?[IL(a)]:void 0,max:a.length?[s]:void 0,value:a},t}function TL(t){switch(t){case 5121:return Uint8Array;case 5123:return Uint16Array;case 5125:return Uint32Array;default:throw new Error(`Invalid glTF sparse index component type ${t}`)}}function AL(t){const e=Object.values(t.attributes)[0];return G(e),e.count}function CL(t,e){if(!t)return Math.max(0,e-1);let n=0;for(let i=0;i<e;i++)n=Math.max(n,Number(t[i]));return n}function IL(t){let e=1/0;for(const n of t)e=Math.min(e,n);return e}function hr(t,e){return t?Number(t[e]):e}function EL(t,e,n){if(e<2)return new n(0);const i=new n(e*2);for(let r=0;r<e;r++)i[r*2]=hr(t,r),i[r*2+1]=hr(t,(r+1)%e);return i}function LL(t,e,n){const i=Math.max(0,e-2),r=new n(i*3);for(let s=0;s<i;s++)r[s*3]=hr(t,0),r[s*3+1]=hr(t,s+1),r[s*3+2]=hr(t,s+2);return r}function RL(t){return new wL().postProcess(t)}function NL(t){const e=[],n=[],i=[];for(const{positions:r,indices:s,color:o}of t.primitives){const a=Math.floor(r.length/3),c=s?.length??a;if(!c)continue;if(c%3!==0)throw new Error("[l7] model 三角形索引数量必须是 3 的倍数");const l=Float32Array.from(r).subarray(0,a*3),u=[1/0,1/0,1/0],f=[-1/0,-1/0,-1/0];for(let m=0;m<l.length;m++){const g=m%3;u[g]=Math.min(u[g],l[m]),f[g]=Math.max(f[g],l[m])}const h=e.push({type:"VEC3",componentType:5126,count:a,value:l,min:u,max:f})-1,d=n.push({doubleSided:!0,pbrMetallicRoughness:{baseColorFactor:Ct(o??"#b8c2d1"),metallicFactor:0}})-1,p={attributes:{POSITION:h},material:d};s&&(p.indices=e.push({type:"SCALAR",componentType:5125,count:c,value:Uint32Array.from(s)})-1),i.push(p)}return{buffers:[],json:{asset:{version:"2.0"},accessors:e,materials:n,meshes:[{primitives:i}],nodes:[{mesh:0}],scenes:[{nodes:[0]}],scene:0}}}async function PL(t,e,n,i){let r;if(typeof e=="string"){const w=tu().model;if(!w)throw new Error('[l7] 使用模型 URL 前请先 import "@antv/l7/loaders/model"');const I=w.load;r=await I(e,w.GLTFLoader,{core:{fetch:{signal:i}}})}else r=NL(e);i?.throwIfAborted();const s=RL(r),{animation:o}=n;if(o&&!s.animations.some(({name:w})=>w===o))throw new Error(`[l7] glTF 动画不存在：${o}`);const{scenes:a,animator:c,destroy:l}=pL(t,s,{modelOptions:{parameters:{...at,depthFormat:"depth24plus-stencil8"}}}),u=a[r.json.scene??0];o&&c.selectClip(o);const f=performance.now(),[h,d,p]=n.coordinates,[m,g]=Lt([h,Math.max(-wn,Math.min(wn,d))]),[y,v,b]=n.rotation,x=new J().rotateX(Math.PI/2).rotateZ(b).rotateY(v).rotateX(y).scale(n.scale),_=new Set;u.traverse(w=>{w instanceof an&&(w.model.material&&_.add(w.model.material),w.model.shaderInputs.setProps({lighting:{useByteColors:!1,lights:[{type:"ambient",color:[1,1,1],intensity:.55},{type:"directional",color:[1,1,1],direction:[.45,-.65,-1],intensity:1}]}}))});for(const w of _){const I=w.shaderInputs.getUniformValues().pbrMaterial?.baseColorFactor??[1,1,1,1];w.setProps({pbrMaterial:{baseColorFactor:I.map((L,R)=>L*n.color[R])}})}return{draw(w,I){o&&c.setTime(performance.now()-f);const L=I.unitsPerMeter,R=m-Math.round((m-I.centerWorld[0])/512)*512,P=new J(I.viewProjectionMatrix);if(I.projection==="globe"){const[k,T,C]=Ms([h,d]),E=h*Math.PI/180,N=-Math.sin(E),M=Math.cos(E),A=1+p*L;P.translate([k*A,T*A,C*A]).multiplyRight([N,M,0,0,-C*M,C*N,k*M-T*N,0,k,T,C,0,0,0,0,1])}else{const k=I.projection==="simple"?[h,d,p]:[R,g,p*L];P.translate(k)}P.scale(L);const D=P.clone().invert(),B=I.projection?D.transform([0,0,-1,1]):D.transform([0,0,1,0]),U=[B[0]/B[3],B[1]/B[3],B[2]/B[3]];u.traverse((k,{worldMatrix:T})=>{if(!(k instanceof an))return;const C=T.clone().multiplyRight(k.matrix);k.model.shaderInputs.setProps({pbrProjection:{modelMatrix:C,modelViewProjectionMatrix:P.clone().multiplyRight(C),normalMatrix:C.clone().invert().transpose(),camera:U}}),k.draw(w)},{worldMatrix:x})},destroy:l}}class BL{constructor(e){this.pickable=!1,this.scene=null,this.invalidate=()=>{},this.id=He(e,"model-layer"),this.visible=je(e),this.input=e.data;const[n,i,r=0]=e.coordinates;if(![n,i,r].every(Number.isFinite))throw new Error("[l7] model.coordinates 必须是有限经纬度与高程");const s=e.scale??1,o=typeof s=="number"?[s,s,s]:[...s];if(!o.every(Number.isFinite))throw new Error("[l7] model.scale 只能包含有限数字");const[a,c,l,u]=Ct(e.tint??"#ffffff");this.placement={coordinates:[n,i,r],scale:o,rotation:(e.rotation??[0,0,0]).map(f=>f*Math.PI/180),color:[a,c,l,u*ze(e)],animation:typeof e.data=="string"?e.animation:void 0}}async build({device:e,invalidate:n},i){this.destroy(),this.invalidate=n,this.scene=await PL(e,this.input,this.placement,i)}draw(e,n){this.scene&&(this.scene.draw(e,n),this.placement.animation&&this.invalidate())}pick(){return null}destroy(){this.scene?.destroy(),this.scene=null,this.invalidate=()=>{}}}const OL=`#version 300 es
in vec3 a_position;
in vec4 a_color;
uniform vec3 u_anchor;
uniform float u_point_size;
out vec4 v_color;
${St}
void main(void) {
  gl_Position = projectOffset(u_anchor.xy, a_position + vec3(0.0, 0.0, u_anchor.z));
  gl_PointSize = u_point_size * u_dpr;
  v_color = a_color;
}
`,DL=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  float distanceToCenter = length(gl_PointCoord - 0.5);
  if (distanceToCenter > 0.5) discard;
  float edge = 1.0 - smoothstep(0.38, 0.5, distanceToCenter);
  fragColor = vec4(v_color.rgb, v_color.a * edge);
}
`;class FL{constructor(e){this.pickable=!1,this.resources=new Xe,this.chunks=[],this.id=He(e,"point-cloud-layer"),this.visible=je(e);const[n,i,r=0]=e.coordinates;if(![n,i,r].every(Number.isFinite))throw new Error("[l7] point-cloud.coordinates 必须是有限经纬度与高程");this.anchor=[n,i,r],this.pointSize=e.pointDiameter??2,this.input=e.data,this.color=e.fill??"#61dafb",this.opacity=ze(e),this.lod=e.lod??!1}async build({device:e},n){this.resources.destroy();const i=typeof this.input=="string"?await VI(this.input,n):this.input;n?.throwIfAborted();const r=kI(i,this.color,this.opacity);this.chunks.length=0;for(const[s,o]of DI(r,this.lod).entries()){if(o.counts[2]===0)continue;const a=this.resources.add(new qe(e,{id:`${this.id}-${s}`,vs:OL,fs:DL,topology:"point-list",bufferLayout:[{name:"a_position",stepMode:"vertex",format:"float32x3"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:o.counts[2],attributes:{a_position:this.resources.add(e.createBuffer({data:o.positions})),a_color:this.resources.add(e.createBuffer({data:o.colors}))},parameters:{...at,depthWriteEnabled:!0,depthCompare:"less-equal"}}));this.chunks.push({model:a,center:o.center,counts:o.counts})}}draw(e,n){const i={...pt(n),u_anchor:this.anchor,u_point_size:this.pointSize},r=l=>n.project(n.projection==="simple"?[this.anchor[0]+l[0],this.anchor[1]+l[1]]:UI(this.anchor,l)),s=r([0,0,0]),o=r([100,0,0]),a=Math.hypot(o[0]-s[0],o[1]-s[1])/100,c=Math.hypot(n.width,n.height);for(const l of this.chunks){const u=r(l.center);if(u[0]<-64||u[0]>n.width+64||u[1]<-64||u[1]>n.height+64)continue;const f=Math.hypot(u[0]-n.width/2,u[1]-n.height/2)/c,h=l.model;h.props.uniforms=i,h.setVertexCount(this.lod?FI(l.counts,a,f):l.counts[2]),h.draw(e)}}pick(){return null}destroy(){this.resources.destroy(),this.chunks.length=0}}async function ud(t){if(typeof t.id!="string"||t.id.trim().length===0)throw new Error("[l7] 配置式图层必须提供非空 id");switch(t.type){case"point":return new V0(await gt(t.data),t);case"line":return new wo(await gt(t.data),t);case"arc":return new QI(await gt(t.data),t);case"polygon":return new K0(await gt(t.data),t);case"heatmap":return new f2(await gt(t.data),t);case"wind":return new g2(await gt(t.data),t);case"grid":return new v2(await gt(t.data),t);case"hexagon":return new w2(await gt(t.data),t);case"cluster":return new I2(await gt(t.data),t);case"bitmap":return new E2(t);case"icon":return new P2(await gt(t.data),t);case"text":return new G2(await gt(t.data),t);case"mask":return new K2(await gt(t.data),t);case"raster-tile":return new q2(t);case"mvt":return new oE(t);case"cog":return new aE(t);case"trips":return new fE(await gt(t.data),t);case"column":return new pE(await gt(t.data),t);case"terrain":return new mE(t);case"terrain-tile":return new sE(t);case"model":return new BL(t);case"point-cloud":return new FL(t)}throw new Error(`[l7] 不支持的 layer.type：${String(t.type)}`)}class UL{constructor(e){this.options=e,this.entries=[],this.buildController=null,this.queue=Promise.resolve(),this.destroyed=!1}waitForIdle(){return this.queue}add(e,n={}){return this.enqueue(async()=>{if(await this.options.ready(),this.destroyed)throw new Error("[l7] Map 已销毁，不能添加图层");if(this.get(e.id))throw new Error(`[l7] layer.id 重复：${e.id}`);const i=dC(e),r=i?e:await ud(e);if(this.destroyed)throw r.destroy(),new Error("[l7] Map 已销毁，不能添加图层");if(await this.build(r),this.destroyed)throw r.destroy(),new Error("[l7] Map 已销毁，不能添加图层");const s=i?void 0:{...e},{zIndex:o,minVisibleZoom:a,maxVisibleZoom:c}={...s,...n};return this.entries.push({layer:r,config:s,display:{zIndex:o,minVisibleZoom:a,maxVisibleZoom:c}}),this.options.invalidate(),r})}get(e){return this.entries.find(({layer:n})=>n.id===e)?.layer}update(e,n){return this.enqueue(async()=>{if(await this.options.ready(),this.destroyed)throw new Error("[l7] Map 已销毁，不能更新图层");const i=this.entries.find(({layer:d})=>d.id===e);if(!i)throw new Error(`[l7] 图层不存在：${e}`);const{layer:r,config:s,display:o}=i,a=Object.keys(n);if(a.length&&a.every(d=>d==="zIndex"||d==="minVisibleZoom"||d==="maxVisibleZoom"))return i.display={...o,...n},this.options.invalidate(),r;if(!s)throw new Error("[l7] 类式图层不支持 updateLayer，请移除后重新添加");const c={...s,...o,...n,id:s.id,type:s.type},l=await ud(c);if(this.destroyed)throw l.destroy(),new Error("[l7] Map 已销毁，不能更新图层");await this.build(l);try{if(!this.destroyed&&this.entries.includes(i)&&this.options.beforeDestroy?.(r),this.destroyed||!this.entries.includes(i))throw new Error("[l7] 图层更新完成前已被移除")}catch(d){throw l.destroy(),d}const{zIndex:u,minVisibleZoom:f,maxVisibleZoom:h}=c;return i.layer=l,i.config=c,i.display={zIndex:u,minVisibleZoom:f,maxVisibleZoom:h},r.destroy(),this.options.invalidate(),l})}remove(e){const n=this.entries.findIndex(({layer:r})=>r.id===e);if(n<0)return!1;const[{layer:i}]=this.entries.splice(n,1);return this.options.beforeDestroy?.(i),i.destroy(),this.options.invalidate(),!0}visible(e){return this.entries.filter(({layer:n,display:i})=>n.visible&&e>=(i.minVisibleZoom??-1/0)&&e<=(i.maxVisibleZoom??1/0)).sort((n,i)=>(n.display.zIndex??0)-(i.display.zIndex??0)).map(({layer:n})=>n)}destroy(){if(!this.destroyed){this.destroyed=!0,this.buildController?.abort(),this.buildController=null;for(const{layer:e}of this.entries)e.destroy();this.entries.length=0}}enqueue(e){const n=this.queue.then(e);return this.queue=n.then(()=>{},()=>{}),n}async build(e){const n=new AbortController;this.buildController=n;try{await e.build(this.options.context(),n.signal)}catch(i){throw e.destroy(),i}finally{this.buildController=null}}}class VL{constructor(e,n,i,r,s){this.container=e,this.canvas=n,this.provider=i,this.getViewport=r,this.options=s,this.events=new AbortController,this.frame=new vl(()=>this.flush()),this.pointers=new Map,this.gesture="idle",this.touchStart=[],this.touching=!1,this.moved=!1,this.lastTouchZoom=-1/0,this.onDown=a=>{if(this.ignores(a))return;const c=a.pointerType==="touch";if(c&&!this.touchEnabled||this.pointers.size&&(!c||!this.touching||this.pointers.size===2))return;const l=a.button===2||a.button===0&&a.ctrlKey;if(!(!c&&(l?this.options.dragRotate===!1:a.button!==0))){if(this.frame.renderNow(),this.pointers.size)this.gesture="touch",this.touchMode=void 0,this.moved=!0,this.tap=void 0;else if(this.moved=!1,this.touching=c,this.gesture=l?"rotate":this.options.dragPan===!1||c&&this.options.cooperativeGestures?"idle":"pan",!c&&this.gesture==="idle")return;this.pointers.set(a.pointerId,this.pixel(a)),this.gesture==="touch"&&(this.touchStart=[...this.pointers.values()]),(!c||!this.options.cooperativeGestures||this.pointers.size>1)&&this.container.setPointerCapture(a.pointerId)}},this.onMove=a=>{const c=this.pointers.get(a.pointerId);if(!c||this.gesture==="idle")return;const l=this.pixel(a);if(!this.moved&&Math.hypot(l[0]-c[0],l[1]-c[1])<3*this.dpr)return;this.moved=!0,this.pending&&this.pending.gesture!==this.gesture&&this.frame.renderNow();const u=this.pending?.from??[...this.pointers.values()];this.pointers.set(a.pointerId,l),this.pending={from:u,to:[...this.pointers.values()],gesture:this.gesture},this.frame.invalidate()},this.onCancel=a=>{this.finish(a)&&(this.tap=void 0)},this.onUp=a=>{const c=this.pointers.get(a.pointerId);if(!this.finish(a)||!this.touching||this.options.doubleClickZoom===!1)return;const l=this.pixel(a);if(this.moved||this.pointers.size||c&&Math.hypot(l[0]-c[0],l[1]-c[1])>10*this.dpr){this.tap=void 0;return}const u=performance.now();this.tap&&u-this.tap.time<300&&Math.hypot(l[0]-this.tap.pixel[0],l[1]-this.tap.pixel[1])<24*this.dpr?(this.tap=void 0,this.moved=!0,this.lastTouchZoom=u,this.zoomBy(1,l)):this.tap={pixel:l,time:u}},this.onClick=a=>{!this.moved||a.detail===0||this.ignores(a)||(this.moved=!1,a.preventDefault(),a.stopImmediatePropagation())},this.onContextMenu=a=>{this.ignores(a)||a.preventDefault()},this.onTouchMove=a=>{this.pointers.size===2&&(this.options.touchZoomRotate!==!1||this.options.touchPitch!==!1)&&!this.ignores(a)&&a.preventDefault()},this.onWheel=a=>{if(this.ignores(a)||this.options.cooperativeGestures&&!a.ctrlKey&&!a.metaKey)return;a.preventDefault();const c=a.deltaMode===1?16:a.deltaMode===2?this.container.clientHeight:1;this.zoomBy(-a.deltaY*c*.002,this.pixel(a))},this.onDoubleClick=a=>{this.ignores(a)||performance.now()-this.lastTouchZoom<300||(a.preventDefault(),this.zoomBy(a.shiftKey?-1:1,this.pixel(a)))},this.previousTouchAction=e.style.touchAction;const{signal:o}=this.events;this.touchEnabled=s.dragPan!==!1||s.touchZoomRotate!==!1||s.touchPitch!==!1||s.doubleClickZoom!==!1,this.touchEnabled&&(e.style.touchAction=s.cooperativeGestures?"pan-x pan-y":"none"),e.addEventListener("pointerdown",this.onDown,{signal:o}),e.addEventListener("pointermove",this.onMove,{signal:o}),e.addEventListener("pointerup",this.onUp,{signal:o}),e.addEventListener("pointercancel",this.onCancel,{signal:o}),e.addEventListener("lostpointercapture",this.onCancel,{signal:o}),e.addEventListener("click",this.onClick,{signal:o,capture:!0}),s.dragRotate!==!1&&e.addEventListener("contextmenu",this.onContextMenu,{signal:o}),s.scrollZoom!==!1&&e.addEventListener("wheel",this.onWheel,{signal:o,passive:!1}),s.doubleClickZoom!==!1&&e.addEventListener("dblclick",this.onDoubleClick,{signal:o}),s.cooperativeGestures&&this.touchEnabled&&e.addEventListener("touchmove",this.onTouchMove,{signal:o,passive:!1})}destroy(){this.events.abort(),this.frame.destroy();for(const e of this.pointers.keys())this.container.hasPointerCapture(e)&&this.container.releasePointerCapture(e);this.pointers.clear(),this.container.style.touchAction=this.previousTouchAction}get dpr(){return this.getViewport()?.dpr??1}ignores(e){return e.defaultPrevented||cc(e.target,this.container)}pixel(e){return ac(e,this.container,this.canvas)}finish(e){return this.pointers.delete(e.pointerId)?(this.pointers.size&&(this.gesture=this.options.dragPan===!1||this.options.cooperativeGestures?"idle":"pan"),!0):!1}zoomBy(e,n){this.frame.renderNow();const{zoom:i}=this.provider.getCameraState(),r=Math.max(-10,Math.min(24,i+e));r!==i&&this.changeCamera({zoom:r},n,n)}flush(){const e=this.pending;if(this.pending=void 0,!e)return;const{from:n,to:i,gesture:r}=e;if(r==="touch")this.moveTouch(n,i);else if(r==="pan")this.changeCamera({},n[0],i[0]);else if(r==="rotate"){const{bearing:s,pitch:o}=this.provider.getCameraState();this.changeCamera({bearing:s+(i[0][0]-n[0][0])*.35/this.dpr,pitch:o-(i[0][1]-n[0][1])*.35/this.dpr})}}moveTouch(e,[n,i]){const[r,s]=this.touchMode?e:this.touchStart;if(!this.touchMode){const b=Math.hypot(n[0]-r[0],n[1]-r[1]),x=Math.hypot(i[0]-s[0],i[1]-s[1]);if(Math.max(b,x)<5*this.dpr||Math.min(b,x)<2*this.dpr&&Math.max(b,x)<16*this.dpr)return}const{zoom:o,bearing:a,pitch:c}=this.provider.getCameraState(),l=Math.hypot(s[0]-r[0],s[1]-r[1]),u=Math.hypot(i[0]-n[0],i[1]-n[1]),f=Math.atan2(s[1]-r[1],s[0]-r[0]),d=Math.atan2(i[1]-n[1],i[0]-n[0])-f,p=Math.atan2(Math.sin(d),Math.cos(d)),m=n[1]-r[1],g=i[1]-s[1],y=Math.min(Math.abs(m),Math.abs(g)),v=m*g>0&&y>Math.max(Math.abs(n[0]-r[0]),Math.abs(i[0]-s[0]),Math.abs(u-l),Math.abs(p)*l);this.touchMode||(v&&this.options.touchPitch!==!1?this.touchMode="pitch":this.options.touchZoomRotate!==!1&&(this.touchMode="zoom")),this.touchMode==="pitch"?this.changeCamera({pitch:c-(m+g)*.2/this.dpr}):this.touchMode==="zoom"&&l>0&&u>0&&this.changeCamera({zoom:Math.max(-10,Math.min(24,o+Math.log2(u/l))),bearing:a-p*180/Math.PI},[(r[0]+s[0])/2,(r[1]+s[1])/2],[(n[0]+i[0])/2,(n[1]+i[1])/2])}changeCamera(e,n,i){const r=this.provider.getCameraState(),s={...r,...e};s.pitch=Math.max(0,Math.min(85,s.pitch));const o=this.getViewport();if(o&&n&&i){const a=Object.keys(e).length?this.provider.createViewport(o.width,o.height,o.dpr,s):o;Object.assign(s,pC(o,a,n,i,s))}(s.longitude!==r.longitude||s.latitude!==r.latitude||s.zoom!==r.zoom||s.pitch!==r.pitch||s.bearing!==r.bearing)&&this.provider.setCameraState(s)}}let kL=class{constructor(e){this.detach=[],this.components=new globalThis.Map,this.provider=null,this.ownsProvider=!0,this.basemapInstance=null,this.renderer=null,this.viewport=null,this.globeSurface=null,this.resizeObserver=null,this.hovered=null,this.destroyed=!1,this.dpr=1,this.onCameraChange=()=>{!this.renderer||!this.provider||this.scheduler.renderNow()},this.render=()=>{const o=this.renderer,a=this.provider;if(!o||!a)return;const[c,l]=this.canvasSize();o.device.getCanvasContext().setDrawingBufferSize(c,l);const u=a.createViewport?a.createViewport(c,l,this.dpr):new fn(a.getCameraState(),c,l,this.dpr);this.viewport=u;const f=this.layerManager.visible(u.zoom);hT(f,u);for(const h of this.components.values())h.refresh(u);if(o.render(h=>{u instanceof xi&&(this.globeSurface??=new BM(o.device),this.globeSurface.draw(h,u));const d=f.filter(p=>p.maskTargets&&p.drawMask);for(const p of f){if(p.maskTargets&&p.drawMask){p.draw(h,u);continue}const m=d.find(g=>g.maskTargets?.includes(p.id));if(!m){p.draw(h,u);continue}h.setParameters({stencilReference:1}),m.drawMask(h,u),h.setParameters({stencilReference:m.maskMode==="outside"?0:1}),p.draw(h,u),h.setParameters({stencilReference:0}),m.drawMask(h,u)}}),this.hovered&&!f.includes(this.hovered.layer)){const{layer:h}=this.hovered;this.hovered=null,h.onHover?.(null)}},this.beforeLayerDestroy=o=>{this.hovered?.layer===o&&(this.hovered=null,o.onHover?.(null))},this.mapInput=e.map;const n=e.map;let i;if(La(n)){if(i=pb(n),!(i instanceof HTMLElement))throw new Error("[l7] 底图实例的容器不可用")}else i=dT(e.container);this.container=i,getComputedStyle(i).position==="static"&&(i.style.position="relative");const r=document.createElement("canvas");r.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;",this.canvas=r,this.scheduler=new vl(this.render),this.layerManager=new UL({ready:()=>this.readyPromise,context:()=>this.layerContext(),invalidate:this.scheduler.invalidate,beforeDestroy:this.beforeLayerDestroy}),this.attachEvents(),window.addEventListener("resize",this.scheduler.invalidate),this.detach.push(()=>window.removeEventListener("resize",this.scheduler.invalidate));const s=this.init();s.catch(o=>console.error("[l7] Map init failed:",o)),this.readyPromise=s}get ready(){return this.readyPromise}get instance(){return this.basemapInstance}getContainer(){return this.container}async exportImage(){if(await this.layerManager.waitForIdle(),await this.readyPromise,!this.provider)throw new Error("[l7] Map 已销毁，不能导出图片");const e=this.provider.getCanvas?.();if(this.basemapInstance&&(!e?.width||!e.height))throw new Error("[l7] 底图画布不可用，不能导出图片");this.scheduler.renderNow();const n=document.createElement("canvas");n.width=this.canvas.width,n.height=this.canvas.height;const i=n.getContext("2d");if(!i)throw new Error("[l7] 无法创建图片导出画布");return e&&i.drawImage(e,0,0,n.width,n.height),i.drawImage(this.canvas,0,0),new Promise((r,s)=>{n.toBlob(o=>{o?r(o):s(new Error("[l7] 无法编码 PNG 图片"))},"image/png")})}canSetCamera(){return!!this.provider?.setCameraState}async addComponent(e){if(await this.readyPromise,this.destroyed)throw new Error("[l7] Map 已销毁，不能添加组件");if(e.type!=="control"&&e.type!=="popup"&&e.type!=="scale")throw new Error(`[l7] 不支持的组件类型：${e.type}`);if(this.components.has(e.id))throw new Error(`[l7] component.id 重复：${e.id}`);this.controlOverlay??=iT(this.container);const n=e.type==="control"?new oT(this,this.controlOverlay,e,this.initialCamera):e.type==="popup"?new aT(this,this.controlOverlay,e):new cT(this.controlOverlay,e,this.viewport);return this.components.set(n.id,n),n}getComponent(e){return this.components.get(e)}async updateComponent(e,n){await this.readyPromise;const i=this.components.get(e);if(!i)throw new Error(`[l7] 组件不存在：${e}`);return i.update(n),i}removeComponent(e){const n=this.components.get(e);return n?(this.components.delete(e),n.destroy(),!0):!1}getCamera(){if(!this.provider)throw new Error("[l7] 相机尚不可用，请等待 map.ready");return this.provider.getCameraState()}getProjection(){if(!this.viewport)throw new Error("[l7] 视口尚不可用，请等待 map.ready");return this.viewport.projection??"mercator"}setProjection(e){if(!this.provider)throw new Error("[l7] 视口尚不可用，请等待 map.ready");if(!(this.provider instanceof Hs))throw new Error("[l7] setProjection 仅支持 L7 内置经纬度视图");this.provider.setProjection(e)}setCamera(e){const n=this.provider;if(!n)throw new Error("[l7] 相机尚不可用，请等待 map.ready");if(!n.setCameraState)throw new Error("[l7] 当前相机提供者不支持设置相机");const i=this.viewport;n.setCameraState(e),i===this.viewport&&this.onCameraChange()}getCenter(){const{longitude:e,latitude:n}=this.getCamera();return[e,n]}setCenter([e,n]){this.setCamera({longitude:e,latitude:n})}getZoom(){return this.getCamera().zoom}setZoom(e){this.setCamera({zoom:e})}getBearing(){return this.getCamera().bearing}setBearing(e){this.setCamera({bearing:e})}getPitch(){return this.getCamera().pitch}setPitch(e){this.setCamera({pitch:e})}fitBounds(e,{padding:n=0}={}){if(!this.viewport)throw new Error("[l7] 视口尚不可用，请等待 map.ready");this.setCamera(mC(e,this.viewport,n))}project(e){const n=this.viewport;if(!n||(n.projectDepth?.(e)??0)>1)return null;const[i,r]=n.project(e);return[i/n.dpr,r/n.dpr]}unproject([e,n]){const i=this.viewport;if(!i)return null;const r=i.unproject([e*i.dpr,n*i.dpr]);return Number.isFinite(r[0])&&Number.isFinite(r[1])?r:null}canvasSize(){return this.dpr=window.devicePixelRatio||1,[Math.max(1,Math.round(this.canvas.clientWidth*this.dpr)),Math.max(1,Math.round(this.canvas.clientHeight*this.dpr))]}async init(){const e=await tT(this.container,this.mapInput);if(this.destroyed){e.ownsProvider&&e.provider.destroy?.();return}this.container.appendChild(this.canvas),[this.canvas.width,this.canvas.height]=this.canvasSize();const n=await bl.create(this.canvas,e.backgroundColor);if(this.destroyed){n.device.destroy(),e.ownsProvider&&e.provider.destroy?.();return}if(this.provider=e.provider,this.initialCamera={...e.provider.getCameraState()},this.ownsProvider=e.ownsProvider,this.basemapInstance=e.instance,this.renderer=n,this.provider.onCameraChange(this.onCameraChange),this.scheduler.renderNow(),e.provider instanceof Hs&&e.navigation&&e.navigation.interactive!==!1){const s=new VL(this.container,this.canvas,e.provider,()=>this.viewport,e.navigation);this.detach.push(()=>s.destroy())}this.resizeObserver=new ResizeObserver(()=>this.scheduler.renderNow()),this.resizeObserver.observe(this.canvas);let i=window.matchMedia(`(resolution: ${this.dpr}dppx)`);const r=()=>{i=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),i.addEventListener("change",r,{once:!0}),this.scheduler.invalidate()};i.addEventListener("change",r,{once:!0}),this.detach.push(()=>i.removeEventListener("change",r))}addLayer(e,n={}){return this.layerManager.add(e,n)}getLayer(e){return this.layerManager.get(e)}updateLayer(e,n){return this.layerManager.update(e,n)}setData(e,n){return this.updateLayer(e,{data:n})}setFeatureStates(e,n){const i=this.getLayer(e);if(!i?.setFeatureStates)throw new Error(`[l7] 图层不存在或不支持要素状态：${e}`);i.setFeatureStates(n);const r=this.hovered;r?.layer===i&&r.featureId!==void 0&&n.get(r.featureId)?.visible===!1&&this.beforeLayerDestroy(i)}removeLayer(e){return this.layerManager.remove(e)}pick(e){if(!this.viewport)return null;const n=this.layerManager.visible(this.viewport.zoom),i=n.filter(r=>r.maskTargets&&r.containsMaskPoint);for(let r=n.length-1;r>=0;r--){const s=n[r];if(!s.pickable)continue;const o=i.find(c=>c.maskTargets?.includes(s.id));if(o){const c=o.containsMaskPoint(e,this.viewport);if(o.maskMode==="outside"&&c||o.maskMode!=="outside"&&!c)continue}const a=s.pick(e,this.viewport);if(a!==null){const c=s.getFeatureId?.(a)??s.data?.featureIds?.[a];return{layer:s,featureIndex:a,...c!==void 0&&{featureId:c},x:e[0],y:e[1],properties:s.getFeatureProperties?s.getFeatureProperties(a):s.data?Ur(s.data,a):null}}}return null}destroy(){if(!this.destroyed){this.destroyed=!0;for(const e of this.components.values())e.destroy();this.components.clear(),this.controlOverlay?.remove(),this.controlOverlay=void 0,this.scheduler.destroy(),this.resizeObserver?.disconnect();for(const e of this.detach)e();this.detach.length=0,this.provider?.offCameraChange(this.onCameraChange),this.ownsProvider&&this.provider?.destroy?.(),this.provider=null,this.viewport=null,this.hovered=null,this.layerManager.destroy(),this.globeSurface?.destroy(),this.renderer?.device.destroy(),this.canvas.remove()}}layerContext(){if(!this.renderer||!this.viewport)throw new Error("[l7] 图层运行时尚未就绪");return{device:this.renderer.device,viewport:this.viewport,invalidate:this.scheduler.invalidate}}attachEvents(){const e=r=>{if(cc(r.target,this.container)){i();return}const s=this.pick(ac(r,this.container,this.canvas));if(!(s?.layer!==this.hovered?.layer||s?.featureIndex!==this.hovered?.featureIndex))return;const a=this.hovered;this.hovered=s,a?.layer.onHover?.(null),s?.layer.onHover?.(s)},n=r=>{if(cc(r.target,this.container))return;const s=this.pick(ac(r,this.container,this.canvas));s&&s.layer.onClick?.(s)},i=()=>{const r=this.hovered;this.hovered=null,r?.layer.onHover?.(null)};this.container.addEventListener("mousemove",e),this.container.addEventListener("click",n),this.container.addEventListener("mouseleave",i),this.detach.push(()=>this.container.removeEventListener("mousemove",e)),this.detach.push(()=>this.container.removeEventListener("click",n)),this.detach.push(()=>this.container.removeEventListener("mouseleave",i))}};const $L={type:"FeatureCollection",features:ub.map(([t,e])=>({geometry:{type:"LineString",coordinates:[Ea[t],Ea[e]]}}))},GL={type:"FeatureCollection",features:Ea.map(t=>({geometry:{type:"Point",coordinates:t}}))};function fd(t){const{clientWidth:e,clientHeight:n}=t,i=Math.min(Math.max(e*.95,620),n*2.1);return Math.log2(i/512)}async function zL(t){const e=new kL({container:t,map:{type:"none",center:[5,22],zoom:fd(t),wrapLongitude:!1}});try{await e.addLayer({id:"hero-land",type:"polygon",data:"/world-land.geojson",fill:"#28292a"}),await e.addLayer({id:"hero-routes",type:"arc",data:$L,stroke:"#86cabb",strokeWidth:1.1,opacity:.63}),await e.addLayer({id:"hero-cities",type:"point",data:GL,fill:"#c1f2e4",radius:2.7}),await e.addComponent({id:"hero-control",type:"control",position:"bottom-right",offsetX:-20,offsetY:-20,buttons:["zoom-in","zoom-out","reset-view"]}),await e.addComponent({id:"hero-scale",type:"scale",position:"bottom-left",offsetX:20,offsetY:-20})}catch(r){throw e.destroy(),r}const n=r=>r.stopImmediatePropagation();t.addEventListener("wheel",n,{capture:!0,passive:!0}),t.style.touchAction="pan-y pinch-zoom";const i=new ResizeObserver(()=>e.setZoom(fd(t)));i.observe(t),window.addEventListener("pagehide",r=>{r.persisted||(t.removeEventListener("wheel",n,!0),i.disconnect(),e.destroy())})}const rR=Object.freeze(Object.defineProperty({__proto__:null,mountHeroMap:zL},Symbol.toStringTag,{value:"Module"}));export{j as B,st as D,Ft as R,zc as S,fe as T,Xy as a,qL as b,Vd as c,YL as d,ZL as e,XL as f,G as g,bi as h,io as i,Lr as j,Qv as k,O as l,$d as m,KL as n,zv as o,JL as p,j_ as q,a1 as r,QL as s,Yt as t,ro as u,gi as v,Bs as w,nR as x,tR as y,rR as z};
