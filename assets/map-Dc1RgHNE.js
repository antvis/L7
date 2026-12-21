const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/webgl-device-C84rdWEK.js","assets/preload-helper-BXl3LOEh.js"])))=>i.map(i=>d[i]);
import{_ as Eu}from"./preload-helper-BXl3LOEh.js";function U(n,e,t=Error){if(!n)throw new t(`[l7] ${e}`)}const Zb=["getCenter","getZoom","getBearing","getPitch","getContainer","on","off"],Jb=["getCenter","getZoom","getRotation","getPitch","getContainer","on","off"];function Ur(n,e){if(typeof n!="object"||n===null)return!1;const t=n;return e.every(i=>typeof t[i]=="function")}function Bd(n){return Ur(n,Zb)}function Od(n){return Ur(n,Jb)}function Dd(n){return Ur(n,["getContainer","getCenter","getZoom","getHeading","getTilt","setCenter","setZoom","setHeading","setTilt","addEventListener","removeEventListener"])}function Fd(n){return Od(n)&&Ur(n,["projectToContainer","setCenter","setZoom","setRotation","setPitch"])}function jc(n){return Ur(n,["getDiv","getCenter","getZoom","getHeading","getTilt","moveCamera","addListener"])}function $a(n){return Fd(n)||Bd(n)||Od(n)||Dd(n)||jc(n)}function Qb(n){return jc(n)?n.getDiv():n.getContainer()}const ey={EPSILON:1e-12,debug:!1,precision:4,printTypes:!1,printDegrees:!1,printRowMajor:!0,_cartographicRadians:!1};globalThis.mathgl=globalThis.mathgl||{config:{...ey}};const Ft=globalThis.mathgl.config;function ty(n,{precision:e=Ft.precision}={}){return n=ny(n),`${parseFloat(n.toPrecision(e))}`}function Gs(n){return Array.isArray(n)||ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ud(n,e,t){const i=Ft.EPSILON;try{if(n===e)return!0;if(Gs(n)&&Gs(e)){if(n.length!==e.length)return!1;for(let r=0;r<n.length;++r)if(!Ud(n[r],e[r]))return!1;return!0}return n&&n.equals?n.equals(e):e&&e.equals?e.equals(n):typeof n=="number"&&typeof e=="number"?Math.abs(n-e)<=Ft.EPSILON*Math.max(1,Math.abs(n),Math.abs(e)):!1}finally{Ft.EPSILON=i}}function ny(n){return Math.round(n/Ft.EPSILON)*Ft.EPSILON}class Wc extends Array{clone(){return new this.constructor().copy(this)}fromArray(e,t=0){for(let i=0;i<this.ELEMENTS;++i)this[i]=e[i+t];return this.check()}toArray(e=[],t=0){for(let i=0;i<this.ELEMENTS;++i)e[t+i]=this[i];return e}toObject(e){return e}from(e){return Array.isArray(e)?this.copy(e):this.fromObject(e)}to(e){return e===this?this:Gs(e)?this.toArray(e):this.toObject(e)}toTarget(e){return e?this.to(e):this}toString(){return this.formatString(Ft)}formatString(e){let t="";for(let i=0;i<this.ELEMENTS;++i)t+=(i>0?", ":"")+ty(this[i],e);return`${e.printTypes?this.constructor.name:""}[${t}]`}equals(e){if(!e||this.length!==e.length)return!1;for(let t=0;t<this.ELEMENTS;++t)if(!Ud(this[t],e[t]))return!1;return!0}exactEquals(e){if(!e||this.length!==e.length)return!1;for(let t=0;t<this.ELEMENTS;++t)if(this[t]!==e[t])return!1;return!0}negate(){for(let e=0;e<this.ELEMENTS;++e)this[e]=-this[e];return this.check()}lerp(e,t,i){if(i===void 0)return this.lerp(this,e,t);for(let r=0;r<this.ELEMENTS;++r){const s=e[r],o=typeof t=="number"?t:t[r];this[r]=s+i*(o-s)}return this.check()}min(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=Math.min(e[t],this[t]);return this.check()}max(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=Math.max(e[t],this[t]);return this.check()}clamp(e,t){for(let i=0;i<this.ELEMENTS;++i)this[i]=Math.min(Math.max(this[i],e[i]),t[i]);return this.check()}add(...e){for(const t of e)for(let i=0;i<this.ELEMENTS;++i)this[i]+=t[i];return this.check()}subtract(...e){for(const t of e)for(let i=0;i<this.ELEMENTS;++i)this[i]-=t[i];return this.check()}scale(e){if(typeof e=="number")for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;else for(let t=0;t<this.ELEMENTS&&t<e.length;++t)this[t]*=e[t];return this.check()}multiplyByScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;return this.check()}check(){if(Ft.debug&&!this.validate())throw new Error(`math.gl: ${this.constructor.name} some fields set to invalid numbers'`);return this}validate(){let e=this.length===this.ELEMENTS;for(let t=0;t<this.ELEMENTS;++t)e=e&&Number.isFinite(this[t]);return e}}function iy(n,e){if(n.length!==e)return!1;for(let t=0;t<n.length;++t)if(!Number.isFinite(n[t]))return!1;return!0}function ot(n){if(!Number.isFinite(n))throw new Error(`Invalid number ${JSON.stringify(n)}`);return n}function Ps(n,e,t=""){if(Ft.debug&&!iy(n,e))throw new Error(`math.gl: ${t} some fields set to invalid numbers'`);return n}class Vd extends Wc{toString(){let e="[";if(Ft.printRowMajor){e+="row-major:";for(let t=0;t<this.RANK;++t)for(let i=0;i<this.RANK;++i)e+=` ${this[i*this.RANK+t]}`}else{e+="column-major:";for(let t=0;t<this.ELEMENTS;++t)e+=` ${this[t]}`}return e+="]",e}getElementIndex(e,t){return t*this.RANK+e}getElement(e,t){return this[t*this.RANK+e]}setElement(e,t,i){return this[t*this.RANK+e]=ot(i),this}getColumn(e,t=new Array(this.RANK).fill(-0)){const i=e*this.RANK;for(let r=0;r<this.RANK;++r)t[r]=this[i+r];return t}setColumn(e,t){const i=e*this.RANK;for(let r=0;r<this.RANK;++r)this[i+r]=t[r];return this}}function Lu(n,e){if(!n)throw new Error(`math.gl assertion ${e}`)}let ry=class extends Wc{get x(){return this[0]}set x(e){this[0]=ot(e)}get y(){return this[1]}set y(e){this[1]=ot(e)}len(){return Math.sqrt(this.lengthSquared())}magnitude(){return this.len()}lengthSquared(){let e=0;for(let t=0;t<this.ELEMENTS;++t)e+=this[t]*this[t];return e}magnitudeSquared(){return this.lengthSquared()}distance(e){return Math.sqrt(this.distanceSquared(e))}distanceSquared(e){let t=0;for(let i=0;i<this.ELEMENTS;++i){const r=this[i]-e[i];t+=r*r}return ot(t)}dot(e){let t=0;for(let i=0;i<this.ELEMENTS;++i)t+=this[i]*e[i];return ot(t)}normalize(){const e=this.magnitude();if(e!==0)for(let t=0;t<this.ELEMENTS;++t)this[t]/=e;return this.check()}multiply(...e){for(const t of e)for(let i=0;i<this.ELEMENTS;++i)this[i]*=t[i];return this.check()}divide(...e){for(const t of e)for(let i=0;i<this.ELEMENTS;++i)this[i]/=t[i];return this.check()}lengthSq(){return this.lengthSquared()}distanceTo(e){return this.distance(e)}distanceToSquared(e){return this.distanceSquared(e)}getComponent(e){return Lu(e>=0&&e<this.ELEMENTS,"index is out of range"),ot(this[e])}setComponent(e,t){return Lu(e>=0&&e<this.ELEMENTS,"index is out of range"),this[e]=t,this.check()}addVectors(e,t){return this.copy(e).add(t)}subVectors(e,t){return this.copy(e).subtract(t)}multiplyVectors(e,t){return this.copy(e).multiply(t)}addScaledVector(e,t){for(let i=0;i<this.ELEMENTS;++i)this[i]+=e[i]*t;return this.check()}};const $e=1e-6;let za=typeof Float32Array<"u"?Float32Array:Array;function Ru(n,e,t){return n[0]=e[0]+t[0],n[1]=e[1]+t[1],n}function sy(n,e){return n[0]=-e[0],n[1]=-e[1],n}function kd(n,e,t,i){const r=e[0],s=e[1];return n[0]=r+i*(t[0]-r),n[1]=s+i*(t[1]-s),n}function oy(n,e,t){const i=e[0],r=e[1];return n[0]=t[0]*i+t[3]*r+t[6],n[1]=t[1]*i+t[4]*r+t[7],n}function ay(n,e,t){const i=e[0],r=e[1];return n[0]=t[0]*i+t[4]*r+t[12],n[1]=t[1]*i+t[5]*r+t[13],n}function cy(n,e,t){const i=e[0],r=e[1],s=t[3]*i+t[7]*r||1;return n[0]=(t[0]*i+t[4]*r)/s,n[1]=(t[1]*i+t[5]*r)/s,n}function Gd(n,e,t){const i=e[0],r=e[1],s=e[2],o=t[3]*i+t[7]*r+t[11]*s||1;return n[0]=(t[0]*i+t[4]*r+t[8]*s)/o,n[1]=(t[1]*i+t[5]*r+t[9]*s)/o,n[2]=(t[2]*i+t[6]*r+t[10]*s)/o,n}function ly(n,e,t){const i=e[0],r=e[1];return n[0]=t[0]*i+t[2]*r,n[1]=t[1]*i+t[3]*r,n[2]=e[2],n}function uy(n,e,t){const i=e[0],r=e[1],s=e[2];return n[0]=t[0]*i+t[3]*r+t[6]*s,n[1]=t[1]*i+t[4]*r+t[7]*s,n[2]=t[2]*i+t[5]*r+t[8]*s,n[3]=e[3],n}function hy(){const n=new za(3);return za!==Float32Array&&(n[0]=0,n[1]=0,n[2]=0),n}function fy(n){const e=n[0],t=n[1],i=n[2];return Math.sqrt(e*e+t*t+i*i)}function Pu(n,e,t){const i=new za(3);return i[0]=n,i[1]=e,i[2]=t,i}function dy(n,e,t){return n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n}function py(n,e,t){return n[0]=e[0]*t[0],n[1]=e[1]*t[1],n[2]=e[2]*t[2],n}function my(n,e){return n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n}function gy(n,e){const t=e[0],i=e[1],r=e[2];let s=t*t+i*i+r*r;return s>0&&(s=1/Math.sqrt(s)),n[0]=e[0]*s,n[1]=e[1]*s,n[2]=e[2]*s,n}function $d(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]}function Ns(n,e,t){const i=e[0],r=e[1],s=e[2],o=t[0],a=t[1],c=t[2];return n[0]=r*c-s*a,n[1]=s*o-i*c,n[2]=i*a-r*o,n}function zd(n,e,t){const i=e[0],r=e[1],s=e[2];let o=t[3]*i+t[7]*r+t[11]*s+t[15];return o=o||1,n[0]=(t[0]*i+t[4]*r+t[8]*s+t[12])/o,n[1]=(t[1]*i+t[5]*r+t[9]*s+t[13])/o,n[2]=(t[2]*i+t[6]*r+t[10]*s+t[14])/o,n}function Hd(n,e,t){const i=e[0],r=e[1],s=e[2];return n[0]=i*t[0]+r*t[3]+s*t[6],n[1]=i*t[1]+r*t[4]+s*t[7],n[2]=i*t[2]+r*t[5]+s*t[8],n}function by(n,e,t){const i=t[0],r=t[1],s=t[2],o=t[3],a=e[0],c=e[1],l=e[2];let u=r*l-s*c,h=s*a-i*l,f=i*c-r*a,d=r*f-s*h,p=s*u-i*f,m=i*h-r*u;const g=o*2;return u*=g,h*=g,f*=g,d*=2,p*=2,m*=2,n[0]=a+u+d,n[1]=c+h+p,n[2]=l+f+m,n}function yy(n,e,t,i){const r=[],s=[];return r[0]=e[0]-t[0],r[1]=e[1]-t[1],r[2]=e[2]-t[2],s[0]=r[0],s[1]=r[1]*Math.cos(i)-r[2]*Math.sin(i),s[2]=r[1]*Math.sin(i)+r[2]*Math.cos(i),n[0]=s[0]+t[0],n[1]=s[1]+t[1],n[2]=s[2]+t[2],n}function vy(n,e,t,i){const r=[],s=[];return r[0]=e[0]-t[0],r[1]=e[1]-t[1],r[2]=e[2]-t[2],s[0]=r[2]*Math.sin(i)+r[0]*Math.cos(i),s[1]=r[1],s[2]=r[2]*Math.cos(i)-r[0]*Math.sin(i),n[0]=s[0]+t[0],n[1]=s[1]+t[1],n[2]=s[2]+t[2],n}function _y(n,e,t,i){const r=[],s=[];return r[0]=e[0]-t[0],r[1]=e[1]-t[1],r[2]=e[2]-t[2],s[0]=r[0]*Math.cos(i)-r[1]*Math.sin(i),s[1]=r[0]*Math.sin(i)+r[1]*Math.cos(i),s[2]=r[2],n[0]=s[0]+t[0],n[1]=s[1]+t[1],n[2]=s[2]+t[2],n}function xy(n,e){const t=n[0],i=n[1],r=n[2],s=e[0],o=e[1],a=e[2],c=Math.sqrt((t*t+i*i+r*r)*(s*s+o*o+a*a)),l=c&&$d(n,e)/c;return Math.acos(Math.min(Math.max(l,-1),1))}const Sy=py,wy=fy,Xo=[0,0,0];let ss;class _e extends ry{static get ZERO(){return ss||(ss=new _e(0,0,0),Object.freeze(ss)),ss}constructor(e=0,t=0,i=0){super(-0,-0,-0),arguments.length===1&&Gs(e)?this.copy(e):(Ft.debug&&(ot(e),ot(t),ot(i)),this[0]=e,this[1]=t,this[2]=i)}set(e,t,i){return this[0]=e,this[1]=t,this[2]=i,this.check()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this.check()}fromObject(e){return Ft.debug&&(ot(e.x),ot(e.y),ot(e.z)),this[0]=e.x,this[1]=e.y,this[2]=e.z,this.check()}toObject(e){return e.x=this[0],e.y=this[1],e.z=this[2],e}get ELEMENTS(){return 3}get z(){return this[2]}set z(e){this[2]=ot(e)}angle(e){return xy(this,e)}cross(e){return Ns(this,this,e),this.check()}rotateX({radians:e,origin:t=Xo}){return yy(this,this,t,e),this.check()}rotateY({radians:e,origin:t=Xo}){return vy(this,this,t,e),this.check()}rotateZ({radians:e,origin:t=Xo}){return _y(this,this,t,e),this.check()}transform(e){return this.transformAsPoint(e)}transformAsPoint(e){return zd(this,this,e),this.check()}transformAsVector(e){return Gd(this,this,e),this.check()}transformByMatrix3(e){return Hd(this,this,e),this.check()}transformByMatrix2(e){return ly(this,this,e),this.check()}transformByQuaternion(e){return by(this,this,e),this.check()}}function My(n,e){if(n===e){const t=e[1],i=e[2],r=e[5];n[1]=e[3],n[2]=e[6],n[3]=t,n[5]=e[7],n[6]=i,n[7]=r}else n[0]=e[0],n[1]=e[3],n[2]=e[6],n[3]=e[1],n[4]=e[4],n[5]=e[7],n[6]=e[2],n[7]=e[5],n[8]=e[8];return n}function Ty(n,e){const t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=-u*s+a*c,d=l*s-o*c;let p=t*h+i*f+r*d;return p?(p=1/p,n[0]=h*p,n[1]=(-u*i+r*l)*p,n[2]=(a*i-r*o)*p,n[3]=f*p,n[4]=(u*t-r*c)*p,n[5]=(-a*t+r*s)*p,n[6]=d*p,n[7]=(-l*t+i*c)*p,n[8]=(o*t-i*s)*p,n):null}function Ay(n){const e=n[0],t=n[1],i=n[2],r=n[3],s=n[4],o=n[5],a=n[6],c=n[7],l=n[8];return e*(l*s-o*c)+t*(-l*r+o*a)+i*(c*r-s*a)}function Nu(n,e,t){const i=e[0],r=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],h=e[8],f=t[0],d=t[1],p=t[2],m=t[3],g=t[4],y=t[5],v=t[6],b=t[7],x=t[8];return n[0]=f*i+d*o+p*l,n[1]=f*r+d*a+p*u,n[2]=f*s+d*c+p*h,n[3]=m*i+g*o+y*l,n[4]=m*r+g*a+y*u,n[5]=m*s+g*c+y*h,n[6]=v*i+b*o+x*l,n[7]=v*r+b*a+x*u,n[8]=v*s+b*c+x*h,n}function Cy(n,e,t){const i=e[0],r=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],h=e[8],f=t[0],d=t[1];return n[0]=i,n[1]=r,n[2]=s,n[3]=o,n[4]=a,n[5]=c,n[6]=f*i+d*o+l,n[7]=f*r+d*a+u,n[8]=f*s+d*c+h,n}function Iy(n,e,t){const i=e[0],r=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],h=e[8],f=Math.sin(t),d=Math.cos(t);return n[0]=d*i+f*o,n[1]=d*r+f*a,n[2]=d*s+f*c,n[3]=d*o-f*i,n[4]=d*a-f*r,n[5]=d*c-f*s,n[6]=l,n[7]=u,n[8]=h,n}function Bu(n,e,t){const i=t[0],r=t[1];return n[0]=i*e[0],n[1]=i*e[1],n[2]=i*e[2],n[3]=r*e[3],n[4]=r*e[4],n[5]=r*e[5],n[6]=e[6],n[7]=e[7],n[8]=e[8],n}function Ey(n,e){const t=e[0],i=e[1],r=e[2],s=e[3],o=t+t,a=i+i,c=r+r,l=t*o,u=i*o,h=i*a,f=r*o,d=r*a,p=r*c,m=s*o,g=s*a,y=s*c;return n[0]=1-h-p,n[3]=u-y,n[6]=f+g,n[1]=u+y,n[4]=1-l-p,n[7]=d-m,n[2]=f-g,n[5]=d+m,n[8]=1-l-h,n}const Ly=Object.freeze([1,0,0,0,1,0,0,0,1]);class jn extends Vd{static get IDENTITY(){return Py()}static get ZERO(){return Ry()}get ELEMENTS(){return 9}get RANK(){return 3}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this.check()}identity(){return this.copy(Ly)}fromObject(e){return this.check()}fromQuaternion(e){return Ey(this,e),this.check()}fromMatrix4(e){return this.set(e[0],e[1],e[2],e[4],e[5],e[6],e[8],e[9],e[10])}set(e,t,i,r,s,o,a,c,l){return this[0]=e,this[1]=t,this[2]=i,this[3]=r,this[4]=s,this[5]=o,this[6]=a,this[7]=c,this[8]=l,this.check()}setRowMajor(e,t,i,r,s,o,a,c,l){return this[0]=e,this[1]=r,this[2]=a,this[3]=t,this[4]=s,this[5]=c,this[6]=i,this[7]=o,this[8]=l,this.check()}determinant(){return Ay(this)}transpose(){return My(this,this),this.check()}invert(){return Ty(this,this),this.check()}multiplyLeft(e){return Nu(this,e,this),this.check()}multiplyRight(e){return Nu(this,this,e),this.check()}rotate(e){return Iy(this,this,e),this.check()}scale(e){return Array.isArray(e)?Bu(this,this,e):Bu(this,this,[e,e]),this.check()}translate(e){return Cy(this,this,e),this.check()}transform(e,t){let i;switch(e.length){case 2:i=oy(t||[-0,-0],e,this);break;case 3:i=Hd(t||[-0,-0,-0],e,this);break;case 4:i=uy(t||[-0,-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return Ps(i,e.length),i}}let os,as=null;function Ry(){return os||(os=new jn([0,0,0,0,0,0,0,0,0]),Object.freeze(os)),os}function Py(){return as||(as=new jn,Object.freeze(as)),as}function Ny(n){return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}function By(n,e){if(n===e){const t=e[1],i=e[2],r=e[3],s=e[6],o=e[7],a=e[11];n[1]=e[4],n[2]=e[8],n[3]=e[12],n[4]=t,n[6]=e[9],n[7]=e[13],n[8]=i,n[9]=s,n[11]=e[14],n[12]=r,n[13]=o,n[14]=a}else n[0]=e[0],n[1]=e[4],n[2]=e[8],n[3]=e[12],n[4]=e[1],n[5]=e[5],n[6]=e[9],n[7]=e[13],n[8]=e[2],n[9]=e[6],n[10]=e[10],n[11]=e[14],n[12]=e[3],n[13]=e[7],n[14]=e[11],n[15]=e[15];return n}function jd(n,e){const t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],m=e[13],g=e[14],y=e[15],v=t*a-i*o,b=t*c-r*o,x=t*l-s*o,_=i*c-r*a,S=i*l-s*a,A=r*l-s*c,M=u*m-h*p,L=u*g-f*p,R=u*y-d*p,B=h*g-f*m,N=h*y-d*m,D=f*y-d*g;let O=v*D-b*N+x*B+_*R-S*L+A*M;return O?(O=1/O,n[0]=(a*D-c*N+l*B)*O,n[1]=(r*N-i*D-s*B)*O,n[2]=(m*A-g*S+y*_)*O,n[3]=(f*S-h*A-d*_)*O,n[4]=(c*R-o*D-l*L)*O,n[5]=(t*D-r*R+s*L)*O,n[6]=(g*x-p*A-y*b)*O,n[7]=(u*A-f*x+d*b)*O,n[8]=(o*N-a*R+l*M)*O,n[9]=(i*R-t*N-s*M)*O,n[10]=(p*S-m*x+y*v)*O,n[11]=(h*x-u*S-d*v)*O,n[12]=(a*L-o*B-c*M)*O,n[13]=(t*B-i*L+r*M)*O,n[14]=(m*b-p*_-g*v)*O,n[15]=(u*_-h*b+f*v)*O,n):null}function Oy(n){const e=n[0],t=n[1],i=n[2],r=n[3],s=n[4],o=n[5],a=n[6],c=n[7],l=n[8],u=n[9],h=n[10],f=n[11],d=n[12],p=n[13],m=n[14],g=n[15],y=e*o-t*s,v=e*a-i*s,b=t*a-i*o,x=l*p-u*d,_=l*m-h*d,S=u*m-h*p,A=e*S-t*_+i*x,M=s*S-o*_+a*x,L=l*b-u*v+h*y,R=d*b-p*v+m*y;return c*A-r*M+g*L-f*R}function hr(n,e,t){const i=e[0],r=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],h=e[8],f=e[9],d=e[10],p=e[11],m=e[12],g=e[13],y=e[14],v=e[15];let b=t[0],x=t[1],_=t[2],S=t[3];return n[0]=b*i+x*a+_*h+S*m,n[1]=b*r+x*c+_*f+S*g,n[2]=b*s+x*l+_*d+S*y,n[3]=b*o+x*u+_*p+S*v,b=t[4],x=t[5],_=t[6],S=t[7],n[4]=b*i+x*a+_*h+S*m,n[5]=b*r+x*c+_*f+S*g,n[6]=b*s+x*l+_*d+S*y,n[7]=b*o+x*u+_*p+S*v,b=t[8],x=t[9],_=t[10],S=t[11],n[8]=b*i+x*a+_*h+S*m,n[9]=b*r+x*c+_*f+S*g,n[10]=b*s+x*l+_*d+S*y,n[11]=b*o+x*u+_*p+S*v,b=t[12],x=t[13],_=t[14],S=t[15],n[12]=b*i+x*a+_*h+S*m,n[13]=b*r+x*c+_*f+S*g,n[14]=b*s+x*l+_*d+S*y,n[15]=b*o+x*u+_*p+S*v,n}function $s(n,e,t){const i=t[0],r=t[1],s=t[2];let o,a,c,l,u,h,f,d,p,m,g,y;return e===n?(n[12]=e[0]*i+e[4]*r+e[8]*s+e[12],n[13]=e[1]*i+e[5]*r+e[9]*s+e[13],n[14]=e[2]*i+e[6]*r+e[10]*s+e[14],n[15]=e[3]*i+e[7]*r+e[11]*s+e[15]):(o=e[0],a=e[1],c=e[2],l=e[3],u=e[4],h=e[5],f=e[6],d=e[7],p=e[8],m=e[9],g=e[10],y=e[11],n[0]=o,n[1]=a,n[2]=c,n[3]=l,n[4]=u,n[5]=h,n[6]=f,n[7]=d,n[8]=p,n[9]=m,n[10]=g,n[11]=y,n[12]=o*i+u*r+p*s+e[12],n[13]=a*i+h*r+m*s+e[13],n[14]=c*i+f*r+g*s+e[14],n[15]=l*i+d*r+y*s+e[15]),n}function Kc(n,e,t){const i=t[0],r=t[1],s=t[2];return n[0]=e[0]*i,n[1]=e[1]*i,n[2]=e[2]*i,n[3]=e[3]*i,n[4]=e[4]*r,n[5]=e[5]*r,n[6]=e[6]*r,n[7]=e[7]*r,n[8]=e[8]*s,n[9]=e[9]*s,n[10]=e[10]*s,n[11]=e[11]*s,n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15],n}function Dy(n,e,t,i){let r=i[0],s=i[1],o=i[2],a=Math.sqrt(r*r+s*s+o*o),c,l,u,h,f,d,p,m,g,y,v,b,x,_,S,A,M,L,R,B,N,D,O,C;return a<$e?null:(a=1/a,r*=a,s*=a,o*=a,l=Math.sin(t),c=Math.cos(t),u=1-c,h=e[0],f=e[1],d=e[2],p=e[3],m=e[4],g=e[5],y=e[6],v=e[7],b=e[8],x=e[9],_=e[10],S=e[11],A=r*r*u+c,M=s*r*u+o*l,L=o*r*u-s*l,R=r*s*u-o*l,B=s*s*u+c,N=o*s*u+r*l,D=r*o*u+s*l,O=s*o*u-r*l,C=o*o*u+c,n[0]=h*A+m*M+b*L,n[1]=f*A+g*M+x*L,n[2]=d*A+y*M+_*L,n[3]=p*A+v*M+S*L,n[4]=h*R+m*B+b*N,n[5]=f*R+g*B+x*N,n[6]=d*R+y*B+_*N,n[7]=p*R+v*B+S*N,n[8]=h*D+m*O+b*C,n[9]=f*D+g*O+x*C,n[10]=d*D+y*O+_*C,n[11]=p*D+v*O+S*C,e!==n&&(n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n)}function Wd(n,e,t){const i=Math.sin(t),r=Math.cos(t),s=e[4],o=e[5],a=e[6],c=e[7],l=e[8],u=e[9],h=e[10],f=e[11];return e!==n&&(n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[4]=s*r+l*i,n[5]=o*r+u*i,n[6]=a*r+h*i,n[7]=c*r+f*i,n[8]=l*r-s*i,n[9]=u*r-o*i,n[10]=h*r-a*i,n[11]=f*r-c*i,n}function Fy(n,e,t){const i=Math.sin(t),r=Math.cos(t),s=e[0],o=e[1],a=e[2],c=e[3],l=e[8],u=e[9],h=e[10],f=e[11];return e!==n&&(n[4]=e[4],n[5]=e[5],n[6]=e[6],n[7]=e[7],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[0]=s*r-l*i,n[1]=o*r-u*i,n[2]=a*r-h*i,n[3]=c*r-f*i,n[8]=s*i+l*r,n[9]=o*i+u*r,n[10]=a*i+h*r,n[11]=c*i+f*r,n}function Kd(n,e,t){const i=Math.sin(t),r=Math.cos(t),s=e[0],o=e[1],a=e[2],c=e[3],l=e[4],u=e[5],h=e[6],f=e[7];return e!==n&&(n[8]=e[8],n[9]=e[9],n[10]=e[10],n[11]=e[11],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[0]=s*r+l*i,n[1]=o*r+u*i,n[2]=a*r+h*i,n[3]=c*r+f*i,n[4]=l*r-s*i,n[5]=u*r-o*i,n[6]=h*r-a*i,n[7]=f*r-c*i,n}function Uy(n,e){const t=e[0],i=e[1],r=e[2],s=e[3],o=t+t,a=i+i,c=r+r,l=t*o,u=i*o,h=i*a,f=r*o,d=r*a,p=r*c,m=s*o,g=s*a,y=s*c;return n[0]=1-h-p,n[1]=u+y,n[2]=f-g,n[3]=0,n[4]=u-y,n[5]=1-l-p,n[6]=d+m,n[7]=0,n[8]=f+g,n[9]=d-m,n[10]=1-l-h,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}function Vy(n,e,t,i,r,s,o){const a=1/(t-e),c=1/(r-i),l=1/(s-o);return n[0]=s*2*a,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=s*2*c,n[6]=0,n[7]=0,n[8]=(t+e)*a,n[9]=(r+i)*c,n[10]=(o+s)*l,n[11]=-1,n[12]=0,n[13]=0,n[14]=o*s*2*l,n[15]=0,n}function ky(n,e,t,i,r){const s=1/Math.tan(e/2);if(n[0]=s/t,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=s,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[11]=-1,n[12]=0,n[13]=0,n[15]=0,r!=null&&r!==1/0){const o=1/(i-r);n[10]=(r+i)*o,n[14]=2*r*i*o}else n[10]=-1,n[14]=-2*i;return n}const qd=ky;function Gy(n,e,t,i,r,s,o){const a=1/(e-t),c=1/(i-r),l=1/(s-o);return n[0]=-2*a,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=-2*c,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=2*l,n[11]=0,n[12]=(e+t)*a,n[13]=(r+i)*c,n[14]=(o+s)*l,n[15]=1,n}const $y=Gy;function zy(n,e,t,i,r,s,o,a,c,l){if(!r&&!s&&!o||!e&&!t&&!i)return Yi(n,0,0,0);if((t*o-i*s!==0||i*r-e*o!==0||e*s-t*r!==0)&&(Yi(n,t*l-i*c,i*a-e*l,e*c-t*a),n[0]||n[1]||n[2]))return n;const u=Math.abs(a),h=Math.abs(c),f=Math.abs(l),d=u>=h&&u>=f?Math.sign(e)*Math.sign(a):h>=f?Math.sign(t)*Math.sign(c):Math.sign(i)*Math.sign(l);return f<=u&&f<=h?Yi(n,d*c,-d*a,0):u<=h?Yi(n,0,d*l,-d*c):Yi(n,-d*l,0,d*a)}function Yi(n,e,t,i){let r=e*e+t*t+i*i;if(r===0||r===1/0){const s=Math.max(Math.abs(e),Math.abs(t),Math.abs(i));!s||s===1/0?r=0:(e/=s,t/=s,i/=s,r=e*e+t*t+i*i)}return r>0?(r=1/Math.sqrt(r),n[0]=e*r,n[1]=t*r,n[2]=i*r):(n[0]=0,n[1]=0,n[2]=0),n}const Hy=[0,0,0];function jy(n,e,t,i){let r,s,o,a,c,l,u,h,f,d;const p=e[0],m=e[1],g=e[2],y=i[0],v=i[1],b=i[2],x=t[0],_=t[1],S=t[2];if(Math.abs(p-x)<$e&&Math.abs(m-_)<$e&&Math.abs(g-S)<$e)return Ny(n);h=p-x,f=m-_,d=g-S;const A=h,M=f,L=d;return r=1/Math.sqrt(h*h+f*f+d*d),h*=r,f*=r,d*=r,[s,o,a]=zy(Hy,y,v,b,A,M,L,h,f,d),c=f*a-d*o,l=d*s-h*a,u=h*o-f*s,r=Math.sqrt(c*c+l*l+u*u),r?(r=1/r,c*=r,l*=r,u*=r):(c=0,l=0,u=0),n[0]=s,n[1]=c,n[2]=h,n[3]=0,n[4]=o,n[5]=l,n[6]=f,n[7]=0,n[8]=a,n[9]=u,n[10]=d,n[11]=0,n[12]=-(s*p+o*m+a*g),n[13]=-(c*p+l*m+u*g),n[14]=-(h*p+f*m+d*g),n[15]=1,n}function Ou(n,e){const t=n[0],i=n[1],r=n[2],s=n[3],o=n[4],a=n[5],c=n[6],l=n[7],u=n[8],h=n[9],f=n[10],d=n[11],p=n[12],m=n[13],g=n[14],y=n[15],v=e[0],b=e[1],x=e[2],_=e[3],S=e[4],A=e[5],M=e[6],L=e[7],R=e[8],B=e[9],N=e[10],D=e[11],O=e[12],C=e[13],I=e[14],P=e[15];return Math.abs(t-v)<=$e*Math.max(1,Math.abs(t),Math.abs(v))&&Math.abs(i-b)<=$e*Math.max(1,Math.abs(i),Math.abs(b))&&Math.abs(r-x)<=$e*Math.max(1,Math.abs(r),Math.abs(x))&&Math.abs(s-_)<=$e*Math.max(1,Math.abs(s),Math.abs(_))&&Math.abs(o-S)<=$e*Math.max(1,Math.abs(o),Math.abs(S))&&Math.abs(a-A)<=$e*Math.max(1,Math.abs(a),Math.abs(A))&&Math.abs(c-M)<=$e*Math.max(1,Math.abs(c),Math.abs(M))&&Math.abs(l-L)<=$e*Math.max(1,Math.abs(l),Math.abs(L))&&Math.abs(u-R)<=$e*Math.max(1,Math.abs(u),Math.abs(R))&&Math.abs(h-B)<=$e*Math.max(1,Math.abs(h),Math.abs(B))&&Math.abs(f-N)<=$e*Math.max(1,Math.abs(f),Math.abs(N))&&Math.abs(d-D)<=$e*Math.max(1,Math.abs(d),Math.abs(D))&&Math.abs(p-O)<=$e*Math.max(1,Math.abs(p),Math.abs(O))&&Math.abs(m-C)<=$e*Math.max(1,Math.abs(m),Math.abs(C))&&Math.abs(g-I)<=$e*Math.max(1,Math.abs(g),Math.abs(I))&&Math.abs(y-P)<=$e*Math.max(1,Math.abs(y),Math.abs(P))}function Du(n){if(n.length!==16||Array.from(n).some(r=>!Number.isFinite(r))||n[3]!==0||n[7]!==0||n[11]!==0||n[15]!==1)throw new RangeError("Expected a finite affine matrix");const e=[Math.hypot(n[0],n[1],n[2]),Math.hypot(n[4],n[5],n[6]),Math.hypot(n[8],n[9],n[10])];if(e.some(r=>r===0||!Number.isFinite(r)))throw new RangeError("Singular transform");const t=Array.from({length:9},(r,s)=>n[Math.floor(s/3)*4+s%3]/e[Math.floor(s/3)]);for(const[r,s]of[[0,3],[0,6],[3,6]])if(Math.abs(t[r]*t[s]+t[r+1]*t[s+1]+t[r+2]*t[s+2])>1e-7)throw new RangeError("Sheared transforms do not have a TRS decomposition");if(t[0]*(t[4]*t[8]-t[5]*t[7])-t[3]*(t[1]*t[8]-t[2]*t[7])+t[6]*(t[1]*t[5]-t[2]*t[4])<0){e[0]=-e[0];for(let r=0;r<3;r++)t[r]=-t[r]}return{rotation:t,scale:e,translation:[n[12],n[13],n[14]]}}function Wy(n,e,t){return n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n[3]=e[3]+t[3],n}function Xd(n,e,t){return n[0]=e[0]*t,n[1]=e[1]*t,n[2]=e[2]*t,n[3]=e[3]*t,n}function Ky(n){const e=n[0],t=n[1],i=n[2],r=n[3];return Math.sqrt(e*e+t*t+i*i+r*r)}function qy(n){const e=n[0],t=n[1],i=n[2],r=n[3];return e*e+t*t+i*i+r*r}function Xy(n,e){const t=e[0],i=e[1],r=e[2],s=e[3];let o=t*t+i*i+r*r+s*s;return o>0&&(o=1/Math.sqrt(o)),n[0]=t*o,n[1]=i*o,n[2]=r*o,n[3]=s*o,n}function Yy(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]+n[3]*e[3]}function Zy(n,e,t,i){const r=e[0],s=e[1],o=e[2],a=e[3];return n[0]=r+i*(t[0]-r),n[1]=s+i*(t[1]-s),n[2]=o+i*(t[2]-o),n[3]=a+i*(t[3]-a),n}function Yd(n,e,t){const i=e[0],r=e[1],s=e[2],o=e[3];return n[0]=t[0]*i+t[4]*r+t[8]*s+t[12]*o,n[1]=t[1]*i+t[5]*r+t[9]*s+t[13]*o,n[2]=t[2]*i+t[6]*r+t[10]*s+t[14]*o,n[3]=t[3]*i+t[7]*r+t[11]*s+t[15]*o,n}const Jy=45*Math.PI/180,Qy=1,Yo=.1,Zo=500,ev=Object.freeze([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);class Q extends Vd{static get IDENTITY(){return nv()}static get ZERO(){return tv()}get ELEMENTS(){return 16}get RANK(){return 4}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this[9]=e[9],this[10]=e[10],this[11]=e[11],this[12]=e[12],this[13]=e[13],this[14]=e[14],this[15]=e[15],this.check()}set(e,t,i,r,s,o,a,c,l,u,h,f,d,p,m,g){return this[0]=e,this[1]=t,this[2]=i,this[3]=r,this[4]=s,this[5]=o,this[6]=a,this[7]=c,this[8]=l,this[9]=u,this[10]=h,this[11]=f,this[12]=d,this[13]=p,this[14]=m,this[15]=g,this.check()}setRowMajor(e,t,i,r,s,o,a,c,l,u,h,f,d,p,m,g){return this[0]=e,this[1]=s,this[2]=l,this[3]=d,this[4]=t,this[5]=o,this[6]=u,this[7]=p,this[8]=i,this[9]=a,this[10]=h,this[11]=m,this[12]=r,this[13]=c,this[14]=f,this[15]=g,this.check()}toRowMajor(e){return e[0]=this[0],e[1]=this[4],e[2]=this[8],e[3]=this[12],e[4]=this[1],e[5]=this[5],e[6]=this[9],e[7]=this[13],e[8]=this[2],e[9]=this[6],e[10]=this[10],e[11]=this[14],e[12]=this[3],e[13]=this[7],e[14]=this[11],e[15]=this[15],e}identity(){return this.copy(ev)}fromObject(e){return this.check()}fromQuaternion(e){return Uy(this,e),this.check()}fromMatrix3(e){return this.set(e[0],e[1],e[2],0,e[3],e[4],e[5],0,e[6],e[7],e[8],0,0,0,0,1)}frustum(e){const{left:t,right:i,bottom:r,top:s,near:o=Yo,far:a=Zo}=e;return a===1/0?iv(this,t,i,r,s,o):Vy(this,t,i,r,s,o,a),this.check()}lookAt(e){const{eye:t,center:i=[0,0,0],up:r=[0,1,0]}=e;return jy(this,t,i,r),this.check()}ortho(e){const{left:t,right:i,bottom:r,top:s,near:o=Yo,far:a=Zo}=e;return $y(this,t,i,r,s,o,a),this.check()}orthographic(e){const{fovy:t=Jy,aspect:i=Qy,focalDistance:r=1,near:s=Yo,far:o=Zo}=e;Fu(t);const a=t/2,c=r*Math.tan(a),l=c*i;return this.ortho({left:-l,right:l,bottom:-c,top:c,near:s,far:o})}perspective(e){const{fovy:t=45*Math.PI/180,aspect:i=1,near:r=.1,far:s=500}=e;return Fu(t),qd(this,t,i,r,s),this.check()}determinant(){return Oy(this)}getScale(e=[-0,-0,-0]){return e[0]=Math.sqrt(this[0]*this[0]+this[1]*this[1]+this[2]*this[2]),e[1]=Math.sqrt(this[4]*this[4]+this[5]*this[5]+this[6]*this[6]),e[2]=Math.sqrt(this[8]*this[8]+this[9]*this[9]+this[10]*this[10]),e}getTranslation(e=[-0,-0,-0]){return e[0]=this[12],e[1]=this[13],e[2]=this[14],e}getRotation(e,t){const{rotation:i,scale:r}=Du(this);if(e=e||new Array(16),t)for(let s=0;s<3;s++)t[s]=r[s];for(let s=0;s<16;s++)e[s]=0;for(let s=0;s<9;s++)e[Math.floor(s/3)*4+s%3]=i[s];return e[15]=1,e}getRotationMatrix3(e,t){const{rotation:i,scale:r}=Du(this);if(e=e||new Array(9),t)for(let s=0;s<3;s++)t[s]=r[s];for(let s=0;s<9;s++)e[s]=i[s];return e}transpose(){return By(this,this),this.check()}invert(){return jd(this,this),this.check()}multiplyLeft(e){return hr(this,e,this),this.check()}multiplyRight(e){return hr(this,this,e),this.check()}rotateX(e){return Wd(this,this,e),this.check()}rotateY(e){return Fy(this,this,e),this.check()}rotateZ(e){return Kd(this,this,e),this.check()}rotateXYZ(e){return this.rotateX(e[0]).rotateY(e[1]).rotateZ(e[2])}rotateAxis(e,t){return Dy(this,this,e,t),this.check()}scale(e){return Kc(this,this,Array.isArray(e)?e:[e,e,e]),this.check()}translate(e){return $s(this,this,e),this.check()}transform(e,t){return e.length===4?(t=Yd(t||[-0,-0,-0,-0],e,this),Ps(t,4),t):this.transformAsPoint(e,t)}transformAsPoint(e,t){const{length:i}=e;let r;switch(i){case 2:r=ay(t||[-0,-0],e,this);break;case 3:r=zd(t||[-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return Ps(r,e.length),r}transformAsVector(e,t){let i;switch(e.length){case 2:i=cy(t||[-0,-0],e,this);break;case 3:i=Gd(t||[-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return Ps(i,e.length),i}makeRotationX(e){return this.identity().rotateX(e)}makeTranslation(e,t,i){return this.identity().translate([e,t,i])}}let cs,ls;function tv(){return cs||(cs=new Q([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),Object.freeze(cs)),cs}function nv(){return ls||(ls=new Q,Object.freeze(ls)),ls}function Fu(n){if(n>Math.PI*2)throw Error("expected radians")}function iv(n,e,t,i,r,s){const o=2*s/(t-e),a=2*s/(r-i),c=(t+e)/(t-e),l=(r+i)/(r-i),u=-1,h=-1,f=-2*s;return n[0]=o,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=a,n[6]=0,n[7]=0,n[8]=c,n[9]=l,n[10]=u,n[11]=h,n[12]=0,n[13]=0,n[14]=f,n[15]=0,n}function rv(n){return n[0]=0,n[1]=0,n[2]=0,n[3]=1,n}function Zd(n,e,t){t=t*.5;const i=Math.sin(t);return n[0]=i*e[0],n[1]=i*e[1],n[2]=i*e[2],n[3]=Math.cos(t),n}function Uu(n,e,t){const i=e[0],r=e[1],s=e[2],o=e[3],a=t[0],c=t[1],l=t[2],u=t[3];return n[0]=i*u+o*a+r*l-s*c,n[1]=r*u+o*c+s*a-i*l,n[2]=s*u+o*l+i*c-r*a,n[3]=o*u-i*a-r*c-s*l,n}function sv(n,e,t){t*=.5;const i=e[0],r=e[1],s=e[2],o=e[3],a=Math.sin(t),c=Math.cos(t);return n[0]=i*c+o*a,n[1]=r*c+s*a,n[2]=s*c-r*a,n[3]=o*c-i*a,n}function ov(n,e,t){t*=.5;const i=e[0],r=e[1],s=e[2],o=e[3],a=Math.sin(t),c=Math.cos(t);return n[0]=i*c-s*a,n[1]=r*c+o*a,n[2]=s*c+i*a,n[3]=o*c-r*a,n}function av(n,e,t){t*=.5;const i=e[0],r=e[1],s=e[2],o=e[3],a=Math.sin(t),c=Math.cos(t);return n[0]=i*c+r*a,n[1]=r*c-i*a,n[2]=s*c+o*a,n[3]=o*c-s*a,n}function cv(n,e){const t=e[0],i=e[1],r=e[2];return n[0]=t,n[1]=i,n[2]=r,n[3]=Math.sqrt(Math.abs(1-t*t-i*i-r*r)),n}function Jd(n,e,t,i){const r=e[0],s=e[1],o=e[2],a=e[3];let c=t[0],l=t[1],u=t[2],h=t[3],f,d,p,m,g;return f=r*c+s*l+o*u+a*h,f<0&&(f=-f,c=-c,l=-l,u=-u,h=-h),1-f>$e?(d=Math.acos(f),g=Math.sin(d),p=Math.sin((1-i)*d)/g,m=Math.sin(i*d)/g):(p=1-i,m=i),n[0]=p*r+m*c,n[1]=p*s+m*l,n[2]=p*o+m*u,n[3]=p*a+m*h,n}function lv(n,e){const t=e[0],i=e[1],r=e[2],s=e[3],o=t*t+i*i+r*r+s*s,a=o?1/o:0;return n[0]=-t*a,n[1]=-i*a,n[2]=-r*a,n[3]=s*a,n}function uv(n,e){return n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n[3]=e[3],n}function hv(n,e){const t=e[0]+e[4]+e[8];let i;if(t>0)i=Math.sqrt(t+1),n[3]=.5*i,i=.5/i,n[0]=(e[5]-e[7])*i,n[1]=(e[6]-e[2])*i,n[2]=(e[1]-e[3])*i;else{let r=0;e[4]>e[0]&&(r=1),e[8]>e[r*3+r]&&(r=2);const s=(r+1)%3,o=(r+2)%3;i=Math.sqrt(e[r*3+r]-e[s*3+s]-e[o*3+o]+1),n[r]=.5*i,i=.5/i,n[3]=(e[s*3+o]-e[o*3+s])*i,n[s]=(e[s*3+r]+e[r*3+s])*i,n[o]=(e[o*3+r]+e[r*3+o])*i}return n}const fv=Wy,dv=Xd,pv=Yy,mv=Zy,gv=Ky,bv=qy,yv=Xy,vv=(function(){const n=hy(),e=Pu(1,0,0),t=Pu(0,1,0);return function(i,r,s){const o=$d(r,s);return o<-.999999?(Ns(n,e,r),wy(n)<1e-6&&Ns(n,t,r),gy(n,n),Zd(i,n,Math.PI),i):o>.999999?(i[0]=0,i[1]=0,i[2]=0,i[3]=1,i):(Ns(n,r,s),i[0]=n[0],i[1]=n[1],i[2]=n[2],i[3]=1+o,yv(i,i))}})();function _v(n,e,t,i){if(e.length!==4||t.length!==4||[...Array.from(e),...Array.from(t),i].some(f=>!Number.isFinite(f)))throw new RangeError("Expected finite quaternions and step");if(e.length!==4||i<0)throw new RangeError("Expected quaternions and a nonnegative step");const r=Math.max(...Array.from(e,Math.abs)),s=Math.max(...Array.from(t,Math.abs));if(!r||!s)throw new RangeError("Zero quaternion");const o=Array.from(e,f=>f/r),a=Array.from(t,f=>f/s),c=Math.hypot(...o),l=Math.hypot(...a);for(let f=0;f<4;f++)o[f]/=c,a[f]/=l;const u=o.reduce((f,d,p)=>f+d*a[p],0),h=2*Math.acos(Math.min(1,Math.abs(u)));if(n.length<4)throw new RangeError("Result buffer is too short");return Jd(n,o,a,h===0?0:Math.min(1,i/h)),n}class xv extends Wc{constructor(e=0,t=0,i=0,r=1){super(-0,-0,-0,-0),Array.isArray(e)&&arguments.length===1?this.copy(e):this.set(e,t,i,r)}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this.check()}set(e,t,i,r){return this[0]=e,this[1]=t,this[2]=i,this[3]=r,this.check()}fromObject(e){return this[0]=e.x,this[1]=e.y,this[2]=e.z,this[3]=e.w,this.check()}fromMatrix3(e){return hv(this,e),this.check()}fromEuler(e){switch(this.identity(),e.order){case"xyz":return this.rotateX(e.x).rotateY(e.y).rotateZ(e.z);case"yxz":return this.rotateY(e.y).rotateX(e.x).rotateZ(e.z);case"zxy":return this.rotateZ(e.z).rotateX(e.x).rotateY(e.y);case"zyx":return this.rotateZ(e.z).rotateY(e.y).rotateX(e.x);case"yzx":return this.rotateY(e.y).rotateZ(e.z).rotateX(e.x);case"xzy":return this.rotateX(e.x).rotateZ(e.z).rotateY(e.y);default:throw new Error("Unknown Euler angle order")}}fromAxisRotation(e,t){return Zd(this,e,t),this.check()}rotateTowards(e,t){return _v(this,this,e,t)}identity(){return rv(this),this.check()}setAxisAngle(e,t){return this.fromAxisRotation(e,t)}get ELEMENTS(){return 4}get x(){return this[0]}set x(e){this[0]=ot(e)}get y(){return this[1]}set y(e){this[1]=ot(e)}get z(){return this[2]}set z(e){this[2]=ot(e)}get w(){return this[3]}set w(e){this[3]=ot(e)}len(){return gv(this)}lengthSquared(){return bv(this)}dot(e){return pv(this,e)}rotationTo(e,t){return vv(this,e,t),this.check()}add(e){return fv(this,this,e),this.check()}calculateW(){return cv(this,this),this.check()}conjugate(){return uv(this,this),this.check()}invert(){return lv(this,this),this.check()}lerp(e,t,i){return i===void 0?this.lerp(this,e,t):(mv(this,e,t,i),this.check())}multiplyRight(e){return Uu(this,this,e),this.check()}multiplyLeft(e){return Uu(this,e,this),this.check()}normalize(){const e=this.len(),t=e>0?1/e:0;return this[0]=this[0]*t,this[1]=this[1]*t,this[2]=this[2]*t,this[3]=this[3]*t,e===0&&(this[3]=1),this.check()}rotateX(e){return sv(this,this,e),this.check()}rotateY(e){return ov(this,this,e),this.check()}rotateZ(e){return av(this,this,e),this.check()}scale(e){return dv(this,this,e),this.check()}slerp(e,t,i){let r,s,o;return arguments.length===2?(r=this,s=e,o=t):(r=e,s=t,o=i),Jd(this,r,s,o),this.check()}lengthSq(){return this.lengthSquared()}setFromAxisAngle(e,t){return this.setAxisAngle(e,t)}premultiply(e){return this.multiplyLeft(e)}multiply(e){return this.multiplyRight(e)}}function Bs(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function mi(n,e){const t=Yd([],e,n);return Xd(t,t,1/t[3]),t}function Ha(n,e,t){return n<e?e:n>t?t:n}function Sv(n){return Math.log(n)*Math.LOG2E}const wv=Math.log2||Sv;function Rn(n,e){if(!n)throw new Error(e||"@math.gl/geospatial/web-mercator: assertion failed.")}const Ht=Math.PI,Qd=Ht/4,tn=Ht/180,ja=180/Ht,Sr=512,Vu=4003e4,Bt=85.051129,ep=1.5;function Mv(n){return Math.pow(2,n)}function ct(n){const[e,t]=n;Rn(Number.isFinite(e)),Rn(Number.isFinite(t)&&t>=-90&&t<=90,"invalid latitude");const i=e*tn,r=t*tn,s=Sr*(i+Ht)/(2*Ht),o=Sr*(Ht+Math.log(Math.tan(Qd+r*.5)))/(2*Ht);return[s,o]}function In(n){const[e,t]=n,i=e/Sr*(2*Ht)-Ht,r=2*(Math.atan(Math.exp(t/Sr*(2*Ht)-Ht))-Qd);return[i*ja,r*ja]}function tp(n){const{latitude:e,longitude:t,highPrecision:i=!1}=n;Rn(Number.isFinite(e)&&Number.isFinite(t));const r=Sr,s=Math.cos(e*tn),o=r/360,a=o/s,c=r/Vu/s,l={unitsPerMeter:[c,c,c],metersPerUnit:[1/c,1/c,1/c],unitsPerDegree:[o,a,c],degreesPerUnit:[1/o,1/a,1/c]};if(i){const u=tn*Math.tan(e*tn)/s,h=o*u/2,f=r/Vu*u,d=f/a*c;l.unitsPerDegree2=[0,h,f],l.unitsPerMeter2=[d,0,d]}return l}function Tv(n,e){const[t,i,r]=n,[s,o,a]=e,{unitsPerMeter:c,unitsPerMeter2:l}=tp({longitude:t,latitude:i,highPrecision:!0}),u=ct(n);u[0]+=s*(c[0]+l[0]*o),u[1]+=o*(c[1]+l[1]*o);const h=In(u),f=(r||0)+(a||0);return Number.isFinite(r)||Number.isFinite(a)?[h[0],h[1],f]:h}function Av(n){const{height:e,pitch:t,bearing:i,altitude:r,scale:s,center:o}=n,a=Bs();$s(a,a,[0,0,-r]),Wd(a,a,-t*tn),Kd(a,a,i*tn);const c=s/e;return Kc(a,a,[c,c,c]),o&&$s(a,a,my([],o)),a}function Cv(n){const{width:e,height:t,altitude:i,pitch:r=0,offset:s,center:o,scale:a,nearZMultiplier:c=1,farZMultiplier:l=1}=n;let{fovy:u=zs(ep)}=n;i!==void 0&&(u=zs(i));const h=u*tn,f=r*tn,d=np(u);let p=d;o&&(p+=o[2]*a/Math.cos(f)/t);const m=h*(.5+(s?s[1]:0)/t),g=Math.sin(m)*p/Math.sin(Ha(Math.PI/2-f-m,.01,Math.PI-.01)),y=Math.sin(f)*g+p,v=p*10,b=Math.min(y*l,v);return{fov:h,aspect:e/t,focalDistance:d,near:c,far:b}}function Iv(n){const{fov:e,aspect:t,near:i,far:r}=Cv(n);return qd([],e,t,i,r)}function zs(n){return 2*Math.atan(.5/n)*ja}function np(n){return .5/Math.tan(.5*n*tn)}function Ev(n,e){const[t,i,r=0]=n;return Rn(Number.isFinite(t)&&Number.isFinite(i)&&Number.isFinite(r)),mi(e,[t,i,r,1])}function ku(n,e,t=0){const[i,r,s]=n;if(Rn(Number.isFinite(i)&&Number.isFinite(r),"invalid pixel coordinate"),Number.isFinite(s))return mi(e,[i,r,s,1]);const o=mi(e,[i,r,0,1]),a=mi(e,[i,r,1,1]),c=o[2],l=a[2],u=c===l?0:((t||0)-c)/(l-c);return kd([],o,a,u)}function Lv(n){const{width:e,height:t,bounds:i,minExtent:r=0,maxZoom:s=24,offset:o=[0,0]}=n,[[a,c],[l,u]]=i,h=Rv(n.padding),f=ct([a,Ha(u,-Bt,Bt)]),d=ct([l,Ha(c,-Bt,Bt)]),p=[Math.max(Math.abs(d[0]-f[0]),r),Math.max(Math.abs(d[1]-f[1]),r)],m=[e-h.left-h.right-Math.abs(o[0])*2,t-h.top-h.bottom-Math.abs(o[1])*2];Rn(m[0]>0&&m[1]>0);const g=m[0]/p[0],y=m[1]/p[1],v=Math.min(s,wv(Math.abs(Math.min(g,y))));Rn(Number.isFinite(v));const b=2**v,x=(h.left-h.right)/2+o[0],_=(h.top-h.bottom)/2+o[1],S=In([(d[0]+f[0])/2-x/b,(d[1]+f[1])/2+_/b]);return{longitude:S[0],latitude:S[1],zoom:v}}function Rv(n=0){return typeof n=="number"?{top:n,bottom:n,left:n,right:n}:(Rn(Number.isFinite(n.top)&&Number.isFinite(n.bottom)&&Number.isFinite(n.left)&&Number.isFinite(n.right)),n)}const Gu=Math.PI/180;function Pv(n,e=0){const{width:t,height:i,unproject:r}=n,s={targetZ:e},o=r([0,i],s),a=r([t,i],s);let c,l;const u=n.fovy?.5*n.fovy*Gu:Math.atan(.5/n.altitude),h=(90-n.pitch)*Gu;return u>h-.01?(c=$u(n,0,e),l=$u(n,t,e)):(c=r([0,0],s),l=r([t,0],s)),[o,a,l,c]}function $u(n,e,t){const{pixelUnprojectionMatrix:i}=n,r=mi(i,[e,0,1,1]),s=mi(i,[e,n.height,1,1]),a=(t*n.distanceScales.unitsPerMeter[2]-r[2])/(s[2]-r[2]),c=kd([],r,s,a),l=In(c);return l.push(t),l}let Wa=class Ka{constructor(e={width:1,height:1}){this.equals=y=>y instanceof Ka?y.width===this.width&&y.height===this.height&&Ou(y.projectionMatrix,this.projectionMatrix)&&Ou(y.viewMatrix,this.viewMatrix):!1,this.project=(y,v={})=>{const{topLeft:b=!0}=v,x=this.projectPosition(y),_=Ev(x,this.pixelProjectionMatrix),[S,A]=_,M=b?A:this.height-A;return y.length===2?[S,M]:[S,M,_[2]]},this.unproject=(y,v={})=>{const{topLeft:b=!0,targetZ:x=void 0}=v,[_,S,A]=y,M=b?S:this.height-S,L=x&&x*this.distanceScales.unitsPerMeter[2],R=ku([_,M,A],this.pixelUnprojectionMatrix,L),[B,N,D]=this.unprojectPosition(R);return Number.isFinite(A)?[B,N,D]:Number.isFinite(x)?[B,N,x]:[B,N]},this.projectPosition=y=>{const[v,b]=ct(y),x=(y[2]||0)*this.distanceScales.unitsPerMeter[2];return[v,b,x]},this.unprojectPosition=y=>{const[v,b]=In(y),x=(y[2]||0)*this.distanceScales.metersPerUnit[2];return[v,b,x]};let{width:t,height:i,altitude:r=null,fovy:s=null}=e;const{latitude:o=0,longitude:a=0,zoom:c=0,pitch:l=0,bearing:u=0,position:h=null,nearZMultiplier:f=.02,farZMultiplier:d=1.01}=e;t=t||1,i=i||1,s===null&&r===null?(r=ep,s=zs(r)):s===null?s=zs(r):r===null&&(r=np(s));const p=Mv(c);r=Math.max(.75,r);const m=tp({longitude:a,latitude:o}),g=ct([a,o]);g.push(0),h&&dy(g,g,Sy([],h,m.unitsPerMeter)),this.projectionMatrix=Iv({width:t,height:i,scale:p,center:g,pitch:l,fovy:s,nearZMultiplier:f,farZMultiplier:d}),this.viewMatrix=Av({height:i,scale:p,center:g,pitch:l,bearing:u,altitude:r}),this.width=t,this.height=i,this.scale=p,this.latitude=o,this.longitude=a,this.zoom=c,this.pitch=l,this.bearing=u,this.altitude=r,this.fovy=s,this.center=g,this.meterOffset=h||[0,0,0],this.distanceScales=m,this._initMatrices(),Object.freeze(this)}_initMatrices(){const{width:e,height:t,projectionMatrix:i,viewMatrix:r}=this,s=Bs();hr(s,s,i),hr(s,s,r),this.viewProjectionMatrix=s;const o=Bs();Kc(o,o,[e/2,-t/2,1]),$s(o,o,[1,-1,0]),hr(o,o,s);const a=jd(Bs(),o);if(!a)throw new Error("Pixel project matrix not invertible");this.pixelProjectionMatrix=o,this.pixelUnprojectionMatrix=a}projectFlat(e){return ct(e)}unprojectFlat(e){return In(e)}getMapCenterByLngLatPosition({lngLat:e,pos:t}){const i=ku(t,this.pixelUnprojectionMatrix),r=ct(e),s=Ru([],r,sy([],i)),o=Ru([],this.center,s);return In(o)}fitBounds(e,t={}){const{width:i,height:r}=this,{longitude:s,latitude:o,zoom:a}=Lv(Object.assign({width:i,height:r,bounds:e},t));return new Ka({width:i,height:r,longitude:s,latitude:o,zoom:a})}getBounds(e){const t=this.getBoundingRegion(e),i=Math.min(...t.map(a=>a[0])),r=Math.max(...t.map(a=>a[0])),s=Math.min(...t.map(a=>a[1])),o=Math.max(...t.map(a=>a[1]));return[[i,s],[r,o]]}getBoundingRegion(e={}){return Pv(this,e.z||0)}};const zu=512,us=85.05112878;class mt{constructor(e,t,i,r=1,s=!0,o){this.wrapLongitude=s,this.camera=e,this.width=t,this.height=i,this.dpr=r,this.viewport=new Wa({width:t,height:i,longitude:e.longitude,latitude:Math.max(-us,Math.min(us,e.latitude)),zoom:e.zoom+Math.log2(r),bearing:e.bearing,pitch:e.pitch,fovy:o})}get worldSize(){return zu*2**this.camera.zoom*this.dpr}get centerPixels(){const[e,t]=this.viewport.center;return[e*2**this.camera.zoom*this.dpr,(zu-t)*2**this.camera.zoom*this.dpr]}get bearing(){return this.camera.bearing}get zoom(){return this.camera.zoom}get pitch(){return this.camera.pitch}get viewProjectionMatrix(){return this.viewport.viewProjectionMatrix}terrainViewProjectionMatrix(){const{longitude:e,latitude:t,zoom:i,bearing:r,pitch:s,fovy:o}=this.viewport;return new Wa({width:this.width,height:this.height,longitude:e,latitude:t,zoom:i,bearing:r,pitch:s,fovy:o,farZMultiplier:10}).viewProjectionMatrix}get centerWorld(){return this.viewport.center}get unitsPerMeter(){return this.viewport.distanceScales.unitsPerMeter[2]}project(e,t=0){const i=this.wrapLongitude?e[0]-Math.round((e[0]-this.camera.longitude)/360)*360:e[0],[r,s]=this.viewport.project([i,Math.max(-us,Math.min(us,e[1])),t]);return[r,s]}unproject(e){const[t,i]=this.viewport.unproject(e,{targetZ:0});return[t,i]}}function nn([n,e]){const t=n*Math.PI/180,i=e*Math.PI/180;return[Math.cos(i)*Math.cos(t),Math.cos(i)*Math.sin(t),Math.sin(i)]}function qa(n,e,t,i){const[r,s]=n.transformAsPoint(e);return[(r+1)*t/2,(1-s)*i/2]}function Xa(n,[e,t],i,r,s){return Array.from(n.transformAsPoint([2*e/r-1,1-2*t/s,i]))}function Nv([n,e],t,i,r){let[s,o]=t;const a=Math.max(1e-8,.01/2**r);for(let c=0;c<8;c++){const[l,u]=i([s,o]),h=n-l,f=e-u;if(Math.hypot(h,f)<.01)return[s,o];const[d,p]=i([s+a,o]),[m,g]=i([s,o+a]),y=(d-l)*(g-u)-(m-l)*(p-u);if(!Number.isFinite(y)||Math.abs(y)<1e-12)break;s+=a*((g-u)*h-(m-l)*f)/y,o+=a*((d-l)*f-(p-u)*h)/y}return[NaN,NaN]}class Bv{constructor(e,t,i,r,s){this.width=t,this.height=i,this.dpr=r,this.metersPerUnit=s,this.projection="cartesian",this.unitsPerMeter=1/(s??1),this.zoom=e.zoom,this.centerWorld=[e.longitude,e.latitude,0];const o=2**e.zoom*r;this.viewProjectionMatrix=new Q().scale([2*o/t,2*o/i,-1/1e7]).rotateX(-e.pitch*Math.PI/180).rotateZ(e.bearing*Math.PI/180).translate([-e.longitude,-e.latitude,0]),this.inverse=this.viewProjectionMatrix.clone().invert()}project(e,t=0){return qa(this.viewProjectionMatrix,[...e,t*this.unitsPerMeter],this.width,this.height)}unproject(e){const t=Xa(this.inverse,e,0,this.width,this.height),i=Xa(this.inverse,e,1,this.width,this.height),r=-t[2]/(i[2]-t[2]);return[t[0]+(i[0]-t[0])*r,t[1]+(i[1]-t[1])*r]}}const ip=.45;class ht{constructor(e,t,i,r=1,s,o=0,a=!1){this.width=t,this.height=i,this.dpr=r,this.mercator=s,this.mercatorWeight=o,this.isFlying=a,this.projection="globe",this.unitsPerMeter=1/63710088e-1,this.zoom=e.zoom,this.radius=Math.min(t,i)*ip*2**e.zoom;const c=e.longitude*Math.PI/180,l=e.latitude*Math.PI/180,u=Math.cos(c),h=Math.sin(c),f=Math.cos(l),d=Math.sin(l),p=new Q().rotateX(-e.pitch*Math.PI/180).rotateZ(e.bearing*Math.PI/180).multiplyRight([-h,-u*d,u*f,0,u,-h*d,h*f,0,0,f,d,0,0,0,-1,1]);this.normal=[p[2],p[6],p[10]],p[14]=0,this.viewRotation=p.clone();const[m,g]=e.globeOffset??[0,0],y=r*(1-o);this.viewProjectionMatrix=new Q().translate([2*m*y/t,-2*g*y/i,1]).scale([2*this.radius/t,2*this.radius/i,-1]).multiplyRight(p),this.inverse=this.viewProjectionMatrix.clone().invert(),this.centerWorld=nn([e.longitude,e.latitude])}worldDirectionToView(e){const t=this.viewRotation,[i,r,s]=e;return[t[0]*i+t[4]*r+t[8]*s,t[1]*i+t[5]*r+t[9]*s,t[2]*i+t[6]*r+t[10]*s]}get centerPixel(){return qa(this.viewProjectionMatrix,[0,0,0],this.width,this.height)}project(e,t=0){const[i,r]=this.projectGlobe(e,t);if(!this.mercator)return[i,r];const[s,o]=this.mercator.project(e,t);return[i+(s-i)*this.mercatorWeight,r+(o-r)*this.mercatorWeight]}projectGlobe(e,t=0){const[i,r,s]=nn(e),o=1+t*this.unitsPerMeter;return qa(this.viewProjectionMatrix,[i*o,r*o,s*o],this.width,this.height)}projectDepth(e,t=0){const[i,r,s]=nn(e);return 1-(1+t*this.unitsPerMeter)*(i*this.normal[0]+r*this.normal[1]+s*this.normal[2])}unproject(e){const t=this.unprojectGlobe(e);if(!this.mercator)return t;const i=this.mercatorWeight>=.5||!t.every(Number.isFinite)?this.mercator.unproject(e):t;if(!i.every(Number.isFinite))return[NaN,NaN];const r=Nv(e,i,s=>this.project(s),this.zoom);return this.projectDepth(r)<=1?r:[NaN,NaN]}unprojectGlobe(e){const[t,i,r]=Xa(this.inverse,e,1,this.width,this.height),s=1-(t*t+i*i+r*r);if(s<-1e-12)return[NaN,NaN];const o=Math.sqrt(Math.max(0,s)),a=Math.atan2(i+o*this.normal[1],t+o*this.normal[0]),c=Math.asin(Math.max(-1,Math.min(1,r+o*this.normal[2])));return[a*180/Math.PI,c*180/Math.PI]}}const Jo=globalThis,Hu=globalThis.process||{},qR=globalThis.navigator||{};function Ov(n){if(typeof window<"u"&&window.process?.type==="renderer"||typeof process<"u"&&process.versions?.electron)return!0;const t=typeof navigator<"u"&&navigator.userAgent;return!!(t&&t.indexOf("Electron")>=0)}function yo(){return!(typeof process=="object"&&String(process)==="[object process]"&&!process?.browser)||Ov()}const rp="5.0.0";function qc(n,e){if(!n)throw new Error("Assertion failed")}function sp(n){if(!n)return 0;let e;switch(typeof n){case"number":e=n;break;case"object":e=n.logLevel||n.priority||0;break;default:return 0}return qc(Number.isFinite(e)&&e>=0),e}function Dv(n){const{logLevel:e,message:t}=n;n.logLevel=sp(e);const i=n.args?Array.from(n.args):[];for(;i.length&&i.shift()!==t;);switch(typeof e){case"string":case"function":t!==void 0&&i.unshift(t),n.message=e;break;case"object":Object.assign(n,e);break}typeof n.message=="function"&&(n.message=n.message());const r=typeof n.message;return qc(r==="string"||r==="object"),Object.assign(n,{args:i},n.opts)}const fi=()=>{};class Fv{constructor({level:e=0}={}){this.userData={},this._onceCache=new Set,this._level=e}set level(e){this.setLevel(e)}get level(){return this.getLevel()}setLevel(e){return this._level=e,this}getLevel(){return this._level}warn(e,...t){return this._log("warn",0,e,t,{once:!0})}error(e,...t){return this._log("error",0,e,t)}log(e,t,...i){return this._log("log",e,t,i)}info(e,t,...i){return this._log("info",e,t,i)}once(e,t,...i){return this._log("once",e,t,i,{once:!0})}_log(e,t,i,r,s={}){const o=Dv({logLevel:t,message:i,args:this._buildArgs(t,i,r),opts:s});return this._createLogFunction(e,o,s)}_buildArgs(e,t,i){return[e,t,...i]}_createLogFunction(e,t,i){if(!this._shouldLog(t.logLevel))return fi;const r=this._getOnceTag(i.tag??t.tag??t.message);if((i.once||t.once)&&r!==void 0){if(this._onceCache.has(r))return fi;this._onceCache.add(r)}return this._emit(e,t)}_shouldLog(e){return this.getLevel()>=sp(e)}_getOnceTag(e){if(e!==void 0)try{return typeof e=="string"?e:String(e)}catch{return}}}function Uv(n){try{const e=window[n],t="__storage_test__";return e.setItem(t,t),e.removeItem(t),e}catch{return null}}class Vv{constructor(e,t,i="sessionStorage"){this.storage=Uv(i),this.id=e,this.config=t,this._loadConfiguration()}getConfiguration(){return this.config}setConfiguration(e){if(Object.assign(this.config,e),this.storage){const t=JSON.stringify(this.config);this.storage.setItem(this.id,t)}}_loadConfiguration(){let e={};if(this.storage){const t=this.storage.getItem(this.id);e=t?JSON.parse(t):{}}return Object.assign(this.config,e),this}}function kv(n){let e;return n<10?e=`${n.toFixed(2)}ms`:n<100?e=`${n.toFixed(1)}ms`:n<1e3?e=`${n.toFixed(0)}ms`:e=`${(n/1e3).toFixed(2)}s`,e}function Gv(n,e=8){const t=Math.max(e-n.length,0);return`${" ".repeat(t)}${n}`}var Hs;(function(n){n[n.BLACK=30]="BLACK",n[n.RED=31]="RED",n[n.GREEN=32]="GREEN",n[n.YELLOW=33]="YELLOW",n[n.BLUE=34]="BLUE",n[n.MAGENTA=35]="MAGENTA",n[n.CYAN=36]="CYAN",n[n.WHITE=37]="WHITE",n[n.BRIGHT_BLACK=90]="BRIGHT_BLACK",n[n.BRIGHT_RED=91]="BRIGHT_RED",n[n.BRIGHT_GREEN=92]="BRIGHT_GREEN",n[n.BRIGHT_YELLOW=93]="BRIGHT_YELLOW",n[n.BRIGHT_BLUE=94]="BRIGHT_BLUE",n[n.BRIGHT_MAGENTA=95]="BRIGHT_MAGENTA",n[n.BRIGHT_CYAN=96]="BRIGHT_CYAN",n[n.BRIGHT_WHITE=97]="BRIGHT_WHITE"})(Hs||(Hs={}));const $v=10;function ju(n){return typeof n!="string"?n:(n=n.toUpperCase(),Hs[n]||Hs.WHITE)}function zv(n,e,t){return!yo&&typeof n=="string"&&(e&&(n=`\x1B[${ju(e)}m${n}\x1B[39m`),t&&(n=`\x1B[${ju(t)+$v}m${n}\x1B[49m`)),n}function Hv(n,e=["constructor"]){const t=Object.getPrototypeOf(n),i=Object.getOwnPropertyNames(t),r=n;for(const s of i){const o=r[s];typeof o=="function"&&(e.find(a=>s===a)||(r[s]=o.bind(n)))}}class op{getHighResolutionTimer(){let e;if(yo()&&Jo.performance)e=Jo?.performance?.now?.();else if("hrtime"in Hu){const t=Hu?.hrtime?.();e=t[0]*1e3+t[1]/1e6}else e=Date.now();return e}getMemoryUsageMB(){const t=Jo?.performance?.memory?.usedJSHeapSize;return t==null?null:Math.trunc(t/1024/1024)}}const An=new op;globalThis.Probe=op;globalThis.probe=An;const ni={debug:yo()&&console.debug||console.log,log:console.log,info:console.info,warn:console.warn,error:console.error},Qo={enabled:!0,level:0};class Xc extends Fv{constructor({id:e}={id:""}){super({level:0}),this.VERSION=rp,this._startTs=An.getHighResolutionTimer(),this._deltaTs=An.getHighResolutionTimer(),this.userData={},this.LOG_THROTTLE_TIMEOUT=0,this.id=e,this.userData={},this._storage=new Vv(`__probe-${this.id}__`,{[this.id]:Qo}),this.timeStamp(`${this.id} started`),Hv(this),Object.seal(this)}isEnabled(){return this._getConfiguration().enabled}getLevel(){return this._getConfiguration().level}getTotal(){return Number((An.getHighResolutionTimer()-this._startTs).toPrecision(10))}getDelta(){return Number((An.getHighResolutionTimer()-this._deltaTs).toPrecision(10))}set priority(e){this.level=e}get priority(){return this.level}getPriority(){return this.level}enable(e=!0){return this._updateConfiguration({enabled:e}),this}setLevel(e){return this._updateConfiguration({level:e}),this}get(e){return this._getConfiguration()[e]}set(e,t){this._updateConfiguration({[e]:t})}settings(){console.table?console.table(this._storage.config):console.log(this._storage.config)}assert(e,t){if(!e)throw new Error(t||"Assertion failed")}warn(e,...t){return this._log("warn",0,e,t,{method:ni.warn,once:!0})}error(e,...t){return this._log("error",0,e,t,{method:ni.error})}deprecated(e,t){return this.warn(`\`${e}\` is deprecated and will be removed in a later version. Use \`${t}\` instead`)}removed(e,t){return this.error(`\`${e}\` has been removed. Use \`${t}\` instead`)}probe(e,t,...i){const r=An.getMemoryUsageMB();if(r!==null){const s=`${r}MB `;typeof t=="function"?t=()=>`${s}${t()}`:typeof t=="string"&&(t=`${s}${t}`)}return this._log("log",e,t,i,{method:ni.log,time:!0,once:!0})}log(e,t,...i){return this._log("log",e,t,i,{method:ni.debug})}info(e,t,...i){return this._log("info",e,t,i,{method:console.info})}once(e,t,...i){return this._log("once",e,t,i,{method:ni.debug||ni.info,once:!0})}table(e,t,i){return t?this._log("table",e,t,i&&[i]||[],{method:console.table||fi,tag:Wv(t)}):fi}time(e,t){return this._log("time",e,t,[],{method:console.time?console.time:console.info})}timeEnd(e,t){return this._log("time",e,t,[],{method:console.timeEnd?console.timeEnd:console.info})}timeStamp(e,t){return this._log("time",e,t,[],{method:console.timeStamp||fi})}group(e,t,i={collapsed:!1}){const r=(i.collapsed?console.groupCollapsed:console.group)||console.info;return this._log("group",e,t,[],{method:r})}groupCollapsed(e,t,i={}){return this.group(e,t,Object.assign({},i,{collapsed:!0}))}groupEnd(e){return this._log("groupEnd",e,"",[],{method:console.groupEnd||fi})}withGroup(e,t,i){this.group(e,t)();try{i()}finally{this.groupEnd(e)()}}trace(){console.trace&&console.trace()}_shouldLog(e){return this.isEnabled()&&super._shouldLog(e)}_emit(e,t){const i=t.method;qc(i),t.total=this.getTotal(),t.delta=this.getDelta(),this._deltaTs=An.getHighResolutionTimer();const r=jv(this.id,t.message,t);return i.bind(console,r,...t.args)}_getConfiguration(){return this._storage.config[this.id]||this._updateConfiguration(Qo),this._storage.config[this.id]}_updateConfiguration(e){const t=this._storage.config[this.id]||{...Qo};this._storage.setConfiguration({[this.id]:{...t,...e}})}}Xc.VERSION=rp;function jv(n,e,t){if(typeof e=="string"){const i=t.time?Gv(kv(t.total)):"";e=t.time?`${n}: ${i}  ${e}`:`${n}: ${e}`,e=zv(e,t.color,t.background)}return e}function Wv(n){for(const e in n)for(const t in n[e])return t||"untitled";return"empty"}globalThis.probe||(globalThis.probe=An);new Xc({id:"@probe.gl/log"});const k=new Xc({id:"luma.gl"}),ap={id:null,powerPreference:"default",failIfMajorPerformanceCaveat:!1,featureLevel:void 0,optionalFeatures:[],requiredFeatures:[],xrCompatible:!1,requiredLimits:void 0,createCanvasContext:void 0,webgl:{},onError:(n,e)=>{},onResize:(n,e)=>{const[t,i]=n.getDevicePixelSize();k.log(1,`${n} resized => ${t}x${i}px`)()},onPositionChange:(n,e)=>{const[t,i]=n.getPosition();k.log(1,`${n} repositioned => ${t},${i}`)()},onVisibilityChange:n=>k.log(1,`${n} Visibility changed ${n.isVisible}`)(),onDevicePixelRatioChange:(n,e)=>k.log(1,`${n} DPR changed ${e.oldRatio} => ${n.devicePixelRatio}`)(),debug:qv(),debugShaders:k.get("debug-shaders")||void 0,debugFramebuffers:!!k.get("debug-framebuffers"),debugFactories:!!k.get("debug-factories"),debugWebGL:!!k.get("debug-webgl"),debugSpectorJS:void 0,debugSpectorJSUrl:void 0,ownsHandle:void 0,_reuseDevices:!1,_cacheShaders:!0,_destroyShaders:!1,_cachePipelines:!0,_sharePipelines:!0,_destroyPipelines:!1,_initializeFeatures:!0,_disabledFeatures:{"compilation-status-async-webgl":!0},_handle:void 0};function Kv(n,e,t){return t&&new URLSearchParams(t).has("debug")?!0:n!=null?!!n:e!==void 0?e!=="production":!1}function qv(){return Kv(k.get("debug"),Yv(),Xv())}function Xv(){return typeof location>"u"?void 0:location.search}function Yv(){const n=globalThis.process;if(n?.env)return n.env.NODE_ENV}const Zv="LUMA_WEBGPU_ADAPTER_UNAVAILABLE",Jv="LUMA_WEBGPU_STARTUP_LOSS";class Qv{get pageLoaded(){return n_()}}const e_=yo()&&typeof document<"u",t_=()=>e_&&document.readyState==="complete";let hs=null;function n_(){return hs||(t_()||typeof window>"u"?hs=Promise.resolve():hs=new Promise(n=>window.addEventListener("load",()=>n()))),hs}function Wu(){let n;if(typeof window<"u"&&window.performance)n=window.performance.now();else if(typeof process<"u"&&process.hrtime){const e=process.hrtime();n=e[0]*1e3+e[1]/1e6}else n=Date.now();return n}class Ku{constructor(e,t){this.sampleSize=1,this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this.name=e,this.type=t,this.reset()}reset(){return this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this}setSampleSize(e){return this.sampleSize=e,this}incrementCount(){return this.addCount(1),this}decrementCount(){return this.subtractCount(1),this}addCount(e){return this._count+=e,this._samples++,this._checkSampling(),this}subtractCount(e){return this._count-=e,this._samples++,this._checkSampling(),this}addTime(e){return this._time+=e,this.lastTiming=e,this._samples++,this._checkSampling(),this}timeStart(){return this._startTime=Wu(),this._timerPending=!0,this}timeEnd(){return this._timerPending?(this.addTime(Wu()-this._startTime),this._timerPending=!1,this._checkSampling(),this):this}getSampleAverageCount(){return this.sampleSize>0?this.lastSampleCount/this.sampleSize:0}getSampleAverageTime(){return this.sampleSize>0?this.lastSampleTime/this.sampleSize:0}getSampleHz(){return this.lastSampleTime>0?this.sampleSize/(this.lastSampleTime/1e3):0}getAverageCount(){return this.samples>0?this.count/this.samples:0}getAverageTime(){return this.samples>0?this.time/this.samples:0}getHz(){return this.time>0?this.samples/(this.time/1e3):0}_checkSampling(){this._samples===this.sampleSize&&(this.lastSampleTime=this._time,this.lastSampleCount=this._count,this.count+=this._count,this.time+=this._time,this.samples+=this._samples,this._time=0,this._count=0,this._samples=0)}}class i_{constructor(e){this.stats={},this.id=e.id,this.stats={},this._initializeStats(e.stats),Object.seal(this)}get(e,t="count"){return this._getOrCreate({name:e,type:t})}get size(){return Object.keys(this.stats).length}reset(){for(const e of Object.values(this.stats))e.reset();return this}forEach(e){for(const t of Object.values(this.stats))e(t)}getTable(){const e={};return this.forEach(t=>{e[t.name]={time:t.time||0,count:t.count||0,average:t.getAverageTime()||0,hz:t.getHz()||0}}),e}_initializeStats(e=[]){e.forEach(t=>this._getOrCreate(t))}_getOrCreate(e){const{name:t,type:i}=e;let r=this.stats[t];return r||(e instanceof Ku?r=e:r=new Ku(t,i),this.stats[t]=r),r}}const r_="GPU Time and Memory",s_=["Adapter","GPU","GPU Type","GPU Backend","Frame Rate","CPU Time","GPU Time","GPU Memory","Buffer Memory","Texture Memory","External Buffer Memory","External Texture Memory","Swap Chain Texture"],qu=new WeakMap,Xu=new WeakMap;class o_{stats=new Map;getStats(e){return this.get(e)}get(e){this.stats.has(e)||this.stats.set(e,new i_({id:e}));const t=this.stats.get(e);return e===r_&&a_(t,s_),t}}const cp=new o_;function a_(n,e){const t=n.stats;let i=!1;for(const c of e)t[c]||(n.get(c),i=!0);const r=Object.keys(t).length,s=qu.get(n);if(!i&&s?.orderedStatNames===e&&s.statCount===r)return;const o={};let a=Xu.get(e);a||(a=new Set(e),Xu.set(e,a));for(const c of e)t[c]&&(o[c]=t[c]);for(const[c,l]of Object.entries(t))a.has(c)||(o[c]=l);for(const c of Object.keys(t))delete t[c];Object.assign(t,o),qu.set(n,{orderedStatNames:e,statCount:r})}const c_="set luma.log.level=1 (or higher) to trace rendering",Yu="No matching device found. Ensure `@luma.gl/core/webgl` and/or `@luma.gl/core/webgpu` modules are imported.";class js{static defaultProps={...ap,type:"best-available",adapters:void 0,waitForPageLoad:!0};stats=cp;log=k;VERSION="10.0.6";spector;preregisteredAdapters=new Map;constructor(){if(globalThis.luma){if(globalThis.luma.VERSION!==this.VERSION)throw k.error(`Found luma.gl ${globalThis.luma.VERSION} while initialzing ${this.VERSION}`)(),k.error("'yarn why @luma.gl/core' can help identify the source of the conflict")(),new Error("luma.gl - multiple versions detected: see console log");k.error("This version of luma.gl has already been initialized")()}k.log(1,`${this.VERSION} - ${c_}`)(),globalThis.luma=this}async createDevice(e={}){const t={...js.defaultProps,...e};try{const i=this.selectAdapter(t.type,t.adapters);if(!i)throw new Error(Yu);return t.waitForPageLoad&&await i.pageLoaded,await i.create(t).catch(r=>{if(t.type==="best-available"&&i.type==="webgpu"&&(r?.code===Zv||r?.code===Jv&&!Object.keys(t.requiredLimits??{}).length)){const s=this.selectAdapter("webgl",t.adapters);if(s?.isSupported())return s.create(t)}throw r})}catch(i){throw t.debug&&l_(i),i}}async attachDevice(e,t){const i=this._getTypeFromHandle(e,t.adapters),r=i&&this.selectAdapter(i,t.adapters);if(!r)throw new Error(Yu);return await r?.attach?.(e,t)}registerAdapters(e){for(const t of e)this.preregisteredAdapters.set(t.type,t)}getSupportedAdapters(e=[]){const t=this._getAdapterMap(e);return Array.from(t).map(([,i])=>i).filter(i=>i.isSupported?.()).map(i=>i.type)}getBestAvailableAdapterType(e=[]){const t=["webgpu","webgl","null"],i=this._getAdapterMap(e);for(const r of t)if(i.get(r)?.isSupported?.())return r;return null}selectAdapter(e,t=[]){let i=e;e==="best-available"&&(i=this.getBestAvailableAdapterType(t));const r=this._getAdapterMap(t);return i&&r.get(i)||null}enforceWebGL2(e=!0,t=[]){const r=this._getAdapterMap(t).get("webgl");r||k.warn("enforceWebGL2: webgl adapter not found")(),r?.enforceWebGL2?.(e)}setDefaultDeviceProps(e){Object.assign(js.defaultProps,e)}_getAdapterMap(e=[]){const t=new Map(this.preregisteredAdapters);for(const i of e)t.set(i.type,i);return t}_getTypeFromHandle(e,t=[]){return e instanceof WebGL2RenderingContext?"webgl":typeof GPUDevice<"u"&&e instanceof GPUDevice||e?.queue?"webgpu":e===null?"null":(e instanceof WebGLRenderingContext?k.warn("WebGL1 is not supported",e)():k.warn("Unknown handle type",e)(),null)}}function l_(n){typeof alert>"u"||alert(n instanceof Error?n.message:String(n))}const u_=new js,lp=Symbol.dispose??Symbol(),h_=Symbol.asyncDispose??Symbol(),ea={};function vo(n="id"){ea[n]=ea[n]||1;const e=ea[n]++;return`${n}-${e}`}function $(n,e){if(!n){const t=new Error(e??"luma.gl assertion failed.");throw Error.captureStackTrace?.(t,$),t}}function XR(n,e){return $(n,e),n}class gt{_owner;_ownedResources=new Set;_state="live";constructor(e={}){e.owner!==void 0&&this.transferOwnershipTo(e.owner)}get owner(){return this._owner}_initializeOwner(e){if(e!==void 0)try{this.transferOwnershipTo(e)}catch(t){throw this.destroy(),t}return this}get ownedResources(){return Array.from(this._ownedResources)}get destroyed(){return this._state==="destroyed"}adopt(e){return $(!e.destroyed),e.owner===void 0&&e.transferOwnershipTo(this),e}takeOwnershipOf(e){return e.transferOwnershipTo(this),e}releaseOwnershipOf(e){return $(e.owner===this),e.transferOwnershipTo(null),e}destroyResourceIfOwned(e){e.owner===this&&e.destroy()}transferOwnershipTo(e){$(this._state==="live"),$(!this._owner||this._owner.canChangeOwnership()),$(!e||e.canChangeOwnership());for(let t=e;t;t=t._owner)$(t!==this);return e!==this._owner&&(this._owner?._ownedResources.delete(this),this._owner=e,e?._ownedResources.add(this)),this}[lp](){this.destroy()}destroy(){if(this._state!=="live")return;this._state="destroying",this._owner?._ownedResources.delete(this),this._owner=null;const e=[];try{try{this.onBeforeDestroy()}catch(t){e.push(t)}this.destroyChildren(e);try{this.onDestroy()}catch(t){e.push(t)}}finally{this._state="destroyed"}if(e.length)throw new AggregateError(e,"Resource cleanup failed")}onBeforeDestroy(){}onDestroy(){}canChangeOwnership(){return this._state==="live"}destroyChildren(e){try{for(const t of this._ownedResources)try{t.destroy()}catch(i){e.push(i)}}finally{this._ownedResources.clear()}}}const f_="cpu-hotspot-profiler",Zu="GPU Resource Counts",Ju="Resource Counts",Qu="GPU Time and Memory",d_=["Resources","Buffers","Textures","Samplers","TextureViews","Framebuffers","QuerySets","Shaders","RenderPipelines","ComputePipelines","PipelineLayouts","VertexArrays","RenderPasss","RenderBundleEncoders","RenderBundles","ComputePasss","CommandEncoders","CommandBuffers"],p_=["Resources","Buffers","Textures","Samplers","TextureViews","Framebuffers","QuerySets","Shaders","RenderPipelines","SharedRenderPipelines","ComputePipelines","PipelineLayouts","VertexArrays","RenderPasss","RenderBundleEncoders","RenderBundles","ComputePasss","CommandEncoders","CommandBuffers"],m_=d_.flatMap(n=>[`${n} Created`,`${n} Active`]),g_=p_.flatMap(n=>[`${n} Created`,`${n} Active`]),eh=new WeakMap,th=new WeakMap;class lt extends gt{static defaultProps={id:"undefined",handle:void 0,_isHandleBorrowed:!1,userData:void 0};toString(){return`${this[Symbol.toStringTag]||this.constructor.name}:"${this.id}"`}toJSON(){return this.toString()}id;props;userData={};_device;allocatedBytes=0;allocatedBytesName=null;get ownsHandle(){return(this.props.handle===void 0||this.props.handle===null)&&!this.isHandleBorrowed}get isHandleBorrowed(){return!!this.props._isHandleBorrowed}constructor(e,t,i){if(super(),!e)throw new Error("no device");this._device=e,this.props=b_(t,i);const r=this.props.id!=="undefined"?this.props.id:vo(this[Symbol.toStringTag]);this.props.id=r,this.id=r,this.userData=this.props.userData||{},this.addStats()}getProps(){return this.props}destroyHandle(){}onDestroy(){try{this.destroyHandle()}finally{this.trackDeallocatedMemory(),this.removeStats()}}removeStats(){const e=cr(this._device),t=e?Mn():0,i=[this._device.statsManager.getStats(Zu),this._device.statsManager.getStats(Ju)],r=ih(this._device);for(const o of i)nh(o,r);const s=this.getStatsName();for(const o of i)o.get("Resources Active").decrementCount(),o.get(`${s}s Active`).decrementCount();e&&(e.statsBookkeepingCalls=(e.statsBookkeepingCalls||0)+1,e.statsBookkeepingTimeMs=(e.statsBookkeepingTimeMs||0)+(Mn()-t))}trackAllocatedMemory(e,t=this.getStatsName()){const i=cr(this._device),r=i?Mn():0,s=this._device.statsManager.getStats(Qu);this.allocatedBytes>0&&this.allocatedBytesName&&(s.get("GPU Memory").subtractCount(this.allocatedBytes),s.get(`${this.allocatedBytesName} Memory`).subtractCount(this.allocatedBytes)),s.get("GPU Memory").addCount(e),s.get(`${t} Memory`).addCount(e),i&&(i.statsBookkeepingCalls=(i.statsBookkeepingCalls||0)+1,i.statsBookkeepingTimeMs=(i.statsBookkeepingTimeMs||0)+(Mn()-r)),this.allocatedBytes=e,this.allocatedBytesName=t}trackReferencedMemory(e,t=this.getStatsName()){this.trackAllocatedMemory(e,`External ${t}`)}trackDeallocatedMemory(e=this.getStatsName()){if(this.allocatedBytes===0){this.allocatedBytesName=null;return}const t=cr(this._device),i=t?Mn():0,r=this._device.statsManager.getStats(Qu);r.get("GPU Memory").subtractCount(this.allocatedBytes),r.get(`${this.allocatedBytesName||e} Memory`).subtractCount(this.allocatedBytes),t&&(t.statsBookkeepingCalls=(t.statsBookkeepingCalls||0)+1,t.statsBookkeepingTimeMs=(t.statsBookkeepingTimeMs||0)+(Mn()-i)),this.allocatedBytes=0,this.allocatedBytesName=null}trackDeallocatedReferencedMemory(e=this.getStatsName()){this.trackDeallocatedMemory(`Referenced ${e}`)}addStats(){const e=this.getStatsName(),t=cr(this._device),i=t?Mn():0,r=[this._device.statsManager.getStats(Zu),this._device.statsManager.getStats(Ju)],s=ih(this._device);for(const o of r)nh(o,s);for(const o of r)o.get("Resources Created").incrementCount(),o.get("Resources Active").incrementCount(),o.get(`${e}s Created`).incrementCount(),o.get(`${e}s Active`).incrementCount();t&&(t.statsBookkeepingCalls=(t.statsBookkeepingCalls||0)+1,t.statsBookkeepingTimeMs=(t.statsBookkeepingTimeMs||0)+(Mn()-i)),y_(this._device,e)}getStatsName(){return v_(this)}}function b_(n,e){const t={...e};for(const i in n)n[i]!==void 0&&(t[i]=n[i]);return t}function nh(n,e){const t=n.stats;let i=!1;for(const c of e)t[c]||(n.get(c),i=!0);const r=Object.keys(t).length,s=eh.get(n);if(!i&&s?.orderedStatNames===e&&s.statCount===r)return;const o={};let a=th.get(e);a||(a=new Set(e),th.set(e,a));for(const c of e)t[c]&&(o[c]=t[c]);for(const[c,l]of Object.entries(t))a.has(c)||(o[c]=l);for(const c of Object.keys(t))delete t[c];Object.assign(t,o),eh.set(n,{orderedStatNames:e,statCount:r})}function ih(n){return n.type==="webgl"?g_:m_}function cr(n){const e=n.userData[f_];return e?.enabled?e:null}function Mn(){return globalThis.performance?.now?.()??Date.now()}function y_(n,e){const t=cr(n);if(!(!t||!t.activeDefaultFramebufferAcquireDepth))switch(t.transientCanvasResourceCreates=(t.transientCanvasResourceCreates||0)+1,e){case"Texture":t.transientCanvasTextureCreates=(t.transientCanvasTextureCreates||0)+1;break;case"TextureView":t.transientCanvasTextureViewCreates=(t.transientCanvasTextureViewCreates||0)+1;break;case"Sampler":t.transientCanvasSamplerCreates=(t.transientCanvasSamplerCreates||0)+1;break;case"Framebuffer":t.transientCanvasFramebufferCreates=(t.transientCanvasFramebufferCreates||0)+1;break}}function v_(n){let e=Object.getPrototypeOf(n);for(;e;){const t=Object.getPrototypeOf(e);if(!t||t===lt.prototype)return __(e)||n[Symbol.toStringTag]||n.constructor.name;e=t}return n[Symbol.toStringTag]||n.constructor.name}function __(n){const e=Object.getOwnPropertyDescriptor(n,Symbol.toStringTag);return typeof e?.get=="function"?e.get.call(n):typeof e?.value=="string"?e.value:null}class W extends lt{static INDEX=16;static VERTEX=32;static UNIFORM=64;static STORAGE=128;static INDIRECT=256;static QUERY_RESOLVE=512;static MAP_READ=1;static MAP_WRITE=2;static COPY_SRC=4;static COPY_DST=8;get[Symbol.toStringTag](){return"Buffer"}usage;indexType;updateTimestamp;constructor(e,t){const i={...t};(t.usage||0)&W.INDEX&&!t.indexType&&(t.data instanceof Uint32Array?i.indexType="uint32":t.data instanceof Uint16Array?i.indexType="uint16":t.data instanceof Uint8Array&&(i.indexType="uint8")),delete i.data,super(e,i,W.defaultProps),this.usage=i.usage||0,this.indexType=i.indexType,this.updateTimestamp=e.incrementTimestamp()}delete(){return this.destroy(),this}clone(e){return this.device.createBuffer({...this.props,...e})}static DEBUG_DATA_MAX_LENGTH=32;debugData=new ArrayBuffer(0);_setDebugData(e,t,i){if(!this.device.props.debug)return;let r=null,s;ArrayBuffer.isView(e)?(r=e,s=e.buffer):s=e;const o=Math.min(e?e.byteLength:i,W.DEBUG_DATA_MAX_LENGTH);if(s===null)this.debugData=new ArrayBuffer(o);else{const a=Math.min(r?.byteOffset||0,s.byteLength),c=Math.max(0,s.byteLength-a),l=Math.min(o,c);this.debugData=new Uint8Array(s,a,l).slice().buffer}}static defaultProps={...lt.defaultProps,handle:void 0,usage:0,byteLength:0,byteOffset:0,data:null,indexType:"uint16",onMapped:void 0}}const Ya=globalThis.Float16Array;function up(){return Ya??Uint16Array}function x_(n){return!!(Ya&&n===Ya)}function hp(n){const e=Yc(n),t=dp[e];if(!t)throw new Error(`Unsupported variable shader type: ${n}`);return t}const rh=new Map;function S_(n){const e=fp(n),t=rh.get(e);if(t)return t;const i=A_[e];if(!i)throw new Error(`Unsupported attribute shader type: ${n}`);const[r,s]=i,o=r==="i32"||r==="u32",a=r!=="u32",c=T_[r]*s,l=Object.freeze({primitiveType:r,components:s,byteLength:c,integer:o,signed:a});return rh.set(e,l),l}class w_{getVariableShaderTypeInfo(e){return hp(e)}getAttributeShaderTypeInfo(e){return S_(e)}makeShaderAttributeType(e,t){return M_(e,t)}resolveAttributeShaderTypeAlias(e){return fp(e)}resolveVariableShaderTypeAlias(e){return Yc(e)}}function M_(n,e){return e===1?n:`vec${e}<${n}>`}function fp(n){return C_[n]||n}function Yc(n){return I_[n]||n}const Ei=new w_,T_={f32:4,f16:2,i32:4,u32:4},A_={f32:["f32",1],"vec2<f32>":["f32",2],"vec3<f32>":["f32",3],"vec4<f32>":["f32",4],f16:["f16",1],"vec2<f16>":["f16",2],"vec3<f16>":["f16",3],"vec4<f16>":["f16",4],i32:["i32",1],"vec2<i32>":["i32",2],"vec3<i32>":["i32",3],"vec4<i32>":["i32",4],u32:["u32",1],"vec2<u32>":["u32",2],"vec3<u32>":["u32",3],"vec4<u32>":["u32",4]},dp={f32:{type:"f32",components:1},f16:{type:"f16",components:1},i32:{type:"i32",components:1},u32:{type:"u32",components:1},"vec2<f32>":{type:"f32",components:2},"vec3<f32>":{type:"f32",components:3},"vec4<f32>":{type:"f32",components:4},"vec2<f16>":{type:"f16",components:2},"vec3<f16>":{type:"f16",components:3},"vec4<f16>":{type:"f16",components:4},"vec2<i32>":{type:"i32",components:2},"vec3<i32>":{type:"i32",components:3},"vec4<i32>":{type:"i32",components:4},"vec2<u32>":{type:"u32",components:2},"vec3<u32>":{type:"u32",components:3},"vec4<u32>":{type:"u32",components:4},"mat2x2<f32>":{type:"f32",components:4},"mat2x3<f32>":{type:"f32",components:6},"mat2x4<f32>":{type:"f32",components:8},"mat3x2<f32>":{type:"f32",components:6},"mat3x3<f32>":{type:"f32",components:9},"mat3x4<f32>":{type:"f32",components:12},"mat4x2<f32>":{type:"f32",components:8},"mat4x3<f32>":{type:"f32",components:12},"mat4x4<f32>":{type:"f32",components:16},"mat2x2<f16>":{type:"f16",components:4},"mat2x3<f16>":{type:"f16",components:6},"mat2x4<f16>":{type:"f16",components:8},"mat3x2<f16>":{type:"f16",components:6},"mat3x3<f16>":{type:"f16",components:9},"mat3x4<f16>":{type:"f16",components:12},"mat4x2<f16>":{type:"f16",components:8},"mat4x3<f16>":{type:"f16",components:12},"mat4x4<f16>":{type:"f16",components:16},"mat2x2<i32>":{type:"i32",components:4},"mat2x3<i32>":{type:"i32",components:6},"mat2x4<i32>":{type:"i32",components:8},"mat3x2<i32>":{type:"i32",components:6},"mat3x3<i32>":{type:"i32",components:9},"mat3x4<i32>":{type:"i32",components:12},"mat4x2<i32>":{type:"i32",components:8},"mat4x3<i32>":{type:"i32",components:12},"mat4x4<i32>":{type:"i32",components:16},"mat2x2<u32>":{type:"u32",components:4},"mat2x3<u32>":{type:"u32",components:6},"mat2x4<u32>":{type:"u32",components:8},"mat3x2<u32>":{type:"u32",components:6},"mat3x3<u32>":{type:"u32",components:9},"mat3x4<u32>":{type:"u32",components:12},"mat4x2<u32>":{type:"u32",components:8},"mat4x3<u32>":{type:"u32",components:12},"mat4x4<u32>":{type:"u32",components:16}};for(const n of Object.values(dp))Object.freeze(n);const C_={vec2i:"vec2<i32>",vec3i:"vec3<i32>",vec4i:"vec4<i32>",vec2u:"vec2<u32>",vec3u:"vec3<u32>",vec4u:"vec4<u32>",vec2f:"vec2<f32>",vec3f:"vec3<f32>",vec4f:"vec4<f32>",vec2h:"vec2<f16>",vec3h:"vec3<f16>",vec4h:"vec4<f16>"},I_={vec2i:"vec2<i32>",vec3i:"vec3<i32>",vec4i:"vec4<i32>",vec2u:"vec2<u32>",vec3u:"vec3<u32>",vec4u:"vec4<u32>",vec2f:"vec2<f32>",vec3f:"vec3<f32>",vec4f:"vec4<f32>",vec2h:"vec2<f16>",vec3h:"vec3<f16>",vec4h:"vec4<f16>",mat2x2f:"mat2x2<f32>",mat2x3f:"mat2x3<f32>",mat2x4f:"mat2x4<f32>",mat3x2f:"mat3x2<f32>",mat3x3f:"mat3x3<f32>",mat3x4f:"mat3x4<f32>",mat4x2f:"mat4x2<f32>",mat4x3f:"mat4x3<f32>",mat4x4f:"mat4x4<f32>",mat2x2i:"mat2x2<i32>",mat2x3i:"mat2x3<i32>",mat2x4i:"mat2x4<i32>",mat3x2i:"mat3x2<i32>",mat3x3i:"mat3x3<i32>",mat3x4i:"mat3x4<i32>",mat4x2i:"mat4x2<i32>",mat4x3i:"mat4x3<i32>",mat4x4i:"mat4x4<i32>",mat2x2u:"mat2x2<u32>",mat2x3u:"mat2x3<u32>",mat2x4u:"mat2x4<u32>",mat3x2u:"mat3x2<u32>",mat3x3u:"mat3x3<u32>",mat3x4u:"mat3x4<u32>",mat4x2u:"mat4x2<u32>",mat4x3u:"mat4x3<u32>",mat4x4u:"mat4x4<u32>",mat2x2h:"mat2x2<f16>",mat2x3h:"mat2x3<f16>",mat2x4h:"mat2x4<f16>",mat3x2h:"mat3x2<f16>",mat3x3h:"mat3x3<f16>",mat3x4h:"mat3x4<f16>",mat4x2h:"mat4x2<f16>",mat4x3h:"mat4x3<f16>",mat4x4h:"mat4x4<f16>"};function en(n,e){switch(e){case 1:return n;case 2:return n+n%2;default:return n+(4-n%4)%4}}function E_(n,e={}){const t={...n},i=e.layout??"std140",r={};let s=0;for(const[o,a]of Object.entries(t))s=Za(r,o,a,s,i);return s=en(s,Pn(t,i)),{layout:i,byteLength:s*4,uniformTypes:t,fields:r}}function _o(n,e){const t=Yc(n),i=hp(t),r=/^mat(\d)x(\d)<.+>$/.exec(t);if(r){const o=Number(r[1]),a=Number(r[2]),c=sh(a,t,i.type),l=R_(c.size,c.alignment,e);return{alignment:c.alignment,size:o*l,components:o*a,columns:o,rows:a,columnStride:l,shaderType:t,type:i.type}}const s=/^vec(\d)<.+>$/.exec(t);return s?sh(Number(s[1]),t,i.type):{alignment:1,size:1,components:1,columns:1,rows:1,columnStride:1,shaderType:t,type:i.type}}function pp(n){return!!n&&typeof n=="object"&&!Array.isArray(n)}function Za(n,e,t,i,r){if(typeof t=="string"){const s=_o(t,r),o=en(i,s.alignment);return n[e]={offset:o,...s},o+s.size}if(Array.isArray(t)){if(Array.isArray(t[0]))throw new Error(`Nested arrays are not supported for ${e}`);const s=t[0],o=t[1],a=gp(s,r),c=en(i,Pn(t,r));for(let l=0;l<o;l++)Za(n,`${e}[${l}]`,s,c+l*a,r);return c+a*o}if(pp(t)){const s=Pn(t,r);let o=en(i,s);for(const[a,c]of Object.entries(t))o=Za(n,`${e}.${a}`,c,o,r);return en(o,s)}throw new Error(`Unsupported CompositeShaderType for ${e}`)}function mp(n,e){if(typeof n=="string")return _o(n,e).size;if(Array.isArray(n)){const i=n[0],r=n[1];if(Array.isArray(i))throw new Error("Nested arrays are not supported");return gp(i,e)*r}let t=0;for(const i of Object.values(n)){const r=i;t=en(t,Pn(r,e)),t+=mp(r,e)}return en(t,Pn(n,e))}function Pn(n,e){if(typeof n=="string")return _o(n,e).alignment;if(Array.isArray(n)){const i=n[0],r=Pn(i,e);return bp(e)?Math.max(r,4):r}let t=1;for(const i of Object.values(n)){const r=Pn(i,e);t=Math.max(t,r)}return P_(e)?Math.max(t,4):t}function sh(n,e,t,i){return{alignment:n===2?2:4,size:n===3?3:n,components:n,columns:1,rows:n,columnStride:n===3?3:n,shaderType:e,type:t}}function gp(n,e){const t=mp(n,e),i=Pn(n,e);return L_(t,i,e)}function L_(n,e,t){return en(n,bp(t)?4:e)}function R_(n,e,t){return t==="std140"?4:en(n,e)}function bp(n){return n==="std140"||n==="wgsl-uniform"}function P_(n){return n==="std140"||n==="wgsl-uniform"}const oh=new Map;function N_(n){const e=oh.get(n);if(e)return e;const t=Object.freeze(B_(n));return Object.hasOwn(xo,n)&&oh.set(n,t),t}function B_(n){const e=n.includes("norm"),t=!e&&!n.startsWith("float"),i=n.startsWith("s"),r=xo[n],[s,o,a]=r||["uint8 ","i32",1];return{signedType:s,primitiveType:o,byteLength:a,normalized:e,integer:t,signed:i}}function O_(n){const e=n;switch(e){case"uint8":return"unorm8";case"sint8":return"snorm8";case"uint16":return"unorm16";case"sint16":return"snorm16";default:return e}}function D_(n){const e=ArrayBuffer.isView(n)?n.constructor:n;if(x_(e))return"float16";if(e===Uint8ClampedArray)return"uint8";const t=Object.values(xo).find(i=>e===i[4]);if(!t)throw new Error(e.name);return t[0]}function F_(n){return D_(n)}function U_(n){if(n==="float16")return up();const e=xo[n];if(!e)throw new Error(n);const[,,,,t]=e;return t}function V_(n){return U_(n)}const xo={uint8:["uint8","u32",1,!1,Uint8Array],sint8:["sint8","i32",1,!1,Int8Array],unorm8:["uint8","f32",1,!0,Uint8Array],snorm8:["sint8","f32",1,!0,Int8Array],uint16:["uint16","u32",2,!1,Uint16Array],sint16:["sint16","i32",2,!1,Int16Array],unorm16:["uint16","u32",2,!0,Uint16Array],snorm16:["sint16","i32",2,!0,Int16Array],float16:["float16","f16",2,!1,Uint16Array],float32:["float32","f32",4,!1,Float32Array],uint32:["uint32","u32",4,!1,Uint32Array],sint32:["sint32","i32",4,!1,Int32Array]};class k_{getDataTypeInfo(e){return N_(e)}getNormalizedDataType(e){return O_(e)}alignTo(e,t){return en(e,t)}getDataType(e){return F_(e)}getTypedArrayConstructor(e){return V_(e)}}const Mi=new k_,ah=new Map;class G_{getVertexFormatInfo(e){let t=ah.get(e);return t||(t=Object.freeze(this._decodeVertexFormatInfo(e)),ah.set(e,t)),t}_decodeVertexFormatInfo(e){const t=e==="snorm10-10-10-2";if(t||e==="unorm10-10-10-2")return{type:t?"snorm8":"unorm8",components:4,byteLength:4,integer:!1,signed:t,normalized:!0};let i=e==="unorm8x4-bgra"?"unorm8x4":e,r;i.endsWith("-webgl")&&(i=i.slice(0,-6),r=!0);const s=i.split("x");if(s.length>2)throw new Error(`Unsupported vertex format: ${e}`);const[o,a]=s,c=o,l=z_(e,a),u=$_(e,c);let h;try{h=r?H_(e,c,l):this.makeVertexFormat(u.signedType,l,u.normalized)}catch{throw new Error(`Unsupported vertex format: ${e}`)}if(h!==(r?e:i))throw new Error(`Unsupported vertex format: ${e}`);const f={type:c,components:l,byteLength:u.byteLength*l,integer:u.integer,signed:u.signed,normalized:u.normalized};return r&&(f.webglOnly=!0),f}makeVertexFormat(e,t,i){const r=i?Mi.getNormalizedDataType(e):e;switch(r){case"uint8":case"sint8":case"unorm8":case"snorm8":case"uint16":case"sint16":case"unorm16":case"snorm16":return t===3?`${r}x3-webgl`:t===1?r:`${r}x${t}`;case"float16":if(t===3)throw new Error(`size: ${t}`);return t===1?r:`${r}x${t}`;default:return t===1?r:`${r}x${t}`}}getVertexFormatFromAttribute(e,t,i){if(!t||t>4)throw new Error(`size ${t}`);const r=t,s=Mi.getDataType(e);return this.makeVertexFormat(s,r,i)}getCompatibleVertexFormat(e){let t;switch(e.primitiveType){case"f32":t="float32";break;case"i32":t="sint32";break;case"u32":t="uint32";break;case"f16":return e.components<=2?"float16x2":"float16x4"}return e.components===1?t:`${t}x${e.components}`}}const Rt=new G_;function $_(n,e){try{return Mi.getDataTypeInfo(e)}catch{throw new Error(`Unsupported vertex format: ${n}`)}}function z_(n,e){if(!e)return 1;const t=Number(e);if(t===2||t===3||t===4)return t;throw new Error(`Unsupported vertex format: ${n}`)}function H_(n,e,t){if(t!==3)throw new Error(`Unsupported vertex format: ${n}`);switch(e){case"uint8":case"sint8":case"unorm8":case"snorm8":case"uint16":case"sint16":case"unorm16":case"snorm16":return`${e}x3-webgl`;default:throw new Error(`Unsupported vertex format: ${n}`)}}const ut="texture-compression-bc",Ee="texture-compression-astc",Xt="texture-compression-etc2",ch="texture-compression-etc1-webgl",fs="texture-compression-pvrtc-webgl",ta="texture-compression-atc-webgl",ds="float32-renderable-webgl",na="float16-renderable-webgl",j_="rgb9e5ufloat-renderable-webgl",ia="snorm8-renderable-webgl",Tn="norm16-webgl",ra="norm16-renderable-webgl",sa="snorm16-renderable-webgl",ps="float32-filterable",lh="float16-filterable-webgl",Vr=1,kr=2,Zc=4,Jc=8,Li=16,So=5,yp=10,et=Vr|kr,ms=Vr|Zc,dn=Vr|kr|Zc|Jc,Yt=Vr|kr|Li,W_=Vr|Zc|Li,Ja=dn|Li,uh=(kr|Jc|Li)<<So,K_=(kr|Jc)<<So,dt=Li<<So,ii=Ja<<So,q_=dn<<yp,oa=Li<<yp;function Qc(n){const e=vp[n];if(!e)throw new Error(`Unsupported texture format ${n}`);return e}function X_(){return vp}const Y_={r8unorm:{webgpu:dn|dt},rg8unorm:{webgpu:dn|dt},"rgb8unorm-webgl":{},rgba8unorm:{webgpu:Ja},"rgba8unorm-srgb":{webgpu:dn},r8snorm:{render:ia,webgpu:ms|uh},rg8snorm:{render:ia,webgpu:ms|uh},"rgb8snorm-webgl":{},rgba8snorm:{render:ia,webgpu:W_|K_},r8uint:{webgpu:et|dt},rg8uint:{webgpu:et|dt},rgba8uint:{webgpu:Yt},r8sint:{webgpu:et|dt},rg8sint:{webgpu:et|dt},rgba8sint:{webgpu:Yt},bgra8unorm:{webgpu:dn},"bgra8unorm-srgb":{webgpu:q_},r16unorm:{f:Tn,render:ra,webgpu:ii},rg16unorm:{f:Tn,render:ra,webgpu:ii},"rgb16unorm-webgl":{f:Tn,render:!1},rgba16unorm:{f:Tn,render:ra,webgpu:ii},r16snorm:{f:Tn,render:sa,webgpu:ii},rg16snorm:{f:Tn,render:sa,webgpu:ii},"rgb16snorm-webgl":{f:Tn,render:!1},rgba16snorm:{f:Tn,render:sa,webgpu:ii},r16uint:{webgpu:et|dt},rg16uint:{webgpu:et|dt},rgba16uint:{webgpu:Yt},r16sint:{webgpu:et|dt},rg16sint:{webgpu:et|dt},rgba16sint:{webgpu:Yt},r16float:{render:na,filter:"float16-filterable-webgl",webgpu:dn|dt},rg16float:{render:na,filter:lh,webgpu:dn|dt},rgba16float:{render:na,filter:lh,webgpu:Ja},r32uint:{webgpu:Yt},rg32uint:{webgpu:et|oa},rgba32uint:{webgpu:Yt},r32sint:{webgpu:Yt},rg32sint:{webgpu:et|oa},rgba32sint:{webgpu:Yt},r32float:{render:ds,filter:ps,webgpu:Yt},rg32float:{render:!1,filter:ps,webgpu:et|oa},"rgb32float-webgl":{render:ds,filter:ps},rgba32float:{render:ds,filter:ps,webgpu:Yt},"rgba4unorm-webgl":{channels:"rgba",bitsPerChannel:[4,4,4,4],packed:!0},"rgb565unorm-webgl":{channels:"rgb",bitsPerChannel:[5,6,5,0],packed:!0},"rgb5a1unorm-webgl":{channels:"rgba",bitsPerChannel:[5,5,5,1],packed:!0},rgb9e5ufloat:{channels:"rgb",packed:!0,render:j_,webgpu:ms},rg11b10ufloat:{channels:"rgb",bitsPerChannel:[11,11,10,0],packed:!0,p:1,render:ds,webgpu:ms|dt},rgb10a2unorm:{channels:"rgba",bitsPerChannel:[10,10,10,2],packed:!0,p:1,webgpu:dn|dt},rgb10a2uint:{channels:"rgba",bitsPerChannel:[10,10,10,2],packed:!0,p:1,webgpu:et|dt},stencil8:{attachment:"stencil",bitsPerChannel:[8,0,0,0],dataType:"uint8",webgpu:et},depth16unorm:{attachment:"depth",bitsPerChannel:[16,0,0,0],dataType:"uint16",webgpu:et},depth24plus:{attachment:"depth",bitsPerChannel:[24,0,0,0],dataType:"uint32",webgpu:et},depth32float:{attachment:"depth",bitsPerChannel:[32,0,0,0],dataType:"float32",webgpu:et},"depth24plus-stencil8":{attachment:"depth-stencil",bitsPerChannel:[24,8,0,0],packed:!0,webgpu:et},"depth32float-stencil8":{attachment:"depth-stencil",bitsPerChannel:[32,8,0,0],packed:!0,f:"depth32float-stencil8",webgpu:et}},Z_={"bc1-rgb-unorm-webgl":{f:ut},"bc1-rgb-unorm-srgb-webgl":{f:ut},"bc1-rgba-unorm":{f:ut},"bc1-rgba-unorm-srgb":{f:ut},"bc2-rgba-unorm":{f:ut},"bc2-rgba-unorm-srgb":{f:ut},"bc3-rgba-unorm":{f:ut},"bc3-rgba-unorm-srgb":{f:ut},"bc4-r-unorm":{f:ut},"bc4-r-snorm":{f:ut},"bc5-rg-unorm":{f:ut},"bc5-rg-snorm":{f:ut},"bc6h-rgb-ufloat":{f:ut},"bc6h-rgb-float":{f:ut},"bc7-rgba-unorm":{f:ut},"bc7-rgba-unorm-srgb":{f:ut},"etc2-rgb8unorm":{f:Xt},"etc2-rgb8unorm-srgb":{f:Xt},"etc2-rgb8a1unorm":{f:Xt},"etc2-rgb8a1unorm-srgb":{f:Xt},"etc2-rgba8unorm":{f:Xt},"etc2-rgba8unorm-srgb":{f:Xt},"eac-r11unorm":{f:Xt},"eac-r11snorm":{f:Xt},"eac-rg11unorm":{f:Xt},"eac-rg11snorm":{f:Xt},"astc-4x4-unorm":{f:Ee},"astc-4x4-unorm-srgb":{f:Ee},"astc-5x4-unorm":{f:Ee},"astc-5x4-unorm-srgb":{f:Ee},"astc-5x5-unorm":{f:Ee},"astc-5x5-unorm-srgb":{f:Ee},"astc-6x5-unorm":{f:Ee},"astc-6x5-unorm-srgb":{f:Ee},"astc-6x6-unorm":{f:Ee},"astc-6x6-unorm-srgb":{f:Ee},"astc-8x5-unorm":{f:Ee},"astc-8x5-unorm-srgb":{f:Ee},"astc-8x6-unorm":{f:Ee},"astc-8x6-unorm-srgb":{f:Ee},"astc-8x8-unorm":{f:Ee},"astc-8x8-unorm-srgb":{f:Ee},"astc-10x5-unorm":{f:Ee},"astc-10x5-unorm-srgb":{f:Ee},"astc-10x6-unorm":{f:Ee},"astc-10x6-unorm-srgb":{f:Ee},"astc-10x8-unorm":{f:Ee},"astc-10x8-unorm-srgb":{f:Ee},"astc-10x10-unorm":{f:Ee},"astc-10x10-unorm-srgb":{f:Ee},"astc-12x10-unorm":{f:Ee},"astc-12x10-unorm-srgb":{f:Ee},"astc-12x12-unorm":{f:Ee},"astc-12x12-unorm-srgb":{f:Ee},"pvrtc-rgb4unorm-webgl":{f:fs},"pvrtc-rgba4unorm-webgl":{f:fs},"pvrtc-rgb2unorm-webgl":{f:fs},"pvrtc-rgba2unorm-webgl":{f:fs},"etc1-rgb-unorm-webgl":{f:ch},"etc1-rbg-unorm-webgl":{f:ch},"atc-rgb-unorm-webgl":{f:ta},"atc-rgba-unorm-webgl":{f:ta},"atc-rgbai-unorm-webgl":{f:ta}},vp={...Y_,...Z_},J_=/^(r|rg|rgb|rgba|bgra)([0-9]*)([a-z]*)(-srgb)?(-webgl)?$/,Q_=["rgb","rgba","bgra"],e1=["depth","stencil"],t1=5,n1=["bc1","bc2","bc3","bc4","bc5","bc6","bc7","etc1","etc2","eac","atc","astc","pvrtc"];class i1{isColor(e){return Q_.some(t=>e.startsWith(t))}isDepthStencil(e){return e1.some(t=>e.startsWith(t))}isCompressed(e){return n1.some(t=>e.startsWith(t))}getInfo(e){return _p(e)}getCapabilities(e){return s1(e)}getWebGPUCapabilities(e){const t=Qc(e);return t.webgpu!==void 0?t.webgpu:this.isCompressed(e)&&!e.endsWith("-webgl")?t1:0}computeMemoryLayout(e,t){return r1(e,t)}}const rn=new i1;function r1({format:n,width:e,height:t,depth:i,byteAlignment:r},s={}){const o=rn.getInfo(n),{bytesPerPixel:a,blockHeight:c=1,compressed:l=!1}=o,u=Qa(o,e,r),h=l?Math.ceil(t/c):t;return s.bytesPerPixel=a,s.bytesPerRow=u,s.rowsPerImage=h,s.depthOrArrayLayers=i,s.bytesPerImage=u*h,s.byteLength=s.bytesPerImage*i,s}function Qa(n,e,t){const{bytesPerPixel:i,bytesPerBlock:r=i,blockWidth:s=1,compressed:o=!1}=n,a=o?Math.ceil(e/s):e;return Math.ceil(a*r/t)*t}function s1(n){const e=Qc(n),t={format:n,create:e.f??!0,render:e.render??!0,filter:e.filter??!0,blend:e.blend??!0,store:e.store??!0},i=_p(n),r=n.startsWith("depth")||n.startsWith("stencil"),s=i?.signed,o=i?.integer,a=i?.webgl,c=!!i?.compressed;return t.render&&=!r&&!c,t.filter&&=!r&&!s&&!o&&!a,t}const hh=new Map;function _p(n){let e=hh.get(n);if(!e){const t=o1(n);t.bitsPerChannel=Object.freeze([...t.bitsPerChannel]),e=Object.freeze(t),hh.set(n,e)}return e}function o1(n){let e=a1(n);if(rn.isCompressed(n)){e.channels="rgb",e.components=3,e.bytesPerPixel=1,e.srgb=!1,e.compressed=!0,e.bytesPerBlock=l1(n);const i=c1(n);i&&(e.blockWidth=i.blockWidth,e.blockHeight=i.blockHeight)}const t=e.packed?null:J_.exec(n);if(t){const[,i,r,s,o,a]=t,c=`${s}${r}`,l=Mi.getDataTypeInfo(c),u=l.byteLength*8,h=i?.length??1,f=[u,h>=2?u:0,h>=3?u:0,h>=4?u:0];e={format:n,attachment:e.attachment,dataType:l.signedType,components:h,channels:i,integer:l.integer,signed:l.signed,normalized:l.normalized,bitsPerChannel:f,bytesPerPixel:l.byteLength*h,packed:e.packed,srgb:e.srgb},a==="-webgl"&&(e.webgl=!0),o==="-srgb"&&(e.srgb=!0)}return n.endsWith("-webgl")&&(e.webgl=!0),n.endsWith("-srgb")&&(e.srgb=!0),e}function a1(n){const e={...Qc(n)},t=e.bytesPerPixel||1,i=e.bitsPerChannel||[8,8,8,8];return delete e.bitsPerChannel,delete e.bytesPerPixel,delete e.f,delete e.render,delete e.filter,delete e.blend,delete e.store,delete e.webgpu,{...e,format:n,attachment:e.attachment||"color",channels:e.channels||"r",components:e.components||e.channels?.length||1,bytesPerPixel:t,bitsPerChannel:i,dataType:e.dataType||"uint8",srgb:e.srgb??!1,packed:e.packed??!1,webgl:e.webgl??!1,integer:e.integer??!1,signed:e.signed??!1,normalized:e.normalized??!1,compressed:e.compressed??!1}}function c1(n){const t=/.*-(\d+)x(\d+)-.*/.exec(n);if(t){const[,i,r]=t;return{blockWidth:Number(i),blockHeight:Number(r)}}return n.startsWith("bc")||n.startsWith("etc1")||n.startsWith("etc2")||n.startsWith("eac")||n.startsWith("atc")?{blockWidth:4,blockHeight:4}:n.startsWith("pvrtc-rgb4")||n.startsWith("pvrtc-rgba4")?{blockWidth:4,blockHeight:4}:n.startsWith("pvrtc-rgb2")||n.startsWith("pvrtc-rgba2")?{blockWidth:8,blockHeight:4}:null}function l1(n){return n.startsWith("bc1")||n.startsWith("bc4")||n.startsWith("etc1")||n.startsWith("etc2-rgb8")||n.startsWith("etc2-rgb8a1")||n.startsWith("eac-r11")||n==="atc-rgb-unorm-webgl"?8:n.startsWith("bc2")||n.startsWith("bc3")||n.startsWith("bc5")||n.startsWith("bc6h")||n.startsWith("bc7")||n.startsWith("etc2-rgba8")||n.startsWith("eac-rg11")||n.startsWith("astc")||n==="atc-rgba-unorm-webgl"||n==="atc-rgbai-unorm-webgl"?16:n.startsWith("pvrtc")?8:16}function el(n){return typeof ImageData<"u"&&n instanceof ImageData||typeof ImageBitmap<"u"&&n instanceof ImageBitmap||typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement||typeof VideoFrame<"u"&&n instanceof VideoFrame||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas}function xp(n){if(typeof ImageData<"u"&&n instanceof ImageData||typeof ImageBitmap<"u"&&n instanceof ImageBitmap||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas)return{width:n.width,height:n.height};if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement)return{width:n.naturalWidth,height:n.naturalHeight};if(typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement)return{width:n.videoWidth,height:n.videoHeight};if(typeof VideoFrame<"u"&&n instanceof VideoFrame)return{width:n.displayWidth,height:n.displayHeight};throw new Error("Unknown image type")}class YR{}function u1(n,e){const t=ec(n),i=e.map(ec).filter(r=>r!==void 0);return[t,...i].filter(r=>r!==void 0)}function ec(n){if(n!==void 0){if(n===null||typeof n=="string"||typeof n=="number"||typeof n=="boolean")return n;if(n instanceof Error)return n.message;if(Array.isArray(n))return n.map(ec);if(typeof n=="object"){if(h1(n)){const e=String(n);if(e!=="[object Object]")return e}return f1(n)?d1(n):n.constructor?.name||"Object"}return String(n)}}function h1(n){return"toString"in n&&typeof n.toString=="function"&&n.toString!==Object.prototype.toString}function f1(n){return"message"in n&&"type"in n}function d1(n){const e=typeof n.type=="string"?n.type:"message",t=typeof n.message=="string"?n.message:"",i=typeof n.lineNum=="number"?n.lineNum:null,r=typeof n.linePos=="number"?n.linePos:null,s=i!==null&&r!==null?` @ ${i}:${r}`:i!==null?` @ ${i}`:"";return`${e}${s}: ${t}`.trim()}class ZR{features;disabledFeatures;constructor(e=[],t){this.features=new Set(e),this.disabledFeatures=t||{}}*[Symbol.iterator](){yield*this.features}has(e){return!this.disabledFeatures?.[e]&&this.features.has(e)}}function JR(){if(typeof HTMLCanvasElement>"u")return!1;const n=HTMLCanvasElement.prototype;return"layoutSubtree"in n&&typeof n.requestPaint=="function"}class Ws{get ownsHandle(){return this.props.ownsHandle??!this.props._handle}static defaultProps={...ap};get[Symbol.toStringTag](){return"Device"}toString(){return`Device(${this.id})`}toJSON(){return this.toString()}id;props;userData={};statsManager=cp;_factories={};timestamp=0;_reused=!1;_moduleData={};wgslLanguageFeatures=new Set;_textureCaps={};disposalPromise;constructor(e){this.props={...Ws.defaultProps,...e},this.id=this.props.id||vo(this[Symbol.toStringTag].toLowerCase())}[lp](){this.destroy()}[h_](){return this.disposalPromise??=this.disposeAsync().finally(()=>{this.isLost||(this.disposalPromise=void 0)}),this.disposalPromise}waitForSubmittedWork(){return Promise.resolve()}async disposeAsync(){try{this.isLost||await this.waitForSubmittedWork()}finally{this.destroy()}}getVertexFormatInfo(e){return Rt.getVertexFormatInfo(e)}isVertexFormatSupported(e){return!0}getTextureFormatInfo(e){return rn.getInfo(e)}getTextureFormatCapabilities(e){let t=this._textureCaps[e];if(!t){const i=this._getDeviceTextureFormatCapabilities(e);t=this._getDeviceSpecificTextureFormatCapabilities(i),this._textureCaps[e]=t}return t}getMipLevelCount(e,t,i=1){const r=Math.max(e,t,i);return 1+Math.floor(Math.log2(r))}isExternalImage(e){return el(e)}getExternalImageSize(e){return xp(e)}isTextureFormatSupported(e){return this.getTextureFormatCapabilities(e).create}isTextureFormatFilterable(e){return this.getTextureFormatCapabilities(e).filter}isTextureFormatRenderable(e){return this.getTextureFormatCapabilities(e).render}isTextureFormatCompressed(e){return rn.isCompressed(e)}getSupportedCompressedTextureFormats(){const e=[];for(const t of Object.keys(X_()))this.isTextureFormatCompressed(t)&&this.isTextureFormatSupported(t)&&e.push(t);return e}pushDebugGroup(e){this.commandEncoder.pushDebugGroup(e)}popDebugGroup(){this.commandEncoder?.popDebugGroup()}insertDebugMarker(e){this.commandEncoder?.insertDebugMarker(e)}loseDevice(){return!1}incrementTimestamp(){return this.timestamp++}reportError(e,t,...i){if(!this.props.onError(e,t)){const s=u1(t,i);return k.error(this.type==="webgl"?"%cWebGL":"%cWebGPU","color: white; background: red; padding: 2px 6px; border-radius: 3px;",e.message,...s)}return()=>{}}debug(){if(this.props.debug)debugger;else k.once(0,`'Type luma.log.set({debug: true}) in console to enable debug breakpoints',
or create a device with the 'debug: true' prop.`)()}getDefaultCanvasContext(){if(!this.canvasContext)throw new Error("Device has no default CanvasContext. See props.createCanvasContext");return this.canvasContext}async createRenderPipelineAsync(e){return this.createRenderPipeline(e)}async createComputePipelineAsync(e){return this.createComputePipeline(e)}createFence(){throw new Error("createFence() not implemented")}beginRenderPass(e){return this.commandEncoder.beginRenderPass(e)}beginComputePass(e){return this.commandEncoder.beginComputePass(e)}writeBufferViaCommandEncoder(e,t,i,r=0){throw new Error("writeBufferViaCommandEncoder() not implemented")}generateMipmapsWebGPU(e){throw new Error("not implemented")}_createSharedRenderPipelineWebGL(e){throw new Error("_createSharedRenderPipelineWebGL() not implemented")}_createBindGroupLayoutWebGPU(e,t){throw new Error("_createBindGroupLayoutWebGPU() not implemented")}_createBindGroupWebGPU(e,t,i,r,s){throw new Error("_createBindGroupWebGPU() not implemented")}getCanvasContext(){return this.getDefaultCanvasContext()}readPixelsToArrayWebGL(e,t){throw new Error("not implemented")}readPixelsToBufferWebGL(e,t){throw new Error("not implemented")}setParametersWebGL(e){throw new Error("not implemented")}getParametersWebGL(e){throw new Error("not implemented")}withParametersWebGL(e,t){throw new Error("not implemented")}clearWebGL(e){throw new Error("not implemented")}resetWebGL(){throw new Error("not implemented")}getModuleData(e){return this._moduleData[e]||={},this._moduleData[e]}static _getCanvasContextProps(e){return e.createCanvasContext===!0?{}:e.createCanvasContext}_getDeviceTextureFormatCapabilities(e){const t=rn.getCapabilities(e),i=s=>(typeof s=="string"?this.features.has(s):s)??!0,r=i(t.create);return{format:e,create:r,render:r&&i(t.render),filter:r&&i(t.filter),blend:r&&i(t.blend),store:r&&i(t.store)}}_normalizeBufferProps(e){(e instanceof ArrayBuffer||ArrayBuffer.isView(e))&&(e={data:e});const t={...e};if((e.usage||0)&W.INDEX&&(e.indexType||(e.data instanceof Uint32Array?t.indexType="uint32":e.data instanceof Uint16Array?t.indexType="uint16":e.data instanceof Uint8Array&&(t.data=new Uint16Array(e.data),t.indexType="uint16")),!t.indexType))throw new Error("indices buffer content must be of type uint16 or uint32");return t}}class Ti extends lt{static defaultProps={...lt.defaultProps,type:"color-sampler",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge",magFilter:"nearest",minFilter:"nearest",mipmapFilter:"none",lodMinClamp:0,lodMaxClamp:32,compare:"less-equal",maxAnisotropy:1};get[Symbol.toStringTag](){return"Sampler"}constructor(e,t){t=Ti.normalizeProps(e,t),super(e,t,Ti.defaultProps)}static normalizeProps(e,t){return t}}function Sp(n,e){const t=e instanceof Ti?e:n.device.createSampler(e);if(e instanceof Ti||n.adopt(t),t===n.sampler)return;const i=n.sampler;n.sampler=t,i?.owner===n&&i.destroy()}const fh=[],p1=Object.freeze({}),m1={"1d":"1d","2d":"2d","2d-array":"2d",cube:"2d","cube-array":"2d","3d":"3d"};class ue extends lt{static SAMPLE=4;static STORAGE=8;static RENDER=16;static COPY_SRC=1;static COPY_DST=2;static TEXTURE=4;static RENDER_ATTACHMENT=16;dimension;baseDimension;format;width;height;depth;mipLevels;samples;byteAlignment;ready=Promise.resolve(this);isReady=!0;updateTimestamp;get[Symbol.toStringTag](){return"Texture"}toString(){return`Texture(${this.id},${this.format},${this.width}x${this.height})`}constructor(e,t,i){if(t=ue.normalizeProps(e,t),super(e,t,ue.defaultProps),this.dimension=this.props.dimension,this.baseDimension=m1[this.dimension],this.format=this.props.format,this.width=this.props.width,this.height=this.props.height,this.depth=this.props.depth,this.mipLevels=this.props.mipLevels,this.samples=this.props.samples||1,this.dimension==="cube"&&(this.depth=6),this.props.width===void 0||this.props.height===void 0)if(e.isExternalImage(t.data)){const r=e.getExternalImageSize(t.data);this.width=r?.width||1,this.height=r?.height||1}else this.width=1,this.height=1,(this.props.width===void 0||this.props.height===void 0)&&k.warn(`${this} created with undefined width or height. This is deprecated. Use DynamicTexture instead.`)();this.byteAlignment=i?.byteAlignment||1,this.updateTimestamp=e.incrementTimestamp()}clone(e){const t=this.sampler;return this.device.createTexture({...this.props,sampler:t?.owner===this?t.props:t,...e})}_initializeOwner(e){super._initializeOwner(e);try{return this.sampler&&this.adopt(this.sampler),this}catch(t){throw this.destroy(),t}}setSampler(e){Sp(this,e)}copyImageData(e){const{data:t,depth:i,...r}=e;this.writeData(t,{...r,depthOrArrayLayers:r.depthOrArrayLayers??i})}computeMemoryLayout(e=p1,t){const i=fh.pop()||{readOptions:{},layoutOptions:{}};try{const r=this._normalizeTextureReadOptions(e,i.readOptions),s=i.layoutOptions;return s.format=this.format,s.width=r.width,s.height=r.height,s.depth=r.depthOrArrayLayers,s.byteAlignment=this.byteAlignment,rn.computeMemoryLayout(s,t)}finally{fh.push(i)}}readBuffer(e,t){throw new Error("readBuffer not implemented")}readDataAsync(e){throw new Error("readBuffer not implemented")}writeBuffer(e,t){throw new Error("readBuffer not implemented")}writeData(e,t){throw new Error("readBuffer not implemented")}readDataSyncWebGL(e){throw new Error("readDataSyncWebGL not available")}generateMipmapsWebGL(){throw new Error("generateMipmapsWebGL not available")}static normalizeProps(e,t){const i={...t},{width:r,height:s}=i;return typeof r=="number"&&(i.width=Math.max(1,Math.ceil(r))),typeof s=="number"&&(i.height=Math.max(1,Math.ceil(s))),i}_initializeData(e){this.device.isExternalImage(e)?this.copyExternalImage({image:e,width:this.width,height:this.height,depth:this.depth,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1}):e&&this.copyImageData({data:e,mipLevel:0,x:0,y:0,z:0,aspect:"all"})}_normalizeCopyImageDataOptions(e,t={}){const{data:i,depth:r,depthOrArrayLayers:s}=e;if(this._normalizeTextureWriteOptions(e,t),s===void 0&&r!==void 0){const o=this.dimension==="3d"?Math.max(1,this.depth>>t.mipLevel):this.depth;t.depthOrArrayLayers=Math.min(r,o-t.z)}return t.data=i,t.depth=t.depthOrArrayLayers,t}_normalizeCopyExternalImageOptions(e,t={}){const{width:i,height:r}=e,s=this.device.getExternalImageSize(e.image),o=ue._normalizeOptions(e,ue.defaultCopyExternalImageOptions,t),a=Math.max(1,this.width>>o.mipLevel),c=this.baseDimension==="1d"?1:Math.max(1,this.height>>o.mipLevel),l=this.dimension==="3d"?Math.max(1,this.depth>>o.mipLevel):this.depth;return o.width=Math.min(i??s.width,a-o.x),o.height=Math.min(r??s.height,c-o.y),o.depth=Math.min(o.depth,l-o.z),o}_normalizeCopyElementImageOptions(e,t={}){const i=ue._normalizeOptions(e,ue.defaultCopyElementImageOptions,t),r=Math.max(1,this.width>>i.mipLevel),s=this.baseDimension==="1d"?1:Math.max(1,this.height>>i.mipLevel),o=this.dimension==="3d"?Math.max(1,this.depth>>i.mipLevel):this.depth;return i.width=Math.min(i.width??r,r-i.x),i.height=Math.min(i.height??s,s-i.y),i.depth=Math.min(i.depth,o-i.z),i}_normalizeTextureReadOptions(e,t={}){const{depthOrArrayLayers:i}=e,r=ue._normalizeOptions(e,ue.defaultTextureReadOptions,t),s=Math.max(1,this.width>>r.mipLevel),o=this.baseDimension==="1d"?1:Math.max(1,this.height>>r.mipLevel),a=this.dimension==="3d"?Math.max(1,this.depth>>r.mipLevel):this.depth;return r.width=Math.min(r.width??s,s-r.x),r.height=Math.min(r.height??o,o-r.y),r.depthOrArrayLayers=Math.min(i??a,a-r.z),r}_getSupportedColorReadOptions(e){const t=this._normalizeTextureReadOptions(e),i=rn.getInfo(this.format);switch(this._validateColorReadAspect(t),this._validateColorReadFormat(i),this.dimension){case"2d":case"cube":case"cube-array":case"2d-array":case"3d":return t;default:throw new Error(`${this} color readback does not support ${this.dimension} textures`)}}_validateColorReadAspect(e){if(e.aspect!=="all")throw new Error(`${this} color readback only supports aspect 'all'`)}_validateColorReadFormat(e){if(e.compressed)throw new Error(`${this} color readback does not support compressed formats (${this.format})`);switch(e.attachment){case"color":return;case"depth":throw new Error(`${this} color readback does not support depth formats (${this.format})`);case"stencil":throw new Error(`${this} color readback does not support stencil formats (${this.format})`);case"depth-stencil":throw new Error(`${this} color readback does not support depth-stencil formats (${this.format})`);default:throw new Error(`${this} color readback does not support format ${this.format}`)}}_normalizeTextureWriteOptions(e,t={}){const{byteOffset:i=0,bytesPerRow:r,rowsPerImage:s}=e;this._normalizeTextureReadOptions(e,t);const o=t;o.byteOffset=i;const a=this.device.getTextureFormatInfo(this.format),c=Qa(a,o.width,1),l=Math.ceil(o.height/(a.blockHeight??1));if(o.bytesPerRow=r??Qa(a,o.width,this.byteAlignment),o.rowsPerImage=s??l,o.bytesPerRow<c)throw new Error(`bytesPerRow must be at least ${c}`);if(o.rowsPerImage<l)throw new Error(`rowsPerImage must be at least ${l}`);const{bytesPerPixel:u}=a;if(u&&o.bytesPerRow%u!==0)throw new Error(`bytesPerRow (${o.bytesPerRow}) must be a multiple of bytesPerPixel (${u}) for ${this.format}`);return o}_getMipLevelSize(e){const t=Math.max(1,this.width>>e),i=this.baseDimension==="1d"?1:Math.max(1,this.height>>e),r=this.dimension==="3d"?Math.max(1,this.depth>>e):this.depth;return{width:t,height:i,depthOrArrayLayers:r}}getAllocatedByteLength(){let e=0;for(let t=0;t<this.mipLevels;t++){const{width:i,height:r,depthOrArrayLayers:s}=this._getMipLevelSize(t);e+=rn.computeMemoryLayout({format:this.format,width:i,height:r,depth:s,byteAlignment:1}).byteLength}return e*this.samples}static _normalizeOptions(e,t,i){for(const r in t)i[r]=e[r]===void 0?t[r]:e[r];return i}static defaultProps={...lt.defaultProps,data:null,dimension:"2d",format:"rgba8unorm",usage:ue.SAMPLE|ue.RENDER|ue.COPY_DST,width:void 0,height:void 0,depth:1,mipLevels:1,samples:void 0,sampler:{},view:void 0};static defaultCopyDataOptions={data:void 0,byteOffset:0,bytesPerRow:void 0,rowsPerImage:void 0,width:void 0,height:void 0,depthOrArrayLayers:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all"};static defaultCopyExternalImageOptions={image:void 0,sourceX:0,sourceY:0,width:void 0,height:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1};static defaultCopyElementImageOptions={element:void 0,width:void 0,height:void 0,sourceX:0,sourceY:0,sourceWidth:void 0,sourceHeight:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1};static defaultTextureReadOptions={x:0,y:0,z:0,width:void 0,height:void 0,depthOrArrayLayers:1,mipLevel:0,aspect:"all"}}class Ri extends lt{get[Symbol.toStringTag](){return"TextureView"}constructor(e,t){super(e,t,Ri.defaultProps)}static defaultProps={...lt.defaultProps,format:void 0,dimension:void 0,aspect:"all",swizzle:void 0,baseMipLevel:0,mipLevelCount:void 0,baseArrayLayer:0,arrayLayerCount:void 0}}class wo extends lt{width;height;setSampler(e){return Sp(this,e),this}updateTimestamp;get[Symbol.toStringTag](){return"ExternalTexture"}constructor(e,t){super(e,t,wo.defaultProps);const i=this.props.source?e.getExternalImageSize(this.props.source):null;this.width=this.props.width||i?.width||0,this.height=this.props.height||i?.height||0,this.updateTimestamp=e.incrementTimestamp()}static defaultProps={...lt.defaultProps,source:void 0,width:0,height:0,colorSpace:"srgb",sampler:{}}}function g1(n,e,t){let i="";const r=e.split(/\r?\n/),s=n.slice().sort((o,a)=>o.lineNum-a.lineNum);switch(t?.showSourceCode||"no"){case"all":let o=0;for(let a=1;a<=r.length;a++){const c=r[a-1],l=s[o];for(c&&l&&(i+=wp(c,a,t));s.length>o&&l.lineNum===a;){const u=s[o++];u&&(i+=aa(u,r,u.lineNum,{...t,inlineSource:!1}))}}for(;s.length>o;){const a=s[o++];a&&(i+=aa(a,[],0,{...t,inlineSource:!1}))}return i;case"issues":case"no":for(const a of n)i+=aa(a,r,a.lineNum,{inlineSource:t?.showSourceCode!=="no"});return i}}function aa(n,e,t,i){if(i?.inlineSource){const s=b1(e,t),o=n.linePos>0?`${" ".repeat(n.linePos+5)}^^^
`:"";return`
${s}${o}${n.type.toUpperCase()}: ${n.message}

`}const r=n.type==="error"?"red":"orange";return i?.html?`<div class='luma-compiler-log-${n.type}' style="color:${r};"><b> ${n.type.toUpperCase()}: ${n.message}</b></div>`:`${n.type.toUpperCase()}: ${n.message}`}function b1(n,e,t){let i="";for(let r=e-2;r<=e;r++){const s=n[r-1];s!==void 0&&(i+=wp(s,e,t))}return i}function wp(n,e,t){const i=t?.html?v1(n):n;return`${y1(String(e),4)}: ${i}${t?.html?"<br/>":`
`}`}function y1(n,e){let t="";for(let i=n.length;i<e;++i)t+=" ";return t+n}function v1(n){return n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}class tl extends lt{get[Symbol.toStringTag](){return"Shader"}stage;source;compilationStatus="pending";constructor(e,t){t={...t,debugShaders:t.debugShaders||e.props.debugShaders||"errors"},super(e,{id:_1(t),...t},tl.defaultProps),this.stage=this.props.stage,this.source=this.props.source}getCompilationInfoSync(){return null}getTranslatedSource(){return null}async debugShader(){const e=this.props.debugShaders;switch(e){case"never":return;case"errors":if(this.compilationStatus==="success")return;break}try{const t=await this.getCompilationInfo();if(e==="warnings"&&t?.length===0)return;this._displayShaderLog(t,this.id)}catch(t){k.warn(`Shader ${this.id}: failed to fetch compilation info during debug logging`,t)()}}_displayShaderLog(e,t){if(typeof document>"u"||!document?.createElement)return;const i=t,r=`${this.stage} shader "${i}"`,s=g1(e,this.source,{showSourceCode:"all",html:!0}),o=this.getTranslatedSource(),a=document.createElement("div");a.innerHTML=`<h1>Compilation error in ${r}</h1>
<div style="display:flex;position:fixed;top:10px;right:20px;gap:2px;">
<button id="copy">Copy source</button><br/>
<button id="close">Close</button>
</div>
<code><pre>${s}</pre></code>`,o&&(a.innerHTML+=`<br /><h1>Translated Source</h1><br /><br /><code><pre>${o}</pre></code>`),a.style.top="0",a.style.left="0",a.style.background="white",a.style.position="fixed",a.style.zIndex="9999",a.style.maxWidth="100vw",a.style.maxHeight="100vh",a.style.overflowY="auto",document.body.appendChild(a),a.querySelector(".luma-compiler-log-error")?.scrollIntoView(),a.querySelector("button#close").onclick=()=>{a.remove()},a.querySelector("button#copy").onclick=()=>{navigator.clipboard.writeText(this.source)}}static defaultProps={...lt.defaultProps,language:"auto",stage:void 0,source:"",sourceMap:null,entryPoint:"main",debugShaders:void 0}}function _1(n){return x1(n.source)||n.id||vo(`unnamed ${n.stage}-shader`)}function x1(n,e="unnamed"){return/#define[\s*]SHADER_NAME[\s*]([A-Za-z0-9_-]+)[\s*]/.exec(n)?.[1]??e}function S1(n,e){const t=e.parameters,i=t&&(dh(t,t.stencilFront)||dh(t,t.stencilBack)),r=i?e.depthStencilAttachmentFormat??t?.depthFormat??"depth24plus-stencil8":t?.depthFormat??e.depthStencilAttachmentFormat;if(r&&i){const o=rn.getInfo(r).attachment;if(o!=="stencil"&&o!=="depth-stencil")throw new Error("Active stencil state requires a stencil attachment format.")}const s=n.preferredDepthFormat;return r??(t?.depthWriteEnabled?s==="depth16"?"depth16unorm":s:void 0)}function dh(n,e){return(e?.compare??n.stencilCompare??"always")!=="always"||(e?.failOp??n.stencilFailOperation??"keep")!=="keep"||(e?.depthFailOp??n.stencilDepthFailOperation??"keep")!=="keep"||(e?.passOp??n.stencilPassOperation??"keep")!=="keep"}class $t extends lt{get[Symbol.toStringTag](){return"RenderPipeline"}shaderLayout;bufferLayout;linkStatus="pending";hash="";sharedRenderPipeline=null;get isPending(){return this.linkStatus==="pending"||this.vs.compilationStatus==="pending"||this.fs?.compilationStatus==="pending"}get isErrored(){return this.linkStatus==="error"||this.vs.compilationStatus==="error"||this.fs?.compilationStatus==="error"}constructor(e,t){super(e,t,$t.defaultProps),this.shaderLayout=this.props.shaderLayout,this.bufferLayout=this.props.bufferLayout||[],this.sharedRenderPipeline=this.props._sharedRenderPipeline||null}static defaultProps={...lt.defaultProps,vs:null,vertexEntryPoint:"vertexMain",vsConstants:{},fs:null,fragmentEntryPoint:"fragmentMain",fsConstants:{},shaderLayout:null,bufferLayout:[],topology:"triangle-list",colorAttachmentFormats:void 0,depthStencilAttachmentFormat:void 0,parameters:{},varyings:void 0,bufferMode:void 0,disableWarnings:!1,_sharedRenderPipeline:void 0,_uniformBlockLayouts:[],bindings:void 0,bindGroups:void 0}}class fr extends lt{get[Symbol.toStringTag](){return"ComputePipeline"}hash="";shaderLayout;constructor(e,t){super(e,t,fr.defaultProps),this.shaderLayout=t.shaderLayout}static defaultProps={...lt.defaultProps,shader:void 0,entryPoint:void 0,constants:{},shaderLayout:void 0}}const w1="cullMode frontFace unclippedDepth depthWriteEnabled depthCompare depthBias depthBiasSlopeScale depthBiasClamp stencilReadMask stencilWriteMask stencilCompare stencilPassOperation stencilFailOperation stencilDepthFailOperation".split(" "),M1="blend blendColorOperation blendColorSrcFactor blendColorDstFactor blendAlphaOperation blendAlphaSrcFactor blendAlphaDstFactor".split(" "),T1=["colorMask",...M1],A1=["sampleCount","sampleMask","sampleAlphaToCoverageEnabled"],C1="clearDepth provokingVertex polygonMode polygonOffsetLine clipDistance0 clipDistance1 clipDistance2 clipDistance3 clipDistance4 clipDistance5 clipDistance6 clipDistance7".split(" "),Mp=w1.concat(A1,T1,C1),Pi=Object.create(null);for(const[n,e]of Mp.entries())Pi[e]=n;const I1=Pi.clearDepth,E1=Pi.sampleCount,ph=Pi.colorMask,L1=Pi.blend;function mh(n,e,t){if(!n)return"//";let i=0,r=0;for(const o in n){const a=Pi[o];if(a!==void 0){if(e){if(a>=E1&&a<ph)continue}else if(a>=I1||!t&&a>=ph||n.blend===!1&&a>=L1)continue;a<32?i|=1<<a:r|=1<<a-32}}return`${gh(n,i,0)+gh(n,r,32)}/${bh(n.stencilFront)}/${bh(n.stencilBack)}`}function gh(n,e,t){let i="";for(;e;e&=e-1){const r=t+31-Math.clz32(e&-e),s=n[Mp[r]];s!==void 0&&(i+=typeof s=="string"?`${r}=${s.length}:${s};`:`${r}=${s};`)}return i}function bh(n){return n?`${n.compare}:${n.failOp}:${n.depthFailOp}:${n.passOp}`:""}const Zi=new WeakMap;class Cn{static defaultProps={...$t.defaultProps};static getDefaultPipelineFactory(e){const t=e.getModuleData("@luma.gl/core");return t.defaultPipelineFactory||=new Cn(e),t.defaultPipelineFactory}static beginAsyncCompilation(e){if(Zi.has(e))throw new Error("An asynchronous pipeline compilation scope is already active");const t=[];return Zi.set(e,t),t}static getAsyncCompilation(e){return Zi.get(e)}static endAsyncCompilation(e,t){if(Zi.get(e)!==t)throw new Error("The asynchronous pipeline compilation scope is not active");Zi.delete(e)}device;_hashCounter=1;_hashes=Object.create(null);_renderPipelineCache={};_computePipelineCache={};_pendingRenderPipelineCache={};_pendingComputePipelineCache={};_sharedRenderPipelineCache={};get[Symbol.toStringTag](){return"PipelineFactory"}toString(){return`PipelineFactory(${this.device.id})`}constructor(e){this.device=e}createRenderPipeline(e){if(!this.device.props._cachePipelines)return this.device.createRenderPipeline(e);const t=this._renderPipelineCache,i=this._hashRenderPipeline(e);let r=t[i]?.resource;return r?(t[i].useCount++,this.device.props.debugFactories&&k.log(3,`${this}: ${t[i].resource} reused, count=${t[i].useCount}, (id=${e.id})`)()):(r=this.device.createRenderPipeline(this._getCachedRenderPipelineProps(e)),r.hash=i,t[i]={resource:r,useCount:1},this.device.props.debugFactories&&k.log(3,`${this}: ${r} created, count=${t[i].useCount}`)()),r}async createRenderPipelineAsync(e){if(!this.device.props._cachePipelines)return await this.device.createRenderPipelineAsync(e);const t=this._hashRenderPipeline(e);return await this._createPipelineAsync(this._renderPipelineCache,this._pendingRenderPipelineCache,t,()=>this.device.createRenderPipelineAsync(this._getCachedRenderPipelineProps(e)))}createComputePipeline(e){if(!this.device.props._cachePipelines)return this.device.createComputePipeline(e);const t={...fr.defaultProps,...e},i=this._computePipelineCache,r=this._hashComputePipeline(t);let s=i[r]?.resource;return s?(i[r].useCount++,this.device.props.debugFactories&&k.log(3,`${this}: ${i[r].resource} reused, count=${i[r].useCount}, (id=${e.id})`)()):(s=this.device.createComputePipeline({...t,id:t.id?`${t.id}-cached`:void 0}),s.hash=r,i[r]={resource:s,useCount:1},this.device.props.debugFactories&&k.log(3,`${this}: ${s} created, count=${i[r].useCount}`)()),s}async createComputePipelineAsync(e){if(!this.device.props._cachePipelines)return await this.device.createComputePipelineAsync(e);const t={...fr.defaultProps,...e},i=this._hashComputePipeline(t);return await this._createPipelineAsync(this._computePipelineCache,this._pendingComputePipelineCache,i,()=>this.device.createComputePipelineAsync({...t,id:t.id?`${t.id}-cached`:void 0}))}release(e){if(!this.device.props._cachePipelines){e.destroy();return}const t=this._getCache(e),i=e.hash;t[i].useCount--,t[i].useCount===0?(this._destroyPipeline(e),this.device.props.debugFactories&&k.log(3,`${this}: ${e} released and destroyed`)()):t[i].useCount<0?(k.error(`${this}: ${e} released, useCount < 0, resetting`)(),t[i].useCount=0):this.device.props.debugFactories&&k.log(3,`${this}: ${e} released, count=${t[i].useCount}`)()}createSharedRenderPipeline(e){const t=this._hashSharedRenderPipeline(e);let i=this._sharedRenderPipelineCache[t];return i||(i={resource:this.device._createSharedRenderPipelineWebGL(e),useCount:0},this._sharedRenderPipelineCache[t]=i),i.useCount++,i.resource}releaseSharedRenderPipeline(e){if(!e.sharedRenderPipeline)return;const t=this._hashSharedRenderPipeline(e.sharedRenderPipeline.props),i=this._sharedRenderPipelineCache[t];i&&(i.useCount--,i.useCount===0&&(i.resource.destroy(),delete this._sharedRenderPipelineCache[t]))}async _createPipelineAsync(e,t,i,r){const s=e[i];if(s)return s.useCount++,s.resource;const o=t[i];if(o)return o.useCount++,await o.promise;const a={promise:void 0,useCount:1};return a.promise=r().then(c=>{delete t[i];const l=e[i];return l?(l.useCount+=a.useCount,c.destroy(),c instanceof $t&&this.releaseSharedRenderPipeline(c),l.resource):(c.hash=i,e[i]={resource:c,useCount:a.useCount},c)}).catch(c=>{throw delete t[i],c}),t[i]=a,await a.promise}_destroyPipeline(e){const t=this._getCache(e);return this.device.props._destroyPipelines?(delete t[e.hash],e.destroy(),e instanceof $t&&this.releaseSharedRenderPipeline(e),!0):!1}_getCache(e){let t;if(e instanceof fr&&(t=this._computePipelineCache),e instanceof $t&&(t=this._renderPipelineCache),!t)throw new Error(`${this}`);if(!t[e.hash])throw new Error(`${this}: ${e} matched incorrect entry`);return t}_hashComputePipeline(e){const t=this._getHash(e.shader.source),i=this._getHash(JSON.stringify([e.shaderLayout,e.entryPoint??"main",e.constants]));return`${t}/${i}`}_getCachedRenderPipelineProps(e){const t=Object.hasOwn(e,"id")?e.id:$t.defaultProps.id,i=this.device.type==="webgl"&&this.device.props._sharePipelines?this.createSharedRenderPipeline(e):void 0;return{...e,id:t?`${t}-cached`:vo("unnamed-cached"),_sharedRenderPipeline:i}}_hashRenderPipeline(e){const t=e.vs?this._getHash(e.vs.source):0,i=e.fs?this._getHash(e.fs.source):0,r=this._getHash(JSON.stringify(e.shaderLayout??null)),s=this._getHash(JSON.stringify(e.bufferLayout)??"[]"),o=e.topology??$t.defaultProps.topology;if(this.device.type==="webgl"){const m=this._getWebGLVaryingHash(e),g=this._getHash(JSON.stringify(e._uniformBlockLayouts)??"[]"),y=this._getHash(mh(e.parameters,!0,!0));return`webgl/R/${t}/${i}V${m}T${o}P${y}SL${r}UBL${g}BL${s}`}const a=(e.vertexEntryPoint??$t.defaultProps.vertexEntryPoint)||"main",c=(e.fragmentEntryPoint??$t.defaultProps.fragmentEntryPoint)||"main",l=this._getHash(`${a.length}:${a}${c}`),u=e.colorAttachmentFormats,h=!!(e.fs&&(u?u[0]:this.device.preferredColorFormat)),f=this._getHash(mh(e.parameters,!1,h)),d=o==="line-strip"||o==="triangle-strip"?e.parameters?.stripIndexFormat??"":"",p=this._getWebGPUAttachmentHash(e);return`webgpu/R/${t}/${i}T${o}I${d}EP${l}P${f}SL${r}BL${s}A${p}`}_hashSharedRenderPipeline(e){const t=e.vs?this._getHash(e.vs.source):0,i=e.fs?this._getHash(e.fs.source):0,r=this._getWebGLVaryingHash(e);return`webgl/S/${t}/${i}V${r}`}_getHash(e){return this._hashes[e]===void 0&&(this._hashes[e]=this._hashCounter++),this._hashes[e]}_getWebGLVaryingHash(e){return this._getHash(`${JSON.stringify(e.varyings)??"[]"}/${e.bufferMode??""}`)}_getWebGPUAttachmentHash(e){const t=e.colorAttachmentFormats?JSON.stringify(e.colorAttachmentFormats):`["${this.device.preferredColorFormat}"]`,i=S1(this.device,e);return this._getHash(`${t}/${i??""}`)}}class nl{static defaultProps={...tl.defaultProps};static getDefaultShaderFactory(e){const t=e.getModuleData("@luma.gl/core");return t.defaultShaderFactory||=new nl(e),t.defaultShaderFactory}device;_cache={};get[Symbol.toStringTag](){return"ShaderFactory"}toString(){return`${this[Symbol.toStringTag]}(${this.device.id})`}constructor(e){this.device=e}createShader(e){if(!this.device.props._cacheShaders)return this.device.createShader(e);const t=this._hashShader(e);let i=this._cache[t];if(i)i.useCount++,this.device.props.debugFactories&&k.log(3,`${this}: Reusing shader ${i.resource.id} count=${i.useCount}`)();else{const r=this.device.createShader({...e,id:e.id?`${e.id}-cached`:void 0});this._cache[t]=i={resource:r,useCount:1},this.device.props.debugFactories&&k.log(3,`${this}: Created new shader ${r.id}`)()}return i.resource}release(e){if(!this.device.props._cacheShaders){e.destroy();return}const t=this._hashShader(e),i=this._cache[t];if(i)if(i.useCount--,i.useCount===0)this.device.props._destroyShaders&&(delete this._cache[t],i.resource.destroy(),this.device.props.debugFactories&&k.log(3,`${this}: Releasing shader ${e.id}, destroyed`)());else{if(i.useCount<0)throw new Error(`ShaderFactory: Shader ${e.id} released too many times`);this.device.props.debugFactories&&k.log(3,`${this}: Releasing shader ${e.id} count=${i.useCount}`)()}}_hashShader(e){return`${e.stage}:${e.source}`}}const yh="uniforms";function Tp(n,e,t){const i=e.toLowerCase(),r=i.endsWith(yh)?i.slice(0,-yh.length):void 0,s=n.bindings.find(o=>o.name===e||r!==void 0&&o.name.toLowerCase()===r);return!s&&!t?.ignoreWarnings&&k.warn(`Binding ${e} not set: Not found in shader layout.`)(),s||null}function R1(n,e){if(!e)return{};if(P1(e))return Object.fromEntries(Object.entries(e).map(([r,s])=>[Number(r),{...s}]));const t={};for(const[i,r]of Object.entries(e)){const o=Tp(n,i)?.group??0;t[o]||={},t[o][i]=r}return t}function QR(n){const e={};for(const t of Object.values(n))Object.assign(e,t);return e}function P1(n){const e=Object.keys(n);return e.length>0&&e.every(t=>/^\d+$/.test(t))}let gs;function Ap(n){return(!gs||gs.byteLength<n)&&(gs=new ArrayBuffer(n)),gs}function eP(n,e){const t=Ap(n.BYTES_PER_ELEMENT*e);return new n(t,0,e)}function N1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ks(n){return Array.isArray(n)?n.length===0||typeof n[0]=="number":N1(n)}class B1{layout;constructor(e){this.layout=e}has(e){return!!this.layout.fields[e]}get(e){const t=this.layout.fields[e];return t?{offset:t.offset,size:t.size}:void 0}getFlatUniformValues(e){const t={};for(const[i,r]of Object.entries(e)){const s=this.layout.uniformTypes[i];s?this._flattenCompositeValue(t,i,s,r):this.layout.fields[i]&&(t[i]=r)}return t}getData(e){const t=Ap(this.layout.byteLength);new Uint8Array(t,0,this.layout.byteLength).fill(0);const i={i32:new Int32Array(t),u32:new Uint32Array(t),f32:new Float32Array(t),f16:new Uint16Array(t)},r=this.getFlatUniformValues(e);for(const[s,o]of Object.entries(r))this._writeLeafValue(i,s,o);return new Uint8Array(t,0,this.layout.byteLength)}_flattenCompositeValue(e,t,i,r){if(r!==void 0){if(typeof i=="string"||this.layout.fields[t]){e[t]=r;return}if(Array.isArray(i)){const s=i[0],o=i[1];if(Array.isArray(s))throw new Error(`Nested arrays are not supported for ${t}`);if(typeof s=="string"&&Ks(r)){this._flattenPackedArray(e,t,s,o,r);return}if(!Array.isArray(r)){k.warn(`Unsupported uniform array value for ${t}:`,r)();return}for(let a=0;a<Math.min(r.length,o);a++){const c=r[a];c!==void 0&&this._flattenCompositeValue(e,`${t}[${a}]`,s,c)}return}if(pp(i)&&O1(r)){for(const[s,o]of Object.entries(r)){if(o===void 0)continue;const a=`${t}.${s}`;this._flattenCompositeValue(e,a,i[s],o)}return}k.warn(`Unsupported uniform value for ${t}:`,r)()}}_flattenPackedArray(e,t,i,r,s){const o=s,c=_o(i,this.layout.layout).components;for(let l=0;l<r;l++){const u=l*c;if(u>=o.length)break;c===1?e[`${t}[${l}]`]=Number(o[u]):e[`${t}[${l}]`]=D1(s,u,u+c)}}_writeLeafValue(e,t,i){const r=this.layout.fields[t];if(!r){k.warn(`Uniform ${t} not found in layout`)();return}const{type:s,components:o,columns:a,rows:c,offset:l,columnStride:u}=r,h=e[s];if(o===1){h[l]=Number(i);return}const f=i;if(a===1){for(let p=0;p<o;p++)h[l+p]=Number(f[p]??0);return}let d=0;for(let p=0;p<a;p++){const m=l+p*u;for(let g=0;g<c;g++)h[m+g]=Number(f[d++]??0)}}}function O1(n){return!!n&&typeof n=="object"&&!Array.isArray(n)&&!ArrayBuffer.isView(n)}function D1(n,e,t){return Array.prototype.slice.call(n,e,t)}const F1=128;function U1(n,e,t=16){if(n===e)return!0;const i=n,r=e;if(!Ks(i)||!Ks(r)||i.length!==r.length)return!1;const s=Math.min(t,F1);if(i.length>s)return!1;for(let o=0;o<i.length;++o)if(r[o]!==i[o])return!1;return!0}function V1(n){return Ks(n)?n.slice():n}class k1{name;uniforms={};modifiedUniforms={};modified=!0;bindingLayout={};needsRedraw="initialized";constructor(e){if(this.name=e?.name||"unnamed",e?.name&&e?.shaderLayout){const t=e?.shaderLayout.bindings?.find(r=>r.type==="uniform"&&r.name===e?.name);if(!t)throw new Error(e?.name);const i=t;for(const r of i.uniforms||[])this.bindingLayout[r.name]=r}}setUniforms(e){for(const[t,i]of Object.entries(e))this._setUniform(t,i)&&!this.needsRedraw&&this.setNeedsRedraw(`${this.name}.${t}=${i}`)}setNeedsRedraw(e){this.needsRedraw=this.needsRedraw||e}getAllUniforms(){return this.modifiedUniforms={},this.needsRedraw=!1,this.uniforms||{}}_setUniform(e,t){return U1(this.uniforms[e],t)?!1:(this.uniforms[e]=V1(t),this.modifiedUniforms[e]=!0,this.modified=!0,!0)}}const G1=1024;class tc extends gt{device;uniformBlocks=new Map;shaderBlockLayouts=new Map;shaderBlockWriters=new Map;uniformBuffers=new Map;constructor(e,t,i={}){super(),this.device=e;for(const[r,s]of Object.entries(t)){const o=r,a=E_(s.uniformTypes??{},{layout:s.layout??$1(e)}),c=new B1(a);this.shaderBlockLayouts.set(o,a),this.shaderBlockWriters.set(o,c);const l=new k1({name:r});l.setUniforms(c.getFlatUniformValues(s.defaultUniforms||{})),this.uniformBlocks.set(o,l)}this._initializeOwner(i.owner)}setUniforms(e,t){for(const[i,r]of Object.entries(e)){const s=i,a=this.shaderBlockWriters.get(s)?.getFlatUniformValues(r||{});this.uniformBlocks.get(s)?.setUniforms(a||{})}this.updateUniformBuffers(t)}getUniformBufferByteLength(e){const t=this.shaderBlockLayouts.get(e)?.byteLength||0;return Math.max(t,G1)}getUniformBufferData(e){const t=this.uniformBlocks.get(e)?.getAllUniforms()||{};return this.shaderBlockWriters.get(e)?.getData(t)||new Uint8Array(0)}createUniformBuffer(e,t){t&&this.setUniforms(t);const i=this.getUniformBufferByteLength(e),r=this.device.createBuffer({usage:W.UNIFORM|W.COPY_DST,byteLength:i}),s=this.getUniformBufferData(e);return r.write(s),r}getManagedUniformBuffer(e){if(!this.uniformBuffers.get(e)){const t=this.getUniformBufferByteLength(e),i=this.device.createBuffer({usage:W.UNIFORM|W.COPY_DST,byteLength:t})._initializeOwner(this);this.uniformBuffers.set(e,i)}return this.uniformBuffers.get(e)}updateUniformBuffers(e){let t=!1;for(const i of this.uniformBlocks.keys()){const r=this.updateUniformBuffer(i,e);t||=r}return t&&k.log(3,`UniformStore.updateUniformBuffers(): ${t}`)(),t}updateUniformBuffer(e,t){const i=this.uniformBlocks.get(e);let r=this.uniformBuffers.get(e),s=!1;if(r&&i?.needsRedraw){s||=i.needsRedraw;const o=this.getUniformBufferData(e);if(r=this.uniformBuffers.get(e),r&&(t?this.device.writeBufferViaCommandEncoder(t,r,o):r.write(o)),k.level>=4){const a=this.uniformBlocks.get(e)?.getAllUniforms();k.log(4,`Writing to uniform buffer ${String(e)}`,o,a)()}}return s}}function $1(n){return n.type==="webgpu"?"wgsl-uniform":"std140"}function nc(n){return n.attributes?n.attributes.map(e=>e.attribute):[n.name]}function z1(n){return Object.fromEntries(n.attributes.map(e=>[e.name,e.location]))}function vh(n){let e=1/0;for(const t of n)t!==void 0&&(e=Math.min(e,t));return e}function H1(n,e,t){j1(e);const i=new Map;for(const r of e){const s=W1(r);if(r.attributes)for(const o of r.attributes)i.has(o.attribute)||i.set(o.attribute,{bufferName:r.name,stepMode:r.stepMode,vertexFormat:o.format,byteOffset:o.byteOffset,byteStride:s});else r.format&&!i.has(r.name)&&i.set(r.name,{bufferName:r.name,stepMode:r.stepMode,vertexFormat:r.format,byteOffset:0,byteStride:s})}return n.attributes.map(r=>{const s=i.get(r.name);!s&&t?.warnOnMissingBufferLayout&&k.warn(`layout for attribute "${r.name}" not present in buffer layout`)();const o=Ei.getAttributeShaderTypeInfo(r.type),a=s?.vertexFormat||Rt.getCompatibleVertexFormat(o);return{attributeName:r.name,bufferName:s?.bufferName||r.name,location:r.location,vertexFormat:a,byteOffset:s?.byteOffset??0,byteStride:s?.byteStride??Rt.getVertexFormatInfo(a).byteLength,stepMode:s?.stepMode||r.stepMode||(r.name.startsWith("instance")?"instance":"vertex")}}).sort((r,s)=>r.location-s.location)}function j1(n){for(const e of n)(e.attributes&&e.format||!e.attributes&&!e.format)&&k.warn(`BufferLayout ${e.name} must have either 'attributes' or 'format' field`)()}function W1(n){if(typeof n.byteStride=="number")return n.byteStride;if(n.attributes){let e=0;for(const t of n.attributes)e+=Rt.getVertexFormatInfo(t.format).byteLength;return e}return Rt.getVertexFormatInfo(n.format).byteLength}function K1(n,e){const t={},i=H1(n,e,{warnOnMissingBufferLayout:!0});for(const r of i){const s=q1(n,r);t[r.attributeName]=s}return t}function q1(n,e){const t=X1(n,e.attributeName),i=Ei.getAttributeShaderTypeInfo(t.type),r=e.vertexFormat,s=Rt.getVertexFormatInfo(r);return{attributeName:e.attributeName,bufferName:e.bufferName,location:t.location,shaderType:t.type,primitiveType:i.primitiveType,shaderComponents:i.components,vertexFormat:r,bufferDataType:s.type,bufferComponents:s.components,normalized:s.normalized,integer:i.integer,stepMode:e.stepMode,byteOffset:e.byteOffset,byteStride:e.byteStride}}function X1(n,e){const t=n.attributes.find(i=>i.name===e);return t||k.warn(`shader layout attribute "${e}" not present in shader`)(),t||null}class Y1{name;playing=!0;speed=1;startTime=0;constructor(e={}){this.name=e.name||"unnamed",Object.assign(this,e)}setTime(e){if(!this.playing)return;const i=(e/1e3-this.startTime)*this.speed;this.applyTime(i)}}class Z1{clips;animations;constructor(e){this.clips=e,this.animations=e}animate(e){k.warn(`${this.constructor.name}#animate is deprecated. Use ${this.constructor.name}#setTime instead`)(),this.setTime(e)}setTime(e){this.clips.forEach(t=>t.setTime(e))}getAnimations(){return this.clips}}function J1(n,e,t="vector"){const{input:i,output:r,interpolation:s="LINEAR"}=e;if(!i.length||!r.length||!Number.isFinite(n))return null;const o=i.length-1;if(n<=i[0]||o===0)return ca(r,s,0,t);if(n>=i[o])return ca(r,s,o,t);let a=0,c=o;for(;c-a>1;){const d=Math.floor((a+c)/2);i[d]<=n?a=d:c=d}const l=i[a],h=i[c]-l;if(h<=0||s==="STEP")return ca(r,s,a,t);const f=(n-l)/h;switch(s){case"LINEAR":{const d=r[a],p=r[c];return!d||!p?null:t==="quaternion"?ic(d,p,f):Q1(d,p,f)}case"CUBICSPLINE":{const d=r[a*3+1],p=r[a*3+2],m=r[c*3],g=r[c*3+1];if(!d||!p||!m||!g)return null;const y=ex(d,p,m,g,h,f);return t==="quaternion"?di(y):y}default:return null}}function ic(n,e,t){const i=di(n),r=di(e);let s=i.reduce((h,f,d)=>h+f*r[d],0);const o=s<0?-1:1;if(s=Math.min(Math.abs(s),1),s>.9995)return di(i.map((h,f)=>h+t*(r[f]*o-h)));const a=Math.acos(s),c=Math.sin(a),l=Math.sin((1-t)*a)/c,u=Math.sin(t*a)/c*o;return di(i.map((h,f)=>h*l+r[f]*u))}function ca(n,e,t,i){const r=n[e==="CUBICSPLINE"?t*3+1:t];return r?i==="quaternion"?di(r):[...r]:null}function Q1(n,e,t){return n.map((i,r)=>(1-t)*i+t*e[r])}function ex(n,e,t,i,r,s){const o=s*s,a=o*s;return n.map((c,l)=>(2*a-3*o+1)*c+(a-2*o+s)*e[l]*r+(-2*a+3*o)*i[l]+(a-o)*t[l]*r)}function di(n){const e=Math.hypot(...n);return e>0?n.map(t=>t/e):[0,0,0,1]}class lr{name;times;values;interpolation;valueType;binding;constructor(e){this.name=e.name||e.binding.id||"unnamed",this.times=e.times,this.values=e.values,this.interpolation=e.interpolation||"LINEAR",this.valueType=e.valueType||"vector",this.binding=e.binding}get duration(){return this.times[this.times.length-1]||0}get sampler(){return{input:this.times,output:this.values,interpolation:this.interpolation}}evaluate(e){return J1(e,this.sampler,this.valueType)}}class il{name;tracks;duration;constructor(e){this.name=e.name||"unnamed",this.tracks=e.tracks,this.duration=e.duration??Math.max(0,...e.tracks.map(t=>t.duration))}}class tx{clip;mixer;time=0;timeScale;weight;loop;repetitions;paused=!1;playing=!1;elapsedTime=0;fade=null;constructor(e,t,i={}){this.mixer=e,this.clip=t,this.loop=i.loop||"repeat",this.repetitions=i.repetitions??Number.POSITIVE_INFINITY,this.timeScale=i.timeScale??1,this.weight=i.weight??1}play(){return this.playing=!0,this.paused=!1,this}pause(){return this.paused=!0,this}resume(){return this.playing=!0,this.paused=!1,this}stop(){return this.playing=!1,this.paused=!1,this.fade=null,this.reset()}reset(){return this.elapsedTime=0,this.time=0,this}setTime(e){return this.elapsedTime=e,this.time=this.resolveLocalTime(e),this}setLoop(e,t=Number.POSITIVE_INFINITY){return this.loop=e,this.repetitions=t,this.time=this.resolveLocalTime(this.elapsedTime),this}setEffectiveWeight(e){return this.weight=Math.max(0,e),this.fade=null,this}setEffectiveTimeScale(e){return this.timeScale=e,this}fadeIn(e){return this.scheduleFade(1,e)}fadeOut(e){return this.scheduleFade(0,e)}crossFadeTo(e,t){return e.weight=0,e.play().fadeIn(t),this.fadeOut(t)}crossFadeFrom(e,t){return e.crossFadeTo(this,t),this}advance(e){!this.playing||this.paused||(this.advanceFade(Math.abs(e)),this.elapsedTime+=e*this.timeScale,this.time=this.resolveLocalTime(this.elapsedTime),this.hasFinished()&&(this.playing=!1))}get shouldApply(){return(this.playing||this.hasFinished())&&this.weight>0}scheduleFade(e,t){return t<=0?(this.weight=e,this.fade=null,this):(this.fade={duration:t,elapsedTime:0,startWeight:this.weight,endWeight:e},this)}advanceFade(e){if(!this.fade)return;this.fade.elapsedTime+=e;const t=Math.min(this.fade.elapsedTime/this.fade.duration,1);this.weight=this.fade.startWeight+(this.fade.endWeight-this.fade.startWeight)*t,t===1&&(this.fade=null)}hasFinished(){const e=this.clip.duration;return e<=0?this.loop==="once":this.loop==="once"?this.elapsedTime>=e||this.elapsedTime<0:Number.isFinite(this.repetitions)&&Math.abs(this.elapsedTime)>=e*this.repetitions}resolveLocalTime(e){const t=this.clip.duration;if(t<=0)return 0;if(this.loop==="once")return Math.min(Math.max(e,0),t);if(Number.isFinite(this.repetitions)&&Math.abs(e)>=t*this.repetitions)return this.loop==="ping-pong"&&this.repetitions%2===0||e<0?0:t;const i=e>=0&&e<t?e:(e%t+t)%t;if(this.loop==="repeat")return i;const r=Math.floor(e/t);return Math.abs(r%2)===0?i:t-i}}class rl{time=0;timeScale=1;clips=new Map;actions=new Map;initialValues=new Map;constructor(e=[]){e.forEach(t=>this.addClip(t))}addClip(e){return this.clips.set(e.name,e),this}clipAction(e,t){const i=typeof e=="string"?this.clips.get(e):e;if(!i)throw new Error(`Unknown animation clip: ${e}`);this.addClip(i);let r=this.actions.get(i);return r||(r=new tx(this,i,t),this.actions.set(i,r)),r}getAction(e){const t=this.clips.get(e);return t?this.actions.get(t):void 0}update(e){return this.advance(e),this.applyValues(),this}advance(e){const t=e*this.timeScale;return this.time+=t,this.actions.forEach(i=>i.advance(t)),this}setTime(e){return this.time=e,this.actions.forEach(t=>{t.paused||t.setTime(e*t.timeScale)}),this.applyValues(),this}stopAllAction(){return this.actions.forEach(e=>e.stop()),this}applyValues(){const e=new Map;this.actions.forEach(t=>{!t.shouldApply&&!(t.playing&&t.weight===0)||t.clip.tracks.forEach(i=>{const r=i.evaluate(t.time);if(!r)return;const s=i.binding.id||i.binding;if(!this.initialValues.has(s)){const l=i.binding.getValue?.();l&&this.initialValues.set(s,[...l])}if(t.weight===0&&!this.initialValues.has(s))return;const o=e.get(s);if(!o){e.set(s,{binding:i.binding,value:[...r],valueType:i.valueType,weight:t.weight});return}if(t.weight===0)return;const a=o.weight+t.weight,c=t.weight/a;o.value=i.valueType==="quaternion"?ic(o.value,r,c):o.value.map((l,u)=>l+(r[u]-l)*c),o.weight=a})}),e.forEach(({binding:t,value:i,valueType:r,weight:s},o)=>{const a=s<1?this.initialValues.get(o):void 0;a&&a.length===i.length&&(i=r==="quaternion"?ic(a,i,s):i.map((c,l)=>a[l]+(c-a[l])*s)),t.setValue(i)})}}function _h(n,e,t={},i){const r=(d,p=0)=>({layout:null,estimatedByteLength:p,fallbackReason:d});if(t.enabled===!1)return r("disabled");if(!n.length)return r("no-animations");const s=t.sampleRate??30,o=t.maxFrames??8192,a=t.maxBytes??64*1024*1024;if(!Number.isFinite(s)||s<=0||!Number.isSafeInteger(o)||o<=0||!Number.isSafeInteger(a)||a<=0)return r("invalid-options");if(new Set(n.map(d=>d.name)).size!==n.length)return r("unsupported-scene");let c=0;const l=[];for(const{name:d,duration:p}of n){if(!Number.isFinite(p)||p<0)return r("invalid-animation");const m=Math.max(1,Math.ceil(p*s)+1);if(!Number.isSafeInteger(m)||c+m>o)return r("frame-budget");l.push({name:d,duration:p,frameOffset:c,frameCount:m}),c+=m}let u=0,h=0,f=0;for(const{jointCount:d,morphTargetCount:p,count:m=1}of e){if(!Number.isSafeInteger(d)||d<0||!Number.isSafeInteger(p)||p<0||!Number.isSafeInteger(m)||m<1)return r("invalid-options");const g=sl(d,p),y=c*g*16;f=Math.max(f,g),h=Math.max(h,y),u+=y*m}if(!Number.isSafeInteger(u)||u>a)return r("byte-budget",u);if(i?.type==="webgpu"){if(h>Math.min(i.limits.maxBufferSize,i.limits.maxStorageBufferBindingSize))return r("buffer-limit",u)}else if(i&&(f>i.limits.maxTextureDimension2D||c>i.limits.maxTextureDimension2D))return r("texture-limit",u);return{layout:{sampleRate:s,frameCount:c,clips:l},estimatedByteLength:u}}function sl(n,e){return 4+n*4+e}function xh(n,e,t){const i=Math.min(Math.max(e,0)*t,n.frameCount-1),r=Math.floor(i),s=Math.min(r+1,n.frameCount-1);return[n.frameOffset+r,n.frameOffset+s,i-r]}const la={};function Mo(n="id"){la[n]=la[n]||1;const e=la[n]++;return`${n}-${e}`}function ua(n,e){if(!n)throw new Error(e)}class rc extends gt{id;matrix=new Q;display=!0;selectable=!0;hoverable=!0;position=new _e;rotation=new _e;scale=new _e(1,1,1);metadata={};userData={};props={};constructor(e={}){super();const{id:t}=e;this.id=t||Mo(this.constructor.name),this._setScenegraphNodeProps(e),this._initializeOwner(e.owner)}getBounds(){return null}delete(){this.destroy()}setProps(e){return this._setScenegraphNodeProps(e),this}toString(){return`{type: ScenegraphNode, id: ${this.id})}`}setPosition(e){return ua(e.length===3,"setPosition requires vector argument"),this.position=e,this}setRotation(e){return ua(e.length===3||e.length===4,"setRotation requires vector argument"),this.rotation=e,this}setScale(e){return ua(e.length===3,"setScale requires vector argument"),this.scale=e,this}setMatrix(e,t=!0){t?this.matrix.copy(e):this.matrix=e}setMatrixComponents(e){const{position:t,rotation:i,scale:r,update:s=!0}=e;return t&&this.setPosition(t),i&&this.setRotation(i),r&&this.setScale(r),s&&this.updateMatrix(),this}updateMatrix(){if(this.matrix.identity(),this.matrix.translate(this.position),this.rotation.length===4){const e=new Q().fromQuaternion(this.rotation);this.matrix.multiplyRight(e)}else this.matrix.rotateXYZ(this.rotation);return this.matrix.scale(this.scale),this}update({position:e,rotation:t,scale:i}={}){return e&&this.setPosition(e),t&&this.setRotation(t),i&&this.setScale(i),this.updateMatrix(),this}getCoordinateUniforms(e,t){t=t||this.matrix;const i=new Q(e).multiplyRight(t),r=i.invert(),s=r.transpose();return{viewMatrix:e,modelMatrix:t,objectMatrix:t,worldMatrix:i,worldInverseMatrix:r,worldInverseTransposeMatrix:s}}_setScenegraphNodeProps(e){e.selectable!==void 0&&(this.selectable=e.selectable),e.hoverable!==void 0&&(this.hoverable=e.hoverable),e.display!==void 0&&(this.display=e.display),e?.position&&this.setPosition(e.position),e?.rotation&&this.setRotation(e.rotation),e?.scale&&this.setScale(e.scale),this.updateMatrix(),e?.matrix&&this.setMatrix(e.matrix),Object.assign(this.props,e)}}function To(){return[[1/0,1/0,1/0],[-1/0,-1/0,-1/0]]}function Ao(n,e,t){const i=new Q().copy(t);for(let r=0;r<8;r++){const s=new _e(e[r&1?1:0][0],e[r&2?1:0][1],e[r&4?1:0][2]);i.transformAsPoint(s,s);for(let o=0;o<3;o++)n[0][o]=Math.min(n[0][o],s[o]),n[1][o]=Math.max(n[1][o],s[o])}}function ol(n){return Number.isFinite(n[0][0])}class Le extends rc{children=[];transformSource;constructor(e={}){e=Array.isArray(e)?{children:e}:e;const{children:t=[]}=e;k.assert(t.every(i=>i instanceof rc),"every child must an instance of ScenegraphNode"),super({...e,owner:void 0}),this.transformSource=e.transformSource??null,this._initializeOwner(e.owner);try{this.add(t)}catch(i){for(const r of this.children)r.owner===this&&r.transferOwnershipTo(void 0);throw this.destroy(),i}}getBounds(){const e=To();return this.traverse((t,{worldMatrix:i})=>{const r=t.getBounds();if(!r)return;const s=new Q(i).multiplyRight(t.matrix);Ao(e,r,s)}),ol(e)?e:null}onDestroy(){this.children=[]}add(...e){k.assert(!this.destroyed,"Cannot add children to a destroyed group");for(const t of e)Array.isArray(t)?this.add(...t):this.children.push(this.adopt(t));return this}remove(e){const t=this.children,i=t.indexOf(e);return i>-1&&t.splice(i,1),this}removeAll(){return this.children=[],this}findNode(e){const t=this.findNodes(e);if(t.length>1)throw new Error(`Ambiguous scenegraph path: ${e} (${t.length} matches)`);return t[0]}findNodes(e){const t=e.startsWith("/"),i=e==="/"?[]:(t?e.slice(1):e).split("/").map(c=>{if(!c||/~(?![01])/.test(c))throw new Error(`Invalid scenegraph path: ${e}`);return c.replace(/~1/g,"/").replace(/~0/g,"~")}),r=[],s=[],o=new Set,a=[{node:this,depth:0}];for(;a.length;){const{node:c,depth:l}=a.pop();if(c.destroyed)continue;$(!o.has(c)),o.add(c),s.length=l,s.push(c.id);const u=s.length-i.length;if((t?u===1:u>=0)&&i.every((h,f)=>h===s[u+f])&&r.push(c),c instanceof Le)for(let h=c.children.length-1;h>=0;h--)a.push({node:c.children[h],depth:l+1})}return r}traverse(e,{worldMatrix:t=new Q}={}){if(this.destroyed||!this.display)return;const i=new Q(t).multiplyRight(this.matrix);for(const r of this.children)r.destroyed||!r.display||(r instanceof Le?r.traverse(e,{worldMatrix:i}):e(r,{worldMatrix:i}))}traverseDepthSorted(e,{viewMatrix:t,worldMatrix:i=new Q,order:r="back-to-front"}){const s=new Q(t),o=[];this.traverse((c,l)=>{const u=c.getBounds(),h=new Q(l.worldMatrix).multiplyRight(c.matrix);o.push({node:c,context:{worldMatrix:h,bounds:u,depth:nx(u,h,s)},index:o.length})},{worldMatrix:new Q(i)});const a=r==="back-to-front"?-1:1;o.sort((c,l)=>a*(c.context.depth-l.context.depth)||c.index-l.index);for(const{node:c,context:l}of o)e(c,l)}preorderTraversal(e,{worldMatrix:t=new Q}={}){if(this.destroyed)return;const i=new Q(t).multiplyRight(this.matrix);e(this,{worldMatrix:i});for(const r of this.children)r.destroyed||(r instanceof Le?r.preorderTraversal(e,{worldMatrix:i}):e(r,{worldMatrix:i}))}}function nx(n,e,t){const i=n?new _e(n[0]).add(n[1]).scale(.5):new _e;return e.transformAsPoint(i,i),t.transformAsPoint(i,i),-i[2]}class sn extends rc{model;gpuAnimation;instanceMatrices;bounds=null;constructor(e){super({...e,owner:void 0}),this.model=e.model,this.gpuAnimation=e.gpuAnimation,this.instanceMatrices=e.instanceMatrices||null,this.bounds=e.bounds?this.instanceMatrices?ix(e.bounds,this.instanceMatrices):e.bounds:null,this.setProps(e),this._initializeOwner(e.owner);try{this.adopt(this.model),this.gpuAnimation&&this.adopt(this.gpuAnimation)}catch(t){throw this.destroy(),t}}getBounds(){return this.bounds}draw(e){return!this.destroyed&&this.model.draw(e)}}function ix(n,e){const t=To();for(const i of e)Ao(t,n,i);return ol(t)?t:null}const rx=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype),Symbol.toStringTag).get;function sx(n){return ArrayBuffer.isView(n)?rx.call(n):void 0}function Sh(n){const e=sx(n);return e!==void 0&&e!=="BigInt64Array"&&e!=="BigUint64Array"}let ox=0,ax=class{constructor(e){this.userData={},this.id=e.id||`geometry-${++ox}`,this.topology=e.topology,this.attributes={};let t=e.indices?wh(e.indices):void 0;for(const[i,r]of Object.entries(e.attributes||{})){const s=wh(r);if((i==="POSITION"||i==="positions")&&(s.size||(s.size=3)),i==="indices"){if(t)throw new Error("Geometry has multiple index attributes");t=s}else this.attributes[i]=s}if(t){if(!(t.value instanceof Uint16Array||t.value instanceof Uint32Array))throw new Error("Geometry indices must be a Uint16Array or Uint32Array");t.size=1,this.indices=t,cx(t,this.attributes)}if(this.vertexCount=e.vertexCount??lx(this.attributes,this.indices),!Number.isInteger(this.vertexCount)||this.vertexCount<0)throw new Error("Geometry vertexCount must be a non-negative integer")}getVertexCount(){return this.vertexCount}getAttributes(){return this.indices?{indices:this.indices,...this.attributes}:this.attributes}};function wh(n){const e=Sh(n)?{value:n}:{...n};if(!Sh(e.value))throw new Error("Geometry attributes must contain a typed-array value");if(e.size!==void 0&&(!Number.isInteger(e.size)||e.size<1))throw new Error("Geometry attribute size must be a positive integer");if(e.size&&e.value.length%e.size!==0)throw new Error("Geometry attribute length must be divisible by its size");return e}function cx(n,e){let t=-1;for(const i of n.value)t=Math.max(t,Number(i));for(const[i,r]of Object.entries(e))if(!r.constant&&r.size){const s=r.value.length/r.size;if(t>=s)throw new Error(`Geometry index ${t} exceeds ${i} vertex count ${s}`)}}function lx(n,e){if(e)return e.value.length;let t=1/0;for(const i of Object.values(n))!i.constant&&i.size&&(t=Math.min(t,i.value.length/i.size));if(!Number.isFinite(t))throw new Error("Geometry has no countable attributes");return t}class al extends ax{bufferLayout;constructor(e){const t={},i=new Map;for(const[o,a]of Object.entries(e.attributes)){const c=Gr(o),l=i.get(c);l&&delete t[l],i.set(c,o),t[o]=a}const r=e.indices,s=r instanceof Uint8Array?new Uint16Array(r):r&&!ArrayBuffer.isView(r)&&r.value instanceof Uint8Array?{...r,value:new Uint16Array(r.value)}:r;super({...e,attributes:t,indices:s});for(const[o,a]of Object.entries(t))!ArrayBuffer.isView(a)&&Object.isExtensible(a)&&o!=="indices"&&(Object.assign(a,this.attributes[o]),this.attributes[o]=a);this.bufferLayout=e.bufferLayout||Cp(this.attributes)}}function Gr(n){switch(n){case"POSITION":return"positions";case"NORMAL":return"normals";case"TEXCOORD_0":return"texCoords";case"TEXCOORD_1":return"texCoords1";case"COLOR_0":return"colors";default:return n}}function Cp(n){const e=[];for(const[t,i]of Object.entries(n)){if(!i)continue;const{value:r,size:s,normalized:o}=i;if(s===void 0)throw new Error(`Attribute ${t} is missing a size`);e.push({name:Gr(t),format:Rt.getVertexFormatFromAttribute(r,s,o)})}return e}function Ip(n,e={}){const t=e.bufferName||"geometry";if(ux(n,t))return n;const i=e.minAttributeAlignment||4,r=e.padThreeComponentVertexFormats?ha(i,4):i,s=hx(n,e.attributes),o=[];let a=0,c=1/0;for(const[h,f]of s){if(!f)continue;if(f.constant)throw new Error(`Attribute ${h} is constant`);const{value:d,size:p,normalized:m}=f;if(!ArrayBuffer.isView(d))throw new Error(`Attribute ${h} is missing typed array data`);if(p===void 0)throw new Error(`Attribute ${h} is missing a size`);let g=Rt.getVertexFormatFromAttribute(d,p,m);const y=Rt.getVertexFormatInfo(g);let{byteLength:v}=y,b;if(e.padThreeComponentVertexFormats&&y.webglOnly){const _=Mi.getDataTypeInfo(y.type);g=Rt.makeVertexFormat(_.signedType,4,_.normalized),v=_.byteLength*4,b=_.normalized?2**(_.byteLength*8-Number(_.signed))-1:1}a=ha(a,r),o.push({sourceName:h,attributeName:Gr(h),value:d,size:p,format:g,byteOffset:a,byteLength:v,wComponentValue:b}),a+=v;const x=d.length/p;if(!Number.isInteger(x))throw new Error(`Attribute ${h} length is not divisible by size`);c=Math.min(c,x)}if(o.length===0||!Number.isFinite(c))throw new Error(`Geometry ${n.id} has no interleavable attributes`);const l=ha(a,r),u=new ArrayBuffer(c*l);for(const h of o)fx(u,c,l,h);return new al({id:n.id,topology:n.topology||"triangle-list",vertexCount:n.vertexCount,indices:n.indices,attributes:{[t]:{value:new Uint8Array(u),size:l,byteStride:l}},bufferLayout:[{name:t,stepMode:"vertex",byteStride:l,attributes:o.map(h=>({attribute:h.attributeName,format:h.format,byteOffset:h.byteOffset}))}]})}function ux(n,e){if(n.bufferLayout?.length!==1)return!1;const t=n.bufferLayout[0];return t.name===e&&!!t.attributes?.length&&!!n.attributes[e]}function hx(n,e){const t=new Map,i=e||Object.keys(n.attributes);for(const r of i){const s=n.attributes[r];s&&t.set(Gr(r),[r,s])}return Array.from(t.values())}function fx(n,e,t,i){const r=i.value.constructor,s=r.BYTES_PER_ELEMENT;if(i.byteOffset%s!==0||t%s!==0)throw new Error(`Attribute ${i.sourceName} is not aligned to its component type`);const o=new r(n),a=i.value,c=i.byteOffset/s,l=t/s,{wComponentValue:u}=i;if(u!==void 0){for(let h=0;h<e;h++){const f=h*3,d=h*l+c;o[d]=a[f],o[d+1]=a[f+1],o[d+2]=a[f+2],o[d+3]=u}return}for(let h=0;h<e;h++){const f=h*i.size,d=h*l+c;for(let p=0;p<i.size;p++)o[d+p]=a[f+p]}}function ha(n,e){return Math.ceil(n/e)*e}function cl(n){const e=n.value;if(e instanceof Float32Array)return e;const t=new Float32Array(e.length),i=Ep(e),r=e instanceof Int8Array||e instanceof Int16Array||e instanceof Int32Array;for(let s=0;s<e.length;s++){const o=Number(e[s]);t[s]=n.normalized&&i?r?Math.max(o/i,-1):o/i:o}return t}function dx(n,e,t){const i={};for(const r of["POSITION","NORMAL","TANGENT"]){const s=n[r];if(!s)continue;const o=new Float32Array(s),a=r==="TANGENT"?4:3,c=Math.floor(s.length/a);for(let l=0;l<Math.min(e.length,t.length);l++){const u=t[l],h=e[l][r];if(!u||!h)continue;const f=r==="TANGENT"&&h.length===c*4?4:3;for(let d=0;d<c;d++){const p=d*a,m=d*f;for(let g=0;g<3;g++)o[p+g]+=(h[m+g]||0)*u}}r!=="POSITION"&&gx(o,a),i[r]=o}return i}function px(n,e,t,i){const r={};for(const h of["POSITION","NORMAL","TANGENT"]){const f=e.attributes[h];f&&(r[h]=cl(f))}const s=dx(r,t,i),o={};for(const[h,f]of Object.entries(e.attributes))f&&(o[h]=f);for(const h of["POSITION","NORMAL","TANGENT"]){const f=s[h],d=o[h];f&&d&&(o[h]={...d,value:mx(d,f)})}const a=new al({id:e.id,topology:e.topology||"triangle-list",vertexCount:e.vertexCount,indices:e.indices,attributes:o,bufferLayout:e.bufferLayout}),l=Ip(a).attributes.geometry?.value,u=n._gpuGeometry?.attributes.geometry||n.bufferAttributes.geometry;if(l&&u){u.write(l);return}for(const h of["POSITION","NORMAL","TANGENT"]){const f=s[h];if(f){const d=h==="POSITION"?"positions":h==="NORMAL"?"normals":"TANGENT";n.bufferAttributes[d]?.write(f)}}}function mx(n,e){if(n.value instanceof Float32Array)return e;const t=n.value.slice(),i=Ep(t),r=t instanceof Int8Array||t instanceof Int16Array||t instanceof Int32Array;for(let s=0;s<e.length;s++){const o=e[s];t[s]=n.normalized&&i?Math.round(Math.max(r?-1:0,Math.min(1,o))*i):o}return t}function Ep(n){return n instanceof Int8Array?127:n instanceof Uint8Array||n instanceof Uint8ClampedArray?255:n instanceof Int16Array?32767:n instanceof Uint16Array?65535:n instanceof Int32Array?2147483647:n instanceof Uint32Array?4294967295:0}function gx(n,e){for(let t=0;t<n.length;t+=e){const i=Math.hypot(n[t],n[t+1],n[t+2]);i>0&&(n[t]/=i,n[t+1]/=i,n[t+2]/=i)}}function Lp(n,e){n.userData.morphWeights=[...e];const t=n.userData.morphMeshes||[];for(const i of t)i.preorderTraversal(r=>{if(!(r instanceof sn))return;const s=r.userData.morphTargets;if(!s)return;const o=r.userData.morphWeightTransport;if(o){bx(o,e),r.userData.morphWeights=[...e];return}px(r.model,s.geometry,s.targets,e),r.userData.morphWeights=[...e]})}function bx(n,e){n.values.fill(0),n.values.set(e.slice(0,n.values.length)),n.data instanceof W?n.data.write(n.values):n.data.writeData(n.values,{width:n.packedTargetCount,height:1})}function Rp(n,e,t={}){return{id:t.id,...e==="translation"||e==="rotation"||e==="scale"||e==="weights"?{poseTarget:{node:n,property:e}}:{},getValue:()=>{switch(e){case"translation":return Array.from(n.position);case"rotation":return Array.from(n.rotation);case"scale":return Array.from(n.scale);case"weights":return Array.from(n.userData.morphWeights??[]);case"visibility":return[n.display?1:0];case"selectable":return[n.selectable?1:0];case"hoverable":return[n.hoverable?1:0]}},setValue:i=>{switch(e){case"translation":n.setPosition(i).updateMatrix();break;case"rotation":n.setRotation(i).updateMatrix();break;case"scale":n.setScale(i).updateMatrix();break;case"weights":Lp(n,i);break;case"selectable":n.setProps({selectable:i[0]!==0});break;case"hoverable":n.setProps({hoverable:i[0]!==0});break;case"visibility":n.setProps({display:i[0]!==0}),t.onVisibilityChange?.();break}}}}function Pp(n){const{joints:e,meshNode:t,worldMatrices:i,inverseBindMatrices:r,target:s}=n,o=e.length,a=s&&s.length===o*16?s:new Float32Array(o*16),c=t?i.get(t)||t.matrix:void 0,l=c?new Q(c).invert():null;for(let u=0;u<o;u++){const h=e[u],f=i.get(h)||h.matrix,d=l?new Q(l).multiplyRight(f):new Q(f),p=u*16;if(r&&r.length>=p+16){const m=new Q;for(let g=0;g<16;g++)m[g]=r[p+g];d.multiplyRight(m)}a.set(d,p)}return a}class yx extends gt{layout;animationJointCount;morphTargetCount;animationFrames;animationFrameValues;animationFrameStride;animationParameters;animationParameterBuffer;animationBlend;animationBlendBuffer;constructor(e,t,i,r,s=1,o="scenegraph-animation"){super(),this.layout=t,this.animationJointCount=i,this.morphTargetCount=r,this.animationFrameStride=sl(i,r),this.animationFrameValues=new Float32Array(t.frameCount*this.animationFrameStride*4),this.animationParameters=new Float32Array(s*4),this.animationBlend=new Float32Array(s*4);try{this.animationFrames=this.adopt(sc(e,`${o}-frames`,this.animationFrameValues,this.animationFrameStride,t.frameCount)),this.animationParameterBuffer=this.adopt(e.createBuffer({id:`${o}-instanceAnimationFrames`,data:this.animationParameters,usage:W.VERTEX|W.COPY_DST})),this.animationBlendBuffer=this.adopt(e.createBuffer({id:`${o}-instanceAnimationBlend`,data:this.animationBlend,usage:W.VERTEX|W.COPY_DST}))}catch(a){throw this.destroy(),a}}get defines(){return{HAS_GPU_CROWD_ANIMATION:!0,CROWD_ANIMATION_FRAME_STRIDE:this.animationFrameStride}}get bindings(){return{gpuAnimationFrames:this.animationFrames}}get attributes(){return{instanceAnimationFrames:this.animationParameterBuffer,instanceAnimationBlend:this.animationBlendBuffer}}get bufferLayout(){return[{name:"instanceAnimationFrames",format:"float32x4",stepMode:"instance"},{name:"instanceAnimationBlend",format:"float32x4",stepMode:"instance"}]}upload(){this.animationFrames instanceof W?this.animationFrames.write(this.animationFrameValues):this.animationFrames.writeData(this.animationFrameValues,{width:this.animationFrameStride,height:this.layout.frameCount})}}function sc(n,e,t,i,r){if(n.type==="webgpu")return n.createBuffer({id:e,data:t,usage:W.STORAGE|W.COPY_DST});const s=n.createTexture({id:e,format:"rgba32float",width:i,height:r,usage:ue.SAMPLE|ue.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}});try{return s.writeData(t,{width:i,height:r}),s}catch(o){throw s.destroy(),o}}function vx(n){return new il({name:n.name,duration:n.duration,tracks:n.tracks.filter(e=>!e.binding.poseTarget)})}function _x({scenes:n,clips:e,layout:t,targets:i,skins:r=[]}){const s=new Map,o=f=>{const d=s.get(f);if(d)return d;const p=new Le({id:f.id});s.set(f,p),Mh(f,p);for(const m of f.children)m instanceof Le&&p.add(o(m));return p},a=n.map(o),c=Th(a),l=i.map(({node:f,resources:d,relativeToBindPose:p})=>{const m=s.get(f);$(m&&d.layout===t);const g=r.find(v=>v.node===f);$(!g||!d.animationJointCount||g.joints.length<=d.animationJointCount);const y=g?.joints.map(o);return{pose:m,resources:d,inverseBind:p?new Q(c.get(m)).invert():null,joints:y,inverseBindMatrices:g?.inverseBindMatrices}});try{const f=new rl,d=new Map;for(const p of t.clips){f.stopAllAction();for(const[v,b]of s)Mh(v,b);const m=e.find(v=>v.name===p.name);$(m);const g=m.tracks.flatMap(v=>{const b=v.binding.poseTarget,x=b&&s.get(b.node);if(!x||!b)return[];let _=d.get(v.binding);return _||(_=Rp(x,b.property,{id:v.binding.id}),d.set(v.binding,_)),[new lr({...v,binding:_})]}),y=f.clipAction(new il({name:p.name,duration:p.duration,tracks:g})).setLoop("once",1).play();for(let v=0;v<p.frameCount;v++){y.setTime(Math.min(v/t.sampleRate,p.duration)),f.update(0);const b=Th(a);for(const{pose:x,resources:_,inverseBind:S,joints:A,inverseBindMatrices:M}of l){const L=(p.frameOffset+v)*_.animationFrameStride*4,R=_.animationFrameValues,B=b.get(x);R.set(S?new Q(S).multiplyRight(B):B,L),A&&_.animationJointCount&&Pp({joints:A,meshNode:x,worldMatrices:b,inverseBindMatrices:M,target:R.subarray(L+16,L+16+A.length*16)});const N=x.userData.morphWeights,D=L+16+_.animationJointCount*16;for(let O=0;O<_.morphTargetCount;O++)R[D+O*4]=N?.[O]??0}}}for(const{resources:p}of i)p.upload()}finally{for(const f of s.values())f.destroy()}const u=i.map(f=>f.resources),h=new Map(t.clips.map(f=>[f.name,f]));return f=>xx(f,t,h,u)}function xx(n,e,t,i){const r=n.getAnimations().filter(f=>f.action.shouldApply&&f.action.weight>0);$(r.length<=2);const s=r.find(f=>f.name===n.activeClip)||r[0],o=s&&t.get(s.name)||e.clips[0],a=r.find(f=>f!==s),c=a&&t.get(a.name),l=xh(o,s?.action.time||0,e.sampleRate),u=c&&a?xh(c,a.action.time,e.sampleRate):[0,0,0],h=(s?.action.weight||0)+(a?.action.weight||0);for(const f of i)f.animationParameters.set([...l,s?.action.weight||1]),f.animationBlend.set([...u,c&&a&&h>0?a.action.weight/h:0]),f.animationParameterBuffer.write(f.animationParameters),f.animationBlendBuffer.write(f.animationBlend)}function Mh(n,e){e.setProps({position:Array.from(n.position),rotation:Array.from(n.rotation),scale:Array.from(n.scale),matrix:Array.from(n.matrix)}),e.userData.morphWeights=n.userData.morphWeights}function Th(n){const e=new Map;for(const t of n)t.preorderTraversal((i,{worldMatrix:r})=>{i instanceof Le&&e.set(i,r)});return e}const Ot="(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)",Dt="\\s*",wr=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${Dt}@group\\(\\s*(\\d+)\\s*\\)${Dt}${Ot}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Dt}@binding\\(\\s*(auto|\\d+)\\s*\\)${Dt}${Ot}`,"g")],oc=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${Dt}@group\\(\\s*(\\d+)\\s*\\)${Dt}${Ot}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Dt}@binding\\(\\s*(auto|\\d+)\\s*\\)${Dt}${Ot}`,"g")],Sx=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)${Dt}@group\\(\\s*(\\d+)\\s*\\)${Dt}${Ot}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Dt}@binding\\(\\s*(\\d+)\\s*\\)${Dt}${Ot}`,"g")],wx=[new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${Ot}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)\\s*${Ot}`,"g"),new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${Ot}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${Ot}`,"g")];function Bn(n){const e=n.split("");let t=0,i=0,r=!1,s=!1,o=!1;for(;t<n.length;){const a=n[t],c=n[t+1];if(s){o?o=!1:a==="\\"?o=!0:a==='"'&&(s=!1),t++;continue}if(r){a===`
`||a==="\r"?r=!1:e[t]=" ",t++;continue}if(i>0){if(a==="/"&&c==="*"){e[t]=" ",e[t+1]=" ",i++,t+=2;continue}if(a==="*"&&c==="/"){e[t]=" ",e[t+1]=" ",i--,t+=2;continue}a!==`
`&&a!=="\r"&&(e[t]=" "),t++;continue}if(a==='"'){s=!0,t++;continue}if(a==="/"&&c==="/"){e[t]=" ",e[t+1]=" ",r=!0,t+=2;continue}if(a==="/"&&c==="*"){e[t]=" ",e[t+1]=" ",i=1,t+=2;continue}t++}return e.join("")}function Ni(n,e){const t=Bn(n),i=[];for(const r of e){r.lastIndex=0;let s;for(s=r.exec(t);s;){const o=r===e[0],a=s.index,c=s[0].length;i.push({match:n.slice(a,a+c),index:a,length:c,bindingToken:s[o?1:2],groupToken:s[o?2:1],accessDeclaration:s[3]?.trim(),name:s[4]}),s=r.exec(t)}}return i.sort((r,s)=>r.index-s.index)}function Np(n,e,t){const i=Ni(n,e);if(!i.length)return n;let r="",s=0;for(const o of i)r+=n.slice(s,o.index),r+=t(o),s=o.index+o.length;return r+=n.slice(s),r}function Bp(n){return/@binding\(\s*auto\s*\)/.test(Bn(n))}function Mx(n,e){return Ni(n,e===wr||e===oc?wx:e).find(i=>i.bindingToken==="auto")}function Tx(n,e={}){const t=Op(n),i=Ax(t);if(!i)return null;const r=Cx(t,i);if(!r)return null;const s=Ex(t,i,r);if(!s)return null;if(e.scanVertexAttributes===!1)return{attributes:[],bindings:s};const o=Ix(t,i);if(!o)return null;const a=Bx(t,i,r,o,e.vertexEntryPoint);return a?{attributes:a,bindings:s}:null}function Op(n){const e=Bn(n),t=/[A-Za-z_][A-Za-z0-9_]*|(?:0[xX][0-9A-Fa-f]+|\d+)|[@(){}<>\[\]:,;=]/g,i=[];let r=t.exec(e);for(;r;)i.push({value:r[0],index:r.index}),r=t.exec(e);return i}function Ax(n){const e=[];let t=0;for(const i of n){if(i.value==="}"&&t===0)return null;e.push(t),i.value==="{"?t++:i.value==="}"&&t--}return t===0?e:null}function Cx(n,e){const t=new Map;for(let i=0;i<n.length;i++){if(e[i]!==0||n[i].value!=="alias")continue;const r=n[i+1]?.value;if(!$r(r)||n[i+2]?.value!=="="||t.has(r))return null;const s=Up(n,e,i+3,";");if(s<0||s===i+3)return null;t.set(r,qs(n.slice(i+3,s))),i=s}return t}function Ix(n,e){const t=new Map;for(let i=0;i<n.length;i++){if(e[i]!==0||n[i].value!=="struct")continue;const r=n[i+1]?.value,s=i+2;if(!$r(r)||t.has(r)||n[s]?.value!=="{")return null;const o=ul(n,s,"{","}");if(o<0)return null;t.set(r,n.slice(s+1,o)),i=o}return t}function Ex(n,e,t){const i=[],r=new Set,s=new Set;for(let o=0;o<n.length;o++){if(e[o]!==0||n[o].value!=="var")continue;const a=Vp(n,e,o),c=n.slice(a,o),l=ac(c,"group"),u=ac(c,"binding");if(l===null||u===null||l===void 0!=(u===void 0))return null;if(l===void 0||u===void 0)continue;let h=o+1,f=[];if(n[h]?.value==="<"){const v=ul(n,h,"<",">");if(v<0)return null;const b=Co(n.slice(h+1,v),",");if(!b)return null;f=b.map(qs),h=v+1}const d=n[h]?.value;if(!$r(d)||n[h+1]?.value!==":")return null;const p=Up(n,e,h+2,";");if(p<0||p===h+2)return null;const m=ll(qs(n.slice(h+2,p)),t);if(!m)return null;const g=Lx({name:d,group:l,location:u,addressSpace:f,resourceType:m}),y=`${l}:${u}`;if(!g||r.has(y)||s.has(d))return null;i.push(g),r.add(y),s.add(d),o=p}return Nx(i),i.sort((o,a)=>o.group-a.group||o.location-a.location||o.name.localeCompare(a.name))}function Lx(n){const{name:e,group:t,location:i,addressSpace:r,resourceType:s}=n,o={name:e,group:t,location:i};if(r[0]==="uniform"&&r.length===1)return{...o,type:"uniform"};if(r[0]==="storage"&&r.length<=2){const a=r[1]||"read";return a==="read"?{...o,type:"read-only-storage"}:a==="read_write"?{...o,type:"storage"}:null}return r.length>0?null:s==="sampler"||s==="sampler_comparison"?{...o,type:"sampler",...s==="sampler_comparison"?{samplerType:"comparison"}:{}}:s==="texture_external"?{...o,type:"external-texture"}:Rx(o,s)||Px(o,s)}function Rx(n,e){const t=/^texture_storage_(1d|2d|2d_array|3d)<([A-Za-z0-9_]+),(read|write|read_write)>$/.exec(e);if(!t)return null;const i={read:"read-only",write:"write-only",read_write:"read-write"}[t[3]];return{...n,type:"storage",format:t[2],access:i,viewDimension:cc(t[1])}}function Px(n,e){const t=/^texture_(multisampled_)?(1d|2d|2d_array|cube|cube_array|3d)<(f32|i32|u32)>$/.exec(e);if(t){if(t[1]&&t[2]!=="2d")return null;const r={f32:"float",i32:"sint",u32:"uint"}[t[3]];return{...n,type:"texture",viewDimension:cc(t[2]),sampleType:r,multisampled:!!t[1]}}const i=/^texture_depth_(multisampled_)?(2d|2d_array|cube|cube_array)$/.exec(e);return!i||i[1]&&i[2]!=="2d"?null:{...n,type:"texture",viewDimension:cc(i[2]),sampleType:"depth",multisampled:!!i[1]}}function Nx(n){for(const e of n){if(e.type!=="sampler"||e.samplerType||!e.name.endsWith("Sampler"))continue;const t=e.name.slice(0,-7);n.find(r=>r.type==="texture"&&r.name===t&&r.group===e.group)?.sampleType==="depth"&&(e.samplerType="non-filtering")}}function Bx(n,e,t,i,r){const s=Ox(n,e);if(!s)return null;const o=s.filter(d=>d.vertex),a=r?o.find(d=>d.name===r):o.length===1?o[0]:void 0;if(!a)return o.length===0&&!r?[]:null;const c=Co(a.parameters,",");if(!c)return null;const l=[],u=new Set,h=new Set,f=new Set;for(const d of c)if(d.length>0&&!Dp({declaration:d,aliases:t,structures:i,attributes:l,attributeLocations:u,attributeNames:h,visitedStructures:f}))return null;return l.sort((d,p)=>d.location-p.location||d.name.localeCompare(p.name))}function Ox(n,e){const t=[],i=new Set;for(let r=0;r<n.length;r++){if(e[r]!==0||n[r].value!=="fn")continue;const s=n[r+1]?.value,o=r+2;if(!$r(s)||i.has(s)||n[o]?.value!=="(")return null;const a=ul(n,o,"(",")");if(a<0)return null;const c=Vp(n,e,r);t.push({name:s,vertex:Fp(n.slice(c,r),"vertex"),parameters:n.slice(o+1,a)}),i.add(s),r=a}return t}function Dp(n){const{declaration:e,aliases:t,structures:i,attributes:r,attributeLocations:s,attributeNames:o,visitedStructures:a}=n,c=Ux(e,":");if(c<1||c===e.length-1)return!1;const l=Vx(e.slice(0,c)),u=ac(e.slice(0,c),"location"),h=Fp(e.slice(0,c),"builtin"),f=ll(qs(e.slice(c+1)),t);if(!l||u===null||!f||u!==void 0&&h)return!1;if(u!==void 0){const m=Fx(f);return!m||s.has(u)||o.has(l)?!1:(r.push({name:l,location:u,type:m}),s.add(u),o.add(l),!0)}if(h)return!0;const d=i.get(f);if(!d||a.has(f))return!1;const p=Co(d,",");if(!p)return!1;a.add(f);for(const m of p)if(m.length>0&&!Dp({...n,declaration:m}))return!1;return a.delete(f),!0}function ll(n,e,t=new Set){const i=Op(n);let r="";for(const s of i){const o=e.get(s.value);if(!o){r+=Dx(s.value);continue}if(t.has(s.value))return null;const a=new Set(t);a.add(s.value);const c=ll(o,e,a);if(!c)return null;r+=c}return r}function Dx(n){const e=/^(vec[234]|mat[234]x[234])([fiuh])$/.exec(n);if(!e)return n;const t={f:"f32",i:"i32",u:"u32",h:"f16"}[e[2]];return`${e[1]}<${t}>`}function Fx(n){return/^(?:i32|u32|f32|f16|vec[234]<(?:i32|u32|f32|f16)>)$/.test(n)?n:null}function ac(n,e){let t;for(let i=0;i<n.length;i++)if(!(n[i].value!=="@"||n[i+1]?.value!==e)){if(t!==void 0||n[i+2]?.value!=="("||!/^\d+$/.test(n[i+3]?.value||"")||n[i+4]?.value!==")")return null;t=Number(n[i+3].value)}return t}function Fp(n,e){return n.some((t,i)=>t.value==="@"&&n[i+1]?.value===e)}function cc(n){return n.replace("_","-")}function ul(n,e,t,i){let r=0;for(let s=e;s<n.length;s++)if(n[s].value===t)r++;else if(n[s].value===i&&--r===0)return s;return-1}function Co(n,e){const t=[];let i=0;const r={"(":0,"<":0,"[":0,"{":0},s=Object.keys(r),o={")":"(",">":"<","]":"[","}":"{"};for(let a=0;a<n.length;a++){const c=n[a].value;if(c===e&&s.every(l=>r[l]===0)){t.push(n.slice(i,a)),i=a+1;continue}if(c in r)r[c]++;else if(c in o){const l=o[c];if(r[l]--,r[l]<0)return null}}return s.every(a=>r[a]===0)?(t.push(n.slice(i)),t):null}function Ux(n,e){const t=Co(n,e);return t&&t.length===2?t[0].length:-1}function Up(n,e,t,i){for(let r=t;r<n.length;r++)if(e[r]===0&&n[r].value===i)return r;return-1}function Vp(n,e,t){for(let i=t-1;i>=0;i--)if(n[i].value===";"&&e[i]===0||n[i].value==="}"&&e[i]===1)return i+1;return 0}function Vx(n){for(let e=n.length-1;e>=0;e--)if($r(n[e].value))return n[e].value;return null}function qs(n){return n.map(e=>e.value).join("")}function $r(n){return!!(n&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(n))}function on(n,e){if(!n){const t=new Error(e||"shaders: assertion failed.");throw Error.captureStackTrace?.(t,on),t}}const fa={number:{type:"number",validate(n,e){return Number.isFinite(n)&&typeof e=="object"&&(e.max===void 0||n<=e.max)&&(e.min===void 0||n>=e.min)}},array:{type:"array",validate(n,e){return Array.isArray(n)||ArrayBuffer.isView(n)}}};function kx(n){const e={};for(const[t,i]of Object.entries(n))e[t]=Gx(i);return e}function Gx(n){let e=Ah(n);if(e!=="object")return{value:n,...fa[e],type:e};if(typeof n=="object")return n?n.type!==void 0?{...n,...fa[n.type],type:n.type}:n.value===void 0?{type:"object",value:n}:(e=Ah(n.value),{...n,...fa[e],type:e}):{type:"object",value:null};throw new Error("props")}function Ah(n){return Array.isArray(n)||ArrayBuffer.isView(n)?"array":typeof n}function hl(n){n.map(e=>$x(e))}function $x(n){if(n.instance)return;hl(n.dependencies||[]);const{propTypes:e={},deprecations:t=[]}=n,i={parsedDeprecations:zx(t),normalizedInjections:{vertex:{},fragment:{}}};e&&(i.propValidators=kx(e)),n.instance=i;let r={};e&&(r=Object.entries(e).reduce((s,[o,a])=>{const c=a?.value;return c&&(s[o]=c),s},{})),n.defaultUniforms={...n.defaultUniforms,...r}}function kp(n,e,t){n.deprecations?.forEach(i=>{i.regex?.test(e)&&(i.deprecated?t.deprecated(i.old,i.new)():t.removed(i.old,i.new)())})}function zx(n){return n.forEach(e=>{e.type==="function"?e.regex=new RegExp(`\\b${e.old}\\(`):e.regex=new RegExp(`${e.type} ${e.old};`)}),n}function Ai(n){const e=new Set,t=new Set,i=[],r=new Map;function s(c){const l=r.get(c.name);if(l&&l!==c)throw new Error(`Shader module name collision: Multiple different module objects share the name "${c.name}". Each module object must have a unique name.`);r.set(c.name,c)}function o(c,l){if(t.has(c)){const h=[...l,c.name].join(" -> ");throw new Error(`Shader module dependency cycle detected: ${h}`)}if(e.has(c))return;s(c),t.add(c);const u=[...l,c.name];if(c.dependencies)for(const h of c.dependencies)o(h,u);t.delete(c),e.add(c),i.push(c)}for(const c of n)o(c,[]);const a=new Set;for(const c of i)c.implements!==void 0&&(on(!a.has(c.implements)),a.add(c.implements));return hl(i),i}const Hx=`#ifdef MODULE_LOGDEPTH
  logdepth_adjustPosition(gl_Position);
#endif
`,jx=`#ifdef MODULE_MATERIAL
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
`,Wx={vertex:Hx,fragment:jx},Ch=/void\s+main\s*\([^)]*\)\s*\{\n?/,Ih=/}\n?[^{}]*$/,da=[],Os="__LUMA_INJECT_DECLARATIONS__";function fl(n,e,t){const i={};for(const r of n){const s=r[e];if(s===void 0)continue;if(r.stage!=="vertex"&&r.stage!=="fragment"||r.target.includes(":"))throw new Error("Shader injection targets require an explicit stage and unqualified target");const o=`${r.stage==="vertex"?"vs":"fs"}:${r.target}`;if(!/^(vs|fs):(?:#(?:decl|main-start|main-end)|[A-Za-z_][A-Za-z0-9_]*)$/.test(o))throw new Error(`Shader injection target "${o}" must be a named shader injection target`);i[o]||=[],i[o].push({injection:s,order:r.order??0,...t?{pluginName:t}:{}})}return i}function Xs(n,e,t,i=!1,r="glsl",s={}){const o=e==="vertex";for(const a in t){const c=t[a];c.sort((u,h)=>u.order-h.order),da.length=c.length;for(let u=0,h=c.length;u<h;++u)da[u]=c[u].injection;const l=`${da.join(`
`)}
`;switch(a){case"vs:#decl":(r==="wgsl"||o)&&(n=n.replace(Os,l));break;case"vs:#main-start":(r==="wgsl"||o)&&(n=r==="wgsl"?bs(n,"vertex",l,"start",s.vertex):n.replace(Ch,u=>u+l));break;case"vs:#main-end":(r==="wgsl"||o)&&(n=r==="wgsl"?bs(n,"vertex",l,"end",s.vertex):n.replace(Ih,u=>l+u));break;case"fs:#decl":(r==="wgsl"||!o)&&(n=n.replace(Os,l));break;case"fs:#main-start":(r==="wgsl"||!o)&&(n=r==="wgsl"?bs(n,"fragment",l,"start",s.fragment):n.replace(Ch,u=>u+l));break;case"fs:#main-end":(r==="wgsl"||!o)&&(n=r==="wgsl"?bs(n,"fragment",l,"end",s.fragment):n.replace(Ih,u=>l+u));break;default:n=n.replace(a,u=>u+l)}}return n=n.replace(Os,""),i&&(n=n.replace(/\}\s*$/,a=>a+Wx[e])),n}function bs(n,e,t,i,r){const s=Kx(n,e,r);if(!s)return n;if(i==="start"){const o=s.openBraceIndex+1;return`${n.slice(0,o)}
${t}${n.slice(o)}`}return`${n.slice(0,s.closeBraceIndex)}${t}${n.slice(s.closeBraceIndex)}`}function Kx(n,e,t){const i=e==="vertex"?"@vertex":"@fragment",r=n.indexOf(i);if(r<0)return null;const s=t?n.search(new RegExp(`\\bfn\\s+${qx(t)}\\s*\\(`)):n.indexOf("fn",r);if(s<0)return null;const o=n.indexOf("{",s);if(o<0)return null;let a=0;for(let c=o;c<n.length;c++){const l=n[c];if(l==="{")a++;else if(l==="}"&&(a--,a===0))return{openBraceIndex:o,closeBraceIndex:c}}return null}function qx(n){return n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Xx(n=[],e){const t={modules:[],injectionTargets:[],defines:{},injections:{},vertexInputs:{},interStageVariables:{}};for(const s of n)Zx(t,s,e);const{vertexInputs:i,interStageVariables:r}=t;for(const s of Object.keys(r))if(i[s])throw new Error(`ShaderPlugin name "${s}" cannot be both a vertex input and a varying`);return t}function Yx(n=[],e=[],t={}){const i=[...n],r=new Map;for(const s of i){const o=r.get(s.name);o&&o!==s&&t.onConflict?.(s.name,o,s),o||r.set(s.name,s)}for(const s of e){const o=r.get(s.name);o&&o!==s&&t.onConflict?.(s.name,o,s),o||(i.push(s),r.set(s.name,s))}return i}function Zx(n,e,t){e.module&&n.modules.push(e.module),e.defines&&Object.assign(n.defines,e.defines);for(const[s,o]of Object.entries(e.vertexInputs||{})){Eh(s,"vertex input");const a=n.vertexInputs[s];if(a&&a!==o)throw new Error(`ShaderPlugin vertex input "${s}" has conflicting types "${a}" and "${o}"`);n.vertexInputs[s]=o}for(const[s,o]of Object.entries(e.interStageVariables||{})){Eh(s,"varying");const a=Jx(s,o),c=n.interStageVariables[s];if(c&&(c.type!==a.type||c.interpolation!==a.interpolation))throw new Error(`ShaderPlugin varying "${s}" has conflicting declarations "${c.type}/${c.interpolation}" and "${a.type}/${a.interpolation}"`);n.interStageVariables[s]=a}for(const s of e.injectionTargets||[]){const o=s[t];if(!o)continue;const a=`${s.stage==="vertex"?"vs":"fs"}:${s.name}`;if(!/^(vs|fs):[A-Za-z_][A-Za-z0-9_]*$/.test(a))throw new Error(`Invalid ShaderPlugin injection target ${a}`);const c=n.injectionTargets.find(u=>u.stage===s.stage&&u.name===s.name),l=c?.[t];if(l&&(l.parameters!==o.parameters||(l.returnType||"void")!==(o.returnType||"void")||l.header!==o.header||l.footer!==o.footer))throw new Error(`Conflicting ShaderPlugin injection target ${a}`);c||n.injectionTargets.push({name:s.name,stage:s.stage,[t]:o})}const i=Array.isArray(e.injections)?e.injections:Object.entries(e.injections||{}).flatMap(([s,o])=>{const a=Qx(s,t);if(a===void 0)return[];const[c,...l]=a.split(":");if(c!=="vs"&&c!=="fs")throw new Error(`Invalid ShaderPlugin injection ${s}`);return[{stage:c==="vs"?"vertex":"fragment",target:l.join(":"),[t]:o}]}),r=fl(i,t,e.name);for(const[s,o]of Object.entries(r))n.injections[s]||=[],n.injections[s].push(...o)}function Eh(n,e){if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(n)||n.startsWith("_luma_"))throw new Error(`ShaderPlugin ${e} "${n}" must be a valid non-reserved identifier`)}function Jx(n,e){const{primitiveType:t}=Ei.getAttributeShaderTypeInfo(e.type),i=t==="i32"||t==="u32",r=e.interpolation||(i?"flat":"smooth");if(i&&r==="smooth")throw new Error(`ShaderPlugin integer varying "${n}" must use flat interpolation`);return{type:e.type,interpolation:r}}function Qx(n,e){const t=/^(glsl|wgsl):([\s\S]+)$/.exec(n);return t?t[1]===e?t[2]:void 0:n}const eS=/^(?:uniform\s+)?(?:(?:lowp|mediump|highp)\s+)?[A-Za-z0-9_]+(?:<[^>]+>)?\s+([A-Za-z0-9_]+)(?:\s*\[[^\]]+\])?\s*;/,tS=/((?:layout\s*\([^)]*\)\s*)*)uniform\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([\s\S]*?)\}\s*([A-Za-z_][A-Za-z0-9_]*)?\s*;/g;function dl(n){return`${n.name}Uniforms`}function nS(n,e){const t=e==="wgsl"?n.source:e==="vertex"?n.vs:n.fs;if(!t)return null;const i=dl(n);return oS(t,e==="wgsl"?"wgsl":"glsl",i)}function iS(n,e){const t=Object.keys(n.uniformTypes||{});if(!t.length)return null;const i=nS(n,e);return i?{moduleName:n.name,uniformBlockName:dl(n),stage:e,expectedUniformNames:t,actualUniformNames:i,matches:lS(t,i)}:null}function rS(n,e,t={}){const i=iS(n,e);if(!i||i.matches)return i;const r=uS(i);return t.log?.error?.(r,i)(),t.throwOnError!==!1&&on(!1,r),i}function pl(n){const e=[],t=Gp(n);for(const i of t.matchAll(tS)){const r=i[1]?.trim()||null;e.push({blockName:i[2],body:i[3],instanceName:i[4]||null,layoutQualifier:r,hasLayoutQualifier:!!r,isStd140:!!(r&&/\blayout\s*\([^)]*\bstd140\b[^)]*\)/.exec(r))})}return e}function sS(n,e,t,i){const r=pl(n).filter(o=>!o.isStd140),s=new Set;for(const o of r){if(s.has(o.blockName))continue;s.add(o.blockName);const a="",c=o.hasLayoutQualifier?`declares ${hS(o.layoutQualifier)} instead of layout(std140)`:"does not declare layout(std140)",l=`${a}${e} shader uniform block ${o.blockName} ${c}. luma.gl host-side shader block packing assumes explicit layout(std140) for GLSL uniform blocks. Add \`layout(std140)\` to the block declaration.`;t?.warn?.(l,o)()}return r}function oS(n,e,t){const i=Gp(n),r=e==="wgsl"?aS(i,t):cS(i,t);if(!r)return null;const s=[],o=e==="wgsl"?r.split(/;|,(?=\s*[A-Za-z0-9_]+\s*:)/):r.replace(/^\s*#.*$/gm,"").split(";");for(const a of o){const c=a.replace(/\s+/g," ").trim(),l=e==="wgsl"?c.match(/^([A-Za-z0-9_]+)\s*:/):`${c};`.match(eS);l&&s.push(l[1])}return s}function aS(n,e){const t=new RegExp(`\\bstruct\\s+${e}\\b`,"m").exec(n);if(!t)return null;const i=n.indexOf("{",t.index);if(i<0)return null;let r=0;for(let s=i;s<n.length;s++){const o=n[s];if(o==="{"){r++;continue}if(o==="}"&&(r--,r===0))return n.slice(i+1,s)}return null}function cS(n,e){return pl(n).find(i=>i.blockName===e)?.body||null}function lS(n,e){if(n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!==e[t])return!1;return!0}function uS(n){const{expectedUniformNames:e,actualUniformNames:t}=n,i=e.filter(a=>!t.includes(a)),r=t.filter(a=>!e.includes(a)),s=[`Expected ${e.length} fields, found ${t.length}.`],o=fS(e,t);return o&&s.push(o),i.length&&s.push(`Missing from shader block (${i.length}): ${Lh(i)}.`),r.length&&s.push(`Unexpected in shader block (${r.length}): ${Lh(r)}.`),e.length<=12&&t.length<=12&&(i.length||r.length)&&(s.push(`Expected: ${e.join(", ")}.`),s.push(`Actual: ${t.join(", ")}.`)),`${n.moduleName}: ${n.stage} shader uniform block ${n.uniformBlockName} does not match module.uniformTypes. ${s.join(" ")}`}function Gp(n){return n.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"")}function hS(n){return n.replace(/\s+/g," ").trim()}function fS(n,e){const t=Math.min(n.length,e.length);for(let i=0;i<t;i++)if(n[i]!==e[i])return`First mismatch at field ${i+1}: expected ${n[i]}, found ${e[i]}.`;return n.length>e.length?`Shader block ends after field ${e.length}; expected next field ${n[e.length]}.`:e.length>n.length?`Shader block has extra field ${e.length}: ${e[n.length]}.`:null}function Lh(n,e=8){if(n.length<=e)return n.join(", ");const t=n.length-e;return`${n.slice(0,e).join(", ")}, ... (${t} more)`}const Rh=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${Ot}\\s*:\\s*([^;]+);`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*${Ot}\\s*:\\s*([^;]+);`,"g")];function dS(n,e=[]){const t=Bn(n),i=new Map;for(const s of e)i.set(Ph(s.name,s.group,s.location),s.moduleName);const r=[];for(const s of Rh){s.lastIndex=0;let o;for(o=s.exec(t);o;){const a=s===Rh[0],c=Number(o[a?1:2]),l=Number(o[a?2:1]),u=o[3]?.trim(),h=o[4],f=o[5].trim(),d=i.get(Ph(h,l,c));r.push(pS({name:h,group:l,binding:c,owner:d?"module":"application",moduleName:d,accessDeclaration:u,resourceType:f})),o=s.exec(t)}}return r.sort((s,o)=>s.group!==o.group?s.group-o.group:s.binding!==o.binding?s.binding-o.binding:s.name.localeCompare(o.name))}function pS(n){const e={name:n.name,group:n.group,binding:n.binding,owner:n.owner,kind:"unknown",moduleName:n.moduleName,resourceType:n.resourceType};if(n.accessDeclaration){const t=n.accessDeclaration.split(",").map(i=>i.trim());if(t[0]==="uniform")return{...e,kind:"uniform",access:"uniform"};if(t[0]==="storage"){const i=t[1]||"read_write";return{...e,kind:i==="read"?"read-only-storage":"storage",access:i}}}return n.resourceType==="sampler"||n.resourceType==="sampler_comparison"?{...e,kind:"sampler",samplerKind:n.resourceType==="sampler_comparison"?"comparison":"filtering"}:n.resourceType.startsWith("texture_storage_")?{...e,kind:"storage-texture",access:gS(n.resourceType),viewDimension:Nh(n.resourceType)}:n.resourceType.startsWith("texture_")?{...e,kind:"texture",viewDimension:Nh(n.resourceType),sampleType:mS(n.resourceType),multisampled:n.resourceType.startsWith("texture_multisampled_")}:e}function Ph(n,e,t){return`${e}:${t}:${n}`}function Nh(n){if(n.includes("cube_array"))return"cube-array";if(n.includes("2d_array"))return"2d-array";if(n.includes("cube"))return"cube";if(n.includes("3d"))return"3d";if(n.includes("2d"))return"2d";if(n.includes("1d"))return"1d"}function mS(n){if(n.startsWith("texture_depth_"))return"depth";if(n.includes("<i32>"))return"sint";if(n.includes("<u32>"))return"uint";if(n.includes("<f32>"))return"float"}function gS(n){return/,\s*([A-Za-z_][A-Za-z0-9_]*)\s*>$/.exec(n)?.[1]}function ml(n,e=""){const t=new Map,i=Object.values(n).flatMap(s=>Object.entries(s).map(([o,a])=>`${o.slice(3)}
${a.signature}
${a.header||""}
${a.footer||""}`)),r=new Set(Bn(`${e}
${i.join(`
`)}`).match(/[_\p{XID_Start}][\p{XID_Continue}]*/gu));for(const s of Object.keys(n.vertex)){const o=s.slice(3);n.fragment[`fs:${o}`]&&t.set(o,{vertex:Ys(`_luma_vertex_target_${o}`,r),fragment:Ys(`_luma_fragment_target_${o}`,r)})}return t}function bS(n,e,t=ml(e)){if(!t.size)return n;const i=Bn(n),r=new Map,s=/((?:@\w+(?:\([^)]*\))?\s*)*)\bfn\s+([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu;for(let f=s.exec(i);f;f=s.exec(i)){const d=i.indexOf("{",s.lastIndex);let p=d+1,m=1;for(;p<i.length&&m;p++)i[p]==="{"&&m++,i[p]==="}"&&m--;on(d>=0&&m===0);const g=f[2],y=f.index+f[0].lastIndexOf(g),v=Array.from(i.slice(d+1,p-1).matchAll(/([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu),b=>b[1]);r.set(g,{name:g,start:f.index,end:p,nameStart:y,bodyStart:d,calls:v,stages:new Set,entryStage:/@vertex\b/.test(f[1])?"vertex":/@fragment\b/.test(f[1])?"fragment":void 0}),s.lastIndex=p}function o(f,d){const p=r.get(f);if(!(!p||p.stages.has(d))){p.stages.add(d);for(const m of p.calls)o(t.get(m)?.[d]||m,d)}}for(const f of r.values())f.entryStage&&o(f.name,f.entryStage);for(const f of["vertex","fragment"])for(const d of Object.keys(e[f])){const p=d.slice(3);o(t.get(p)?.[f]||p,f)}const a=new Set;let c=!0;for(;c;){c=!1;for(const f of r.values())!a.has(f.name)&&f.calls.some(d=>t.has(d)||a.has(d))&&(a.add(f.name),c=!0)}const l=new Map,u=new Set(i.match(/[_\p{XID_Start}][\p{XID_Continue}]*/gu));for(const f of a)r.get(f)?.stages.size===2&&l.set(f,{vertex:Ys(`_luma_vertex_helper_${f}`,u),fragment:Ys(`_luma_fragment_helper_${f}`,u)});function h(f,d){const p=t.get(f)?.[d];return p||l.get(f)?.[d]||f}for(const f of[...r.values()].reverse()){if(!a.has(f.name))continue;if(!f.stages.size)throw new Error(`Cannot infer WGSL target stage in ${f.name}`);const d=[],p=f.start;for(const m of f.stages){let g=n.slice(p,f.end);const v=[...i.slice(f.bodyStart+1,f.end-1).matchAll(/([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu)];for(const x of v.reverse()){const _=f.bodyStart+1+x.index-p,S=h(x[1],m);g=g.slice(0,_)+S+g.slice(_+x[1].length)}const b=f.nameStart-p;g=g.slice(0,b)+h(f.name,m)+g.slice(b+f.name.length),d.push(g)}n=n.slice(0,p)+d.join(`
`)+n.slice(f.end)}return n}function Ys(n,e){let t=n,i=0;for(;e.has(t);)t=`${n}_${++i}`;return e.add(t),t}const gl=`

${Os}
`;function $p(n){return function(t){const i={};for(const r of n){const s=r.getUniforms?.(t,i);Object.assign(i,s)}return i}}function Zs(n,e,t,i){for(const r in n){const s=/^(v|f)s:(#)?([\w-]+)$/.exec(r);if(s){const o=s[2],a=s[3],c=o?a==="decl"?t:i:e;c[r]=c[r]||[],c[r].push(...n[r])}else i[r]=i[r]||[],i[r].push(...n[r])}}function zp(n,e,t){let i;switch(e){case"vertex":i=n.vs||"";break;case"fragment":i=n.fs||"";break;case"wgsl":i=n.source||"";break;default:on(!1)}if(!n.name)throw new Error("Shader module must have a name");rS(n,e,{log:t});const r=n.name.toUpperCase().replace(/[^0-9a-z]/gi,"_");let s=`// ----- MODULE ${n.name} ---------------

`;return e!=="wgsl"&&(s+=`#define MODULE_${r}
`),s+=`${i}
`,s}const Hn="([a-zA-Z_][a-zA-Z0-9_]*)",yS=/^\s*\#\s*if\s+(.+?)\s*(?:\/\/.*)?$/,vS=new RegExp(`^\\s*\\#\\s*ifdef\\s*${Hn}\\s*$`),_S=new RegExp(`^\\s*\\#\\s*ifndef\\s*${Hn}\\s*(?:\\/\\/.*)?$`),xS=/^\s*\#\s*else\s*(?:\/\/.*)?$/,SS=/^\s*\#\s*endif\s*$/,wS=new RegExp(`^\\s*\\#\\s*ifdef\\s*${Hn}\\s*(?:\\/\\/.*)?$`),MS=/^\s*\#\s*endif\s*(?:\/\/.*)?$/;function Js(n,e){const t=n.split(`
`),i=[],r=[];let s=!0;for(const o of t){const a=o.match(yS),c=o.match(wS)||o.match(vS),l=o.match(_S),u=o.match(xS),h=o.match(MS)||o.match(SS);if(a){const f=TS(a[1],e?.defines||{}),d=s&&f;r.push({parentActive:s,branchTaken:f,active:d}),s=d}else if(c||l){const f=(c||l)?.[1],d=!!e?.defines?.[f],p=c?d:!d,m=s&&p;r.push({parentActive:s,branchTaken:p,active:m}),s=m}else if(u){const f=r[r.length-1];if(!f)throw new Error("Encountered #else without matching #if, #ifdef or #ifndef");f.active=f.parentActive&&!f.branchTaken,f.branchTaken=!0,s=f.active}else h?(r.pop(),s=r.length?r[r.length-1].active:!0):s&&i.push(o)}if(r.length>0)throw new Error("Unterminated conditional block in shader source");return i.join(`
`)}function TS(n,e){const t=n.trim();if(/^[+-]?\d+(?:\.\d+)?$/.test(t))return Number(t)!==0;if(t==="true")return!0;if(t==="false")return!1;const i="(?:[A-Za-z_][A-Za-z0-9_]*|[+-]?\\d+(?:\\.\\d+)?)",r=t.match(new RegExp(`^(${i})\\s*(==|!=|<=|>=|<|>)\\s*(${i})$`));if(r){const l=f=>/^[A-Za-z_]/.test(f)?Number(e[f]??0):Number(f),u=l(r[1]),h=l(r[3]);switch(r[2]){case"==":return u===h;case"!=":return u!==h;case"<=":return u<=h;case">=":return u>=h;case"<":return u<h;case">":return u>h}}const s=t.match(new RegExp(`^!\\s*${Hn}$`));if(s)return!e[s[1]];const o=t.match(new RegExp(`^${Hn}$`));if(o)return!!e[o[1]];const a=t.match(new RegExp(`^defined\\s*\\(\\s*${Hn}\\s*\\)$`));if(a)return e[a[1]]!==void 0;const c=t.match(new RegExp(`^!\\s*defined\\s*\\(\\s*${Hn}\\s*\\)$`));if(c)return e[c[1]]===void 0;throw new Error(`Unsupported #if expression "${n}"`)}function AS(n,e){const t=[];for(const[i,r]of Object.entries(e))IS(n,i),t.push(`in ${bl(r)} ${i};`);return t.join(`
`)}function CS(n,e,t){const i=Object.entries(t);if(i.length===0)return{source:n,declarations:"",initialization:""};const r=ES(n,e),s=n.slice(r.openParenthesis+1,r.closeParenthesis),o=LS(n,s),a=new Set(o.locations),c=[],l=[],u=[];for(const[m,g]of i){if(o.names.has(m)||NS(n,m))throw new Error(`ShaderPlugin vertex input "${m}" conflicts with an existing WGSL shader input or variable`);const y=BS(a);a.add(y);const v=`_luma_${m}`;c.push(`@location(${y}) ${v}: ${g}`),l.push(`var<private> ${m}: ${g};`),u.push(`${m} = ${v};`)}const h=s.trim()?`,
  `:`
  `,f=s.trim()?"":`
`,d=`${s}${h}${c.join(`,
  `)}${f}`;return{source:n.slice(0,r.openParenthesis+1)+d+n.slice(r.closeParenthesis),declarations:l.join(`
`),initialization:u.join(`
`)}}function bl(n){const{primitiveType:e,components:t}=Ei.getAttributeShaderTypeInfo(n),i=e==="i32"?"int":e==="u32"?"uint":"float";return t===1?i:`${i==="int"?"i":i==="uint"?"u":""}vec${t}`}function IS(n,e){const t=Io(e);if(new RegExp(`\\b(?:in|attribute)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${t}\\s*(?:\\[|;)`).test(n))throw new Error(`ShaderPlugin vertex input "${e}" conflicts with an existing GLSL input`)}function ES(n,e){const i=new RegExp(`\\bfn\\s+${Io(e)}\\s*\\(`,"g").exec(n);if(!i)throw new Error(`ShaderPlugin vertex inputs require WGSL vertex entry point "${e}"`);const r=n.indexOf("(",i.index),s=Hp(n,r,"(",")");if(s<0)throw new Error(`Unable to parse WGSL vertex entry point "${e}" parameters`);return{openParenthesis:r,closeParenthesis:s}}function LS(n,e){const t=Bh(e),i=new Set(Oh(e)),r=RS(e);for(const s of r){const o=PS(n,s);if(o!==null){t.push(...Bh(o));for(const a of Oh(o))i.add(a)}}return{locations:t,names:i}}function Bh(n){const e=[],t=/@location\s*\(\s*(\d+)\s*\)/g;let i=t.exec(n);for(;i;)e.push(Number(i[1])),i=t.exec(n);return e}function Oh(n){const e=[],t=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm;let i=t.exec(n);for(;i;)e.push(i[1]),i=t.exec(n);return e}function RS(n){const e=[],t=/:\s*([A-Za-z_][\w]*)\b/g;let i=t.exec(n);for(;i;)e.push(i[1]),i=t.exec(n);return e}function PS(n,e){const i=new RegExp(`\\bstruct\\s+${Io(e)}\\s*\\{`,"g").exec(n);if(!i)return null;const r=n.indexOf("{",i.index),s=Hp(n,r,"{","}");return s<0?null:n.slice(r+1,s)}function NS(n,e){const t=Io(e),i=new RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${t}\\b`,"g");let r=i.exec(n);for(;r;){if(OS(n,r.index)===0)return!0;r=i.exec(n)}return!1}function BS(n){let e=0;for(;n.has(e);)e++;return e}function Hp(n,e,t,i){let r=0,s=0,o=!1;for(let a=e;a<n.length;a++){const c=n[a],l=n[a+1];if(o){c===`
`&&(o=!1);continue}if(s>0){c==="/"&&l==="*"?(s++,a++):c==="*"&&l==="/"&&(s--,a++);continue}if(c==="/"&&l==="/"){o=!0,a++;continue}if(c==="/"&&l==="*"){s=1,a++;continue}if(c===t&&r++,c===i&&--r===0)return a}return-1}function OS(n,e){let t=0,i=0,r=!1;for(let s=0;s<e;s++){const o=n[s],a=n[s+1];if(r){o===`
`&&(r=!1);continue}if(i>0){o==="/"&&a==="*"?(i++,s++):o==="*"&&a==="/"&&(i--,s++);continue}o==="/"&&a==="/"?(r=!0,s++):o==="/"&&a==="*"?(i=1,s++):o==="{"?t++:o==="}"&&t--}return t}function Io(n){return n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function DS(n,e,t){const i=[],r=[];for(const[s,o]of Object.entries(t)){YS(n,s);const a=o.interpolation==="flat"?"flat ":"",c=e==="vertex"?"out":"in";i.push(`${a}${c} ${bl(o.type)} ${s};`),e==="vertex"&&r.push(`${s} = ${qS(o.type)};`)}return{declarations:i.join(`
`),initialization:r.join(`
`)}}function FS(n,e,t,i){const r=Object.entries(i);if(r.length===0)return{source:n,declarations:"",vertexInitialization:"",fragmentInitialization:""};let s=n,o=ys(s,e,"vertex");const a=US(s,o);let c=ys(s,t,"fragment");const l=VS(s,c),u=pa(s,a),h=l?pa(s,l.type):null,f=new Set([...vs(o.parameters),...vs(u.body),...vs(c.parameters),...vs(h?.body||"")]),d=new Set([...ma(u.body),...ma(h?.body||""),...ma(c.parameters)]),p=[],m=[],g=[],y=[],v=[];for(const[_,S]of r){if(f.has(_)||WS(s,_))throw new Error(`ShaderPlugin varying "${_}" conflicts with existing WGSL stage I/O or a module variable`);const A=KS(d);d.add(A);const M=S.interpolation==="flat"?" @interpolate(flat)":"";if(p.push(`  @location(${A})${M} ${_}: ${S.type},`),g.push(`var<private> ${_}: ${S.type};`),y.push(`${_} = ${XS(S.type)};`),l)v.push(`${_} = ${l.name}.${_};`);else{const L=`_luma_${_}`;if(f.has(L))throw new Error(`ShaderPlugin varying "${_}" conflicts with a generated fragment parameter`);m.push(`@location(${A})${M} ${L}: ${S.type}`),v.push(`${_} = ${L};`)}}kS(s,a,o.openBrace,o.closeBrace),s=GS(s,a,o,r.map(([_])=>_)),o=ys(s,e,"vertex"),s=$S(s,o,r.map(([_])=>_));const x=(!l||a===l.type?[a]:[a,l.type]).map(_=>pa(s,_).closeBrace).sort((_,S)=>S-_);for(const _ of x)s=s.slice(0,_)+`${p.join(`
`)}
`+s.slice(_);if(c=ys(s,t,"fragment"),m.length){let _=c.parameters;const S=Bn(_).trimEnd();if(S.trim()&&!S.endsWith(",")){const A=S.length;_=`${_.slice(0,A)},${_.slice(A)}`}s=s.slice(0,c.openParenthesis+1)+_+`
  `+m.join(`,
  `)+`
`+s.slice(c.closeParenthesis)}return{source:s,declarations:g.join(`
`),vertexInitialization:y.join(`
`),fragmentInitialization:v.join(`
`)}}function ys(n,e,t){const r=new RegExp(`\\bfn\\s+${Bi(e)}\\s*\\(`,"g").exec(n);if(!r)throw new Error(`ShaderPlugin interStageVariables require WGSL ${t} entry point "${e}"`);const s=n.indexOf("(",r.index),o=Qs(n,s,"(",")"),a=n.indexOf("{",o),c=Qs(n,a,"{","}");if(o<0||a<0||c<0)throw new Error(`Unable to parse WGSL ${t} entry point "${e}"`);return{openParenthesis:s,closeParenthesis:o,openBrace:a,closeBrace:c,parameters:n.slice(s+1,o)}}function US(n,e){const t=n.slice(e.closeParenthesis+1,e.openBrace),i=/->\s*([A-Za-z_][\w]*)\s*$/.exec(t.trim());if(!i||yl(n,i[1])===null)throw new Error("ShaderPlugin interStageVariables require the WGSL vertex entry point to return a named struct");return i[1]}function VS(n,e){const t=[];for(const i of jS(Bn(e.parameters),",")){const r=/(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:\s*([A-Za-z_][\w]*)\s*$/.exec(i.trim());r&&yl(n,r[2])&&t.push({name:r[1],type:r[2]})}if(t.length>1)throw new Error(`ShaderPlugin interStageVariables require exactly one named WGSL fragment input struct; found ${t.length}`);return t[0]||null}function pa(n,e){const t=yl(n,e);if(!t)throw new Error(`Unable to find WGSL stage I/O struct "${e}"`);return t}function yl(n,e){const i=new RegExp(`\\bstruct\\s+${Bi(e)}\\s*\\{`,"g").exec(n);if(!i)return null;const r=n.indexOf("{",i.index),s=Qs(n,r,"{","}");return s<0?null:{openBrace:r,closeBrace:s,body:n.slice(r+1,s)}}function kS(n,e,t,i){const r=new RegExp(`\\b${Bi(e)}\\s*\\(`,"g");let s=r.exec(n);for(;s;){if(s.index<t||s.index>i)throw new Error(`ShaderPlugin varying output struct "${e}" is constructed outside the selected vertex entry point`);s=r.exec(n)}}function GS(n,e,t,i){const r=new RegExp(`\\b${Bi(e)}\\s*\\(`,"g"),s=[];let o=r.exec(n);for(;o;){if(o.index>t.openBrace&&o.index<t.closeBrace){const a=n.indexOf("(",o.index),c=Qs(n,a,"(",")");if(c<0||c>t.closeBrace)throw new Error(`Unable to parse WGSL output constructor "${e}"`);s.push({openParenthesis:a,closeParenthesis:c})}o=r.exec(n)}for(const a of s.sort((c,l)=>l.closeParenthesis-c.closeParenthesis)){const l=n.slice(a.openParenthesis+1,a.closeParenthesis).trim()?", ":"";n=n.slice(0,a.closeParenthesis)+l+i.join(", ")+n.slice(a.closeParenthesis)}return n}function $S(n,e,t){const i=zS(n,e.openBrace+1,e.closeBrace);for(let r=i.length-1;r>=0;r--){const s=i[r],o=n.slice(s.expressionStart,s.semicolon).trim();if(!o)throw new Error("ShaderPlugin varying vertex entry point cannot use an empty return");const a=`_luma_vertexOutput${r}`,c=t.map(u=>`${a}.${u} = ${u};`).join(`
`),l=`{
var ${a} = ${o};
${c}
return ${a};
}`;n=n.slice(0,s.start)+l+n.slice(s.semicolon+1)}return n}function zS(n,e,t){const i=[];let r=e;for(;r<t;)if(r=vl(n,r,t),n.slice(r,r+6)==="return"&&!/[A-Za-z0-9_]/.test(n[r+6]||"")){const s=r+6,o=HS(n,s,t);if(o<0)throw new Error("Unable to parse WGSL return statement in selected vertex entry point");i.push({start:r,expressionStart:s,semicolon:o}),r=o+1}else r++;return i}function HS(n,e,t){let i=0,r=0;for(let s=e;s<t;s++){const o=vl(n,s,t);if(o!==s){s=o-1;continue}const a=n[s];if(a==="("&&i++,a===")"&&i--,a==="["&&r++,a==="]"&&r--,a===";"&&i===0&&r===0)return s}return-1}function vl(n,e,t){let i=e;if(n[i]==="/"&&n[i+1]==="/"){const r=n.indexOf(`
`,i+2);return r<0||r>t?t:r+1}if(n[i]==="/"&&n[i+1]==="*"){let r=1;for(i+=2;i<t&&r>0;)n[i]==="/"&&n[i+1]==="*"?(r++,i+=2):n[i]==="*"&&n[i+1]==="/"?(r--,i+=2):i++}return i}function jS(n,e){const t=[];let i=0,r=0,s=0;for(let o=0;o<n.length;o++){const a=n[o];a==="("&&r++,a===")"&&r--,a==="<"&&s++,a===">"&&s--,a===e&&r===0&&s===0&&(t.push(n.slice(i,o)),i=o+1)}return t.push(n.slice(i)),t}function ma(n){const e=[],t=/@location\s*\(\s*(\d+)\s*\)/g;let i=t.exec(n);for(;i;)e.push(Number(i[1])),i=t.exec(n);return e}function vs(n){const e=[],t=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm;let i=t.exec(n);for(;i;)e.push(i[1]),i=t.exec(n);return e}function WS(n,e){const t=new RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${Bi(e)}\\b`,"g");let i=t.exec(n);for(;i;){if(ZS(n,i.index)===0)return!0;i=t.exec(n)}return!1}function KS(n){let e=0;for(;n.has(e);)e++;return e}function qS(n){const{primitiveType:e,components:t}=Ei.getAttributeShaderTypeInfo(n),i=e==="u32"?"0u":e==="i32"?"0":"0.0";return t===1?i:`${bl(n)}(${i})`}function XS(n){const{primitiveType:e,components:t}=Ei.getAttributeShaderTypeInfo(n),i=`${e}(0)`;return t===1?i:`${n}(${i})`}function YS(n,e){if(new RegExp(`\\b(?:flat\\s+|smooth\\s+)?(?:in|out|varying)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${Bi(e)}\\s*(?:\\[|;)`).test(n))throw new Error(`ShaderPlugin varying "${e}" conflicts with existing GLSL stage I/O`)}function Qs(n,e,t,i){let r=0,s=0,o=!1;for(let a=e;a<n.length;a++){const c=n[a],l=n[a+1];if(o){c===`
`&&(o=!1);continue}if(s>0){c==="/"&&l==="*"?(s++,a++):c==="*"&&l==="/"&&(s--,a++);continue}if(c==="/"&&l==="/"){o=!0,a++;continue}if(c==="/"&&l==="*"){s=1,a++;continue}if(c===t&&r++,c===i&&--r===0)return a}return-1}function ZS(n,e){let t=0;for(let i=0;i<e;i++){const r=vl(n,i,e);if(r!==i){i=r-1;continue}n[i]==="{"&&t++,n[i]==="}"&&t--}return t}function Bi(n){return n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function jp(n,e,t="glsl"){let i="";for(const r in n){const s=n[r],o=s.returnType||"void",a=t==="wgsl"?"fn":o,c=t==="wgsl"&&o!=="void"?` -> ${o}`:"";if(i+=`${a} ${s.signature}${c} {
`,s.header&&(i+=`  ${s.header}`),e[r]){const l=e[r];l.sort((u,h)=>u.order-h.order);for(const u of l)i+=`  ${u.injection}
`}s.footer&&(i+=`  ${s.footer}`),i+=`}
`}return i}function _l(n,e=[],t="glsl"){const i={vertex:{},fragment:{}};for(const r of n){const s=r[t];if(s){const o=r.stage==="vertex"?"vs":"fs";i[r.stage][`${o}:${r.name}`]={...s,signature:`${r.name}(${s.parameters})`}}}for(const r of e){const s=_l([r],[],t);for(const o of["vertex","fragment"])for(const[a,c]of Object.entries(s[o])){const l=i[o][a];if(l&&(l.signature!==c.signature||(l.returnType||"void")!==(c.returnType||"void")))throw new Error(`Conflicting ShaderPlugin injection target ${a}`);i[o][a]=l||c}}return i}function JS(n,e){return!!(e.startsWith("vs:")?n.vertex:n.fragment)[e]}function Wp(n,e,t){const i=t==="vertex"?"vs:":t==="fragment"?"fs:":null;for(const r in e)if(!(i&&!r.startsWith(i))&&!JS(n,r)){const s=[...new Set(e[r].map(o=>o.pluginName).filter(Boolean))];throw new Error(`Unknown shader injection target ${r}${s.length?` (plugins: ${s.join(", ")})`:""}`)}}const Mr=100;function QS(n){const e=Ai(n.modules||[]),{source:t,bindingAssignments:i}=ew(n.platformInfo,{...n,source:n.source,stage:"vertex",modules:e});return{source:t,getUniforms:$p(e),bindingAssignments:i}}function ew(n,e){const{source:t,stage:i,modules:r,defines:s={},injectionTargets:o=[],inject:a={},pluginInjections:c={},pluginVertexInputs:l={},pluginInterStageVariables:u={},vertexEntryPoint:h="vertexMain",fragmentEntryPoint:f="fragmentMain",log:d}=e;on(typeof t=="string","shader source must be a string");const p=Js(t,{defines:s}),m=CS(p,h,l),g=FS(m.source,h,f,u),y=g.source;let v="";const b=_l(o,e.pluginInjectionTargets,"wgsl"),x={},_={},S={};Zs(c,x,_,S);const A=Array.isArray(a)?fl(a,"wgsl"):{};Zs(A,x,_,S);const M=Array.isArray(a)?{}:a;for(const I in M){const P=typeof M[I]=="string"?{injection:M[I],order:0}:M[I],F=/^(v|f)s:(#)?([\w-]+)$/.exec(I);if(F){const T=F[2],E=F[3];T?E==="decl"?_[I]=[..._[I]||[],P]:S[I]=[...S[I]||[],P]:x[I]=[...x[I]||[],P]}else S[I]=[...S[I]||[],P]}tw(m.declarations,m.initialization,_,S),nw(g,_,S),Wp(b,x);const L=r.map(I=>({module:I,source:Js(zp(I,"wgsl",d),{defines:s})})),R=ow(y),B=sw(R.source),N=uw(L,e._bindingRegistry,B),D=[],O=L.map(({module:I,source:P})=>{const F=aw(P,I,{usedBindingsByGroup:B,bindingRegistry:e._bindingRegistry,reservedBindingKeysByGroup:N});return D.push(...F.bindingAssignments),{module:I,source:F.source}});for(const{module:I,source:P}of O)d&&kp(I,y,d),v+=P;v+=gl,v=Xs(v,i,iw(_),!1,"wgsl",{vertex:h,fragment:f});const C=ml(b,[v,R.source,...Object.values(x).flat().map(I=>I.injection),...Object.values(S).flat().map(I=>I.injection)].join(`
`));return v+=rw(b,x,C),v+=pw(D),v+=R.source,v=Xs(v,i,S,!1,"wgsl",{vertex:h,fragment:f}),v=bS(v,b,C),dw(v),{source:v,bindingAssignments:D}}function tw(n,e,t,i){n&&(t["vs:#decl"]=t["vs:#decl"]||[],t["vs:#decl"].push({injection:n,order:Number.MIN_SAFE_INTEGER})),e&&(i["vs:#main-start"]=i["vs:#main-start"]||[],i["vs:#main-start"].push({injection:e,order:Number.MIN_SAFE_INTEGER}))}function nw(n,e,t){n.declarations&&(e["vs:#decl"]=e["vs:#decl"]||[],e["vs:#decl"].push({injection:n.declarations,order:Number.MIN_SAFE_INTEGER})),n.vertexInitialization&&(t["vs:#main-start"]=t["vs:#main-start"]||[],t["vs:#main-start"].push({injection:n.vertexInitialization,order:Number.MIN_SAFE_INTEGER})),n.fragmentInitialization&&(t["fs:#main-start"]=t["fs:#main-start"]||[],t["fs:#main-start"].push({injection:n.fragmentInitialization,order:Number.MIN_SAFE_INTEGER}))}function iw(n){const e=[...n["vs:#decl"]||[],...n["fs:#decl"]||[]];return e.length?{"vs:#decl":e}:{}}function rw(n,e,t=ml(n)){return["vertex","fragment"].map(i=>{const r=Object.fromEntries(Object.entries(n[i]).map(([s,o])=>{const a=s.slice(3),c=t.get(a)?.[i]||a;return[s,{...o,signature:c+o.signature.slice(a.length)}]}));return jp(r,e,"wgsl")}).join("")}function sw(n){const e=new Map;for(const t of Ni(n,Sx)){const i=Number(t.bindingToken),r=Number(t.groupToken);xl(r,i,t.name),Ci(e,r,i,`application binding "${t.name}"`)}return e}function ow(n){const e=Ni(n,oc),t=new Map;for(const s of e){if(s.bindingToken==="auto")continue;const o=Number(s.bindingToken),a=Number(s.groupToken);xl(a,o,s.name),Ci(t,a,o,`application binding "${s.name}"`)}const i={sawSupportedBindingDeclaration:e.length>0},r=Np(n,oc,s=>lw(s,t,i));if(Bp(n)&&!i.sawSupportedBindingDeclaration)throw new Error('Unsupported @binding(auto) declaration form in application WGSL. Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.');return{source:r}}function aw(n,e,t){const i=[],s={sawSupportedBindingDeclaration:Ni(n,wr).length>0,nextHintedBindingLocation:typeof e.firstBindingSlot=="number"?e.firstBindingSlot:null},o=Np(n,wr,a=>cw(a,{module:e,context:t,bindingAssignments:i,relocationState:s}));if(Bp(n)&&!s.sawSupportedBindingDeclaration)throw new Error(`Unsupported @binding(auto) declaration form in module "${e.name}". Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:o,bindingAssignments:i}}function cw(n,e){const{module:t,context:i,bindingAssignments:r,relocationState:s}=e,{match:o,bindingToken:a,groupToken:c,name:l}=n,u=Number(c);if(a==="auto"){const d=eo(u,t.name,l),p=i.bindingRegistry?.get(d),m=p!==void 0?p:hw(u,i.usedBindingsByGroup,t.name,s.nextHintedBindingLocation??void 0,i.bindingRegistry);return lc(t.name,u,m,l),p!==void 0&&Dh(i.reservedBindingKeysByGroup,u,m,d)?(r.push({moduleName:t.name,name:l,group:u,location:m}),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${m})`)):(Ci(i.usedBindingsByGroup,u,m,`module "${t.name}" binding "${l}"`),i.bindingRegistry?.set(d,m),r.push({moduleName:t.name,name:l,group:u,location:m}),s.nextHintedBindingLocation!==null&&p===void 0&&(s.nextHintedBindingLocation=m+1),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${m})`))}const h=Number(a);lc(t.name,u,h,l);const f=eo(u,t.name,l);return Dh(i.reservedBindingKeysByGroup,u,h,f)||Ci(i.usedBindingsByGroup,u,h,`module "${t.name}" binding "${l}"`),r.push({moduleName:t.name,name:l,group:u,location:h}),o}function lw(n,e,t){const{match:i,bindingToken:r,groupToken:s,name:o}=n,a=Number(s);if(r==="auto"){const c=fw(a,e);return xl(a,c,o),Ci(e,a,c,`application binding "${o}"`),i.replace(/@binding\(\s*auto\s*\)/,`@binding(${c})`)}return t.sawSupportedBindingDeclaration=!0,i}function uw(n,e,t){const i=new Map,r=[];function s(o,a,c,l){Ci(t,o,a,l);const u=i.get(o)||new Map;u.set(a,c),i.set(o,u)}for(const{module:o,source:a}of n)for(const c of Ni(a,wr)){const l=Number(c.groupToken);if(c.bindingToken==="auto"){r.push({module:o,name:c.name,group:l});continue}const u=Number(c.bindingToken);lc(o.name,l,u,c.name),s(l,u,eo(l,o.name,c.name),`module "${o.name}" binding "${c.name}"`)}for(const{module:o,name:a,group:c}of r){const l=eo(c,o.name,a),u=e?.get(l);u!==void 0&&s(c,u,l,`registered module binding "${l}"`)}return i}function Dh(n,e,t,i){const r=n.get(e);if(!r)return!1;const s=r.get(t);if(!s)return!1;if(s!==i)throw new Error(`Registered module binding "${i}" collided with "${s}": group ${e}, binding ${t}.`);return r.delete(t),!0}function xl(n,e,t){if(n===0&&e>=Mr)throw new Error(`Application binding "${t}" in group 0 uses reserved binding ${e}. Application-owned explicit group-0 bindings must stay below ${Mr}.`)}function lc(n,e,t,i){if(e===0&&t<Mr)throw new Error(`Module "${n}" binding "${i}" in group 0 uses reserved application binding ${t}. Module-owned explicit group-0 bindings must be ${Mr} or higher.`)}function Ci(n,e,t,i){const r=n.get(e)||new Set;if(r.has(t))throw new Error(`Duplicate WGSL binding assignment for ${i}: group ${e}, binding ${t}.`);r.add(t),n.set(e,r)}function hw(n,e,t,i,r){const s=e.get(n)||new Set,o=new Set,a=`${n}:`,c=`${a}${t}:`;for(const[u,h]of r||[])u.startsWith(c)&&o.add(h);let l=i??(n===0?Mr:s.size>0?Math.max(...s)+1:0);for(;s.has(l)||o.has(l);)l++;for(const[u,h]of r||[])h===l&&u.startsWith(a)&&r?.delete(u);return l}function fw(n,e){const t=e.get(n)||new Set;let i=0;for(;t.has(i);)i++;return i}function dw(n){const e=Mx(n,wr);if(!e)return;const t=mw(n,e.index);throw t?new Error(`Unresolved @binding(auto) for module "${t}" binding "${e.name}" remained in assembled WGSL source.`):gw(n,e.index)?new Error(`Unresolved @binding(auto) for application binding "${e.name}" remained in assembled WGSL source.`):new Error(`Unresolved @binding(auto) remained in assembled WGSL source near "${bw(e.match)}".`)}function pw(n){if(n.length===0)return"";let e=`// ----- MODULE WGSL BINDING ASSIGNMENTS ---------------
`;for(const t of n)e+=`// ${t.moduleName}.${t.name} -> @group(${t.group}) @binding(${t.location})
`;return e+=`
`,e}function eo(n,e,t){return`${n}:${e}:${t}`}function mw(n,e){const t=/^\/\/ ----- MODULE ([^\n]+) ---------------$/gm;let i,r;for(r=t.exec(n);r&&r.index<=e;)i=r[1],r=t.exec(n);return i}function gw(n,e){const t=n.indexOf(gl);return t>=0?e>t:!0}function bw(n){return n.replace(/\s+/g," ").trim()}function yw(n,e){return{name:vw(n,e),language:"glsl",version:_w(n)}}function vw(n,e="unnamed"){const i=/#define[^\S\r\n]*SHADER_NAME[^\S\r\n]*([A-Za-z0-9_-]+)\s*/.exec(n);return i?i[1]:e}function _w(n){let e=100;const t=n.match(/[^\s]+/g);if(t&&t.length>=2&&t[0]==="#version"){const i=parseInt(t[1],10);Number.isFinite(i)&&(e=i)}if(e!==100&&e!==300)throw new Error(`Invalid GLSL version ${e}`);return e}function xw(n){switch(n?.gpu.toLowerCase()){case"apple":return`#define APPLE_GPU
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
`}}function Sw(n,e){if(Number(n.match(/^#version[ \t]+(\d+)/m)?.[1]||100)!==300)throw new Error("luma.gl v9 only supports GLSL 3.00 shader sources");switch(e){case"vertex":return n=Fh(n,ww),n;case"fragment":return n=Fh(n,Mw),n;default:throw new Error(e)}}const Kp=[[/^(#version[ \t]+(100|300[ \t]+es))?[ \t]*\n/,`#version 300 es
`],[/\btexture(2D|2DProj|Cube)Lod(EXT)?\(/g,"textureLod("],[/\btexture(2D|2DProj|Cube)(EXT)?\(/g,"texture("]],ww=[...Kp,[uc("attribute"),"in $1"],[uc("varying"),"out $1"]],Mw=[...Kp,[uc("varying"),"in $1"]];function Fh(n,e){for(const[t,i]of e)n=n.replace(t,i);return n}function uc(n){return new RegExp(`\\b${n}[ \\t]+(\\w+[ \\t]+\\w+(\\[\\w+\\])?;)`,"g")}const Tw=`precision highp float;
`;function Aw(n){const{vs:e,fs:t}=n,i=Ai(n.modules||[]);return{vs:Uh(n.platformInfo,{...n,source:e,stage:"vertex",modules:i}),fs:Uh(n.platformInfo,{...n,source:t,stage:"fragment",modules:i}),getUniforms:$p(i)}}function Uh(n,e){const{source:t,stage:i,language:r="glsl",modules:s,defines:o={},injectionTargets:a=[],inject:c={},pluginInjections:l={},pluginVertexInputs:u={},pluginInterStageVariables:h={},prologue:f=!0,log:d}=e;on(typeof t=="string","shader source must be a string");const p=r==="glsl"?yw(t).version:-1,m=n.shaderLanguageVersion,g=p===100?"#version 100":"#version 300 es",v=t.split(`
`).slice(1).join(`
`),b={};s.forEach(N=>{Object.assign(b,N.defines)}),Object.assign(b,o);let x="";switch(r){case"wgsl":break;case"glsl":x=f?`${g}

// ----- PROLOGUE -------------------------
${`#define SHADER_TYPE_${i.toUpperCase()}`}

${xw(n)}
${i==="fragment"?Tw:""}

// ----- APPLICATION DEFINES -------------------------

${Cw(b)}

`:`${g}
`;break}const _=_l(a,e.pluginInjectionTargets,"glsl"),S={},A={},M={};Zs(l,S,A,M);const L=Array.isArray(c)?fl(c,"glsl"):{};Zs(L,S,A,M);const R=Array.isArray(c)?{}:c;for(const N in R){const D=typeof R[N]=="string"?{injection:R[N],order:0}:R[N],O=/^(v|f)s:(#)?([\w-]+)$/.exec(N);if(O){const C=O[2],I=O[3];C?I==="decl"?A[N]=[...A[N]||[],D]:M[N]=[...M[N]||[],D]:S[N]=[...S[N]||[],D]}else M[N]=[...M[N]||[],D]}if(i==="vertex"){const N=AS(v,u);N&&(x+=`${N}
`)}const B=DS(v,i,h);B.declarations&&(x+=`${B.declarations}
`),B.initialization&&(M["vs:#main-start"]=M["vs:#main-start"]||[],M["vs:#main-start"].push({injection:B.initialization,order:Number.MIN_SAFE_INTEGER}));for(const N of s){d&&kp(N,v,d);const D=zp(N,i,d);x+=D}return Wp(_,S,i),x+="// ----- MAIN SHADER SOURCE -------------------------",x+=gl,x=Xs(x,i,A),x+=jp(_[i],S),x+=v,x=Xs(x,i,M),r==="glsl"&&p!==m&&(x=Sw(x,i)),r==="glsl"&&sS(x,i,d),x.trim()}function Cw(n={}){let e="";for(const t in n){const i=n[t];(i||Number.isFinite(i))&&(e+=`#define ${t.toUpperCase()} ${n[t]}
`)}return e}class qp{_shaderTranspilers=new Map;_injectionTargets=[];_defaultModules=[];addShaderTranspiler(e){this._shaderTranspilers.set(e.sourceLanguage,e)}removeShaderTranspiler(e){this._shaderTranspilers.delete(e)}_transpileShader(e,t,i,r){const s=e.sourceLanguage||this.shaderLanguage;if(s===this.shaderLanguage)return on(!Ai(t).some(f=>f.sourceLanguage&&f.sourceLanguage!==this.shaderLanguage)),{code:i||"",modules:t};const o=this._shaderTranspilers.get(s);on(o);const a=Ai(t);on(!a.some(f=>f.sourceLanguage&&f.sourceLanguage!==s&&f.sourceLanguage!==this.shaderLanguage));const c=a.filter(f=>f.sourceLanguage===s).map(f=>f.source||"").join(`
`),l={vertex:e.vertexEntryPoint,fragment:e.fragmentEntryPoint,compute:e.computeEntryPoint},u=i==null?{code:""}:o.transpile({source:[c,i].filter(Boolean).join(`
`),target:this.shaderLanguage,stage:r,entryPoints:l,platformInfo:e.platformInfo}),h=a.map(f=>({...f,dependencies:void 0,...f.sourceLanguage===s?{source:void 0,vs:void 0,fs:void 0}:{}}));return{...u,modules:h}}addDefaultModule(e){this._defaultModules.find(t=>t.name===(typeof e=="string"?e:e.name))||this._defaultModules.push(e)}removeDefaultModule(e){const t=typeof e=="string"?e:e.name;this._defaultModules=this._defaultModules.filter(i=>i.name!==t)}addShaderInjectionTarget(e){this._injectionTargets.push(e)}resetShaderInjectionTargets(){this._injectionTargets.length=0}_getModuleList(e=[]){const t=new Array(this._defaultModules.length+e.length),i={};let r=0;for(let s=0,o=this._defaultModules.length;s<o;++s){const a=this._defaultModules[s],c=a.name;t[r++]=a,i[c]=!0}for(let s=0,o=e.length;s<o;++s){const a=e[s],c=a.name;i[c]||(t[r++]=a,i[c]=!0)}return t.length=r,hl(t),t}}class Iw extends qp{shaderLanguage="glsl";assembleGLSLShaderPair(e){const t=this._getModuleList(e.modules),i=[...this._injectionTargets,...e.injectionTargets||[]],r=this._transpileShader(e,t,e.vs,"vertex"),s=this._transpileShader(e,t,e.fs,"fragment");return{...Aw({...e,vs:r.code,fs:e.fs==null?void 0:s.code,modules:r.modules,injectionTargets:i}),modules:t}}}class to extends qp{shaderLanguage="wgsl";_wgslBindingRegistry=new Map;assembleWGSLShader(e){const t=this._getModuleList(e.modules),i=[...this._injectionTargets,...e.injectionTargets||[]],r=this._transpileShader(e,t,e.source,e.shaderStage??(e.computeEntryPoint?"compute":void 0)),s={vertex:r.entryPoints?.vertex??e.vertexEntryPoint,fragment:r.entryPoints?.fragment??e.fragmentEntryPoint,compute:r.entryPoints?.compute??e.computeEntryPoint},o=to.getShaderPreprocessorDefines(e,t),a=e.platformInfo.shaderLanguage==="wgsl"&&r.code?Js(r.code,{defines:o}):r.code,{source:c,getUniforms:l,bindingAssignments:u}=QS({...e,source:a,vertexEntryPoint:s.vertex,fragmentEntryPoint:s.fragment,defines:o,_bindingRegistry:this._wgslBindingRegistry,modules:r.modules,injectionTargets:i}),h=e.platformInfo.shaderLanguage==="wgsl"?Js(c,{defines:o}):c;return{source:h,entryPoints:s,getUniforms:l,modules:t,bindingAssignments:u,bindingTable:dS(h,u),shaderLayout:Tx(h,{vertexEntryPoint:s.vertex,scanVertexAttributes:e.scanVertexAttributes})}}static getShaderPreprocessorDefines(e,t){return{...to.getPlatformPreprocessorDefines(e.platformInfo),...t.reduce((i,r)=>(Object.assign(i,r.defines),i),{}),...e.defines}}static getPlatformPreprocessorDefines(e){const t=e.limits||{};return{LUMA_SUPPORTS_VERTEX_STORAGE_BUFFERS:e.type==="webgpu"&&(t.maxStorageBuffersInVertexStage||0)>0,LUMA_FP32_TAN_PRECISION_WORKAROUND:e.type==="webgpu"&&e.gpu.toLowerCase()!=="nvidia"&&e.gpu.toLowerCase()!=="amd",LUMA_FP64_INTEGER_ARITHMETIC:e.type==="webgpu"&&e.gpu.toLowerCase()==="apple"}}}function Xp(n,e=!0){return n??e}function Sl(n=[0,0,0],e=!0){if(Lw(n)&&n.length===3)return n;const t=Ew(n,e)?255:1;return[n[0]/t,n[1]/t,n[2]/t]}function Ew(n,e){return Array.isArray(n)?e:"BYTES_PER_ELEMENT"in n&&n.BYTES_PER_ELEMENT===1}function Lw(n){const e=Object.prototype.toString.call(n);return ArrayBuffer.isView(n)&&(e==="[object Float16Array]"||e==="[object Float32Array]"||e==="[object Float64Array]")}const Vh={name:"normalTransform",vs:`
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
`},pn=64,Rw=`
struct skinUniforms {
  jointMatrix: array<mat4x4<f32>, ${pn}>,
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
`,Pw=`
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

`,Nw="",Bw={props:{},uniforms:{},bindings:{},name:"skin",bindingLayout:[{name:"skin",group:0},{name:"skinJointMatrices",group:0,visibility:1}],dependencies:[],source:Rw,vs:Pw,fs:Nw,defines:{SKIN_MAX_JOINTS:pn},getUniforms:(n={},e)=>{const{jointMatrices:t,skinJointMatrices:i,scenegraphsFromGLTF:r,skinIndex:s=0,meshWorldMatrix:o}=n,a=i?{skinJointMatrices:i}:{};if(t)return{jointMatrix:Ow(t),...a};const c=r?.gltf?.skins?.[s];if(!c)return{jointMatrix:[],...a};const{inverseBindMatrices:l,joints:u,skeleton:h}=c,f=r.gltfNodeIndexToNodeMap,d=new Map,p=h===void 0?void 0:f?.get(h),m=p?[p]:r.scenes||[];for(const b of m)b.preorderTraversal((x,{worldMatrix:_})=>{d.set(x.id,_)});const g=o?new Q(o).invert():null,y=new Float32Array(pn*16),v=l?.value;for(let b=0;b<Math.min(u.length,pn);b++){const x=f?.get(u[b]);if(!x)continue;const _=d.get(x.id)||x.matrix,S=g?new Q(g).multiplyRight(_):new Q(_);v&&v.length>=(b+1)*16&&S.multiplyRight(new Q(Array.from(v.slice(b*16,(b+1)*16)))),y.set(S,b*16)}return{jointMatrix:y,...a}},uniformTypes:{jointMatrix:["mat4x4<f32>",pn]}};function Ow(n){const e=new Float32Array(pn*16);return e.set(n instanceof Float32Array?n.subarray(0,e.length):n.slice(0,e.length)),e}const Dw=`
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
`,Fw=`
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
`,Uw={name:"gpuAnimation",props:{},uniforms:{},bindings:{},source:Dw,vs:Fw,fs:"",bindingLayout:[{name:"gpuAnimationFrames",group:0,visibility:1},{name:"gpuMorphTargets",group:0,visibility:1},{name:"gpuMorphWeights",group:0,visibility:1}],getUniforms(n={}){return n}},gi=4;function Yp(){return{color:[0,0,0],position:[0,0,0],halfAxisX:[0,0,0],halfAxisY:[0,0,0],normal:[0,0,-1],disk:0}}const Zp={color:"vec3<f32>",position:"vec3<f32>",halfAxisX:"vec3<f32>",halfAxisY:"vec3<f32>",normal:"vec3<f32>",disk:"i32"};function wl(n,e=!1){return Array.from({length:gi},(t,i)=>{const r=n[i];if(!r)return Yp();const s=Sl(r.color||(e?[255,255,255]:[1,1,1]),e);return{position:r.position,halfAxisX:r.halfAxisX,halfAxisY:r.halfAxisY,normal:r.normal,disk:r.type==="disk"?1:0,color:s.map(o=>o*(r.intensity??1e3))}})}const kh=`precision highp int;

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
`,Vw=`// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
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
`,$n=5,kw={color:"vec3<f32>",position:"vec3<f32>",direction:"vec3<f32>",attenuation:"vec3<f32>",coneCos:"vec2<f32>"},Jp={props:{},uniforms:{},name:"lighting",defines:{},uniformTypes:{enabled:"i32",directionalLightCount:"i32",pointLightCount:"i32",spotLightCount:"i32",ambientColor:"vec3<f32>",lights:[kw,$n],areaLightCount:"i32",areaLights:[Zp,gi]},defaultUniforms:Ds(),bindingLayout:[{name:"lighting",group:2}],firstBindingSlot:0,source:Vw,vs:kh,fs:kh,getUniforms:Gw};function Gw(n,e={}){n=n&&{...n};const t=(n?.lights||[]).filter(u=>u.type==="rect"||u.type==="disk");if(!n)return Ds();n.lights&&(n={...n,...zw(n.lights),lights:void 0});const{useByteColors:i,ambientLight:r,pointLights:s,spotLights:o,directionalLights:a}=n||{};if(!(r||s&&s.length>0||o&&o.length>0||a&&a.length>0)&&t.length===0)return{...Ds(),enabled:0};const l={...Ds(),...$w({useByteColors:i,ambientLight:r,pointLights:s,spotLights:o,directionalLights:a})};return l.areaLightCount=Math.min(t.length,gi),l.areaLights=wl(t,Xp(n.useByteColors,!0)),n.enabled!==void 0&&(l.enabled=n.enabled?1:0),l}function $w({useByteColors:n,ambientLight:e,pointLights:t=[],spotLights:i=[],directionalLights:r=[]}){const s=Qp();let o=0,a=0,c=0,l=0;for(const u of t){if(o>=$n)break;s[o]={...s[o],color:_s(u,n),position:u.position,attenuation:u.attenuation||[1,0,0]},o++,a++}for(const u of i){if(o>=$n)break;s[o]={...s[o],color:_s(u,n),position:u.position,direction:u.direction,attenuation:u.attenuation||[1,0,0],coneCos:jw(u)},o++,c++}for(const u of r){if(o>=$n)break;s[o]={...s[o],color:_s(u,n),direction:u.direction},o++,l++}return t.length+i.length+r.length>$n&&console.warn(`MAX_LIGHTS exceeded, truncating to ${$n}`),{ambientColor:_s(e,n),directionalLightCount:l,pointLightCount:a,spotLightCount:c,lights:s}}function zw(n){const e={pointLights:[],spotLights:[],directionalLights:[]};for(const t of n||[])switch(t.type){case"ambient":e.ambientLight=t;break;case"directional":e.directionalLights?.push(t);break;case"point":e.pointLights?.push(t);break;case"spot":e.spotLights?.push(t);break}return e}function _s(n={},e){const{color:t=[0,0,0],intensity:i=1}=n;return Sl(t,Xp(e,!0)).map(s=>s*i)}function Ds(){return{enabled:1,directionalLightCount:0,pointLightCount:0,spotLightCount:0,ambientColor:[.1,.1,.1],lights:Qp(),areaLightCount:0,areaLights:wl([])}}function Qp(){return Array.from({length:$n},()=>Hw())}function Hw(){return{color:[1,1,1],position:[1,1,2],direction:[1,1,1],attenuation:[1,0,0],coneCos:[1,0]}}function jw(n){const e=n.innerConeAngle??0,t=n.outerConeAngle??Math.PI/4;return[Math.cos(e),Math.cos(t)]}const Ww=`#ifdef USE_IBL
@group(2) @binding(auto) var pbr_diffuseEnvSampler: texture_cube<f32>;
@group(2) @binding(auto) var pbr_diffuseEnvSamplerSampler: sampler;
@group(2) @binding(auto) var pbr_specularEnvSampler: texture_cube<f32>;
@group(2) @binding(auto) var pbr_specularEnvSamplerSampler: sampler;
@group(2) @binding(auto) var pbr_brdfLUT: texture_2d<f32>;
@group(2) @binding(auto) var pbr_brdfLUTSampler: sampler;
#endif
`,Gh=`#ifdef USE_IBL
uniform samplerCube pbr_diffuseEnvSampler;
uniform samplerCube pbr_specularEnvSampler;
uniform sampler2D pbr_brdfLUT;
#endif
`,Kw={name:"ibl",firstBindingSlot:32,bindingLayout:[{name:"pbr_diffuseEnvSampler",group:2},{name:"pbr_specularEnvSampler",group:2},{name:"pbr_brdfLUT",group:2}],source:Ww,vs:Gh,fs:Gh},$h=`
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
`,qw=`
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
`,zh=`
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
`,Xw=`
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
`,Yw={name:"areaLighting",props:{},uniforms:{},dependencies:[Jp],defaultUniforms:{lightCount:0,sampleCount:64,lights:Array.from({length:gi},Yp)},uniformTypes:{lightCount:"i32",sampleCount:"i32",lights:[Zp,gi]},bindingLayout:[{name:"areaLighting",group:2},{name:"areaLTCMatrix",group:2},{name:"areaLTCAmplitude",group:2}],source:Xw+qw,vs:zh+$h,fs:zh+$h,getUniforms(n={}){const e=n.lights||[];return{lightCount:Math.min(e.length,gi),sampleCount:n.sampleCount||64,lights:wl(e,n.useByteColors)}}},Zw=`out vec3 pbr_vPosition;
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
`,Jw=`precision highp float;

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
  bool alphaBlendEnabled;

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

#ifdef ALPHA_CUTOFF
void pbr_applyAlphaCutoff(float alpha) {
#ifdef ALPHA_VARIANTS
  // A shared variant shader must also accept materials that do not use a mask.
  if (pbrMaterial.alphaCutoffEnabled && alpha < pbrMaterial.alphaCutoff) {discard;}
#else
  if (alpha < pbrMaterial.alphaCutoff) {discard;}
#endif
}
#endif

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
  pbr_applyAlphaCutoff(baseColor.a);
#endif
#ifdef ALPHA_VARIANTS
  // OPAQUE and surviving MASK fragments retain only the caller's opacity.
  if (!pbrMaterial.alphaBlendEnabled) {
    baseColor.a = vertexColor.a;
  }
#else
#ifdef ALPHA_CUTOFF
  if (pbrMaterial.alphaCutoffEnabled) {
    baseColor.a = vertexColor.a;
  }
#endif
#endif
#ifdef ALPHA_OPAQUE
  // glTF OPAQUE: the material's alpha is ignored. The caller's vertex color alpha stays.
  baseColor.a = vertexColor.a;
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
  pbr_applyAlphaCutoff(pbrMaterial.baseColorFactor.a * vertexColor.a * pbr_sampleBaseColorMap().a);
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
`,Qw=`#ifdef DOUBLE_SIDED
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
  alphaBlendEnabled: i32,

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

#ifdef ALPHA_CUTOFF
fn pbr_applyAlphaCutoff(alpha: f32) {
#ifdef ALPHA_VARIANTS
  // A shared variant shader must also accept materials that do not use a mask.
  if (pbrMaterial.alphaCutoffEnabled != 0 && alpha < pbrMaterial.alphaCutoff) {discard;}
#else
  if (alpha < pbrMaterial.alphaCutoff) {discard;}
#endif
}
#endif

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
  pbr_applyAlphaCutoff(baseColor.a);
#endif
#ifdef ALPHA_VARIANTS
  // OPAQUE and surviving MASK fragments retain only the caller's opacity.
  if (pbrMaterial.alphaBlendEnabled == 0) {
    baseColor.a = vertexColor.a;
  }
#else
#ifdef ALPHA_CUTOFF
  if (pbrMaterial.alphaCutoffEnabled != 0) {
    baseColor.a = vertexColor.a;
  }
#endif
#endif
#ifdef ALPHA_OPAQUE
  // glTF OPAQUE: the material's alpha is ignored. The caller's vertex color alpha stays.
  baseColor.a = vertexColor.a;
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
  pbr_applyAlphaCutoff(pbrMaterial.baseColorFactor.a * vertexColor.a * pbr_sampleBaseColorMap().a);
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
`,Hh=`#ifndef PBR_USE_EXPLICIT_SURFACE
layout(std140) uniform pbrProjectionUniforms {
  mat4 modelViewProjectionMatrix;
  mat4 modelMatrix;
  mat4 normalMatrix;
  vec3 camera;
} pbrProjection;
#endif
`,eM=`#ifndef PBR_USE_EXPLICIT_SURFACE
struct pbrProjectionUniforms {
  modelViewProjectionMatrix: mat4x4<f32>,
  modelMatrix: mat4x4<f32>,
  normalMatrix: mat4x4<f32>,
  camera: vec3<f32>
};

@group(0) @binding(auto) var<uniform> pbrProjection: pbrProjectionUniforms;
#endif
`,tM={name:"pbrProjection",bindingLayout:[{name:"pbrProjection",group:0}],source:eM,vs:Hh,fs:Hh,getUniforms:n=>n,uniformTypes:{modelViewProjectionMatrix:"mat4x4<f32>",modelMatrix:"mat4x4<f32>",normalMatrix:"mat4x4<f32>",camera:"vec3<f32>"}},nM={KHRONOS_PBR_NEUTRAL:2},jh=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],Wh=`layout(std140) uniform pbrSceneUniforms {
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
`,iM=`struct pbrSceneUniforms {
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
`,rM={name:"pbrScene",bindingLayout:[{name:"pbrScene",group:1},{name:"pbr_transmissionFramebufferSampler",group:1}],source:iM,vs:Wh,fs:Wh,getUniforms:n=>n,uniformTypes:{exposure:"f32",toneMapMode:"i32",environmentIntensity:"f32",environmentRotation:"f32",environmentMipCount:"f32",outputEncoding:"i32",framebufferSize:"vec2<f32>",viewMatrix:"mat4x4<f32>",projectionMatrix:"mat4x4<f32>"},defaultUniforms:{exposure:1,toneMapMode:nM.KHRONOS_PBR_NEUTRAL,environmentIntensity:1,environmentRotation:Math.PI*.5,environmentMipCount:1,outputEncoding:1,framebufferSize:[1,1],viewMatrix:jh,projectionMatrix:jh}},Ml={props:{},uniforms:{},defaultUniforms:{unlit:!1,baseColorMapEnabled:!1,baseColorFactor:[1,1,1,1],normalMapEnabled:!1,normalScale:1,emissiveMapEnabled:!1,lightmapMapEnabled:!1,emissiveFactor:[0,0,0],metallicRoughnessValues:[1,1],metallicRoughnessMapEnabled:!1,occlusionMapEnabled:!1,occlusionStrength:1,alphaCutoffEnabled:!1,alphaCutoff:.5,alphaBlendEnabled:!1,IBLenabled:!1,scaleIBLAmbient:[1,1],scaleDiffBaseMR:[0,0,0,0],scaleFGDSpec:[0,0,0,0],specularColorFactor:[1,1,1],specularIntensityFactor:1,specularColorMapEnabled:!1,specularIntensityMapEnabled:!1,ior:1.5,transmissionFactor:0,transmissionMapEnabled:!1,thicknessFactor:0,attenuationDistance:1e9,attenuationColor:[1,1,1],clearcoatFactor:0,clearcoatRoughnessFactor:0,clearcoatMapEnabled:!1,clearcoatRoughnessMapEnabled:!1,sheenColorFactor:[0,0,0],sheenRoughnessFactor:0,sheenColorMapEnabled:!1,sheenRoughnessMapEnabled:!1,iridescenceFactor:0,iridescenceIor:1.3,iridescenceThicknessRange:[100,400],iridescenceMapEnabled:!1,anisotropyStrength:0,anisotropyRotation:0,anisotropyDirection:[1,0],anisotropyMapEnabled:!1,emissiveStrength:1,lightmapIntensity:1,scatterStrengthFactor:0,dispersion:0,baseColorUVSet:0,baseColorUVTransform:[1,0,0,0,1,0,0,0,1],metallicRoughnessUVSet:0,metallicRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],normalUVSet:0,normalUVTransform:[1,0,0,0,1,0,0,0,1],occlusionUVSet:0,occlusionUVTransform:[1,0,0,0,1,0,0,0,1],emissiveUVSet:0,lightmapUVSet:0,emissiveUVTransform:[1,0,0,0,1,0,0,0,1],lightmapUVTransform:[1,0,0,0,1,0,0,0,1],specularColorUVSet:0,specularColorUVTransform:[1,0,0,0,1,0,0,0,1],specularIntensityUVSet:0,specularIntensityUVTransform:[1,0,0,0,1,0,0,0,1],transmissionUVSet:0,transmissionUVTransform:[1,0,0,0,1,0,0,0,1],thicknessUVSet:0,thicknessUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatUVSet:0,clearcoatUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatRoughnessUVSet:0,clearcoatRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatNormalUVSet:0,clearcoatNormalUVTransform:[1,0,0,0,1,0,0,0,1],sheenColorUVSet:0,sheenColorUVTransform:[1,0,0,0,1,0,0,0,1],sheenRoughnessUVSet:0,sheenRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],iridescenceUVSet:0,iridescenceUVTransform:[1,0,0,0,1,0,0,0,1],iridescenceThicknessUVSet:0,iridescenceThicknessUVTransform:[1,0,0,0,1,0,0,0,1],anisotropyUVSet:0,anisotropyUVTransform:[1,0,0,0,1,0,0,0,1],bumpFactor:1,bumpMapEnabled:!1,diffuseTransmissionFactor:0,diffuseTransmissionMapEnabled:!1,diffuseTransmissionColorFactor:[1,1,1],diffuseTransmissionColorMapEnabled:!1,multiscatterColorFactor:[0,0,0],multiscatterColorMapEnabled:!1,scatterAnisotropy:0,bumpUVSet:0,bumpUVTransform:[1,0,0,0,1,0,0,0,1],diffuseTransmissionUVSet:0,diffuseTransmissionUVTransform:[1,0,0,0,1,0,0,0,1],diffuseTransmissionColorUVSet:0,diffuseTransmissionColorUVTransform:[1,0,0,0,1,0,0,0,1],multiscatterColorUVSet:0,multiscatterColorUVTransform:[1,0,0,0,1,0,0,0,1]},name:"pbrMaterial",firstBindingSlot:0,bindingLayout:[{name:"pbrMaterial",group:3},{name:"pbr_baseColorSampler",group:3},{name:"pbr_normalSampler",group:3},{name:"pbr_emissiveSampler",group:3},{name:"pbr_lightmapSampler",group:3},{name:"pbr_metallicRoughnessSampler",group:3},{name:"pbr_occlusionSampler",group:3},{name:"pbr_specularColorSampler",group:3},{name:"pbr_specularIntensitySampler",group:3},{name:"pbr_transmissionSampler",group:3},{name:"pbr_thicknessSampler",group:3},{name:"pbr_clearcoatSampler",group:3},{name:"pbr_clearcoatRoughnessSampler",group:3},{name:"pbr_clearcoatNormalSampler",group:3},{name:"pbr_sheenColorSampler",group:3},{name:"pbr_sheenRoughnessSampler",group:3},{name:"pbr_iridescenceSampler",group:3},{name:"pbr_iridescenceThicknessSampler",group:3},{name:"pbr_anisotropySampler",group:3},{name:"pbr_bumpSampler",group:3},{name:"pbr_diffuseTransmissionSampler",group:3},{name:"pbr_diffuseTransmissionColorSampler",group:3},{name:"pbr_multiscatterColorSampler",group:3}],dependencies:[Jp,Yw,Kw,tM,rM],source:Qw,vs:Zw,fs:Jw,defines:{LIGHTING_FRAGMENT:!0,HAS_NORMALMAP:!1,HAS_EMISSIVEMAP:!1,HAS_LIGHTMAP:!1,HAS_OCCLUSIONMAP:!1,HAS_BASECOLORMAP:!1,HAS_METALROUGHNESSMAP:!1,HAS_SPECULARCOLORMAP:!1,HAS_SPECULARINTENSITYMAP:!1,HAS_TRANSMISSIONMAP:!1,HAS_THICKNESSMAP:!1,HAS_CLEARCOATMAP:!1,HAS_CLEARCOATROUGHNESSMAP:!1,HAS_CLEARCOATNORMALMAP:!1,HAS_SHEENCOLORMAP:!1,HAS_SHEENROUGHNESSMAP:!1,HAS_IRIDESCENCEMAP:!1,HAS_IRIDESCENCETHICKNESSMAP:!1,HAS_ANISOTROPYMAP:!1,HAS_BUMPMAP:!1,HAS_DIFFUSETRANSMISSIONMAP:!1,HAS_DIFFUSETRANSMISSIONCOLORMAP:!1,HAS_MULTISCATTERCOLORMAP:!1,USE_MATERIAL_EXTENSIONS:!1,ALPHA_CUTOFF:!1,ALPHA_OPAQUE:!1,ALPHA_VARIANTS:!1,USE_IBL:!1,PBR_DEBUG:!1},getUniforms:n=>n,uniformTypes:{unlit:"i32",baseColorMapEnabled:"i32",baseColorFactor:"vec4<f32>",normalMapEnabled:"i32",normalScale:"f32",emissiveMapEnabled:"i32",emissiveFactor:"vec3<f32>",metallicRoughnessValues:"vec2<f32>",metallicRoughnessMapEnabled:"i32",occlusionMapEnabled:"i32",occlusionStrength:"f32",alphaCutoffEnabled:"i32",alphaCutoff:"f32",alphaBlendEnabled:"i32",specularColorFactor:"vec3<f32>",specularIntensityFactor:"f32",specularColorMapEnabled:"i32",specularIntensityMapEnabled:"i32",ior:"f32",transmissionFactor:"f32",transmissionMapEnabled:"i32",thicknessFactor:"f32",attenuationDistance:"f32",attenuationColor:"vec3<f32>",clearcoatFactor:"f32",clearcoatRoughnessFactor:"f32",clearcoatMapEnabled:"i32",clearcoatRoughnessMapEnabled:"i32",sheenColorFactor:"vec3<f32>",sheenRoughnessFactor:"f32",sheenColorMapEnabled:"i32",sheenRoughnessMapEnabled:"i32",iridescenceFactor:"f32",iridescenceIor:"f32",iridescenceThicknessRange:"vec2<f32>",iridescenceMapEnabled:"i32",anisotropyStrength:"f32",anisotropyRotation:"f32",anisotropyDirection:"vec2<f32>",anisotropyMapEnabled:"i32",emissiveStrength:"f32",dispersion:"f32",IBLenabled:"i32",scaleIBLAmbient:"vec2<f32>",scaleDiffBaseMR:"vec4<f32>",scaleFGDSpec:"vec4<f32>",baseColorUVSet:"i32",baseColorUVTransform:"mat3x3<f32>",metallicRoughnessUVSet:"i32",metallicRoughnessUVTransform:"mat3x3<f32>",normalUVSet:"i32",normalUVTransform:"mat3x3<f32>",occlusionUVSet:"i32",occlusionUVTransform:"mat3x3<f32>",emissiveUVSet:"i32",emissiveUVTransform:"mat3x3<f32>",specularColorUVSet:"i32",specularColorUVTransform:"mat3x3<f32>",specularIntensityUVSet:"i32",specularIntensityUVTransform:"mat3x3<f32>",transmissionUVSet:"i32",transmissionUVTransform:"mat3x3<f32>",thicknessUVSet:"i32",thicknessUVTransform:"mat3x3<f32>",clearcoatUVSet:"i32",clearcoatUVTransform:"mat3x3<f32>",clearcoatRoughnessUVSet:"i32",clearcoatRoughnessUVTransform:"mat3x3<f32>",clearcoatNormalUVSet:"i32",clearcoatNormalUVTransform:"mat3x3<f32>",sheenColorUVSet:"i32",sheenColorUVTransform:"mat3x3<f32>",sheenRoughnessUVSet:"i32",sheenRoughnessUVTransform:"mat3x3<f32>",iridescenceUVSet:"i32",iridescenceUVTransform:"mat3x3<f32>",iridescenceThicknessUVSet:"i32",iridescenceThicknessUVTransform:"mat3x3<f32>",anisotropyUVSet:"i32",anisotropyUVTransform:"mat3x3<f32>",bumpFactor:"f32",bumpMapEnabled:"i32",diffuseTransmissionFactor:"f32",diffuseTransmissionMapEnabled:"i32",diffuseTransmissionColorFactor:"vec3<f32>",diffuseTransmissionColorMapEnabled:"i32",multiscatterColorFactor:"vec3<f32>",multiscatterColorMapEnabled:"i32",scatterAnisotropy:"f32",bumpUVSet:"i32",bumpUVTransform:"mat3x3<f32>",diffuseTransmissionUVSet:"i32",diffuseTransmissionUVTransform:"mat3x3<f32>",diffuseTransmissionColorUVSet:"i32",diffuseTransmissionColorUVTransform:"mat3x3<f32>",multiscatterColorUVSet:"i32",multiscatterColorUVTransform:"mat3x3<f32>",lightmapMapEnabled:"i32",lightmapIntensity:"f32",lightmapUVSet:"i32",lightmapUVTransform:"mat3x3<f32>",scatterStrengthFactor:"f32"}};class sM extends gt{device;buffer;byteOffset=0;constructor(e,t){super(t),this.device=e}prepare(e){if(!this.buffer||this.buffer.byteLength<e){const t=Math.max(1024,(this.buffer?.byteLength??0)*2,e),i=this.adopt(this.device.createBuffer({id:"batch-uniforms",byteLength:t,usage:W.UNIFORM|W.COPY_DST}));this.buffer&&this.destroyResourceIfOwned(this.buffer),this.buffer=i}this.byteOffset=0}getAlignedByteLength(e){const t=this.device.limits.minUniformBufferOffsetAlignment||1;return Math.ceil(e/t)*t}write(e){$(this.buffer&&this.byteOffset+e.byteLength<=this.buffer.byteLength);const t={buffer:this.buffer,offset:this.byteOffset,size:e.byteLength};return this.buffer.write(e,t.offset),this.byteOffset+=this.getAlignedByteLength(e.byteLength),t}onDestroy(){this.buffer=void 0,this.byteOffset=0}}function oM(n,e){const t={},i="Values";if(n.attributes.length===0&&!n.varyings?.length)return{"No attributes or varyings":{[i]:"N/A"}};for(const r of n.attributes)if(r){const s=`${r.location} ${r.name}: ${r.type}`;t[`in ${s}`]={[i]:r.stepMode||"vertex"}}for(const r of n.varyings||[]){const s=`${r.location} ${r.name}`;t[`out ${s}`]={[i]:JSON.stringify(r)}}return t}const Kh="__debugFramebufferState",ga=8;function aM(n,e,t){if(n.device.type!=="webgl")return;const i=uM(n.device);if(!i.flushing){if(fM(n)){cM(n,t,i);return}e&&hM(e)&&e.handle!==null&&(i.queuedFramebuffers.includes(e)||i.queuedFramebuffers.push(e))}}function cM(n,e,t){if(t.queuedFramebuffers.length===0)return;const i=n.device,{gl:r}=i,s=r.getParameter(36010),o=r.getParameter(36006),[a,c]=n.device.getDefaultCanvasContext().getDrawingBufferSize();let l=qh(e.top,ga);const u=qh(e.left,ga);t.flushing=!0;try{for(const h of t.queuedFramebuffers){const[f,d,p,m,g]=lM({framebuffer:h,targetWidth:a,targetHeight:c,topPx:l,leftPx:u,minimap:e.minimap});r.bindFramebuffer(36008,h.handle),r.bindFramebuffer(36009,null),r.blitFramebuffer(0,0,h.width,h.height,f,d,p,m,16384,9728),l+=g+ga}}finally{r.bindFramebuffer(36008,s),r.bindFramebuffer(36009,o),t.flushing=!1}}function lM(n){const{framebuffer:e,targetWidth:t,targetHeight:i,topPx:r,leftPx:s}=n,o=Math.max(Math.floor(t/4),1),a=Math.max(Math.floor(i/4),1),c=Math.min(o/e.width,a/e.height),l=Math.max(Math.floor(e.width*c),1),u=Math.max(Math.floor(e.height*c),1),h=s,f=Math.max(i-r-u,0),d=h+l,p=f+u;return[h,f,d,p,u]}function uM(n){return n.userData[Kh]||={flushing:!1,queuedFramebuffers:[]},n.userData[Kh]}function hM(n){return"colorAttachments"in n}function fM(n){const e=n.props.framebuffer;return!e||e.handle===null}function qh(n,e){if(!n)return e;const t=Number.parseInt(n,10);return Number.isFinite(t)?t:e}function dr(n,e,t){if(n===e)return!0;if(!t||!n||!e)return!1;if(Array.isArray(n)){if(!Array.isArray(e)||n.length!==e.length)return!1;for(let i=0;i<n.length;i++)if(!dr(n[i],e[i],t-1))return!1;return!0}if(Array.isArray(e))return!1;if(typeof n=="object"&&typeof e=="object"){const i=n,r=e,s=Object.keys(n),o=Object.keys(e);if(s.length!==o.length)return!1;for(const a of s)if(!e.hasOwnProperty(a)||!dr(i[a],r[a],t-1))return!1;return!0}return!1}class dM{bufferLayouts;constructor(e){this.bufferLayouts=e}getBufferLayout(e){return this.bufferLayouts.find(t=>t.name===e)||null}getAttributeNamesForBuffer(e){return nc(e)}mergeBufferLayouts(e,t){const i=[...e];for(const r of t){const s=i.findIndex(o=>o.name===r.name);s<0?i.push(r):i[s]=r}return i}}function Xh(n,e){const t=z1(n),i=e.slice();return i.sort((r,s)=>{const o=vh(nc(r).map(c=>t[c])),a=vh(nc(s).map(c=>t[c]));return o-a}),i}function Yh(n,e){if(!n||!e.some(i=>i.bindingLayout?.length))return n;const t={...n,bindings:n.bindings.map(i=>({...i}))};"attributes"in(n||{})&&(t.attributes=n?.attributes||[]);for(const i of e)for(const r of i.bindingLayout||[])for(const s of bM(r.name)){const o=t.bindings.find(a=>a.name===s);o?.group===0&&(o.group=r.group),o&&r.visibility!==void 0&&(o.visibility=r.visibility),o?.type==="texture"&&r.sampleType!==void 0&&(o.sampleType=r.sampleType)}return t}function pM(n,e,t=[]){return n?e?{...n,attributes:n.attributes.length?_M(n.attributes,e.attributes.filter(i=>t.includes(i.name))):e.attributes,bindings:vM(n.bindings,e.bindings)}:n:e}function Tl(n){return!!(n.uniformTypes&&!yM(n.uniformTypes))}function mM(n){const e=[];for(const t of n){const i=dl(t),r=new Set([t.vs,t.fs].flatMap(o=>o?pl(o).filter(a=>a.isStd140).map(a=>a.blockName):[])),s=r.has(i)?i:r.size===1?r.values().next().value:void 0;Tl(t)&&s&&e.push({name:s,uniformTypes:t.uniformTypes})}return e}function gM(n,e){const t=[],i=new Set;for(const r of[...n||[],...e||[]])i.has(r.name)||(i.add(r.name),t.push(r));return t}function bM(n){const e=new Set([n,`${n}Uniforms`]);return n.endsWith("Uniforms")||e.add(`${n}Sampler`),[...e]}function yM(n){for(const e in n)return!1;return!0}function vM(n,e){const t=n.map(s=>({...s})),i=new Set(n.map(s=>s.name)),r=new Set(n.map(s=>`${s.group}:${s.location}`));for(const s of e){const o=`${s.group}:${s.location}`;!i.has(s.name)&&!r.has(o)&&t.push({...s})}return t}function _M(n,e){const t=n.map(s=>({...s})),i=new Map(n.map(s=>[s.name,s])),r=new Map(n.map(s=>[s.location,s]));for(const s of e){const o=i.get(s.name);if(o){if(o.type!==s.type||o.location!==s.location)throw new Error(`Shader attribute "${s.name}" conflicts with its inferred type or location`);continue}const a=r.get(s.location);if(a)throw new Error(`Shader attributes "${a.name}" and "${s.name}" both use location ${s.location}`);t.push({...s})}return t}const xM=Symbol(),SM=Symbol(),ba={};function em(n="id"){ba[n]=ba[n]||1;const e=ba[n]++;return`${n}-${e}`}const wM=W.DEBUG_DATA_MAX_LENGTH;class Tt extends gt{[xM]=!0;device;id;ready;usage;props;isReady=!0;generation=0;updateTimestamp;debugData=new ArrayBuffer(0);_debugDataEnabled;_maxDebugDataByteLength;_buffer;get buffer(){return this._buffer}get byteLength(){return this._buffer.byteLength}get[Symbol.toStringTag](){return"DynamicBuffer"}toString(){return`DynamicBuffer:"${this.id}":${this.byteLength}B`}toJSON(){return this.toString()}constructor(e,t){super();const{debugData:i=!1,buffer:r,owner:s,...o}=t;if(r&&r.device!==e)throw new Error("DynamicBuffer adopted buffers must belong to the supplied device");if(r&&(o.byteLength!==void 0||o.data!==void 0))throw new Error("DynamicBuffer cannot combine an adopted buffer with byteLength or data");const a=t.id||r?.id||em("dynamic-buffer"),c={...o,id:a,usage:o.usage??r?.usage,indexType:o.indexType??r?.indexType};(c.usage||0)&W.INDEX&&!c.indexType&&(o.data instanceof Uint32Array?c.indexType="uint32":o.data instanceof Uint16Array?c.indexType="uint16":o.data instanceof Uint8Array&&(c.indexType="uint8")),delete c.data,delete c.byteOffset,this.device=e,this.id=a,this.props=c,this.usage=c.usage||0,this._debugDataEnabled=!!i,this._maxDebugDataByteLength=typeof i=="object"&&i.maxByteLength!==void 0?i.maxByteLength:wM,this._buffer=r??this.device.createBuffer({...o,id:a}),this.ready=Promise.resolve(this._buffer),this.updateTimestamp=this._buffer.updateTimestamp,this._resetDebugData(this._buffer.byteLength),o.data&&this._writeDebugData(o.data,o.byteOffset||0);try{this.adopt(this._buffer),s!==void 0&&this.transferOwnershipTo(s)}catch(l){throw r?.owner===this&&r.transferOwnershipTo(void 0),this.destroy(),l}}write(e,t=0){this._buffer.write(e,t),this._touch(),this._writeDebugData(e,t)}async mapAndWriteAsync(e,t=0,i=this.byteLength-t){let r=null;await this._buffer.mapAndWriteAsync(async(s,o)=>{await e(s,o),r=new Uint8Array(s.slice(0,i))},t,i),this._touch(),r&&this._writeDebugData(r,t)}async readAsync(e=0,t=this.byteLength-e){const i=await this._buffer.readAsync(e,t);return this._writeDebugData(i,e)&&this._touch(),i}async mapAndReadAsync(e,t=0,i=this.byteLength-t){let r=null;const s=await this._buffer.mapAndReadAsync(async(o,a)=>(r=new Uint8Array(o.slice(0)),await e(o,a)),t,i);return r&&this._writeDebugData(r,t)&&this._touch(),s}resize(e){$(!this.destroyed);const{byteLength:t,preserveData:i=!1}=e;if(t===this.byteLength)return!1;const r=Math.min(e.copyByteLength??Math.min(this.byteLength,t),this.byteLength,t),s=this._buffer,o=this.debugData.slice(0),{data:a,byteOffset:c,...l}=this.props,u=this.device.createBuffer({...l,byteLength:t});try{this.takeOwnershipOf(u),i&&r>0&&this._copyBufferContents(s,u,r)}catch(h){throw u.destroy(),h}return this._buffer=u,this._resetDebugData(t),i&&o.byteLength>0&&this._writeDebugData(o,0),this.destroyResourceIfOwned(s),this.generation++,this._touch(),!0}ensureSize(e,t){return e<=this.byteLength?!1:this.resize({byteLength:e,preserveData:t?.preserveData})}getBinding(e){return e?.offset===void 0&&e?.size===void 0?this._buffer:{buffer:this._buffer,offset:e?.offset,size:e?.size}}onDestroy(){this.debugData=new ArrayBuffer(0)}_copyBufferContents(e,t,i){const r=this.device.type==="webgpu"?Math.ceil(i/4)*4:i,s=this.device.createCommandEncoder();s.copyBufferToBuffer({sourceBuffer:e,destinationBuffer:t,size:r}),this.device.submit(s.finish())}_touch(){this.updateTimestamp=this.device.incrementTimestamp()}_resetDebugData(e){if(!this._debugDataEnabled){this.debugData=new ArrayBuffer(0);return}this.debugData=new ArrayBuffer(Math.min(e,this._maxDebugDataByteLength))}_writeDebugData(e,t){if(!this._debugDataEnabled||this.debugData.byteLength===0||t>=this.debugData.byteLength)return!1;const i=ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e),r=new Uint8Array(this.debugData),s=Math.min(i.byteLength,r.byteLength-t);return r.set(i.subarray(0,s),t),s>0}}function Ii(n){return n!==null&&typeof n=="object"&&"buffer"in n}function MM(n){return n instanceof Tt?n:Ii(n)&&n.buffer instanceof Tt?n.buffer:null}function TM(n){return n instanceof Tt?n.buffer:n}function tm(n){return{buffer:TM(n.buffer),offset:n.offset,size:n.size}}function AM(n){return{type:n.type,shaderLanguage:n.info.shadingLanguage,shaderLanguageVersion:n.info.shadingLanguageVersion,gpu:n.info.gpu,limits:n.limits,features:n.features}}const nm={"+X":0,"-X":1,"+Y":2,"-Y":3,"+Z":4,"-Z":5};function Ji(n){return n?Array.isArray(n)?n[0]??null:n:null}function CM(n){const{dimension:e,data:t}=n;if(!t)return null;switch(e){case"1d":{const i=Ji(t);if(!i)return null;const{width:r}=Qi(i);return{width:r,height:1}}case"2d":{if(ArrayBuffer.isView(t))return null;const i=Ji(t);return i?Qi(i):null}case"3d":case"2d-array":{if(!Array.isArray(t)||t.length===0)return null;const i=Ji(t[0]);return i?Qi(i):null}case"cube":{const i=Object.keys(t)[0]??null;if(!i)return null;const r=t[i],s=Ji(r);return s?Qi(s):null}case"cube-array":{if(!Array.isArray(t)||t.length===0)return null;const i=t[0],r=Object.keys(i)[0]??null;if(!r)return null;const s=Ji(i[r]);return s?Qi(s):null}default:return null}}function Qi(n){if(el(n))return xp(n);if(typeof n=="object"&&"width"in n&&"height"in n)return{width:n.width,height:n.height};throw new Error("Unsupported mip-level data")}function IM(n){return typeof n=="object"&&n!==null&&"data"in n&&"width"in n&&"height"in n}function EM(n){return ArrayBuffer.isView(n)}function im(n){const{textureFormat:e,format:t}=n;if(e&&t&&e!==t)throw new Error(`Conflicting texture formats "${e}" and "${t}" provided for the same mip level`);return e??t}function rm(n){const e=nm[n];if(e===void 0)throw new Error(`Invalid cube face: ${n}`);return e}function LM(n,e){return 6*n+rm(e)}function sm(n){throw new Error("setTexture1DData not supported in WebGL.")}function RM(n){return Array.isArray(n)?n:[n]}function Oi(n,e,t,i){const r=RM(e),s=n,o=[];for(let a=0;a<r.length;a++){const c=r[a];if(el(c))o.push({type:"external-image",image:c,z:s,mipLevel:a});else if(IM(c))o.push({type:"texture-data",data:c,textureFormat:im(c),z:s,mipLevel:a});else if(EM(c)&&t)o.push({type:"texture-data",data:{data:c,width:Math.max(1,t.width>>a),height:Math.max(1,t.height>>a),...i?{format:i}:{}},textureFormat:i,z:s,mipLevel:a});else throw new Error("Unsupported 2D mip-level payload")}return o}function om(n){const e=[];for(let t=0;t<n.length;t++)e.push(...Oi(t,n[t]));return e}function am(n){const e=[];for(let t=0;t<n.length;t++)e.push(...Oi(t,n[t]));return e}function cm(n){const e=[];for(const[t,i]of Object.entries(n)){const r=rm(t);e.push(...Oi(r,i))}return e}function lm(n){const e=[];return n.forEach((t,i)=>{for(const[r,s]of Object.entries(t)){const o=LM(i,r);e.push(...Oi(o,s))}}),e}class Al extends gt{[SM]=!0;device;id;props;_texture=null;_sampler=null;_view=null;ready;isReady=!1;generation=0;updateTimestamp;loadController=new AbortController;resolveReady=()=>{};rejectReady;get texture(){if(!this._texture)throw new Error("Texture not initialized yet");return this._texture}get sampler(){if(!this._sampler)throw new Error("Sampler not initialized yet");return this._sampler}get view(){if(!this._view)throw new Error("View not initialized yet");return this._view}get[Symbol.toStringTag](){return"DynamicTexture"}toString(){const e=this._texture?.width??this.props.width??"?",t=this._texture?.height??this.props.height??"?";return`DynamicTexture:"${this.id}":${e}x${t}px:(${this.isReady?"ready":"loading..."})`}resolveTextureBinding(e){return this.isReady?this.texture:null}constructor(e,t){super(),this.device=e;const i=em("dynamic-texture"),r=t;this.props={...Al.defaultProps,id:i,...t,data:null},this.id=this.props.id,this.ready=new Promise((s,o)=>{this.resolveReady=s,this.rejectReady=o}),this.updateTimestamp=this.device.incrementTimestamp(),this._initializeOwner(t.owner),this.initAsync(r)}async initAsync(e){const t=e.signal?AbortSignal.any([e.signal,this.loadController.signal]):this.loadController.signal;let i;const r=new Promise((o,a)=>{i=a}),s=()=>i(t.reason);try{const{data:o}=e,a=typeof o=="function"?t.aborted?void 0:o(t):o;t.addEventListener("abort",s,{once:!0}),t.aborted&&s();const c=await Promise.race([r,hc(a)]);t.throwIfAborted();const l={dimension:e.dimension??"2d",data:c??null},u=l.data?PM({...l,width:e.width,height:e.height,format:e.format}):[],h="format"in e&&e.format!==void 0,f="usage"in e&&e.usage!==void 0,p=(()=>{if(this.props.width&&this.props.height)return{width:this.props.width,height:this.props.height};const S=CM(l);return S||{width:this.props.width||1,height:this.props.height||1}})();if(!p||p.width<=0||p.height<=0)throw new Error(`${this} size could not be determined or was zero`);const m=NM(this.device,u,p,{format:h?e.format:void 0}),g=m.format??this.props.format,y={...this.props,owner:this,...p,format:g,mipLevels:1,data:void 0};this.device.isTextureFormatCompressed(g)&&!f&&(y.usage=ue.SAMPLE|ue.COPY_DST);const v=this.props.mipmaps&&!m.hasExplicitMipChain&&!this.device.isTextureFormatCompressed(g);if(this.device.type==="webgpu"&&v){const S=this.props.dimension==="3d"?ue.SAMPLE|ue.STORAGE|ue.COPY_DST|ue.COPY_SRC:ue.SAMPLE|ue.RENDER|ue.COPY_DST|ue.COPY_SRC;y.usage|=S}const b=this.device.getMipLevelCount(y.width,y.height),x=m.hasExplicitMipChain?m.mipLevels:this.props.mipLevels==="auto"?b:Math.max(1,Math.min(b,this.props.mipLevels??1)),_={...y,mipLevels:x};this._texture=this.device.createTexture(_),this._sampler=this.texture.sampler,this._view=this.texture.view,this._touchGeneration(),m.subresources.length&&this._setTextureSubresources(m.subresources),this.props.mipmaps&&!m.hasExplicitMipChain&&!v&&k.warn(`${this} skipping auto-generated mipmaps for compressed texture format`)(),v&&this.generateMipmaps(),this.isReady=!0,this.resolveReady(this.texture),k.info(1,`${this} created`)()}catch(o){const a=t.aborted?t.reason:o instanceof Error?o:new Error(String(o));t.aborted&&this.ready.catch(()=>{}),this.rejectReady?.(a),this.rejectReady=void 0,this.destroy()}finally{t.removeEventListener("abort",s)}}onDestroy(){this.isReady||this.loadController.abort(),!this.isReady&&this.rejectReady&&(this.ready.catch(()=>{}),this.rejectReady(new Error("DynamicTexture destroyed before ready"))),this._texture&&(this._texture=null,this._sampler=null,this._view=null),this.isReady=!1}generateMipmaps(){this.device.type==="webgl"?(this.texture.generateMipmapsWebGL(),this._touch()):this.device.type==="webgpu"?(this.device.generateMipmapsWebGPU(this.texture),this._touch()):k.warn(`${this} mipmaps not supported on ${this.device.type}`)}setSampler(e={}){this._checkReady(),this.texture.setSampler(e),this._sampler=this.texture.sampler,this._touchGeneration()}async readBuffer(e={}){this.isReady||await this.ready;const t=e.width??this.texture.width,i=e.height??this.texture.height,r=e.depthOrArrayLayers??this.texture.depth,s=this.texture.computeMemoryLayout({width:t,height:i,depthOrArrayLayers:r}),o=this.device.createBuffer({byteLength:s.byteLength,usage:W.COPY_DST|W.MAP_READ});this.texture.readBuffer({...e,width:t,height:i,depthOrArrayLayers:r},o);const a=this.device.createFence();return await a.signaled,a.destroy(),o}async readAsync(e={}){this.isReady||await this.ready;const t=e.width??this.texture.width,i=e.height??this.texture.height,r=e.depthOrArrayLayers??this.texture.depth,s=this.texture.computeMemoryLayout({width:t,height:i,depthOrArrayLayers:r}),o=await this.readBuffer(e),a=await o.readAsync(0,s.byteLength);return o.destroy(),a.buffer instanceof ArrayBuffer?a.buffer:a.slice().buffer}resize(e){if(this._checkReady(),e.width===this.texture.width&&e.height===this.texture.height)return!1;const t=this.texture;return this._texture=t.clone({...e,owner:this}),this._sampler=this.texture.sampler,this._view=this.texture.view,this.destroyResourceIfOwned(t),this._touchGeneration(),k.info(`${this} resized`),!0}getCubeFaceIndex(e){const t=nm[e];if(t===void 0)throw new Error(`Invalid cube face: ${e}`);return t}getCubeArrayFaceIndex(e,t){return 6*e+this.getCubeFaceIndex(t)}setTexture1DData(e){if(this._checkReady(),this.texture.props.dimension!=="1d")throw new Error(`${this} is not 1d`);const t=sm();this._setTextureSubresources(t)}setTexture2DData(e,t=0){if(this._checkReady(),this.texture.props.dimension!=="2d")throw new Error(`${this} is not 2d`);const i=Oi(t,e);this._setTextureSubresources(i)}setTexture3DData(e){if(this.texture.props.dimension!=="3d")throw new Error(`${this} is not 3d`);const t=om(e);this._setTextureSubresources(t)}setTextureArrayData(e){if(this.texture.props.dimension!=="2d-array")throw new Error(`${this} is not 2d-array`);const t=am(e);this._setTextureSubresources(t)}setTextureCubeData(e){if(this.texture.props.dimension!=="cube")throw new Error(`${this} is not cube`);const t=cm(e);this._setTextureSubresources(t)}setTextureCubeArrayData(e){if(this.texture.props.dimension!=="cube-array")throw new Error(`${this} is not cube-array`);const t=lm(e);this._setTextureSubresources(t)}_setTextureSubresources(e){for(const t of e){const{z:i,mipLevel:r}=t;switch(t.type){case"external-image":const{image:s,flipY:o}=t;this.texture.copyExternalImage({image:s,z:i,mipLevel:r,flipY:o});break;case"texture-data":const{data:a,textureFormat:c}=t;if(c&&c!==this.texture.format)throw new Error(`${this} mip level ${r} uses format "${c}" but texture format is "${this.texture.format}"`);this.texture.writeData(a.data,{x:0,y:0,z:i,width:a.width,height:a.height,depthOrArrayLayers:1,mipLevel:r});break;default:throw new Error("Unsupported 2D mip-level payload")}}e.length>0&&this._touch()}_checkReady(){this.isReady||k.warn(`${this} Cannot perform this operation before ready`)}_touch(){this.updateTimestamp=this.device.incrementTimestamp()}_touchGeneration(){this.generation++,this._touch()}static defaultProps={...ue.defaultProps,owner:void 0,signal:void 0,dimension:"2d",data:null,mipmaps:!1}}function PM(n){if(!n.data)return[];const e=n.width&&n.height?{width:n.width,height:n.height}:void 0,t="format"in n?n.format:void 0;switch(n.dimension){case"1d":return sm();case"2d":return Oi(0,n.data,e,t);case"3d":return om(n.data);case"2d-array":return am(n.data);case"cube":return cm(n.data);case"cube-array":return lm(n.data);default:throw new Error(`Unhandled dimension ${n.dimension}`)}}function NM(n,e,t,i){if(e.length===0)return{subresources:e,mipLevels:1,format:i.format,hasExplicitMipChain:!1};const r=new Map;for(const u of e){const h=r.get(u.z)??[];h.push(u),r.set(u.z,h)}const s=e.some(u=>u.mipLevel>0);let o=i.format,a=Number.POSITIVE_INFINITY;const c=[];for(const[u,h]of r){const f=[...h].sort((v,b)=>v.mipLevel-b.mipLevel),d=f[0];if(!d||d.mipLevel!==0)throw new Error(`DynamicTexture: slice ${u} is missing mip level 0`);const p=Jh(n,d);if(p.width!==t.width||p.height!==t.height)throw new Error(`DynamicTexture: slice ${u} base level dimensions ${p.width}x${p.height} do not match expected ${t.width}x${t.height}`);const m=Zh(d);if(m){if(o&&o!==m)throw new Error(`DynamicTexture: slice ${u} base level format "${m}" does not match texture format "${o}"`);o=m}const g=n.getMipLevelCount(p.width,p.height);let y=0;for(let v=0;v<f.length;v++){const b=f[v];if(!b||b.mipLevel!==v||v>=g)break;const x=Jh(n,b),_=Math.max(1,p.width>>v),S=Math.max(1,p.height>>v);if(x.width!==_||x.height!==S)break;const A=Zh(b);if(A&&(o||(o=A),A!==o))break;y++,c.push(b)}a=Math.min(a,y)}const l=Number.isFinite(a)?Math.max(1,a):1;return{subresources:c.filter(u=>u.mipLevel<l),mipLevels:l,format:o,hasExplicitMipChain:s}}function Zh(n){if(n.type==="texture-data")return n.textureFormat??im(n.data)}function Jh(n,e){switch(e.type){case"external-image":return n.getExternalImageSize(e.image);case"texture-data":return{width:e.data.width,height:e.data.height};default:throw new Error("Unsupported texture subresource")}}async function hc(n){if(n=await n,Array.isArray(n))return await Promise.all(n.map(hc));if(n&&typeof n=="object"&&n.constructor===Object){const e=n,t=await Promise.all(Object.values(e).map(hc)),i=Object.keys(e),r={};for(let s=0;s<i.length;s++)r[i[s]]=t[s];return r}return n}function qn(n){return n!==null&&typeof n=="object"&&"resolveTextureBinding"in n&&typeof n.resolveTextureBinding=="function"}function BM(n){return n?.type==="texture"||n?.type==="external-texture"}function um(n,e,t){const i=Tp(n,e,{ignoreWarnings:!0});return BM(i)?i:n.bindings.length===0&&t?.fallbackGroup!==void 0?{type:"texture",name:e,group:t.fallbackGroup,location:0}:null}function Qh(n,e,t){for(const[i,r]of Object.entries(e)){if(!r)continue;if(!r.format)throw new Error(`${n} GPUVector "${i}" requires a format`);const s=t.find(h=>h.name===i);if(!s)throw new Error(`${n} GPUVector "${i}" requires a Model buffer layout`);const o=s.attributes??[];if(o.length>1)throw new Error(`${n} GPUVector "${i}" does not support interleaved layouts`);const a=o[0],c=s.format??a?.format,l=hm(n,i,r.format),u=s.byteStride??l.byteLength;if(c!==r.format||u!==r.byteStride||r.rowByteLength!==l.byteLength)throw new Error(`${n} GPUVector "${i}" must match its Model buffer layout`)}}function ef(n,e){const t=Object.entries(e).filter(o=>o[1]!==void 0);if(t.length===0)return[];const[i,r]=t[0];for(const[o,a]of t){if(!a.format)throw new Error(`${n} GPUVector "${o}" requires a format`);if(hm(n,o,a.format),a.length!==r.length)throw new Error(`${n} GPUVector "${o}" rows must match "${i}" rows`);if(a.data.length!==r.data.length)throw new Error(`${n} GPUVector chunk counts must align`)}let s=0;return r.data.map((o,a)=>{const c={};for(const[u,h]of t){const f=h.data[a];if(!f||f.length!==o.length)throw new Error(`${n} GPUVector chunk ${a} row counts must align`);if(f.format!==h.format||f.byteStride!==h.byteStride||f.rowByteLength!==h.rowByteLength)throw new Error(`${n} GPUVector "${u}" chunk layout must be stable`);c[u]=f}const l={batchIndex:a,rowIndexOffset:s,rowCount:o.length,data:c};return s+=o.length,l})}function hm(n,e,t){if(t.includes("<"))throw new Error(`${n} GPUVector "${e}" requires a fixed-width scalar format`);return Rt.getVertexFormatInfo(t)}function ur(n){let e;for(const t of Object.values(n)){if(!t||"isConstant"in t)continue;let i=0;for(const r of t.data)i+=r.length;if($(i===t.length),e){$(t.length===e.length&&t.data.length===e.data.length);for(let r=0;r<t.data.length;r++)$(t.data[r].length===e.data[r].length)}else e=t}}function OM(n,e,t,i,r,s){const o=e.inputs,a=t.inputs,c=e.sourceLayouts,l=t.sourceLayouts,u=e.layouts,h=t.layouts,f=t.stepMode,d=e.batchCount,p=t.batchCount,m=Array.from({length:d},(S,A)=>e.getBatch(A)),g=Array.from({length:p},(S,A)=>t.getBatch(A)),y=tf(m),v=tf(g),b=n.vertexCount,x=n.instanceCount;let _=!0;try{const S=n.isInstanced&&t.vertexCount===void 0,A=S?d*p:Math.max(d,p);if(d===0||p===0)return!0;for(let M=0;M<A;M++){const L=S?Math.floor(M/p):Math.min(M,d-1),R=S?M%p:Math.min(M,p-1);e.setInputs(m[L],u,"vertex"),t.setInputs(g[R],h,f),i();const B=e.rowCount!==void 0?y[L]:t.vertexCount!==void 0?v[R]:0;s==="vertex"&&n.setVertexCount(Math.max(0,Math.min(e.rowCount??t.vertexCount??b,b-B))),s==="instance"&&t.instanceCount!==void 0&&n.setInstanceCount(Math.max(0,Math.min(t.instanceCount,x-v[R]))),!(!n.indexBuffer&&n.vertexCount===0||n.isInstanced&&n.instanceCount===0)&&(_=r()&&_)}}finally{e.setInputs(o,c,"vertex"),t.setInputs(a,l,f),i(),n.setVertexCount(b),n.setInstanceCount(x)}return _}function tf(n){let e=0;return n.map(t=>{const i=e;for(const r of Object.values(t))if(r&&"data"in r){e+=r.length;break}return i})}class DM{attributes={};attributeChunks={};bindings={};attributeSources;bindingSources;constructor(e){this.attributeSources=Object.entries(e.attributes??{}),this.bindingSources=Object.entries(e.bindings??{})}updateAttributes(e){let t;for(const[i,r]of this.attributeSources){const s=typeof r=="function"?r():r;$(!s.destroyed);const o=this.attributeChunks[i];let a=this.attributes[i]!==s||o?.length!==s.data.length;for(let c=0;c<s.data.length;c++){const l=s.data[c];a||=o?.[c]!==l;const u=l.buffer instanceof W?l.buffer:l.buffer.buffer;$(!l.destroyed&&!u.destroyed&&u.device===e.device&&u.usage&W.VERTEX)}a&&(t??={...this.attributes},t[i]=s)}if(t){e.setAttributeVectors(t),this.attributes=t;for(const[i,r]of Object.entries(t))this.attributeChunks[i]=r.data.slice()}}updateBindings(e){for(const[t,i]of this.bindingSources){const r=typeof i=="function"?i():i;$(!r.destroyed),"data"in r&&$(r.data.length===1);const s="data"in r?r.data[0]:r;if($(!s.destroyed),this.bindings[t]!==s){const o=e.pipeline.shaderLayout.bindings?.find(a=>a.name===t);$(o),e.setBindings({[t]:FM(e.device,s,o)}),this.bindings[t]=s}}}}function FM(n,e,t){const{type:i}=t,r=i==="texture"||i==="storage"&&"format"in t;if(e instanceof ue||e instanceof Ri){const m=e instanceof ue?e:e.texture;return $(r),$(m.device===n&&!m.destroyed),$(m.props.usage&(i==="texture"?ue.SAMPLE:ue.STORAGE)),e instanceof ue?e.view:e}const s=e,{buffer:o,byteOffset:a,length:c,byteStride:l,rowByteLength:u}=s,h=o instanceof W?o:o.buffer,f=c*l;$(!s.destroyed&&h.device===n&&!h.destroyed),$(l===u&&f>0&&f%4===0&&a>=0&&a+f<=h.byteLength);const d=i==="uniform";$(!r&&(d||i==="storage"||i==="read-only-storage"));const p=d?n.limits.minUniformBufferOffsetAlignment:n.limits.minStorageBufferOffsetAlignment;return $(!p||a%p===0),$(h.usage&(d?W.UNIFORM:W.STORAGE)),o instanceof W&&a===0&&f===o.byteLength?o:{buffer:o,offset:a,size:f}}class nf extends gt{device;id;inputs={};sourceLayouts;stepMode="vertex";claimedNames=new Set;layouts=[];buffers={};byteOffsets={};constants={};rowCount;vertexCount;instanceCount;constantBuffers={};constructor(e,t,i){super(i),this.device=e,this.id=t}setInputs(e,t,i,r=!0){if(r)ur(e);else for(const l of Object.values(e))l&&!tt(l)&&$(l.data.length===1);this.claimedNames.clear(),this.inputs=e,this.sourceLayouts=t,this.stepMode=i,this.rowCount=void 0,this.vertexCount=void 0,this.instanceCount=void 0;const s=t??Object.entries(e).flatMap(([l,u])=>u&&!tt(u)&&u.bufferLayout?[{...u.bufferLayout,name:l}]:[]),o=Object.entries(e).flatMap(([l,u])=>{if(!u||s.some(d=>d.name===l||d.attributes?.some(p=>p.attribute===l)))return[];$(u.format);const h=u.format,f=tt(u)?0:u.byteStride;return[{name:l,stepMode:i,byteStride:f,attributes:[{attribute:l,format:h,byteOffset:0}]}]}),a=[...s,...VM(e,o)];for(const[l,u]of Object.entries(e))if(u){if(!tt(u)&&!Array.isArray(u.data))throw new TypeError(`Expected a GPU vector or constant for ${l}`);!tt(u)&&r&&((a.find(d=>d.name===l||d.attributes?.some(p=>p.attribute===l))?.stepMode??i)==="instance"?($(this.instanceCount===void 0||this.instanceCount===u.length),this.instanceCount=u.length):($(this.vertexCount===void 0||this.vertexCount===u.length),this.vertexCount=u.length),this.rowCount=i==="instance"?this.instanceCount:this.vertexCount),this.claimedNames.add(l)}this.layouts=a.flatMap(l=>{const u=e[l.name],h=l.attributes??(l.format?[{attribute:l.name,format:l.format,byteOffset:0}]:[]),f=h.filter(p=>tt(e[p.attribute])),d={...l,stepMode:l.stepMode??i};return this.device.type!=="webgpu"||u&&!tt(u)&&u.bufferLayout||!f.length||f.length===h.length?[{...d,byteStride:f.length===h.length&&f.length?0:d.byteStride}]:[{...d,attributes:h.filter(p=>!tt(e[p.attribute]))},{...d,name:`${l.name}-constants`,byteStride:0,attributes:f}]}),this.buffers={},this.byteOffsets={},this.constants={};const c=new Set;for(const l of this.layouts){this.claimedNames.add(l.name);const u=l.attributes??(l.format?[{attribute:l.name,format:l.format,byteOffset:0}]:[]);for(const d of u)this.claimedNames.add(d.attribute);const h=e[l.name];if(h&&!tt(h)){const d=h.bufferLayout||!h.format?0:(u.find(p=>p.attribute===l.name)??u[0])?.byteOffset??0;this.bindVector(l.name,h,d)}let f=0;for(const d of u){const p=e[d.attribute]??(d.attribute===l.name?e[l.name]:void 0);p&&($(p.format===void 0||p.format===d.format),tt(p)?(this.constants[d.attribute]=UM(p),f=Math.max(f,(d.byteOffset??0)+p.byteLength)):this.buffers[l.name]||this.bindVector(l.name,p,d.byteOffset??0))}if(this.device.type==="webgpu"&&f&&!this.buffers[l.name]){const d=new Uint8Array(Math.ceil(f/4)*4);for(const m of u){const g=e[m.attribute];tt(g)&&d.set(new Uint8Array(g.value.buffer,g.value.byteOffset,g.byteLength),m.byteOffset??0)}let p=this.constantBuffers[l.name];if(!p||p.byteLength<d.byteLength){const m=p;p=this.adopt(this.device.createBuffer({id:`${this.id}-${l.name}-constant`,byteLength:d.byteLength,usage:W.VERTEX|W.COPY_DST|W.COPY_SRC})),this.constantBuffers[l.name]=p,m&&this.destroyResourceIfOwned(m)}p.write(d),this.buffers[l.name]=p,c.add(l.name)}}for(const[l,u]of Object.entries(this.constantBuffers))c.has(l)||(this.destroyResourceIfOwned(u),delete this.constantBuffers[l])}get batchCount(){const e=Object.values(this.inputs).find(t=>t&&!tt(t));return e&&!tt(e)?e.data.length:1}getBatch(e){return Object.fromEntries(Object.entries(this.inputs).map(([t,i])=>{if(!i||tt(i))return[t,i];const r=i.data[e];return[t,{...i,length:r?.length??0,data:r?[r]:[]}]}))}onDestroy(){this.constantBuffers={}}bindVector(e,t,i){const r=t.data[0];if(!r)return;const s=r.byteOffset-i;$(s>=0),this.buffers[e]=r.buffer,this.byteOffsets[e]=s}}function tt(n){return!!(n&&"isConstant"in n&&n.isConstant)}function UM(n){const e=Rt.getVertexFormatInfo(n.format);if(n.format==="snorm10-10-10-2"){const i=n.value[0];return new Float32Array([Math.max(-1,(i<<22>>22)/511),Math.max(-1,(i<<12>>22)/511),Math.max(-1,(i<<2>>22)/511),Math.max(-1,i>>30)])}if(n.format==="unorm10-10-10-2"){const i=n.value[0];return new Float32Array([(i&1023)/1023,(i>>>10&1023)/1023,(i>>>20&1023)/1023,(i>>>30)/3])}const t=Array.from(n.value);if(n.format==="unorm8x4-bgra"&&([t[0],t[2]]=[t[2],t[0]]),e.normalized){const i=n.value.BYTES_PER_ELEMENT*8,r=2**i-1;return new Float32Array(t.map(s=>e.signed?(s+2**(i-1))/r*2-1:s/r))}return e.integer?e.signed?new Int32Array(t):new Uint32Array(t):new Float32Array(t)}function VM(n,e){const t=[];let i,r=0;const s=[...e].sort((o,a)=>{const c=n[o.name],l=n[a.name];return(c&&!tt(c)?c.data[0]?.byteOffset??0:0)-(l&&!tt(l)?l.data[0]?.byteOffset??0:0)});for(const o of s){const a=n[o.name],c=o.attributes[0];if(tt(a)){i||(i={...o,attributes:[]},t.push(i));const u=Math.min(4,a.byteLength);r=Math.ceil(r/u)*u,i.attributes.push({...c,byteOffset:r}),r+=a.byteLength;continue}const l=t.find(u=>{const h=n[u.name];if(!h||tt(h)||!h.data.length||!a.data.length)return!1;const f=a.data[0].byteOffset-h.data[0].byteOffset;return u.stepMode===o.stepMode&&u.byteStride===o.byteStride&&f>=0&&f+a.rowByteLength<=a.byteStride&&a.data.every((d,p)=>{const m=h.data[p];return d.buffer===m.buffer&&d.byteStride===m.byteStride&&d.byteOffset-m.byteOffset===f})});if(l){const u=n[l.name];l.attributes.push({...c,byteOffset:a.data[0].byteOffset-u.data[0].byteOffset})}else t.push({...o,attributes:[...o.attributes]})}return t}function kM(n){return(Array.isArray(n)?n.length===0||typeof n[0]=="number":ArrayBuffer.isView(n)&&!(n instanceof DataView))||typeof n=="number"||typeof n=="boolean"}function GM(n,e={}){const t={bindings:{},uniforms:{}};return Object.keys(n).forEach(i=>{const r=n[i];Object.prototype.hasOwnProperty.call(e,i)||kM(r)?t.uniforms[i]=r:t.bindings[i]=r}),t}class Cl{options={disableWarnings:!1};modules;moduleUniforms;moduleBindings;directBindings={};constructor(e,t){Object.assign(this.options,t);const i=Ai(Object.values(e).filter($M));for(const r of i)e[r.name]=r;k.log(1,"Creating ShaderInputs with modules",Object.keys(e))(),this.modules=e,this.moduleUniforms={},this.moduleBindings={};for(const[r,s]of Object.entries(e))s&&(this._addModule(s),s.name&&r!==s.name&&!this.options.disableWarnings&&k.warn(`Module name: ${r} vs ${s.name}`)())}destroy(){}setProps(e){e.bindings&&Object.assign(this.directBindings,e.bindings);for(const t of Object.keys(e)){if(t==="bindings")continue;const i=t,r=e[i]||{},s=this.modules[i];if(!s)this.options.disableWarnings||k.warn(`Module ${t} not found`)();else{const o=this.moduleUniforms[i],a=this.moduleBindings[i],c=s.getUniforms?.(r,o)||r,{uniforms:l,bindings:u}=GM(c,s.uniformTypes);this.moduleUniforms[i]=rf(o,l,s.uniformTypes),this.moduleBindings[i]={...a,...u}}}}getModules(){return Object.values(this.modules)}addModules(e){const t=Ai(e);for(const i of t){const r=i.name;this.modules[r]||(this.modules[r]=i,this._addModule(i))}}getUniformValues(){return this.moduleUniforms}getBindingValues(){const e={};for(const t of Object.values(this.moduleBindings))Object.assign(e,t);return Object.assign(e,this.directBindings),e}getModuleBindingValues(e){const t=this.moduleBindings[e];return t?{...t}:{}}getDebugTable(){const e={};for(const[t,i]of Object.entries(this.moduleUniforms))for(const[r,s]of Object.entries(i))e[`${t}.${r}`]={type:this.modules[t].uniformTypes?.[r],value:String(s)};return e}_addModule(e){const t=e.name;this.moduleUniforms[t]=rf({},e.defaultUniforms||{},e.uniformTypes),this.moduleBindings[t]={}}}function rf(n={},e={},t={}){const i={...n};for(const[r,s]of Object.entries(e))s!==void 0&&(i[r]=fc(n[r],s,t[r]));return i}function fc(n,e,t){if(!t||typeof t=="string")return pr(e);if(Array.isArray(t)){if(dc(e)||!Array.isArray(e))return pr(e);const o=Array.isArray(n)&&!dc(n)?[...n]:[],a=o.slice();for(let c=0;c<e.length;c++){const l=e[c];l!==void 0&&(a[c]=fc(o[c],l,t[0]))}return a}if(!pc(e))return pr(e);const i=t,r=pc(n)?n:{},s={...r};for(const[o,a]of Object.entries(e))a!==void 0&&(s[o]=fc(r[o],a,i[o]));return s}function pr(n){return ArrayBuffer.isView(n)?Array.prototype.slice.call(n):Array.isArray(n)?dc(n)?n.slice():n.map(t=>t===void 0?void 0:pr(t)):pc(n)?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,t===void 0?void 0:pr(t)])):n}function dc(n){return ArrayBuffer.isView(n)||Array.isArray(n)&&(n.length===0||typeof n[0]=="number")}function pc(n){return!!n&&typeof n=="object"&&!Array.isArray(n)&&!ArrayBuffer.isView(n)}function $M(n){return!!n?.dependencies}const Zt=2,zM=1e4,ya="render pipeline initialization failed",HM=["stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8"];class bi extends gt{static async createAsync(e,t){const i=!Cn.getAsyncCompilation(e),r=i?Cn.beginAsyncCompilation(e):Cn.getAsyncCompilation(e);let s;try{s=new this(e,t)}finally{i&&Cn.endAsyncCompilation(e,r)}try{return i?await Promise.all(r):await s._pipelineInitialization,s}catch(o){throw s.destroy(),o}}static defaultProps={...$t.defaultProps,inferDrawCount:"no",enforceMatchingVectorLengths:!0,geometry:null,attributeVectors:void 0,graphOutputs:void 0,source:void 0,sourceLanguage:void 0,vs:null,fs:null,id:"unnamed",handle:void 0,userData:{},defines:{},modules:[],plugins:[],indexBuffer:null,indexCount:void 0,firstVertex:0,firstIndex:0,attributes:{},constantAttributes:{},bindings:{},uniforms:{},varyings:[],isInstanced:void 0,instanceCount:0,vertexCount:0,shaderInputs:void 0,pipelineFactory:void 0,shaderFactory:void 0,transformFeedback:void 0,shaderAssembler:void 0,debugShaders:void 0,disableWarnings:void 0};device;id;source;vs;fs;pipelineFactory;shaderFactory;userData={};parameters;_drawPipelineOverrides;topology;bufferLayout;isInstanced=void 0;instanceCount=0;vertexCount;indexCount;firstVertex;firstIndex;indexBuffer=null;bufferAttributes={};constantAttributes={};bindings={};vertexArray;transformFeedback=null;pipeline;shaderInputs;_uniformStore;_attributeInfos={};props;batchUniformBuffer;graphBindings;geometryVectorBindings;attributeVectorBindings;explicitBufferLayout=[];constructorDrawCounts;constructorDrawOffsets;drawingVectorBatches=!1;indexVector=null;currentAttributes={};currentAttributeByteOffsets={};_dynamicIndexBufferSource=null;_dynamicAttributeBufferSources={};_colorAttachmentFormats;_depthStencilAttachmentFormat;_pipelineNeedsUpdate="newly created";_pipelineRequest=0;_installedPipelineRequest=0;_needsRedraw="initializing";_drawBlockedReason=!1;_vertexCountSet=!1;_lastDrawTimestamp=-1;_bindingTable=[];_pipelineInitialization;get[Symbol.toStringTag](){return"Model"}toString(){return`Model(${this.id})`}constructor(e,t){super(),this.constructorDrawOffsets={firstVertex:t.firstVertex,firstIndex:t.firstIndex};const i=this.constructor.defaultProps;this.constructorDrawCounts={vertexCount:t.vertexCount??(i.vertexCount||void 0),instanceCount:t.instanceCount??(i.instanceCount||void 0)};const r=i.shaderAssembler,s=Object.hasOwn(t,"vertexCount");this.props={...i,...t,shaderAssembler:t.shaderAssembler??(r&&va(r,e.info.shadingLanguage)?r:e.info.shadingLanguage==="wgsl"?new to:new Iw)},this._vertexCountSet=s,t=this.props,this.id=t.id||Mo("model"),this.device=e,Object.assign(this.userData,t.userData),this.vertexCount=this.props.vertexCount,this.indexCount=this.props.indexCount,this.firstVertex=this.props.firstVertex,this.firstIndex=this.props.firstIndex,this.instanceCount=this.props.instanceCount,this.topology=this.props.topology,this.bufferLayout=this.props.bufferLayout,this.parameters=this.props.parameters,this._colorAttachmentFormats=this.props.colorAttachmentFormats,this.isInstanced=t.isInstanced??(t.instanceCount?!0:void 0),this.explicitBufferLayout=this.bufferLayout,this.geometryVectorBindings=new nf(e,`${this.id}-geometry`,{owner:this}),this.attributeVectorBindings=new nf(e,`${this.id}-attributes`,{owner:this});try{this._initializeProps(t);const o=AM(e),a=Xx(this.props.plugins,o.shaderLanguage),c=Yx(this.props.modules,a.modules),l=Object.fromEntries(c.map(m=>[m.name,m])),u=t.shaderInputs||new Cl(l,{disableWarnings:this.props.disableWarnings});t.shaderInputs&&a.modules.length>0&&u.addModules(a.modules),this.setShaderInputs(u);const h=gM(this.props.modules,u.getModules()),f={...a.defines,...this.props.defines};if(this.device.type==="webgl"&&(this.props._uniformBlockLayouts=mM(h)),this.props.shaderLayout=Yh(this.props.shaderLayout,h)||null,this.device.type==="webgpu"&&this.props.source){const m=this.props.shaderAssembler;$(va(m,"wgsl"));const{source:g,getUniforms:y,bindingTable:v,entryPoints:b={},shaderLayout:x}=m.assembleWGSLShader({platformInfo:o,...this.props,modules:h,defines:f,pluginInjectionTargets:a.injectionTargets,pluginInjections:a.injections,pluginVertexInputs:a.vertexInputs,pluginInterStageVariables:a.interStageVariables});this.source=g,this.props.vertexEntryPoint=b.vertex||this.props.vertexEntryPoint,this.props.fragmentEntryPoint=b.fragment||this.props.fragmentEntryPoint,this._getModuleUniforms=y,this._bindingTable=v;const _=x??e.getShaderLayout?.(this.source),S=jM(_,a.vertexInputs),A=pM(this.props.shaderLayout,S,Object.keys(a.vertexInputs));this.props.shaderLayout=Yh(A||null,h)||null}else{const m=this.props.shaderAssembler;$(va(m,"glsl"));const{vs:g,fs:y,getUniforms:v}=m.assembleGLSLShaderPair({platformInfo:o,...this.props,modules:h,defines:f,pluginInjectionTargets:a.injectionTargets,pluginInjections:a.injections,pluginVertexInputs:a.vertexInputs,pluginInterStageVariables:a.interStageVariables});this.vs=g,this.fs=y,this._getModuleUniforms=v,this._bindingTable=[]}this.pipelineFactory=t.pipelineFactory||Cn.getDefaultPipelineFactory(this.device),this.shaderFactory=t.shaderFactory||nl.getDefaultShaderFactory(this.device);const p=Cn.getAsyncCompilation(this.device);p?(this._pipelineInitialization=this._initializePipelineAsync(t),p.push(this._pipelineInitialization)):(this.pipeline=this._updatePipeline(),this._initializePipelineResources(t))}catch(o){try{bi.prototype.destroy.call(this)}finally{throw o}}}_initializeProps(e){if(e.geometry&&this.setGeometry(e.geometry),e.attributeVectors&&this.setAttributeVectors(e.attributeVectors),e.graphOutputs){$(!e.graphOutputs.attributes||!e.attributeVectors);for(const t of Object.keys(e.graphOutputs.attributes??{}))$(!e.attributes?.[t]&&!e.constantAttributes?.[t]);for(const t of Object.keys(e.graphOutputs.bindings??{}))$(!e.bindings?.[t]);this.graphBindings=new DM(e.graphOutputs),this.graphBindings.updateAttributes(this)}}_usesManagedUniformBuffer(e){return!0}async _initializePipelineAsync(e){if(await this._updatePipelineAsync(),this.destroyed)throw new Error("Model destroyed during pipeline initialization");this._initializePipelineResources(e)}_initializeAttributes(){this.applyVectorAttributes(),this.indexVector&&this.bindIndexVector()}_initializePipelineResources(e){this.vertexArray=this.adopt(this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout})),this._initializeAttributes(),e.indexBuffer&&this.setIndexBuffer(e.indexBuffer),e.indexCount!==void 0&&this.setIndexCount(e.indexCount),this.constructorDrawOffsets.firstVertex!==void 0&&(this.firstVertex=this.constructorDrawOffsets.firstVertex),this.constructorDrawOffsets.firstIndex!==void 0&&(this.firstIndex=this.constructorDrawOffsets.firstIndex),e.isInstanced!==void 0&&(this.isInstanced=e.isInstanced),this.constructorDrawCounts.instanceCount!==void 0&&this.setInstanceCount(this.constructorDrawCounts.instanceCount),this.constructorDrawCounts.vertexCount!==void 0&&this.setVertexCount(this.constructorDrawCounts.vertexCount),e.attributes&&this.setAttributes(e.attributes),e.constantAttributes&&this.setConstantAttributes(e.constantAttributes),e.bindings&&this.applyBindings(e.bindings),this.graphBindings?.updateBindings(this),e.transformFeedback&&(this.transformFeedback=e.transformFeedback)}onBeforeDestroy(){this.pipeline&&(this.pipelineFactory.release(this.pipeline),this._releasePipelineShaders(this.pipeline.vs,this.pipeline.fs??null))}needsRedraw(){this._getBindingsUpdateTimestamp()>this._lastDrawTimestamp&&this.setNeedsRedraw("contents of bound textures or buffers updated");const e=this._needsRedraw;return this._needsRedraw=!1,e}setNeedsRedraw(e){this._needsRedraw||=e}getBindingDebugTable(){return this._bindingTable}predraw(e){this._syncDynamicBuffers(),this.updateShaderInputs(e),this.pipeline=this._updatePipeline()}draw(e,t){return t?this._withDrawParameters(e,t,()=>this._draw(e)):this._draw(e)}_withDrawParameters(e,{pipelineParameters:t,renderPassParameters:i},r){const s=this._drawPipelineOverrides,o=i&&e.getParameters();try{return t&&(this._drawPipelineOverrides=s?{...s,...t}:t),i&&e.setParameters(i),r()}finally{this._drawPipelineOverrides=s,o&&e.setParameters(o)}}drawIndirect(e,t,i=0,r){return $(this.device.type==="webgpu"&&(t.usage&W.INDIRECT)!==0),r?this._withDrawParameters(e,r,()=>this._draw(e,t,i)):this._draw(e,t,i)}_draw(e,t,i=0){if(this.graphBindings&&!this.drawingVectorBatches&&(this.graphBindings.updateAttributes(this),this.graphBindings.updateBindings(this)),this.indexVector?.length===0)return this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1,!0;if(!this.drawingVectorBatches&&(this.geometryVectorBindings.batchCount!==1||this.attributeVectorBindings.batchCount!==1))return t&&$(this.geometryVectorBindings.batchCount<=1&&this.attributeVectorBindings.batchCount<=1),this.drawVectorGroups(e);if(this._drawBlockedReason&&!this._pipelineNeedsUpdate)return k.info(Zt,`>>> DRAWING ABORTED ${this.id}: ${this._drawBlockedReason}`)(),!1;const r=this._areBindingsLoading();if(r)return k.info(Zt,`>>> DRAWING ABORTED ${this.id}: ${r} not loaded`)(),!1;this._syncAttachmentFormats(e);try{e.pushDebugGroup(`${this}.predraw(${e})`),this.device.type==="webgpu"?(this.updateShaderInputs(),this._syncDynamicBuffers(),this.pipeline=this._updatePipeline()):this.predraw(this.device.commandEncoder)}finally{e.popDebugGroup()}let s,o=this.pipeline.isErrored,a;try{e.pushDebugGroup(`${this}.draw(${e})`),this._logDrawCallStart(),this.pipeline=this._updatePipeline(),o=this.pipeline.isErrored;const c=this._drawPipelineOverrides?{...this._getDrawParameters(),...this._drawPipelineOverrides}:this._getDrawParameters();!o&&this.device.type==="webgpu"&&this._drawPipelineOverrides&&(a=this.pipelineFactory.createRenderPipeline({...this.pipeline.props,parameters:this._getPipelineParameters(c)}));const l=a??this.pipeline;if(l.isErrored)k.info(Zt,`>>> DRAWING ABORTED ${this.id}: ${ya}`)(),s=!1;else{const u=this.vertexArray.getDrawValidationError();if(u)k.info(Zt,`>>> DRAWING ABORTED ${this.id}: ${u}`)(),this._drawBlockedReason=u,s=!1;else{const h=this._getCurrentShaderLayout(),f=this._getBindings(h),d=this._getBindGroups(h,f),{indexBuffer:p}=this.vertexArray,m=p?this.indexCount??(this._vertexCountSet?this.vertexCount:p.byteLength/(p.indexType==="uint32"?4:2)):void 0;e.setPipeline(l),e.setBindings(d,{_bindGroupCacheKeys:this._getBindGroupCacheKeys()}),e.setVertexArray(this.vertexArray),t?(p?e.drawIndexedIndirect(t,i):e.drawIndirect(t,i),s=!0):s=this.isInstanced===!0&&this.instanceCount===0?!0:e.draw({isInstanced:this.isInstanced,vertexCount:this.vertexCount,instanceCount:this.isInstanced?this.instanceCount:void 0,indexCount:m,firstVertex:this.firstVertex,firstIndex:this.firstIndex,transformFeedback:this.transformFeedback||void 0,uniforms:this.props.uniforms,parameters:c,topology:this.topology})}}}finally{e.popDebugGroup(),this._logDrawCallEnd(),a&&this.pipelineFactory.release(a)}return this._logFramebuffer(e),s?(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1):o?(this._needsRedraw=ya,this._drawBlockedReason=ya):this._drawBlockedReason?this._needsRedraw=this._drawBlockedReason:this._needsRedraw="waiting for resource initialization",s}setGeometry(e){e&&this.setTopology(e.topology),this.setGeometryVectors(e?.attributes??{},e?.bufferLayout),this.setIndexVector(e?.indices??null),e?.vertexCount!==void 0&&this.setVertexCount(e.vertexCount)}setGeometryVectors(e,t){t??=this.getExplicitVectorLayouts(e)??this.getExplicitVectorLayouts(e,this.geometryVectorBindings.sourceLayouts),this.validateVectorLengthPolicy(),this.props.enforceMatchingVectorLengths&&ur(e),this.props.enforceMatchingVectorLengths&&(!this.isInstanced||this.attributeVectorBindings.vertexCount!==void 0)&&ur([...Object.values(e),...Object.values(this.attributeVectorBindings.inputs)]),this.geometryVectorBindings.setInputs(e,t,"vertex",this.props.enforceMatchingVectorLengths),this.claimVectorLayouts(this.geometryVectorBindings),this.syncVectorBindings();const i=this.geometryVectorBindings.rowCount;$(i===void 0||this.attributeVectorBindings.vertexCount===void 0||i===this.attributeVectorBindings.vertexCount),this.props.inferDrawCount==="vertex"&&this.setVertexCount(i??this.attributeVectorBindings.vertexCount??0)}setAttributeVectors(e,t){t??=this.getExplicitVectorLayouts(e)??this.getExplicitVectorLayouts(e,this.attributeVectorBindings.sourceLayouts),this.isInstanced===void 0&&(t?.some(s=>s.stepMode==="instance")||Object.values(e).some(s=>s&&"data"in s&&s.bufferLayout?.stepMode==="instance"))&&(this.isInstanced=!0);const i=!this.isInstanced||Object.entries(e).some(([s,o])=>o&&"data"in o&&(t?.find(a=>a.name===s||a.attributes?.some(c=>c.attribute===s))?.stepMode??o.bufferLayout?.stepMode)==="vertex");this.validateVectorLengthPolicy(),i&&this.props.enforceMatchingVectorLengths&&ur([...Object.values(this.geometryVectorBindings.inputs),...Object.values(e)]),this.attributeVectorBindings.setInputs(e,t,this.isInstanced?"instance":"vertex",this.props.enforceMatchingVectorLengths),this.claimVectorLayouts(this.attributeVectorBindings),this.syncVectorBindings(),this.props.inferDrawCount==="instance"&&this.attributeVectorBindings.instanceCount!==void 0&&this.setInstanceCount(this.attributeVectorBindings.instanceCount);const r=this.attributeVectorBindings.vertexCount;if(r!==void 0&&this.props.inferDrawCount==="vertex"){const s=this.geometryVectorBindings.rowCount;$(s===void 0||s===r),s===void 0&&this.setVertexCount(r)}}setGPUAttributes(e,t){this.setAttributeVectors(e,t)}setIndexVector(e){e&&($(e.format==="uint8"||e.format==="uint16"||e.format==="uint32"),$(e.data.length<=1),$(e.byteStride===(e.format==="uint32"?4:e.format==="uint16"?2:1))),this.indexVector=e,this.vertexArray&&this.bindIndexVector()}bindIndexVector(){const e=this.indexVector,t=e?.data[0];if(t&&this.indexVector){const i=t.buffer instanceof Tt?t.buffer.buffer:t.buffer;$(i.indexType===this.indexVector.format&&t.byteOffset%this.indexVector.byteStride===0)}this.indexVector=null,this.setIndexBuffer(t?.buffer??null),this.indexVector=e,this.indexCount=e?.length,this.setDrawOffsets({firstVertex:t?.byteOffset??0,firstIndex:t?t.byteOffset/this.indexVector.byteStride:0})}claimVectorLayouts(e){this.explicitBufferLayout=this.explicitBufferLayout.filter(t=>!e.claimedNames.has(t.name)&&!t.attributes?.some(i=>e.claimedNames.has(i.attribute)))}getExplicitVectorLayouts(e,t=this.explicitBufferLayout){const i=new Set(Object.keys(e)),r=t.filter(s=>i.has(s.name)||s.attributes?.some(o=>i.has(o.attribute)));return r.length?r:void 0}getVectorBufferLayout(){const e=[this.geometryVectorBindings,this.attributeVectorBindings];return[...this.explicitBufferLayout.filter(i=>!e.some(r=>r.claimedNames.has(i.name)||i.attributes?.some(s=>r.claimedNames.has(s.attribute)))),...this.geometryVectorBindings.layouts,...this.attributeVectorBindings.layouts]}syncVectorBindings(){const e=this.getVectorBufferLayout();this.vertexArray?(this.applyBufferLayout(e),this.applyVectorAttributes()):this.bufferLayout=e}applyVectorAttributes(){const e=new Set(this.bufferLayout.map(t=>t.name));for(const t of Object.keys(this.currentAttributes))e.has(t)||delete this.currentAttributes[t];this.setAttributes({...this.currentAttributes,...this.geometryVectorBindings.buffers,...this.attributeVectorBindings.buffers},{byteOffsets:{...this.currentAttributeByteOffsets,...this.geometryVectorBindings.byteOffsets,...this.attributeVectorBindings.byteOffsets},disableWarnings:!0}),this.device.type==="webgl"&&this.setConstantAttributes({...this.geometryVectorBindings.constants,...this.attributeVectorBindings.constants})}setGPUVectors(e,t){const i=ef(this.id,e);$(i.length<=1),Qh(this.id,e,this.bufferLayout),i[0]&&this.setGPUData(i[0].data),this.setBatchDrawCount(i[0]?.rowCount??0,t?.count)}drawVectorGroups(e){const t=this.drawingVectorBatches,i=this._vertexCountSet;this.drawingVectorBatches=!0;try{const r=OM(this,this.geometryVectorBindings,this.attributeVectorBindings,()=>this.syncVectorBindings(),()=>bi.prototype.draw.call(this,e),this.props.inferDrawCount);return r&&(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1),r}finally{this._vertexCountSet=i,this.drawingVectorBatches=t}}drawBatches(e,t,i){return i?this._withDrawParameters(e,i,()=>this.drawExplicitBatches(e,t)):this.drawExplicitBatches(e,t)}drawExplicitBatches(e,{vectors:t,onBatch:i}){const r=ef(this.id,t);Qh(this.id,t,this.bufferLayout);for(const m of Object.keys(t))$(!t[m]||this.currentAttributes[m]);const s={...this.currentAttributes},o={...this.currentAttributeByteOffsets},a={...this.bindings},c=this.instanceCount,l=this.vertexCount,u=this.isInstanced,h=this._vertexCountSet,f=this.drawingVectorBatches,d=this.device.type==="webgpu"&&r.length?new tc(this.device,this.shaderInputs.modules):void 0;if(d&&this._uniformStore.uniformBuffers.size){this.batchUniformBuffer??=new sM(this.device,{owner:this});let m=0;for(const g of this._uniformStore.uniformBuffers.keys())m+=this.batchUniformBuffer.getAlignedByteLength(d.getUniformBufferData(g).byteLength);this.batchUniformBuffer.prepare(m*r.length)}this.drawingVectorBatches=!0;let p=!0;try{for(const m of r){this.setGPUData(m.data),this.setBatchDrawCount(m.rowCount),i?.(m);const g={};try{if(d){d.setUniforms(this.shaderInputs.getUniformValues());for(const[y,v]of this._uniformStore.uniformBuffers){const b=`${y}Uniforms`;this.bindings[b]===v&&(g[b]=v,this.applyBindings({[b]:this.batchUniformBuffer.write(d.getUniformBufferData(y))}))}}p=bi.prototype.draw.call(this,e)&&p}finally{this.applyBindings(g)}}}finally{d?.destroy(),this.setAttributes(s,{byteOffsets:o});for(const m of Object.keys(this.bindings))m in a||delete this.bindings[m];this.applyBindings(a),this.setInstanceCount(c),this.setVertexCount(l),this.isInstanced=u,this._vertexCountSet=h,this.drawingVectorBatches=f}return p}setGPUData(e){this.setAttributes(Object.fromEntries(Object.entries(e).map(([t,i])=>[t,i.buffer])),{byteOffsets:Object.fromEntries(Object.entries(e).map(([t,i])=>{const r=this.bufferLayout.find(o=>o.name===t),s=i.byteOffset-(r?.attributes?.[0]?.byteOffset??0);return $(s>=0),[t,s]}))})}validateVectorLengthPolicy(){$(this.props.enforceMatchingVectorLengths!==!1||this.props.inferDrawCount==="no")}setBatchDrawCount(e,t=this.props.inferDrawCount==="no"?"none":this.props.inferDrawCount){t==="instance"?this.setInstanceCount(e):t==="vertex"&&this.setVertexCount(e)}setTopology(e){e!==this.topology&&(this.topology=e,this._setPipelineNeedsUpdate("topology"))}setBufferLayout(e){this.explicitBufferLayout=e;const t=this.geometryVectorBindings,i=this.attributeVectorBindings,r=this.getExplicitVectorLayouts(t.inputs)??t.sourceLayouts,s=this.getExplicitVectorLayouts(i.inputs)??i.sourceLayouts;t.setInputs(t.inputs,r,"vertex",this.props.enforceMatchingVectorLengths),i.setInputs(i.inputs,s,this.isInstanced?"instance":"vertex",this.props.enforceMatchingVectorLengths),this.props.enforceMatchingVectorLengths&&(!this.isInstanced||i.vertexCount!==void 0)&&ur([...Object.values(t.inputs),...Object.values(i.inputs)]),this.claimVectorLayouts(t),this.claimVectorLayouts(i),this.applyBufferLayout(this.getVectorBufferLayout())}applyBufferLayout(e){if(e=Xh(this.pipeline.shaderLayout,e),dr(e,this.bufferLayout,-1))return;this.bufferLayout=e,this._setPipelineNeedsUpdate("bufferLayout"),this.pipeline=this._updatePipeline();const t=this.vertexArray;this.vertexArray=this.adopt(this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout})),this.destroyResourceIfOwned(t),this._dynamicAttributeBufferSources={},this.applyVectorAttributes(),this.indexBuffer&&this.vertexArray.setIndexBuffer(this.indexBuffer)}setParameters(e){dr(e,this.parameters,2)||(this.parameters=e,this.device.type==="webgl"?this.setNeedsRedraw("parameters"):this._setPipelineNeedsUpdate("parameters"))}setInstanceCount(e){this.instanceCount=e,this.isInstanced===void 0&&e>0&&(this.isInstanced=!0),this.setNeedsRedraw("instanceCount")}setVertexCount(e){this.vertexCount=e,this._vertexCountSet=!0,this.setNeedsRedraw("vertexCount")}setIndexCount(e){this.indexCount=e,this.setNeedsRedraw("indexCount")}setDrawOffsets({firstVertex:e,firstIndex:t}){this.firstVertex=e,this.firstIndex=t,this.setNeedsRedraw("drawOffsets")}setShaderInputs(e){const t=new tc(this.device,e.modules,{owner:this}),i={};try{for(const[s,o]of Object.entries(e.modules))Tl(o)&&this._usesManagedUniformBuffer(s)&&(i[`${s}Uniforms`]=t.getManagedUniformBuffer(s))}catch(s){throw t.destroy(),s}const r=this._uniformStore;if(r?.owner===this){const s=new Set(Array.from(r.uniformBuffers.values()).filter(o=>o.owner===r));for(const[o,a]of Object.entries(this.bindings)){const c=Ii(a)?a.buffer:a;c instanceof W&&s.has(c)&&delete this.bindings[o]}}this.shaderInputs=e,this._uniformStore=t,Object.assign(this.bindings,i),r&&this.destroyResourceIfOwned(r),this.setNeedsRedraw("shaderInputs")}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e),this.applyBindings(this._getShaderInputBindings()),this.setNeedsRedraw("shaderInputs")}_getShaderInputBindings(){return this.shaderInputs.getBindingValues()}setBindings(e){this.applyBindings(e)}applyBindings(e){Object.assign(this.bindings,e),this.setNeedsRedraw("bindings")}setTransformFeedback(e){this.transformFeedback=e,this.setNeedsRedraw("transformFeedback")}setIndexBuffer(e){this.indexVector&&(this.indexCount=void 0,this.firstVertex=0,this.firstIndex=0),this.indexVector=null;const t=e instanceof Tt?e.buffer:e;this._dynamicIndexBufferSource=e instanceof Tt?{source:e,generation:e.generation}:null,this.bindIndexBuffer(t),this.setNeedsRedraw("indexBuffer")}setAttributes(e,t){Object.assign(this.currentAttributes,e);for(const s of Object.keys(e))this.currentAttributeByteOffsets[s]=t?.byteOffsets?.[s]??0;this._drawBlockedReason=!1;const i=t?.disableWarnings??this.props.disableWarnings;e.indices&&k.warn(`Model:${this.id} setAttributes() - indexBuffer should be set using setIndexBuffer()`)(),this.bufferLayout=Xh(this.pipeline.shaderLayout,this.bufferLayout);const r=new dM(this.bufferLayout);for(const[s,o]of Object.entries(e)){const a=o instanceof Tt?o.buffer:o,c=r.getBufferLayout(s);if(!c){i||k.warn(`Model(${this.id}): Missing layout for buffer "${s}".`)();continue}const l=r.getAttributeNamesForBuffer(c);let u=!1;for(const h of l){const f=this._attributeInfos[h];if(f){const d=this.device.type==="webgpu"?this.vertexArray.getBufferSlot(f.bufferName):f.location;if(d===null){i||k.warn(`Model(${this.id}): Missing vertex array slot for buffer "${f.bufferName}".`)();continue}const p=t?.byteOffsets?.[s]??0;this.vertexArray.setBuffer(d,a,p),o instanceof Tt?this._dynamicAttributeBufferSources[d]={source:o,generation:o.generation,byteOffset:p}:delete this._dynamicAttributeBufferSources[d],u=!0}}!u&&!i&&k.warn(`Model(${this.id}): Ignoring buffer "${a.id}" for unknown attribute "${s}"`)()}this.setNeedsRedraw("attributes")}setConstantAttributes(e,t){for(const[i,r]of Object.entries(e)){const s=this._attributeInfos[i];s?this.vertexArray.setConstantWebGL(s.location,r):(t?.disableWarnings??this.props.disableWarnings)||k.warn(`Model "${this.id}: Ignoring constant supplied for unknown attribute "${i}"`)()}this.setNeedsRedraw("constants")}_areBindingsLoading(){for(const e of Object.values(this.bindings))if(qn(e)&&!e.isReady)return e.id;return!1}_getBindings(e=this._getCurrentShaderLayout()){const t={};for(const[i,r]of Object.entries(this.bindings)){const s=WM(i,r,e);s&&(t[i]=s)}return t}_getBindGroups(e=this._getCurrentShaderLayout(),t=this._getBindings(e)){return e.bindings.length?R1(e,t):{0:t}}_getBindGroupCacheKeys(){return{}}_getBindingsUpdateTimestamp(){let e=0;this._dynamicIndexBufferSource&&(e=Math.max(e,this._dynamicIndexBufferSource.source.updateTimestamp));for(const t of Object.values(this._dynamicAttributeBufferSources))e=Math.max(e,t.source.updateTimestamp);for(const t of Object.values(this.bindings))t instanceof Ri?e=Math.max(e,t.texture.updateTimestamp):t instanceof W||t instanceof ue||t instanceof wo||t instanceof Tt?e=Math.max(e,t.updateTimestamp):qn(t)?e=t.isReady?Math.max(e,t.updateTimestamp):1/0:Ii(t)&&(e=Math.max(e,(t.buffer instanceof Tt,t.buffer.updateTimestamp)));return e}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate||=e,this._drawBlockedReason=!1,this.setNeedsRedraw(e)}_getDrawParameters(){return this.parameters}_updatePipeline(){const e=this._preparePipelineUpdate();if(e){let t;try{t=this.pipelineFactory.createRenderPipeline(e.props)}catch(i){throw this._releasePipelineShaders(e.vertexShader,e.fragmentShader),this._pipelineNeedsUpdate="pipeline creation failed",i}this._finishPipelineUpdate(t,e.request)}return this.pipeline}async _updatePipelineAsync(){const e=this._preparePipelineUpdate();if(e){let t;try{t=await this.pipelineFactory.createRenderPipelineAsync(e.props)}catch(i){if(this._releasePipelineShaders(e.vertexShader,e.fragmentShader),!this.destroyed&&e.request<this._installedPipelineRequest)return this.pipeline;throw this._pipelineNeedsUpdate="asynchronous pipeline creation failed",i}if(this.destroyed)throw this.pipelineFactory.release(t),this._releasePipelineShaders(e.vertexShader,e.fragmentShader),new Error("Model destroyed during pipeline initialization");if(e.request<this._installedPipelineRequest)return this.pipelineFactory.release(t),this._releasePipelineShaders(e.vertexShader,e.fragmentShader),this.pipeline;this._finishPipelineUpdate(t,e.request)}return this.pipeline}bindIndexBuffer(e){this.usesWebGPUStripTopology()&&e?.indexType!==this.indexBuffer?.indexType&&this._setPipelineNeedsUpdate("stripIndexFormat"),this.indexBuffer=e,this.vertexArray.setIndexBuffer(e)}usesWebGPUStripTopology(){return this.device.type==="webgpu"&&(this.topology==="line-strip"||this.topology==="triangle-strip")}_getPipelineParameters(e=this._getDrawParameters()){const t=this.indexBuffer?.indexType;this.usesWebGPUStripTopology()&&(t==="uint16"||t==="uint32")&&(e={...e,stripIndexFormat:t});const i=this._depthStencilAttachmentFormat;if(i===!1){const{clearDepth:s,depthBias:o,depthBiasClamp:a,depthBiasSlopeScale:c,depthCompare:l,depthFormat:u,depthWriteEnabled:h,stencilBack:f,stencilCompare:d,stencilDepthFailOperation:p,stencilFailOperation:m,stencilFront:g,stencilPassOperation:y,stencilReadMask:v,stencilWriteMask:b,...x}=e;return x}const r=i&&e.depthFormat&&i!==e.depthFormat;if(this.device.type==="webgpu"&&!this.topology.startsWith("triangle")&&("depthBias"in e||"depthBiasSlopeScale"in e||"depthBiasClamp"in e)){const{depthBias:s,depthBiasSlopeScale:o,depthBiasClamp:a,...c}=e;return r&&(c.depthFormat=i),c}return r?{...e,depthFormat:i}:e}_preparePipelineUpdate(){if(!this._pipelineNeedsUpdate)return null;const e=++this._pipelineRequest;this.pipeline&&k.log(1,`GPUVectorModel ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),this._pipelineNeedsUpdate=!1;let t=null,i=null;try{t=this.shaderFactory.createShader({id:`${this.id}-vertex`,stage:"vertex",source:this.source||this.vs,debugShaders:this.props.debugShaders}),this.source?i=t:this.fs&&(i=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:"fragment",source:this.fs,debugShaders:this.props.debugShaders}))}catch(r){throw this._releasePipelineShaders(t,i),this._pipelineNeedsUpdate="shader creation failed",r}return{request:e,props:{...this.props,bindings:void 0,bufferLayout:this.bufferLayout,colorAttachmentFormats:this._colorAttachmentFormats,depthStencilAttachmentFormat:this._depthStencilAttachmentFormat===!1?void 0:this._depthStencilAttachmentFormat??this.props.depthStencilAttachmentFormat,topology:this.topology,parameters:this._getPipelineParameters(),bindGroups:void 0,vs:t,fs:i},vertexShader:t,fragmentShader:i}}_finishPipelineUpdate(e,t){const i=this.pipeline;this.pipeline=e,this._installedPipelineRequest=t,i&&(this.pipelineFactory.release(i),this._releasePipelineShaders(i.vs,i.fs??null)),this._attributeInfos=K1(e.shaderLayout,this.bufferLayout)}_releasePipelineShaders(e,t){e&&this.shaderFactory.release(e),t&&t!==e&&this.shaderFactory.release(t)}_lastLogTime=0;_logOpen=!1;_logDrawCallStart(){const e=k.level>3?0:zM;k.level<2||Date.now()-this._lastLogTime<e||(this._lastLogTime=Date.now(),this._logOpen=!0,k.group(Zt,`>>> DRAWING MODEL ${this.id}`,{collapsed:k.level<=2})())}_logDrawCallEnd(){if(this._logOpen){const e=oM(this.pipeline.shaderLayout,this.id);k.table(Zt,e)();const t=this.shaderInputs.getDebugTable();k.table(Zt,t)();const i=this._getAttributeDebugTable();k.table(Zt,this._attributeInfos)(),k.table(Zt,i)(),k.groupEnd(Zt)(),this._logOpen=!1}}_drawCount=0;_logFramebuffer(e){const t=this.device.props.debugFramebuffers;if(this._drawCount++,!t)return;const i=e.props.framebuffer;aM(e,i,{id:i?.id||`${this.id}-framebuffer`,minimap:!0})}_getAttributeDebugTable(){const e={};for(const[t,i]of Object.entries(this._attributeInfos)){const r=this.vertexArray.attributes[i.location];e[i.location]={name:t,type:i.shaderType,values:r?this._getBufferOrConstantValues(r,i.bufferDataType):"null"}}if(this.vertexArray.indexBuffer){const{indexBuffer:t}=this.vertexArray,i=t.indexType==="uint32"?new Uint32Array(t.debugData):new Uint16Array(t.debugData);e.indices={name:"indices",type:t.indexType,values:i.toString()}}return e}_getBufferOrConstantValues(e,t){const i=Mi.getTypedArrayConstructor(t);return(e instanceof W?new i(e.debugData):e).toString()}_getCurrentShaderLayout(){return this.pipeline?.shaderLayout||this.props.shaderLayout||{bindings:[]}}_syncDynamicBuffers(){if(this._dynamicIndexBufferSource&&this._dynamicIndexBufferSource.generation!==this._dynamicIndexBufferSource.source.generation){const e=this._dynamicIndexBufferSource.source.buffer;this.bindIndexBuffer(e),this._dynamicIndexBufferSource.generation=this._dynamicIndexBufferSource.source.generation,this.setNeedsRedraw("dynamic index buffer")}for(const[e,t]of Object.entries(this._dynamicAttributeBufferSources))t.generation!==t.source.generation&&(this.vertexArray.setBuffer(Number(e),t.source.buffer,t.byteOffset),t.generation=t.source.generation,this.setNeedsRedraw("dynamic attribute buffer"))}_syncAttachmentFormats(e){if(this.device.type!=="webgpu")return;const t=e.framebuffer||e.props.framebuffer,i=e.props,r=i.colorAttachmentFormats??t?.colorAttachments?.map(a=>KM(a?.texture?.format)),s=t?.depthStencilAttachment,o=i.depthStencilAttachmentFormat??(t?s?qM(s.props?.format??s.texture?.format):!1:void 0);(!dr(this._colorAttachmentFormats,r,1)||this._depthStencilAttachmentFormat!==o)&&(this._colorAttachmentFormats=r,this._depthStencilAttachmentFormat=o,this._setPipelineNeedsUpdate("attachment formats"))}}function va(n,e){return n.shaderLanguage!==void 0&&n.shaderLanguage!==e?!1:e==="glsl"?"assembleGLSLShaderPair"in n&&typeof n.assembleGLSLShaderPair=="function":"assembleWGSLShader"in n&&typeof n.assembleWGSLShader=="function"}function jM(n,e){return!n||Object.keys(e).length===0?n:{...n,attributes:n.attributes.map(t=>{const i=t.name.startsWith("_luma_")?t.name.slice(6):null;return i&&e[i]?{...t,name:i}:t})}}function WM(n,e,t){if(qn(e)){const i=um(t,n,{fallbackGroup:0});return i?e.resolveTextureBinding(i):null}return e instanceof Tt?e.buffer:Ii(e)?tm(e):e}function KM(n){return n&&!fm(n)?n:null}function qM(n){return n&&fm(n)?n:void 0}function fm(n){return HM.includes(n)}class mc extends gt{id;userData={};topology;bufferLayout=[];vertexCount;indices;attributes;constructor(e,t=[...Object.values(e.attributes),...e.indices?[e.indices]:[]]){if(super(),this.id=e.id||Mo("geometry"),this.topology=e.topology,this.indices=e.indices||null,this.attributes=e.attributes,this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout||[],this.indices&&!(this.indices.usage&W.INDEX))throw new Error("Index buffer must have INDEX usage");try{for(const i of t)this.adopt(i);e.owner!==void 0&&this.transferOwnershipTo(e.owner)}catch(i){for(const r of this.ownedResources)r.transferOwnershipTo(void 0);throw i}}getVertexCount(){return this.vertexCount}getAttributes(){return this.attributes}getIndexes(){return this.indices||null}_calculateVertexCount(e){return e.byteLength/12}}function gc(n,e,t){if(e instanceof mc)return e;const i=Ip(e),r=XM(n,i);let s={};try{const o=YM(n,i);return s=o.attributes,new mc({owner:t?.owner,topology:i.topology||"triangle-list",bufferLayout:o.bufferLayout,vertexCount:i.vertexCount,indices:r,attributes:s})}catch(o){r?.destroy();for(const a of Object.values(s))a.destroy();throw o}}function XM(n,e){if(!e.indices)return;const t=e.indices.value;return n.createBuffer({usage:W.INDEX,data:t})}function YM(n,e){const t={};try{for(const[i,r]of Object.entries(e.attributes)){const s=e.bufferLayout?.find(o=>o.name===i)?.name||Gr(i);r&&(t[s]=n.createBuffer({data:r.value,id:`${i}-buffer`}))}return{attributes:t,bufferLayout:e.bufferLayout||Cp(e.attributes),vertexCount:e.vertexCount}}catch(i){for(const r of Object.values(t))r.destroy();throw i}}class Jt extends gt{attributes;indices;topology;vertexCount;bufferLayout;constructor(e){super(e),this.attributes=e.attributes,this.indices=e.indices??null,this.topology=e.topology??"triangle-list",this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout}}function sf(n,e){const t={};for(const[a,c]of Object.entries(n.attributes)){const l=n.bufferLayout.find(d=>d.name===a),u=l?.format,h=l?.byteStride??(u?Rt.getVertexFormatInfo(u).byteLength:0),f=n.indices&&h?Math.floor(c.byteLength/h):n.vertexCount;t[a]={name:a,format:u,length:f,byteStride:h,rowByteLength:h,bufferLayout:l,data:[{buffer:c,byteOffset:0,length:f,format:u,byteStride:h,rowByteLength:h}]}}if(n.indices){const a=Math.min(...Object.values(t).map(c=>c.length));for(const[c,l]of Object.entries(t))t[c]={...l,length:a,data:l.data.map(u=>({...u,length:a}))}}const i=n.indices,r=i?.indexType==="uint32"?4:i?.indexType==="uint8"?1:2,s=i?i.byteLength/r:0,o=i?{name:"indices",format:i.indexType,length:s,byteStride:r,rowByteLength:r,data:[{buffer:i,byteOffset:0,length:s,format:i.indexType,byteStride:r,rowByteLength:r}]}:null;return new Jt({owner:e?.owner,attributes:t,indices:o,topology:n.topology,vertexCount:n.vertexCount,bufferLayout:n.bufferLayout})}class ke extends bi{static defaultProps={...bi.defaultProps,material:void 0};static createRenderExecutable(e,t,i){$(!i.graphOutputs);const r=new ke(e,{...i,bufferLayout:[...i.bufferLayout??[],...t.bufferLayout]});return{prepare(s){t.apply(r,s),r.predraw(s.commandEncoder)},encode(s){r.draw(s.renderPass)},destroy:()=>r.destroy()}}get sourceGeometry(){return this.sourceGeometryValue}constructor(e,t){const i=t.geometry===void 0?new.target.defaultProps.geometry:t.geometry;of(i);const r=i&&!(i instanceof Jt)?gc(e,i):null;try{const o=r?sf(r):i;super(e,{...t,geometry:o instanceof Jt?o:null})}catch(o){throw r&&r.owner===void 0&&r.destroy(),o}const s=r??(i instanceof Jt?i:null);s&&this.adopt(s),this._gpuGeometry=r,this.sourceGeometryValue=t.sourceGeometry??i,r&&this.setIndexCount(this.props.indexCount);try{t.bindings&&this.adoptTextureBindings(t.bindings)}catch(o){throw super.destroy(),o}}adoptTextureBindings(e){const t=[];try{for(const i of Object.values(e)){if(!(i instanceof ue))continue;const r=i.owner;this.adopt(i),r===void 0&&t.push(i)}}catch(i){for(const r of t)r.transferOwnershipTo(void 0);throw i}}_initializeProps(e){this.material=e.material||null,this._gpuGeometry=null,this.sourceGeometryValue=null,e.geometry&&super.setGeometry(e.geometry),super._initializeProps({...e,geometry:null})}_initializeAttributes(){super._initializeAttributes(),this._gpuGeometry&&super.setIndexCount(this.indexCountOverride)}onBeforeDestroy(){try{super.onBeforeDestroy()}finally{this._gpuGeometry=null,this.sourceGeometryValue=null}}setGeometry(e){of(e);const t=this.getOwnedGeometry(this._gpuGeometry??this.props.geometry),i=e&&!(e instanceof Jt)?gc(this.device,e):null,r=i?sf(i):e;try{super.setGeometry(r instanceof Jt?r:null)}catch(o){throw i&&i.owner===void 0&&i!==e&&i.destroy(),o}const s=i??(e instanceof Jt?e:null);s&&this.adopt(s),this._gpuGeometry=i,this.props.geometry=r instanceof Jt?r:null,t&&t!==this.getOwnedGeometry(s)&&t.destroy(),e instanceof Jt||super.setIndexCount(this.indexCountOverride),this.sourceGeometryValue=e}getOwnedGeometry(e){for(let t=e;t;t=t.owner)if(t.owner===this)return t}setIndexCount(e){this.indexCountOverride=e,super.setIndexCount(e)}setMaterial(e){this.material=e,this.setNeedsRedraw("material")}_usesManagedUniformBuffer(e){return!this.material?.ownsModule(e)}updateShaderInputs(e){super.updateShaderInputs(e),this.material?.updateShaderInputs(e)}_getShaderInputBindings(){const e=super._getShaderInputBindings(),t=this.material;return t?Object.fromEntries(Object.entries(e).filter(([i])=>!t.ownsBinding(i))):e}_areBindingsLoading(){const e=super._areBindingsLoading();if(e)return e;for(const t of Object.values(this.material?.bindings||{}))if(qn(t)&&!t.isReady)return t.id;return!1}_getBindGroups(e=this._getCurrentShaderLayout(),t=this._getBindings(e)){const i=super._getBindGroups(e,t);for(const[r,s]of Object.entries(this.material?.getBindingsByGroup(e)||{})){const o=Number(r);i[o]={...i[o]||{},...s}}return i}_getBindGroupCacheKeys(){const e=this.material?.getBindGroupCacheKey(3);return e?{3:e}:{}}_getBindingsUpdateTimestamp(){return Math.max(super._getBindingsUpdateTimestamp(),this.material?.getBindingsUpdateTimestamp()||0)}}function of(n){(n instanceof Jt||n instanceof mc)&&$(!n.destroyed)}class ZM extends Z1{mixer;activeClip;onUpdate;previousTimeSeconds;constructor(e,t,i={}){if(super(e),this.mixer=t,this.onUpdate=i.onUpdate,this.activeClip=e[0]?.name,i.autoplay===!1)for(const r of e)r.playing=!1,r.action.stop();else i.autoplay==="first"&&this.activeClip&&this.selectClip(this.activeClip)}setUpdateHandler(e){return this.onUpdate=e,this}setTime(e){const t=e/1e3,i=this.previousTimeSeconds===void 0?0:t-this.previousTimeSeconds;this.previousTimeSeconds=t;const r=i*this.mixer.timeScale;this.clips.forEach(s=>{if(!s.playing){s.action.stop();return}if(s.action.paused)return;s.action.resume();const o=Math.max(0,t-s.startTime)*s.speed;s.action.setTime(o-r*s.action.timeScale)}),this.mixer.update(i),this.onUpdate?.()}update(e){this.mixer.update(e),this.onUpdate?.()}selectClip(e,t={}){const i=this.clips.find(o=>o.name===e);if(!i)throw new Error(`Unknown animation clip: ${e}`);const r=this.clips.find(o=>o.name===this.activeClip),s=t.crossFadeDuration||0;for(const o of this.clips)o!==i&&!(s>0&&o===r)&&(o.playing=!1,o.action.stop());return i.playing=!0,s>0&&r&&r!==i?(r.playing=!0,r.action.crossFadeTo(i.action,s)):i.action.reset().setEffectiveWeight(1).play(),this.activeClip=e,i}}class JM extends Y1{clip;mixer;action;constructor(e,t=new rl){super({name:e.name}),this.clip=e,this.mixer=t,this.action=t.clipAction(e).play()}applyTime(e){this.action.setTime(e),this.mixer.update(0)}}function Tr(n){const e=new jn().set(1,0,0,0,1,0,n.offset[0],n.offset[1],1),t=new jn().set(Math.cos(n.rotation),-Math.sin(n.rotation),0,Math.sin(n.rotation),Math.cos(n.rotation),0,0,0,1),i=new jn().set(n.scale[0],0,0,0,n.scale[1],0,0,0,1);return Array.from(e.multiplyRight(t).multiplyRight(i))}function QM(n,e,t){return{id:t,getValue:()=>nT(n[0],e),setValue:i=>{for(const r of n)iT(r,e,i)}}}function eT(n,e,t=new Map,i){return{id:i,setValue:r=>{for(const s of n)oT(s,e,r,t)}}}function tT(n,e,t={}){return{id:t.id,getValue:()=>{const i=n[e];return Array.isArray(i)?t.component===void 0?[...i]:[i[t.component]]:typeof i=="number"?[i]:[]},setValue:i=>{if(t.component!==void 0){const r=[...n[e]||[1,1,1]];r[t.component]=i[0],n[e]=r}else n[e]=i.length===1?i[0]:[...i];t.onChange?.()}}}function nT(n,e){const i=n.shaderInputs.getUniformValues().pbrMaterial?.[e.property];return Array.isArray(i)?e.component===void 0?[...i]:[i[e.component]]:typeof i=="number"?[i]:[]}function iT(n,e,t){const i=e.component!==void 0?{[e.property]:sT(rT(n,e.property),e.component,t[0])}:{[e.property]:t.length===1?t[0]:t};n.setProps({pbrMaterial:i})}function rT(n,e){const i=n.shaderInputs.getUniformValues().pbrMaterial?.[e];return Array.isArray(i)?[...i]:[]}function sT(n,e,t){const i=[...n];return i[e]=t,i}function oT(n,e,t,i){const r=aT(i,n,e);switch(e.path){case"offset":e.component!==void 0?r.offset[e.component]=t[0]:r.offset=[t[0],t[1]];break;case"rotation":r.rotation=t[0];break;case"scale":e.component!==void 0?r.scale[e.component]=t[0]:r.scale=[t[0],t[1]];break}n.setProps({pbrMaterial:{[e.uniform]:Tr(r)}})}function aT(n,e,t){const i=n.get(e)||{};let r=i[t.textureSlot];return r||(r={offset:[...t.baseTransform.offset],rotation:t.baseTransform.rotation,scale:[...t.baseTransform.scale]},i[t.textureSlot]=r,n.set(e,i)),r}function cT(n,e){const t=()=>{const r=n.get(e);if(!r||!r.every(s=>typeof s=="number"||typeof s=="boolean"))throw new Error("Missing numeric animation property");return r},i=typeof t()[0]=="boolean";return{id:e,getValue:()=>t().map(Number),setValue:r=>{if(!n.set(e,i?[r[0]!==0]:[...r]))throw new Error("Animation property is not writable")}}}class lT{entries=new Map;set(e,t,i){let r=this.entries.get(e);r||(r=new Map,this.entries.set(e,r)),r.set(t,i)}get(e,t=0){return this.entries.get(e)?.get(t)}}class uT{bindings;gpuDriven=new Set;scenes;constructor(e){this.scenes=e.scenes,this.bindings=e.bindings,this.update()}update(){if(this.gpuDriven.size===this.bindings.length)return;const e=new Map;for(const t of this.scenes)t.preorderTraversal((i,{worldMatrix:r})=>{i instanceof Le&&e.set(i,new Q(r))});for(const t of this.bindings)if(!this.gpuDriven.has(t)){Pp({joints:t.joints,meshNode:t.node,worldMatrices:e,inverseBindMatrices:t.inverseBindMatrices,target:t.jointMatrices}),t.skinJointMatrices&&(t.skinJointMatrices instanceof W?t.skinJointMatrices.write(t.jointMatrices):t.skinJointMatrices.writeData(t.jointMatrices,{width:t.joints.length*4,height:1}));for(const i of t.models)i.model.shaderInputs.setProps({skin:t.skinJointMatrices?{jointMatrices:[],skinJointMatrices:t.skinJointMatrices}:{jointMatrices:t.jointMatrices}})}}claimGPUPalette(e){if(!this.bindings.includes(e)||!(e.skinJointMatrices instanceof W))throw new Error("GPU skinning requires an owned storage palette");if(this.gpuDriven.has(e))throw new Error("Skin palette already has a GPU producer");this.gpuDriven.add(e);let t=!1;return()=>{t||(t=!0,this.gpuDriven.delete(e))}}getBinding(e){return this.bindings.find(t=>t.node===e)}destroy(){for(const e of this.bindings)e.skinJointMatrices?.destroy()}}function hT(n,e,t){if(n.type==="webgpu")return n.createBuffer({id:`${e}-skin-joint-matrices`,byteLength:t.byteLength,usage:W.STORAGE|W.COPY_DST});const i=t.length/4;if(i>n.limits.maxTextureDimension2D)throw new Error("Skin palette exceeds the device texture width limit");return n.createTexture({id:`${e}-skin-joint-matrices`,format:"rgba32float",width:i,height:1,usage:ue.SAMPLE|ue.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}})}class fT{variants;names;activeVariant=null;bindings;constructor(e){this.variants=e.variants,this.names=this.variants.map(t=>t.name),this.bindings=e.bindings}selectVariant(e){const t=this.variants.find(i=>i.name===e);if(!t)throw new Error(`Unknown material variant: ${e}`);for(const{modelNode:i,...r}of this.bindings){const s=r.mappings.get(t.index);i.model.setMaterial(s?.material||r.defaultMaterial),i.model.setParameters(s?.parameters||r.defaultParameters)}this.activeVariant=e}resetVariant(){for(const{modelNode:e,...t}of this.bindings)e.model.setMaterial(t.defaultMaterial),e.model.setParameters(t.defaultParameters);this.activeVariant=null}}class af{scenes;bindings=new Map;cameraDepths=new Map;constructor(e){this.scenes=e.scenes;for(const t of e.bindings){const{definition:i}=t,r=new _e(i.viewDirection||[0,0,1]),s=new _e(i.up||[0,1,0]);$(r.magnitude()>0&&s.magnitude()>0),$(new _e(r).normalize().cross(new _e(s).normalize()).magnitude()>1e-6),this.bindings.set(t.node,t)}}getDrawEntries(e){const{sceneIndex:t=0,cameraId:i="default"}=e,r=this.scenes[t];$(r);const s=new Q(e.viewMatrix),o=new Q(s).invert(),a=new _e(o.getTranslation()),c=new _e(1,0,0).transformAsVector(o).normalize(),l=new _e(0,1,0).transformAsVector(o).normalize();let u=this.cameraDepths.get(i);u||(u=new Map,this.cameraDepths.set(i,u));const h=new Set,f=[],d=(p,m,g,y=0)=>{if(!p.display)return;let v=new Q(m).multiplyRight(p.matrix);const b=this.bindings.get(p),x=g||!!b?.definition.overlay;if(b?.definition.overlay&&(y=new _e(v.getTranslation()).distance(a)),b){h.add(p);const _=new _e(v.getTranslation()),S=new _e(a).subtract(_);S.magnitude()<1e-8&&S.copy([o[8],o[9],o[10]]),b.definition.rotationAxis==="y"&&(S[1]=0,S.magnitude()<1e-8&&S.copy([0,0,1])),S.normalize();let A=b.definition.rotationAxis==="y"?new _e(0,1,0):new _e(S).cross(c);A.magnitude()<1e-8&&(A=new _e(l).subtract(new _e(S).scale(l.dot(S)))),A.normalize();const M=cf(S,A),L=b.matrixAuthored?new _e(p.matrix.getScale()):new _e(p.scale);b.matrixAuthored&&p.matrix.determinant()<0&&(L[0]=-L[0]);const R=new _e(b.definition.viewDirection||[0,0,1]).multiply(L),B=new _e(b.definition.up||[0,1,0]).multiply(L),N=R.magnitude()>1e-8&&B.magnitude()>1e-8&&new _e(R).normalize().cross(new _e(B).normalize()).magnitude()>1e-8,D=cf(N?R:new _e(b.definition.viewDirection||[0,0,1]),N?B:new _e(b.definition.up||[0,1,0]));if(b.definition.scaleWithDistance){const O=Math.abs(new _e(_).transformAsPoint(s)[2]);!u.has(p)&&O>1e-8&&u.set(p,O);const C=u.get(p);C!==void 0&&L.scale(O/C)}v=new Q().translate(_).multiplyRight(M).multiplyRight(D.transpose()).scale(L)}if(p instanceof Le)for(const _ of p.children)d(_,v,x,y);else f.push({node:p,modelMatrix:v,overlay:x,distance:y,depth:-new _e(v.getTranslation()).transformAsPoint(s)[2]})};d(r,new Q,!1);for(const p of u.keys())h.has(p)||u.delete(p);return f.sort((p,m)=>Number(p.overlay)-Number(m.overlay)||(p.overlay?m.distance-p.distance||m.depth-p.depth:0)),f}resetCamera(e="default"){this.cameraDepths.delete(e)}destroy(){this.bindings.clear(),this.cameraDepths.clear()}}function cf(n,e){n=new _e(n).normalize();const t=new _e(e).cross(n).normalize();return e=new _e(n).cross(t).normalize(),new Q([t[0],t[1],t[2],0,e[0],e[1],e[2],0,n[0],n[1],n[2],0,0,0,0,1])}class dT{bindings;useByteColors;lights=[];constructor(e,t=!0){this.bindings=e,this.useByteColors=t,this.update()}update(){this.lights.length=0,this.collectLights(this.lights)}getSceneLights(e){const t=[];return e.display&&this.collectLights(t,e),t}collectLights(e,t){for(const{path:i,definition:r}of this.bindings){const s=t?i.findIndex(l=>t.children.includes(l)):0;if(s<0||s>=i.length)continue;const o=s===0?i:i.slice(s);if(o.some(l=>!l.display))continue;const a=t?new Q(t.matrix):new Q;for(const l of o)a.multiplyRight(l.matrix);const c=pT(r,a,this.useByteColors);c&&e.push(c)}}}function pT(n,e,t){const i=mT(n.color||[1,1,1],t),r=n.intensity??1;switch(n.type){case"directional":return bT(e,i,r);case"point":return gT(e,i,r,n.range);case"spot":return yT(e,i,r,n.range,n.spot);default:return}}function mT(n,e){return e?n.map(t=>t*255):Sl(n,!1)}function gT(n,e,t,i){return{type:"point",position:pm(n),color:e,intensity:t,attenuation:dm(i)}}function bT(n,e,t){return{type:"directional",direction:mm(n),color:e,intensity:t}}function yT(n,e,t,i,r={}){const s=pm(n),o=mm(n);return{type:"spot",position:s,direction:o,color:e,intensity:t,attenuation:dm(i),innerConeAngle:r.innerConeAngle??0,outerConeAngle:r.outerConeAngle??Math.PI/4}}function dm(n){return n!==void 0&&n>0?[1,0,1/(n*n)]:[1e-6,0,1]}function pm(n){return n.transformAsPoint([0,0,0])}function mm(n){return n.transformAsVector([0,0,-1])}function lf(n){if(!n.every(Number.isFinite)||Math.abs(n[3])+Math.abs(n[7])+Math.abs(n[11])>1e-7||Math.abs(n[15]-1)>1e-7)throw new Error("Expected an affine transform");const e=[Math.hypot(n[0],n[1],n[2]),Math.hypot(n[4],n[5],n[6]),Math.hypot(n[8],n[9],n[10])];if(e.every(r=>r===0))return{position:[n[12],n[13],n[14]],rotation:[0,0,0,1],scale:e};if(e.some(r=>r<1e-10))throw new Error("Singular collider transforms are unsupported");n.determinant()<0&&(e[0]=-e[0]);const t=[n[0]/e[0],n[1]/e[0],n[2]/e[0],n[4]/e[1],n[5]/e[1],n[6]/e[1],n[8]/e[2],n[9]/e[2],n[10]/e[2]];for(const[r,s]of[[0,1],[0,2],[1,2]]){const o=t[r*3]*t[s*3]+t[r*3+1]*t[s*3+1]+t[r*3+2]*t[s*3+2];if(Math.abs(o)>1e-5)throw new Error("Sheared collider transforms are unsupported")}const i=new xv().fromMatrix3(t).normalize();return{position:[n[12],n[13],n[14]],rotation:[i[0],i[1],i[2],i[3]],scale:e}}class vT{joints;constructor(e){this.joints=e}resolve(e,t){const i=new Map,r=new Map,s=(a,c,l)=>{if(i.has(a))throw new Error("Joint scene must be a tree");const u=new Q(c).multiplyRight(a.matrix),h=t.has(a)?a:l;if(i.set(a,u),r.set(a,h),a instanceof Le)for(const f of a.children)s(f,u,h)};for(const a of e)s(a,new Q,null);const o=a=>{const c=i.get(a);if(!c)throw new Error("Joint attachment is outside the scene");const l=r.get(a)??null;let u=new Q(c);if(l){const f=lf(i.get(l));u=new Q().translate(f.position).multiplyRight(new Q().fromQuaternion(f.rotation)).invert().multiplyRight(u)}const h=lf(u);return{body:l,position:h.position,orientation:h.rotation}};return this.joints.map(a=>({joint:a,first:o(a.first),second:o(a.second)}))}}const _T={name:"publishedTransforms",uniformTypes:{bodyIndex:"i32",viewProjection:"mat4x4<f32>"},defaultUniforms:{bodyIndex:-1},source:`
struct PublishedTransforms {bodyIndex:i32,viewProjection:mat4x4f}
@group(0) @binding(auto) var<uniform> publishedTransforms:PublishedTransforms;
@group(0) @binding(auto) var<storage,read> publishedBodyMatrices:array<mat4x4f>;
`,bindingLayout:[{name:"publishedBodyMatrices",group:0}]};class uf extends Le{release;constructor(e,t){super({owner:e}),this.release=t}onBeforeDestroy(){const e=this.release;this.release=null,e?.()}}class xT extends gt{root=new Le({owner:this});scenes=[];defaultSceneIndex=0;nodesByIndex=new Map;nodesById=new Map;meshesByNode=new Map;lodLevelsByNodeIndex=new Map;batches=new Map;placementAssets=new Map;instantiate(e){$(!this.destroyed&&!this.root.destroyed&&!e.destroyed);let t=this.batches.get(e);t||(t={batch:e.createBatch().transferOwnershipTo(this),count:0},this.batches.set(e,t)),t.count++;const i=new uf(this,()=>this.releasePlacement(i));return this.placementAssets.set(i,e),this.root.add(i),i}draw(e,t){const i=new Map;if(!this.root.display)return 0;for(const s of this.root.children){if(!(s instanceof uf)||!s.display)continue;const o=this.placementAssets.get(s);if(!o)continue;const a=i.get(o)??[];a.push(new Q(this.root.matrix).multiplyRight(s.matrix)),i.set(o,a)}let r=0;for(const[s,o]of i)$(!s.destroyed),r+=this.batches.get(s).batch.draw(e,o,t);return r}releasePlacement(e){const t=this.placementAssets.get(e);if(!t)return;this.placementAssets.delete(e),this.root.remove(e);const i=this.batches.get(t);--i.count===0&&(this.batches.delete(t),this.destroyResourceIfOwned(i.batch))}onDestroy(){this.placementAssets.clear(),this.batches.clear()}}function nt(n){if(Array.isArray(n))return U(n.length===4&&n.every(t=>Number.isFinite(t)&&t>=0&&t<=1),"Color must be an RGBA tuple with values from 0 to 1"),[...n];U(n.startsWith("#"),`Expected a hex color, got: ${n}`);let e=n.slice(1);return e.length===3&&(e=e.split("").map(t=>t+t).join("")),U((e.length===6||e.length===8)&&/^[0-9a-f]+$/i.test(e),`Invalid hex color: ${n}`),[parseInt(e.slice(0,2),16)/255,parseInt(e.slice(2,4),16)/255,parseInt(e.slice(4,6),16)/255,e.length===8?parseInt(e.slice(6,8),16)/255:1]}const rt={blend:!0,blendColorOperation:"add",blendColorSrcFactor:"src-alpha",blendColorDstFactor:"one-minus-src-alpha",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha",stencilReadMask:255,stencilWriteMask:0,stencilCompare:"equal"},hf=`#version 300 es
void main() {
  vec2 position = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(position * 2.0 - 1.0, 0.0, 1.0);
}`,ST=`#version 300 es
precision highp float;
uniform vec2 u_center;
uniform float u_radius;
uniform float u_opacity;
uniform vec4 u_atmosphere_color;
uniform float u_atmosphere_thickness;
out vec4 fragColor;
void main() {
  float distance = length(gl_FragCoord.xy - u_center);
  float r = distance / u_radius;
  float limb = distance - u_radius;
  float halfPixel = max(0.5, 0.5 * fwidth(limb));
  float surface = 1.0 - smoothstep(-halfPixel, halfPixel, limb);
  float halo = 0.0;
  if (u_atmosphere_thickness > 0.0) {
    halo = u_atmosphere_color.a * (1.0 - smoothstep(0.0, u_atmosphere_thickness, r - 1.0));
  }
  float light = sqrt(max(0.0, 1.0 - r * r));
  vec3 ocean = vec3(0.075, 0.16, 0.24) + light * vec3(0.08, 0.14, 0.20);
  float outside = halo * (1.0 - surface);
  float alpha = surface + outside;
  vec3 color = (ocean * surface + u_atmosphere_color.rgb * outside) / max(alpha, 1e-6);
  fragColor = vec4(color, alpha * u_opacity);
}`,wT=`#version 300 es
precision highp float;
uniform vec2 u_center;
uniform float u_radius;
uniform vec3 u_sun_direction;
uniform float u_ambient;
uniform float u_softness;
uniform float u_opacity;
out vec4 fragColor;
void main() {
  vec2 offset = gl_FragCoord.xy - u_center;
  float distance = length(offset);
  float limb = distance - u_radius;
  float halfPixel = max(0.5, 0.5 * fwidth(limb));
  float surface = 1.0 - smoothstep(-halfPixel, halfPixel, limb);
  float r = distance / u_radius;
  vec3 normal = normalize(vec3(offset / u_radius, sqrt(max(0.0, 1.0 - r * r))));
  float d = dot(normal, u_sun_direction);
  float shade = mix(u_ambient, 1.0, smoothstep(-u_softness, u_softness, d));
  fragColor = vec4(0.0, 0.0, 0.0, surface * (1.0 - shade) * u_opacity);
}`;class MT{constructor(e,t,i){this.lighting=i,this.lightingModel=null,this.device=e,this.atmosphereThickness=t?Math.max(0,t.thickness??.04):0,this.atmosphereColor=t?nt(t.color??"#76b8ff"):[0,0,0,0],this.atmosphereColor[3]*=Math.max(0,Math.min(1,t?.opacity??.65)),this.model=new ke(e,{id:"l7-globe-surface",vs:hf,fs:ST,topology:"triangle-list",vertexCount:3,parameters:{...rt,depthWriteEnabled:!1}})}draw(e,t){const[i,r]=t.centerPixel;this.model.props.uniforms={u_center:[i,t.height-r],u_radius:t.radius,u_atmosphere_color:this.atmosphereColor,u_atmosphere_thickness:this.atmosphereThickness,u_opacity:1-t.mercatorWeight},this.model.draw(e)}setLighting(e){this.lighting=e}drawLighting(e,t){if(!this.lighting)return;const[i,r]=t.centerPixel,s=nn(this.lighting.sun);this.lightingModel??=new ke(this.device,{id:"l7-globe-lighting",vs:hf,fs:wT,topology:"triangle-list",vertexCount:3,parameters:{...rt,depthWriteEnabled:!1}}),this.lightingModel.props.uniforms={u_center:[i,t.height-r],u_radius:t.radius,u_sun_direction:t.worldDirectionToView(s),u_ambient:Math.max(0,Math.min(1,this.lighting.ambient??.06)),u_softness:Math.max(.01,this.lighting.softness??.12),u_opacity:1-t.mercatorWeight},this.lightingModel.draw(e)}destroy(){this.model.destroy(),this.lightingModel?.destroy()}}function TT(n){const e=n.props.requiredFeatures?.filter(t=>!n.features.has(t));if(e?.length)throw n.destroy(),new Error(`Missing required features: ${e.join(", ")}`)}const AT={WEBGL_depth_texture:{UNSIGNED_INT_24_8_WEBGL:34042},OES_element_index_uint:{},OES_texture_float:{},OES_texture_half_float:{HALF_FLOAT_OES:5131},EXT_color_buffer_float:{},OES_standard_derivatives:{FRAGMENT_SHADER_DERIVATIVE_HINT_OES:35723},EXT_frag_depth:{},EXT_blend_minmax:{MIN_EXT:32775,MAX_EXT:32776},EXT_shader_texture_lod:{}},CT=n=>({drawBuffersWEBGL(e){return n.drawBuffers(e)},COLOR_ATTACHMENT0_WEBGL:36064,COLOR_ATTACHMENT1_WEBGL:36065,COLOR_ATTACHMENT2_WEBGL:36066,COLOR_ATTACHMENT3_WEBGL:36067}),IT=n=>({VERTEX_ARRAY_BINDING_OES:34229,createVertexArrayOES(){return n.createVertexArray()},deleteVertexArrayOES(e){return n.deleteVertexArray(e)},isVertexArrayOES(e){return n.isVertexArray(e)},bindVertexArrayOES(e){return n.bindVertexArray(e)}}),ET=n=>({VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE:35070,drawArraysInstancedANGLE(...e){return n.drawArraysInstanced(...e)},drawElementsInstancedANGLE(...e){return n.drawElementsInstanced(...e)},vertexAttribDivisorANGLE(...e){return n.vertexAttribDivisor(...e)}});function LT(n=!0){const e=HTMLCanvasElement.prototype;if(!n&&e.originalGetContext){e.getContext=e.originalGetContext,e.originalGetContext=void 0;return}e.originalGetContext=e.getContext,e.getContext=function(t,i){if(t==="webgl"||t==="experimental-webgl"){const r=this.originalGetContext("webgl2",i);return r instanceof HTMLElement&&RT(r),r}return this.originalGetContext(t,i)}}function RT(n){n.getExtension("EXT_color_buffer_float");const e={...AT,WEBGL_disjoint_timer_query:n.getExtension("EXT_disjoint_timer_query_webgl2"),WEBGL_draw_buffers:CT(n),OES_vertex_array_object:IT(n),ANGLE_instanced_arrays:ET(n)},t=n.getExtension.bind(n);n.getExtension=function(r){const s=t(r);return s||(r in e?e[r]:null)};const i=n.getSupportedExtensions;n.getSupportedExtensions=function(){return(i.apply(n)||[])?.concat(Object.keys(e))}}let ff=!1;async function PT(){{Il();return}}function nP(n,e){return Il(),n}async function NT(n){{Il();return}}function iP(n){return null}function Il(){ff||(ff=!0,k.warn("Import @luma.gl/core/webgl-debug before enabling WebGL debugging.")())}const er=1;class BT extends Qv{type="webgl";enforceWebGL2(e){LT(e)}isSupported(){return typeof WebGL2RenderingContext<"u"}isDeviceHandle(e){return typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext?!0:(typeof WebGLRenderingContext<"u"&&e instanceof WebGLRenderingContext&&k.warn("WebGL1 is not supported",e)(),!1)}async attach(e,t={}){const{WebGLDevice:i}=await Eu(async()=>{const{WebGLDevice:o}=await import("./webgl-device-C84rdWEK.js");return{WebGLDevice:o}},__vite__mapDeps([0,1]));if(e instanceof i)return e;const r=i.getDeviceFromContext(e);if(r)return r;if(!OT(e))throw new Error("Invalid WebGL2RenderingContext");t=df(t),await pf(t);const s=t.createCanvasContext===!0?{}:t.createCanvasContext;return new i({...t,_handle:e,createCanvasContext:{canvas:e.canvas,autoResize:!1,...s}})}async create(e={}){const{WebGLDevice:t}=await Eu(async()=>{const{WebGLDevice:i}=await import("./webgl-device-C84rdWEK.js");return{WebGLDevice:i}},__vite__mapDeps([0,1]));e=df(e),await pf(e);try{const i=new t(e);TT(i),k.groupCollapsed(er,`WebGLDevice ${i.id} created`)();const r=`${i._reused?"Reusing":"Created"} device with WebGL2 ${i.props.debug?"debug ":""}context: ${i.info.vendor}, ${i.info.renderer} for canvas: ${i.canvasContext.id}`;return k.probe(er,r)(),k.table(er,i.info)(),i}finally{k.groupEnd(er)(),k.info(er,"%cWebGL call tracing: luma.log.set('debug-webgl') ","color: white; background: blue; padding: 2px 6px; border-radius: 3px;")()}}}function OT(n){return typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext?!0:!!(n&&typeof n.createVertexArray=="function")}const DT=new BT;function df(n){return{...n,debug:n.debug??Ws.defaultProps.debug,debugWebGL:n.debugWebGL??Ws.defaultProps.debugWebGL,debugSpectorJS:n.debugSpectorJS??!!k.get("debug-spectorjs")}}async function pf(n){const e=[];(n.debugWebGL||n.debug)&&e.push(PT()),n.debugSpectorJS&&e.push(NT());const t=await Promise.allSettled(e);for(const i of t)i.status==="rejected"&&k.error(`Failed to initialize debug libraries ${i.reason}`)()}class El{constructor(e,t){this.clearColor=t,this.device=e}static async create(e,t="#00000000"){const[i,r,s,o]=nt(t),a=await u_.createDevice({type:"webgl",adapters:[DT],webgl:{stencil:!0,premultipliedAlpha:!0},createCanvasContext:{canvas:e,useDevicePixels:!1,autoResize:!1}});return new El(a,[i*o,r*o,s*o,o])}render(e){const t=this.device.beginRenderPass({clearColor:this.clearColor,clearStencil:0});e(t),t.end()}}class FT{constructor(e){this.map=e,this.listeners=new Set,this.onMove=()=>{const t=this.getCameraState();for(const i of this.listeners)i(t)},this.map.on("move",this.onMove)}getCameraState(){const e=this.map.getCenter();return{longitude:e.lng,latitude:e.lat,zoom:this.map.getZoom(),bearing:this.map.getBearing(),pitch:this.map.getPitch()}}getCanvas(){return this.map.redraw?.(),this.map.getCanvas?.()}createViewport(e,t,i){return new mt(this.getCameraState(),e,t,i,this.map.getRenderWorldCopies?.()??!0)}setCameraState(e){U(this.map.jumpTo,"Basemap does not support camera updates");const{longitude:t,latitude:i,zoom:r,bearing:s,pitch:o}={...this.getCameraState(),...e};this.map.jumpTo({center:[t,i],zoom:r,bearing:s,pitch:o})}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){this.map.off("move",this.onMove),this.listeners.clear()}}const mf=512,UT=Math.PI*2;class VT extends mt{constructor(e,t,i,r,s){super(t,i,r,s),this.map=e,this.customViewProjection=t.pitch>0?this.buildViewProjection(t):null}get viewProjectionMatrix(){return this.customViewProjection??super.viewProjectionMatrix}project(e){const t=this.map.lngLatToContainer?.(e);if(!t)return super.project(e);const i=t.getX?.()??t.x,r=t.getY?.()??t.y;return typeof i=="number"&&typeof r=="number"?[i*this.dpr,r*this.dpr]:super.project(e)}unproject(e){const t=super.unproject(e),i=this.map.containerToLngLat?.([e[0]/this.dpr,e[1]/this.dpr]);if(!i)return t;const r=i.getLng?.()??i.lng,s=i.getLat?.()??i.lat;if(typeof r!="number"||typeof s!="number")return t;const o=Math.round((t[0]-r)/360);return[r+o*360,s]}buildViewProjection(e){const t=this.map.customCoords;if(!t)return null;try{const r=[e.longitude,e.latitude,0],s=[e.longitude+.01,e.latitude,0],o=[e.longitude,e.latitude+.01,0],[a,c,l]=t.lngLatsToCoords([r,s,o]),[u,h]=this.mercatorWorld(e.longitude,e.latitude),[f]=this.mercatorWorld(e.longitude+.01,e.latitude),[,d]=this.mercatorWorld(e.longitude,e.latitude+.01),p=[(c[0]-a[0])/(f-u),(c[1]-a[1])/(f-u),0],m=[(l[0]-a[0])/(d-h),(l[1]-a[1])/(d-h),0],g=[0,0,1/this.unitsPerMeter],y=[a[0]-p[0]*u-m[0]*h,a[1]-p[1]*u-m[1]*h,0],v=new Q([p[0],p[1],p[2],0,m[0],m[1],m[2],0,g[0],g[1],g[2],0,y[0],y[1],y[2],1]),b=t.getCameraParams();return Array.from(new Q().perspective({fovy:b.fov*Math.PI/180,aspect:this.width/this.height,near:b.near,far:b.far}).multiplyRight(new Q().lookAt({eye:b.position,center:b.lookAt,up:b.up})).multiplyRight(v).toArray())}catch{return null}}mercatorWorld(e,t){const i=Math.max(-85.05112878,Math.min(85.05112878,t));return[(e/360+.5)*mf,(.5+Math.asinh(Math.tan(i*Math.PI/180))/UT)*mf]}}const gf=1;class kT{constructor(e){this.map=e,this.datum="gcj02",this.listeners=new Set,this.events=["mapmove","dragging","zoomchange","rotatechange","pitchchange"],this.onChange=()=>{const i=this.getCameraState();for(const r of this.listeners)r(i)};const t=this.map.customCoords;if(t){const i=this.map.getCenter();t.setCenter(t.lngLatsToCoords([[i.lng,i.lat]])[0])}for(const i of this.events)this.map.on(i,this.onChange)}createViewport(e,t,i){return new VT(this.map,this.getCameraState(),e,t,i)}getCameraState(){const e=this.map.getCenter();return{longitude:e.lng,latitude:e.lat,zoom:this.map.getZoom()-gf,bearing:this.map.getRotation(),pitch:this.map.getPitch()}}getCanvas(){return this.map.getContainer().querySelector("canvas.amap-layer")??void 0}setCameraState(e){const{longitude:t,latitude:i,zoom:r}={...this.getCameraState(),...e},s=e.longitude!==void 0||e.latitude!==void 0||e.zoom!==void 0;U((!s||this.map.setZoomAndCenter)&&(e.bearing===void 0||this.map.setRotation)&&(e.pitch===void 0||this.map.setPitch),"Basemap does not support camera updates"),s&&this.map.setZoomAndCenter?.(r+gf,[t,i],!0),e.bearing!==void 0&&this.map.setRotation?.(e.bearing,!0),e.pitch!==void 0&&this.map.setPitch?.(e.pitch,!0)}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){for(const e of this.events)this.map.off(e,this.onChange);this.listeners.clear()}}const bf=1.75;class GT{constructor(e){this.map=e,this.datum="bd09",this.listeners=new Set,this.events=["update","moveend","zoomend"],this.onChange=()=>{const t=this.getCameraState();for(const i of this.listeners)i(t)};for(const t of this.events)e.addEventListener(t,this.onChange)}getCameraState(){const{lng:e,lat:t}=this.map.getCenter();return{longitude:e,latitude:t,zoom:this.map.getZoom()-bf,bearing:(360-this.map.getHeading())%360,pitch:this.map.getTilt()}}createViewport(e,t,i){return new mt(this.getCameraState(),e,t,i,!0,35)}setCameraState(e){const t={noAnimation:!0};if(e.longitude!==void 0||e.latitude!==void 0){const{lng:i,lat:r}=this.map.getCenter(),s=this.map.getContainer().ownerDocument.defaultView;this.map.setCenter(new s.BMapGL.Point(e.longitude??i,e.latitude??r),t)}e.zoom!==void 0&&this.map.setZoom(e.zoom+bf,t),e.bearing!==void 0&&this.map.setHeading((360-e.bearing)%360,t),e.pitch!==void 0&&this.map.setTilt(e.pitch,t)}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){for(const e of this.events)this.map.removeEventListener(e,this.onChange);this.listeners.clear()}}const yf=1;class $T{constructor(e){this.map=e,this.datum="gcj02",this.listeners=new Set,this.events=["drag","pan","rotate","pitch","zoom"],this.onChange=()=>{const t=this.getCameraState();for(const i of this.listeners)i(t)};for(const t of this.events)e.on(t,this.onChange)}getCameraState(){const{lng:e,lat:t}=this.map.getCenter();return{longitude:e,latitude:t,zoom:this.map.getZoom()-yf,bearing:(360-this.map.getRotation())%360,pitch:this.map.getPitch()}}createViewport(e,t,i){return new mt(this.getCameraState(),e,t,i,!0,30)}setCameraState(e){if(e.longitude!==void 0||e.latitude!==void 0){const{lng:t,lat:i}=this.map.getCenter(),r=this.map.getContainer().ownerDocument.defaultView;this.map.setCenter(new r.TMap.LatLng(e.latitude??i,e.longitude??t))}e.zoom!==void 0&&this.map.setZoom(e.zoom+yf),e.bearing!==void 0&&this.map.setRotation((360-e.bearing)%360),e.pitch!==void 0&&this.map.setPitch(e.pitch)}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){for(const e of this.events)this.map.off(e,this.onChange);this.listeners.clear()}}const vf=1;class zT{constructor(e){this.map=e,this.listeners=new Set,this.onChange=()=>{const s=this.getCameraState();for(const o of this.listeners)o(s)},this.getCameraState();const t=e.getDiv().ownerDocument.defaultView,{OverlayView:i,Point:r}=t.google.maps;this.Point=r,this.overlay=new i,this.overlay.onAdd=()=>{},this.overlay.onRemove=()=>{},this.overlay.draw=this.onChange,this.overlay.setMap(e),this.subscriptions=["idle","heading_changed","tilt_changed"].map(s=>e.addListener(s,this.onChange))}getCameraState(){const e=this.map.getCenter(),t=this.map.getZoom();return U(e&&t!==void 0,"Google Maps requires center and zoom"),{longitude:e.lng(),latitude:e.lat(),zoom:t-vf,bearing:this.map.getHeading()??0,pitch:this.map.getTilt()??0}}createViewport(e,t,i){const r=this.getCameraState(),s=this.overlay.getProjection();if(s&&r.bearing===0&&r.pitch===0){const o=e/i/2,a=t/i/2,c=64,l=s.fromContainerPixelToLatLng(new this.Point(o,a),!0),u=s.fromContainerPixelToLatLng(new this.Point(o+c,a),!0);if(l&&u){const h=u.lng()-l.lng();h>0&&(r.longitude=l.lng(),r.latitude=l.lat(),r.zoom=Math.log2(c*360/(512*h)))}}return new mt(r,e,t,i)}setCameraState(e){const{longitude:t,latitude:i,zoom:r,bearing:s,pitch:o}=e,a={};if(t!==void 0||i!==void 0){const c=this.getCameraState();a.center={lng:t??c.longitude,lat:i??c.latitude}}r!==void 0&&(a.zoom=r+vf),s!==void 0&&(a.heading=s),o!==void 0&&(a.tilt=o),this.map.moveCamera(a)}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){this.overlay.setMap(null);for(const e of this.subscriptions)e.remove();this.listeners.clear()}}function HT(n,e,t,i,{longitude:r,latitude:s}){const o=n.unproject(t),a=e.unproject(i);if(![...o,...a].every(Number.isFinite))return{};if(!n.projection){const[l,u]=ct(o),[h,f]=ct(a);if(!_f(n,l,u)||!_f(e,h,f))return{};const[d,p]=ct([r,s]);return[r,s]=In([d+l-h,p+u-f]),{longitude:r,latitude:s}}let c=o[0]-a[0];return n.projection==="globe"&&(c-=360*Math.round(c/360)),{longitude:r+c,latitude:s+o[1]-a[1]}}function _f(n,e,t){const i=n.viewProjectionMatrix;return t>=0&&t<=512&&i[3]*e+i[7]*t+i[15]>0}function jT([[n,e],[t,i]],r,[s,o,a,c]){const l=r.width/r.dpr,u=r.height/r.dpr;if(r.projection!=="cartesian"&&t<n&&(t+=360),!r.projection){const g=new Wa({width:l,height:u}).fitBounds([[n,e],[t,i]],{padding:{top:s,right:o,bottom:a,left:c}});return{longitude:g.longitude,latitude:g.latitude,zoom:g.zoom,bearing:0,pitch:0}}const h={longitude:(n+t)/2,latitude:(e+i)/2,zoom:0,bearing:0,pitch:0};let f=l-c-o,d=u-s-a,p=t-n,m=i-e;if(r.projection==="globe"){const[g,y]=r instanceof ht?r.centerPixel.map(b=>b/r.dpr):[l/2,u/2];f=2*Math.min(g-c,l-o-g),d=2*Math.min(y-s,u-a-y);const v=new ht(h,l,u,1);if(t-n>180||i-e>=180)p=m=2*v.radius;else{p=m=0;for(const b of[n,h.longitude,t])for(const x of[e,h.latitude,i]){const[_,S]=v.project([b,x]);p=Math.max(p,2*Math.abs(_-l/2)),m=Math.max(m,2*Math.abs(S-u/2))}}}if(h.zoom=Math.min(24,Math.log2(Math.min(Math.max(1,f)/p,Math.max(1,d)/m))),r.projection==="cartesian"){const g=2**h.zoom;h.longitude-=(c-o)/(2*g),h.latitude+=(s-a)/(2*g)}return h}function xf(n,e){const t=e-n;return t-360*Math.round(t/360)}function WT(n,e,t,i,r,s,o,a,c=!0){const l=_=>_*_*(3-2*_),u=l(r),h=(_,S)=>_+(S-_)*u,f=_=>Math.log2(2*Math.PI*Math.min(s,o)*ip*Math.max(.087,Math.cos(_*Math.PI/180))/(512*a)),d=h(n.latitude,e.latitude),[p,m]=n.globeOffset??[0,0],[g,y]=e.globeOffset??[0,0],v=h(n.zoom+(t==="globe"?f(n.latitude):0),e.zoom+(i==="globe"?f(e.latitude):0)),b=i==="mercator"?(r-.5)*2:(.5-r)*2,x=t===i?+(i==="mercator"):l(Math.max(0,Math.min(1,b)));return{camera:{longitude:c?n.longitude+xf(n.longitude,e.longitude)*u:h(n.longitude,e.longitude),latitude:d,zoom:t===i?h(n.zoom,e.zoom):v-f(d),bearing:n.bearing+xf(n.bearing,e.bearing)*u,pitch:h(n.pitch,e.pitch),...(n.globeOffset||e.globeOffset)&&{globeOffset:[h(p,g),h(m,y)]}},mercatorZoom:v,mercatorWeight:x}}class mr{constructor(e,t,i=!0,r,s={}){this.state=e,this.mode=t,this.wrapLongitude=i,this.cartesian=r,this.limits=s,this.listeners=new Set,this.flightFrame=0;const o=r?.metersPerUnit;U((s.minZoom??-1/0)<=(s.maxZoom??1/0),"minZoom must not exceed maxZoom"),U(o===void 0||o>0&&Number.isFinite(o)&&Number.isFinite(1/o),"metersPerUnit and its reciprocal must be positive and finite"),this.setCameraState(e)}getCameraState(){const{globeOffset:e}=this.state;return{...this.state,...e&&{globeOffset:[...e]}}}setProjection(e){U(this.mode!=="cartesian","Cartesian views cannot switch to a geographic projection");const t=e==="globe"?"globe":"none";t===this.mode&&!this.finishFlight||(this.stopFlight(),this.mode=t,this.updateCamera({}))}setCameraState(e){this.stopFlight(),this.updateCamera(e)}constrainGestureZoom(e){const{minZoom:t,maxZoom:i}=this.limits,r=Math.max(t??-10,Math.min(i??24,e));return Math.min(i??1/0,r)}flyTo({projection:e,duration:t=1800,...i},r){U(this.mode!=="cartesian","flyTo requires a built-in geographic view"),this.stopFlight();const s=this.mode==="globe"?"globe":"mercator",o=e??s,a=this.state,c=this.constrainCamera({...a,...i},o==="globe"?"globe":"none"),l=performance.now();return new Promise(u=>{this.finishFlight=u;const h=f=>{const d=t>0?Math.min(1,(f-l)/t):1;if(d===1){this.stopFlight(!0),this.mode=o==="globe"?"globe":"none",this.updateCamera(c);return}const{camera:p,mercatorZoom:m,mercatorWeight:g}=WT(a,c,s,o,d,...r(),!this.limits.maxBounds);this.mode=s===o&&o==="mercator"?"none":"globe",this.morph=g>0&&this.mode==="globe"?{mercatorZoom:m,mercatorWeight:g}:void 0,this.flightFrame=requestAnimationFrame(h),this.updateCamera(p)};t>0?this.flightFrame=requestAnimationFrame(h):h(l)})}destroy(){this.stopFlight(),this.listeners.clear()}stopFlight(e=!1){this.flightFrame&&cancelAnimationFrame(this.flightFrame),this.flightFrame=0,this.morph=void 0;const t=this.finishFlight;this.finishFlight=void 0,t?.(e)}constrainCamera(e,t){const{minZoom:i=-1/0,maxZoom:r=1/0,maxBounds:s=this.cartesian?.maxBounds}=this.limits;if(e.zoom=Math.max(i,Math.min(r,e.zoom)),s){const[[o,a],[c,l]]=s;e.longitude=Math.max(o,Math.min(c,e.longitude)),e.latitude=Math.max(a,Math.min(l,e.latitude))}if(t!=="cartesian"){const o=t==="globe"?90:85.05112878;e.latitude=Math.max(-o,Math.min(o,e.latitude))}return t==="none"&&!this.wrapLongitude&&(e.longitude=Math.max(-180,Math.min(180,e.longitude))),e.pitch=Math.max(0,Math.min(85,e.pitch)),e.globeOffset&&(e.globeOffset=[...e.globeOffset]),e}updateCamera(e){this.state=this.constrainCamera({...this.state,...e},this.mode);for(const t of this.listeners)t(this.getCameraState())}createViewport(e,t,i,r=this.state){switch(this.mode){case"cartesian":return new Bv(r,e,t,i,this.cartesian?.metersPerUnit);case"globe":{const s=this.morph,o=s&&new mt({...r,zoom:s.mercatorZoom},e,t,i,this.wrapLongitude);return new ht(r,e,t,i,o,s?.mercatorWeight,!!this.finishFlight)}case"none":return new mt(r,e,t,i,this.wrapLongitude)}}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}}const xs={longitude:0,latitude:0,zoom:3,bearing:0,pitch:0};function KT(n){const e=n;return typeof e?.getCameraState=="function"&&typeof e?.onCameraChange=="function"}function Sf(n){let e;return jc(n)?e=new zT(n):Dd(n)?e=new GT(n):Fd(n)?e=new $T(n):Bd(n)?e=new FT(n):e=new kT(n),{provider:e,instance:n,ownsProvider:!0}}async function qT(n,e,t){if(!e)return{provider:new mr(xs,"none",void 0,void 0,t),instance:null,ownsProvider:!0,navigation:{}};if(KT(e))return{provider:e,instance:null,ownsProvider:!1};if($a(e))return Sf(e);if(typeof e=="function"){const i=await e(n);return U($a(i),"Basemap factory must return a supported basemap instance"),Sf(i)}if(e.type==="none"||e.type==="cartesian"||e.type==="globe")return{provider:new mr({longitude:e.center?.[0]??xs.longitude,latitude:e.center?.[1]??xs.latitude,zoom:e.zoom??(e.type==="none"?xs.zoom:0),bearing:e.bearing??0,pitch:e.pitch??0,...e.type==="globe"&&e.globeOffset&&{globeOffset:e.globeOffset}},e.type,e.type==="none"?e.wrapLongitude:void 0,e.type==="cartesian"?e:void 0,t),backgroundColor:e.type==="none"?e.backgroundColor:void 0,atmosphere:e.type==="globe"&&e.atmosphere?e.atmosphere===!0?{}:e.atmosphere:void 0,lighting:e.type==="globe"?e.lighting:void 0,instance:null,ownsProvider:!0,navigation:e};U(!1,"Invalid map input: expected a basemap factory, instance, CameraProvider, or none/cartesian/globe config")}class Eo{constructor(e){this.host=document.createElement("div"),this.id=e.id,this.type=e.type,this.config={...e}}get options(){return this.config}update(e){const t=this.config;this.config={...t,...e,id:this.id,type:this.type},this.onUpdate(t)}destroy(){this.host.remove()}}const XT=`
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
.l7-control-host, .l7-popup, .l7-scale { z-index: 1; }
.l7-marker { position: absolute; width: max-content; pointer-events: auto;
  transform: translate(var(--l7-anchor-x, -50%), var(--l7-anchor-y, -50%)); }
.l7-marker[data-anchor$='left'] { --l7-anchor-x: 0%; }
.l7-marker[data-anchor$='right'] { --l7-anchor-x: -100%; }
.l7-marker[data-anchor^='top'] { --l7-anchor-y: 0%; }
.l7-marker[data-anchor^='bottom'] { --l7-anchor-y: -100%; }
.l7-marker[data-clickable] { cursor: pointer; }
.l7-marker[data-draggable] { cursor: grab; touch-action: none; user-select: none; }
.l7-marker[data-dragging] { cursor: grabbing; }
.l7-marker:focus-visible { outline: 2px solid #1764d5; outline-offset: 2px; }
.l7-marker-pin { display: block; pointer-events: none; }
`;function wf(n){const e=document.createElement("div");e.className="l7-ui";const t=document.createElement("style");t.textContent=XT,e.append(t);for(const i of["pointerdown","mousedown","click","dblclick","contextmenu","touchstart","wheel"])e.addEventListener(i,r=>r.stopPropagation());return n.append(e),e}const YT={pin:"M12 12h.01",flag:"M8 17V7m0 1c3-3 5 3 9 0v6c-4 3-6-3-9 0",car:"m6 11 1.5-3.5h9L18 11m-12 0h12v5H6zm1 5v1.5m10-1.5v1.5M9 13.5h.01m5.99 0h.01",parking:"M9.5 17.5v-10H13a3 3 0 0 1 0 6H9.5",restaurant:"M6.5 7v4a2.5 2.5 0 0 0 5 0V7M9 7v10.5M17 7c-2.5 1-3 4-3 6h3m0-6v10.5"};function ZT(n="pin",e="#1764d5",t=24){const i="http://www.w3.org/2000/svg",r=document.createElementNS(i,"svg");r.classList.add("l7-marker-pin"),r.setAttribute("aria-hidden","true"),r.setAttribute("viewBox","0 0 24 32"),r.setAttribute("width",String(t)),r.setAttribute("height",String(t*4/3));const s=document.createElementNS(i,"path");s.setAttribute("d","M12 32C9 27 0 20 0 12a12 12 0 0 1 24 0c0 8-9 15-12 20Z"),s.setAttribute("fill",e);const o=document.createElementNS(i,"path");return o.setAttribute("d",YT[n]),o.setAttribute("fill","none"),o.setAttribute("stroke","white"),o.setAttribute("stroke-width",n==="pin"?"7.5":"1.5"),o.setAttribute("stroke-linecap","round"),o.setAttribute("stroke-linejoin","round"),r.append(s,o),r}const gm={"top-left":[0,0],top:[50,0],"top-right":[100,0],"left-top":[0,0],left:[0,50],"left-bottom":[0,100],"right-top":[100,0],right:[100,50],"right-bottom":[100,100],"bottom-left":[0,100],bottom:[50,100],"bottom-right":[100,100]};function JT(n,e,t,i=!1){const{width:r,height:s,dpr:o,projection:a}=n,c=Math.min(e/10,(i?s:r)/o/4);if(!(c>0)||!Number.isFinite(c))return null;const l=[r/2,s/2],u=[...l];u[i?1:0]+=c*o;const h=n.unproject(l),f=n.unproject(u);if(![...h,...f].every(Number.isFinite))return null;let d;if(a==="cartesian"){const _=n.metersPerUnit;if(_===void 0)return null;d=Math.hypot(f[0]-h[0],f[1]-h[1])*_}else{const _=Math.PI/180,S=h[1]*_,A=f[1]*_,M=Math.sin((A-S)/2),L=Math.sin((f[0]-h[0])*_/2),R=M**2+Math.cos(S)*Math.cos(A)*L**2;d=2*63710088e-1*Math.asin(Math.sqrt(Math.min(1,Math.max(0,R))))}const p=d*e/c;if(!(p>0)||!Number.isFinite(p))return null;const m=t==="imperial"?p>=1609.344?1609.344:.3048:p>=1e3?1e3:1,g=t==="imperial"?m===1609.344?"mi":"ft":m===1e3?"km":"m",y=p/m,v=10**Math.floor(Math.log10(y)),b=y/v,x=(b>=5?5:b>=2?2:1)*v;return{length:e*x/y,label:`${Number(x.toPrecision(10))} ${g}`}}const QT=["zoom-in","zoom-out"];class eA extends Eo{constructor(e,t,i,r){super(i),this.map=e,this.toolbar=document.createElement("div"),this.cameraButtons=[],this.builtInButtons={"zoom-in":{id:"zoom-in",label:"放大地图",icon:"+",onClick:({map:s})=>s.setZoom(s.getZoom()+1)},"zoom-out":{id:"zoom-out",label:"缩小地图",icon:"−",onClick:({map:s})=>s.setZoom(s.getZoom()-1)},"reset-view":{id:"reset-view",label:"重置视角",icon:"",iconClass:"l7-control-reset-icon",onClick:({map:s})=>s.setCamera(s.getCamera().globeOffset?{globeOffset:[0,0],...r}:r)}},this.host.className="l7-control-host",this.toolbar.className="l7-control-toolbar",this.toolbar.setAttribute("role","group"),this.toolbar.setAttribute("aria-label","地图控件"),this.setButtons(i.buttons),this.place(),this.host.append(this.toolbar),t.append(this.host)}refresh(){if(!this.cameraButtons.length)return;const e=!this.map.canSetCamera();for(const t of this.cameraButtons)t.disabled!==e&&(t.disabled=e)}destroy(){this.buttonEvents?.abort(),super.destroy()}onUpdate(e){this.config.buttons!==e.buttons&&this.setButtons(this.config.buttons),this.place()}place(){const{position:e="top-right",offsetX:t=0,offsetY:i=0,visible:r=!0}=this.config,[s,o]=gm[e];this.host.dataset.direction=e.startsWith("left")||e.startsWith("right")?"vertical":"horizontal",this.host.style.left=`${s}%`,this.host.style.top=`${o}%`,this.host.style.transform=`translate(${-s}%, ${-o}%) translate(${t}px, ${i}px)`,this.host.hidden=!r||!this.toolbar.childElementCount}setButtons(e=QT){const t=e.every(s=>Array.isArray(s))?e:[e],i=new AbortController;this.cameraButtons=[];const r=t.filter(s=>s.length).map(s=>{const o=document.createElement("div");return o.className="l7-control-group",o.append(...s.map(a=>this.createButton(a,i.signal))),o});this.buttonEvents?.abort(),this.buttonEvents=i,this.toolbar.replaceChildren(...r),this.refresh()}createButton(e,t){const i=typeof e=="string"?this.builtInButtons[e]:void 0,r=i??e,{icon:s,label:o}=r,a=document.createElement("button");a.className="l7-control-button",a.type="button",a.title=o,a.setAttribute("aria-label",o),a.dataset.action=r.id;const c=document.createElement("span");return c.setAttribute("aria-hidden","true"),i?.iconClass&&(c.className=i.iconClass),c.append(s),a.append(c),i&&this.cameraButtons.push(a),a.addEventListener("click",l=>{r.onClick({map:this.map,event:l})},{signal:t}),a}}const tA=3;class nA extends Eo{constructor(e,t,i){super(i),this.map=e,this.overlay=t,this.events=new AbortController,this.suppressClick=!1,this.onClick=s=>{this.suppressClick&&s.detail!==0?(s.preventDefault(),s.stopImmediatePropagation()):this.config.onClick?.({coordinates:[...this.config.coordinates],originalEvent:s})},this.onKeyDown=s=>{s.target!==this.host||this.config.element||!this.config.onClick||s.key!=="Enter"&&s.key!==" "||(s.preventDefault(),s.repeat||this.host.click())},this.onDown=s=>{if(!s.isPrimary||s.button!==0||this.drag||(this.suppressClick=!1,!this.config.draggable||this.host.hidden))return;const o=this.map.project(this.config.coordinates);if(!o)return;const a=this.pointerPixel(s),c=s.target instanceof Element?s.target:this.host;c.setPointerCapture(s.pointerId),this.drag={id:s.pointerId,target:c,start:a,coordinates:[...this.config.coordinates],grab:[a[0]-o[0],a[1]-o[1]]}},this.onMove=s=>{const o=this.drag;if(!o||o.id!==s.pointerId)return;const[a,c]=this.pointerPixel(s);if(!o.resume&&(Math.hypot(a-o.start[0],c-o.start[1])<tA||(o.resume=this.map.suspendGestures(),this.suppressClick=!0,this.host.setAttribute("data-dragging",""),this.config.onDragStart?.({coordinates:[...o.coordinates],originalEvent:s}),this.drag!==o)))return;const l=this.map.unproject([a-o.grab[0],c-o.grab[1]]),[u,h]=this.config.coordinates;!l||l[0]===u&&l[1]===h||(this.update({coordinates:l}),this.config.onDrag?.({coordinates:[...l],originalEvent:s}))},this.host.className="l7-marker",t.append(this.host),this.setElement(),this.configure(),this.refresh();const{signal:r}=this.events;this.host.addEventListener("click",this.onClick,{signal:r,capture:!0}),this.host.addEventListener("keydown",this.onKeyDown,{signal:r}),this.host.addEventListener("pointerdown",this.onDown,{signal:r}),this.host.addEventListener("pointermove",this.onMove,{signal:r}),this.host.addEventListener("pointerup",s=>this.finish(s,!1),{signal:r});for(const s of["pointercancel","lostpointercapture"])this.host.addEventListener(s,o=>this.finish(o,!0),{signal:r});this.host.addEventListener("dragstart",s=>{this.drag&&s.preventDefault()},{signal:r})}onUpdate(e){const{draggable:t,visible:i,element:r,icon:s,color:o,size:a}=this.config;(!t||i===!1||e.element!==r)&&this.releaseDrag(),(r!==e.element||!r&&(s!==e.icon||o!==e.color||a!==e.size))&&this.setElement(),this.configure(),this.refresh()}refresh(){const{coordinates:e,visible:t=!0,offsetX:i=0,offsetY:r=0}=this.config,s=this.map.project(e);this.host.hidden=!t||!s,s&&(this.host.style.left=`${s[0]+i}px`,this.host.style.top=`${s[1]+r}px`)}destroy(){this.events.abort(),this.releaseDrag(),super.destroy()}setElement(){const{element:e,icon:t,color:i,size:r}=this.config;this.host.replaceChildren(e??ZT(t,i,r))}configure(){const{anchor:e="bottom",draggable:t,element:i,onClick:r}=this.config;this.host.dataset.anchor=e,this.host.toggleAttribute("data-draggable",!!t),this.host.toggleAttribute("data-clickable",!!r),!i&&r?(this.host.tabIndex=0,this.host.setAttribute("role","button"),this.host.setAttribute("aria-label","Map marker")):(this.host.removeAttribute("tabindex"),this.host.removeAttribute("role"),this.host.removeAttribute("aria-label"))}pointerPixel(e){const t=this.overlay.getBoundingClientRect();return[(e.clientX-t.left)*this.overlay.clientWidth/t.width,(e.clientY-t.top)*this.overlay.clientHeight/t.height]}finish(e,t){if(this.drag?.id!==e.pointerId)return;const i=this.releaseDrag();i?.resume&&(t&&this.update({coordinates:i.coordinates}),this.config.onDragEnd?.({coordinates:[...this.config.coordinates],originalEvent:e,cancelled:t}))}releaseDrag(){const e=this.drag;if(e)return this.drag=void 0,this.host.removeAttribute("data-dragging"),e.target.hasPointerCapture(e.id)&&e.target.releasePointerCapture(e.id),e.resume?.(),e}}class Mf extends Eo{constructor(e,t,i){super(i),this.map=e,this.content=document.createElement("div"),this.close=document.createElement("button"),this.events=new AbortController,this.host.className="l7-popup",this.content.className="l7-popup-content",this.close.className="l7-popup-close",this.close.type="button",this.close.setAttribute("aria-label","关闭弹窗"),this.close.textContent="×",this.close.addEventListener("click",()=>this.update({visible:!1}),{signal:this.events.signal}),this.host.append(this.content,this.close),t.append(this.host),this.setContent(),this.place()}onUpdate(e){this.config.content!==e.content&&this.setContent(),this.place()}refresh(){this.place()}place(){const{coordinates:e,visible:t=!0,closeButton:i=!0,offsetX:r=0,offsetY:s=0}=this.config,o=this.map.project(e);this.host.hidden=!t||!o,this.host.style.pointerEvents=this.config.interactive===!1?"none":"",this.close.hidden=!i,o&&(this.host.style.left=`${o[0]+r}px`,this.host.style.top=`${o[1]+s}px`)}destroy(){this.events.abort(),super.destroy()}setContent(){this.content.replaceChildren(this.config.content)}}class iA extends Eo{constructor(e,t,i){super(t),this.viewport=i,this.label=document.createElement("span"),this.host.className="l7-scale",this.label.className="l7-scale-label",this.host.append(this.label),e.append(this.host),this.refresh(i)}onUpdate(){this.refresh(this.viewport)}refresh(e){this.viewport=e;const{visible:t=!0,position:i="bottom-left",offsetX:r=0,offsetY:s=0,maxWidth:o=100,unit:a="metric"}=this.config,[c]=i.split("-"),l=c==="left"||c==="right",[u,h]=gm[i];this.host.dataset.side=c,this.host.style.left=`${u}%`,this.host.style.top=`${h}%`,this.host.style.transform=`translate(${-u}%, ${-h}%) translate(${r}px, ${s}px)`;const f=JT(e,o,a,l);this.host.hidden=!t||!f,f&&(this.host.style.setProperty("--l7-scale-length",`${f.length}px`),this.label.textContent=f.label)}}function rA(n,e,t){const[i,r,s,o]=n,[a,c,l,u]=e.subarray(t*4,t*4+4),h=a+(i+s)/2*l-(r+o)/2*u,f=c+(i+s)/2*u+(r+o)/2*l,d=(s-i)/2*Math.abs(l)+(o-r)/2*Math.abs(u),p=(s-i)/2*Math.abs(u)+(o-r)/2*Math.abs(l);return[h-d,f-p,h+d,f+p]}function sA(n,e,t){return n.split(/\r\n?|\n/).flatMap(i=>{if(e===1/0)return[i];const r=[];let s="",o=0,a="";const c=()=>{r.push(s),s="",o=0},l=u=>[...u].reduce((h,f)=>h+t(f),0);for(const u of i.match(/\S+|\s+/g)??[]){if(/^\s/.test(u)){a=u;continue}const h=l(u);s&&o+l(a)+h>e&&c(),s&&(s+=a,o+=l(a)),a="";for(const f of u){const d=t(f);s&&o+d>e&&c(),s+=f,o+=d}}return r.push(s),r})}function oA(n,e,t,i){const r=[],s=bm(i);for(const o of t){const a=e[o];if(!a)continue;const c=bc([n[o*2],n[o*2+1]],a,i);c&&s([c])&&(r[o]=a)}return r}function bc(n,e,t){const i=[n[0],n[1]];if((t.projectDepth?.(i)??0)>1)return;const[r,s]=t.project(i),o=r/t.dpr,a=s/t.dpr;if(Number.isFinite(o+a))return[o+e[0]-1,a+e[1]-1,o+e[2]+1,a+e[3]+1]}function bm(n){const e=n.width/n.dpr,t=n.height/n.dpr,i=32,r=Math.ceil(e/i)+1,s=new Map;return o=>{const a=[];for(const c of o){const[l,u,h,f]=c;if(!(h<0||f<0||l>e||u>t))for(let d=Math.floor(Math.max(0,u)/i);d<=Math.floor(Math.min(t,f)/i);d++)for(let p=Math.floor(Math.max(0,l)/i);p<=Math.floor(Math.min(e,h)/i);p++){const m=d*r+p;if(s.get(m)?.some(([g,y,v,b])=>l<v&&h>g&&u<b&&f>y))return!1;a.push([m,c])}}for(const[c,l]of a){const u=s.get(c);u?u.push(l):s.set(c,[l])}return a.length>0}}function aA(n,e){const t=new Map,i=new Map;for(const r of n){if(!r.getCollisionSymbols)continue;i.set(r,new Map);const s=r.collisionGroup??r,o=t.get(s)??new Map;t.set(s,o);for(const{index:a,position:c,bounds:l,alternatives:u,priority:h,featureId:f}of r.getCollisionSymbols(e)){const d=bc(c,l,e);if(!d)continue;const p=r.collisionGroup!==void 0&&f!==void 0?JSON.stringify([f,...c]):JSON.stringify([r.id,a]),m=o.get(p)??{priority:h,symbols:[]};o.set(p,m),m.priority=Math.max(h,m.priority);const g=[d,...(u??[]).map(y=>bc(c,y,e))];m.symbols.push({layer:r,index:a,boxes:g})}}for(const r of t.values()){const s=bm(e);for(const{symbols:o}of[...r.values()].sort((a,c)=>c.priority-a.priority)){const a=Math.max(...o.map(({boxes:c})=>c.length));for(let c=0;c<a;c++)if(s(o.map(({boxes:l})=>l[c]??l[0]))){for(const l of o)i.get(l.layer).set(l.index,c<l.boxes.length?c:0);break}}}for(const[r,s]of i)r.applyCollisionSymbols?.(s,e)}function yc(n,e,t,i,r){let s=null,o=1/0;for(let a=0;a<e.length;a++){const c=e[a];if(!c)continue;const l=[n[a*2],n[a*2+1]];if((i.projectDepth?.(l)??0)>1)continue;const[u,h]=i.project(l),f=a*4,d=(t[0]-u)/i.dpr-(r?.[f]??0),p=(t[1]-h)/i.dpr-(r?.[f+1]??0),m=r?.[f+2]??1,g=r?.[f+3]??0,y=m*d+g*p,v=-g*d+m*p,b=d*d+p*p;y>=c[0]&&v>=c[1]&&y<=c[2]&&v<=c[3]&&b<o&&(s=a,o=b)}return s}class Ll{constructor(e){this.render=e,this.frameId=0,this.destroyed=!1,this.invalidate=()=>{this.destroyed||this.frameId||(this.frameId=requestAnimationFrame(this.flush))},this.flush=()=>{this.frameId=0,this.destroyed||this.render()}}renderNow(){this.destroyed||(this.frameId&&cancelAnimationFrame(this.frameId),this.frameId=0,this.render())}destroy(){this.destroyed||(this.destroyed=!0,this.frameId&&cancelAnimationFrame(this.frameId),this.frameId=0)}}function cA(n){const e=typeof n=="string"?document.getElementById(n)??document.querySelector(n):n;return U(e instanceof HTMLElement,"container must reference an existing HTML element"),e}function Fs(n,e){const t=e.getBoundingClientRect();return[(n.clientX-t.left)*(e.width/t.width),(n.clientY-t.top)*(e.height/t.height)]}function vc(n,e){const t=n instanceof Element&&n.closest(".l7-ui, [data-l7-no-gesture], button, input, select, textarea, a[href], [contenteditable]");return!!(t&&t!==e&&e.contains(t))}const Tf=new TextDecoder("utf-8"),ym=Tf.decode.bind(Tf),lA=new TextEncoder,Di=n=>lA.encode(n),Un=n=>typeof n=="function",vm=n=>n!=null&&Object(n)===n,uA=n=>vm(n)&&"done"in n&&"value"in n,hA=n=>vm(n)&&Un(n.clear)&&Un(n.bytes)&&Un(n.position)&&Un(n.setPosition)&&Un(n.capacity)&&Un(n.getBufferIdentifier)&&Un(n.createLong),fA=typeof SharedArrayBuffer<"u"?SharedArrayBuffer:ArrayBuffer;function dA(n,e,t=0,i=e.byteLength){const r=n.byteLength,s=new Uint8Array(n.buffer,n.byteOffset,r),o=new Uint8Array(e.buffer,e.byteOffset,Math.min(i,r));return s.set(o,t),n}function Xe(n,e){let t=uA(e)?e.value:e;return t instanceof n?n===Uint8Array?new n(t.buffer,t.byteOffset,t.byteLength):t:t?(typeof t=="string"&&(t=Di(t)),t instanceof ArrayBuffer?new n(t):t instanceof fA?new n(t):hA(t)?Xe(n,t.bytes()):ArrayBuffer.isView(t)?t.byteLength<=0?new n(0):new n(t.buffer,t.byteOffset,t.byteLength/n.BYTES_PER_ELEMENT):n.from(t)):new n(0)}const tr=n=>Xe(Int32Array,n),_a=n=>Xe(BigInt64Array,n),Ce=n=>Xe(Uint8Array,n);function pA(n,e){let t=0;const i=n.length;if(i!==e.length)return!1;if(i>0)do if(n[t]!==e[t])return!1;while(++t<i);return!0}var _c;(function(n){n[n.V1=0]="V1",n[n.V2=1]="V2",n[n.V3=2]="V3",n[n.V4=3]="V4",n[n.V5=4]="V5"})(_c||(_c={}));var an;(function(n){n[n.Sparse=0]="Sparse",n[n.Dense=1]="Dense"})(an||(an={}));var pt;(function(n){n[n.HALF=0]="HALF",n[n.SINGLE=1]="SINGLE",n[n.DOUBLE=2]="DOUBLE"})(pt||(pt={}));var Nn;(function(n){n[n.DAY=0]="DAY",n[n.MILLISECOND=1]="MILLISECOND"})(Nn||(Nn={}));var he;(function(n){n[n.SECOND=0]="SECOND",n[n.MILLISECOND=1]="MILLISECOND",n[n.MICROSECOND=2]="MICROSECOND",n[n.NANOSECOND=3]="NANOSECOND"})(he||(he={}));var Ut;(function(n){n[n.YEAR_MONTH=0]="YEAR_MONTH",n[n.DAY_TIME=1]="DAY_TIME",n[n.MONTH_DAY_NANO=2]="MONTH_DAY_NANO"})(Ut||(Ut={}));var w;(function(n){n[n.NONE=0]="NONE",n[n.Null=1]="Null",n[n.Int=2]="Int",n[n.Float=3]="Float",n[n.Binary=4]="Binary",n[n.Utf8=5]="Utf8",n[n.Bool=6]="Bool",n[n.Decimal=7]="Decimal",n[n.Date=8]="Date",n[n.Time=9]="Time",n[n.Timestamp=10]="Timestamp",n[n.Interval=11]="Interval",n[n.List=12]="List",n[n.Struct=13]="Struct",n[n.Union=14]="Union",n[n.FixedSizeBinary=15]="FixedSizeBinary",n[n.FixedSizeList=16]="FixedSizeList",n[n.Map=17]="Map",n[n.Duration=18]="Duration",n[n.LargeBinary=19]="LargeBinary",n[n.LargeUtf8=20]="LargeUtf8",n[n.LargeList=21]="LargeList",n[n.BinaryView=23]="BinaryView",n[n.Utf8View=24]="Utf8View",n[n.Dictionary=-1]="Dictionary",n[n.Int8=-2]="Int8",n[n.Int16=-3]="Int16",n[n.Int32=-4]="Int32",n[n.Int64=-5]="Int64",n[n.Uint8=-6]="Uint8",n[n.Uint16=-7]="Uint16",n[n.Uint32=-8]="Uint32",n[n.Uint64=-9]="Uint64",n[n.Float16=-10]="Float16",n[n.Float32=-11]="Float32",n[n.Float64=-12]="Float64",n[n.DateDay=-13]="DateDay",n[n.DateMillisecond=-14]="DateMillisecond",n[n.TimestampSecond=-15]="TimestampSecond",n[n.TimestampMillisecond=-16]="TimestampMillisecond",n[n.TimestampMicrosecond=-17]="TimestampMicrosecond",n[n.TimestampNanosecond=-18]="TimestampNanosecond",n[n.TimeSecond=-19]="TimeSecond",n[n.TimeMillisecond=-20]="TimeMillisecond",n[n.TimeMicrosecond=-21]="TimeMicrosecond",n[n.TimeNanosecond=-22]="TimeNanosecond",n[n.DenseUnion=-23]="DenseUnion",n[n.SparseUnion=-24]="SparseUnion",n[n.IntervalDayTime=-25]="IntervalDayTime",n[n.IntervalYearMonth=-26]="IntervalYearMonth",n[n.DurationSecond=-27]="DurationSecond",n[n.DurationMillisecond=-28]="DurationMillisecond",n[n.DurationMicrosecond=-29]="DurationMicrosecond",n[n.DurationNanosecond=-30]="DurationNanosecond",n[n.IntervalMonthDayNano=-31]="IntervalMonthDayNano"})(w||(w={}));var Gt;(function(n){n[n.OFFSET=0]="OFFSET",n[n.DATA=1]="DATA",n[n.VALIDITY=2]="VALIDITY",n[n.TYPE=3]="TYPE"})(Gt||(Gt={}));const mA=void 0;function Xn(n){if(n===null)return"null";if(n===mA)return"undefined";switch(typeof n){case"number":return`${n}`;case"bigint":return`${n}`;case"string":return`"${n}"`}return typeof n[Symbol.toPrimitive]=="function"?n[Symbol.toPrimitive]("string"):ArrayBuffer.isView(n)?n instanceof BigInt64Array||n instanceof BigUint64Array?`[${[...n].map(e=>Xn(e))}]`:`[${n}]`:ArrayBuffer.isView(n)?`[${n}]`:JSON.stringify(n,(e,t)=>typeof t=="bigint"?`${t}`:t)}function it(n){if(typeof n=="bigint"&&(n<Number.MIN_SAFE_INTEGER||n>Number.MAX_SAFE_INTEGER))throw new TypeError(`${n} is not safe to convert to a number.`);return Number(n)}function _m(n,e){return it(n/e)+it(n%e)/it(e)}const gA=Symbol.for("isArrowBigNum");function Kt(n,...e){return e.length===0?Object.setPrototypeOf(Xe(this.TypedArray,n),this.constructor.prototype):Object.setPrototypeOf(new this.TypedArray(n,...e),this.constructor.prototype)}Kt.prototype[gA]=!0;Kt.prototype.toJSON=function(){return`"${Cr(this)}"`};Kt.prototype.valueOf=function(n){return xm(this,n)};Kt.prototype.toString=function(){return Cr(this)};Kt.prototype[Symbol.toPrimitive]=function(n="default"){switch(n){case"number":return xm(this);case"string":return Cr(this);case"default":return vA(this)}return Cr(this)};function yi(...n){return Kt.apply(this,n)}function vi(...n){return Kt.apply(this,n)}function Ar(...n){return Kt.apply(this,n)}Object.setPrototypeOf(yi.prototype,Object.create(Int32Array.prototype));Object.setPrototypeOf(vi.prototype,Object.create(Uint32Array.prototype));Object.setPrototypeOf(Ar.prototype,Object.create(Uint32Array.prototype));Object.assign(yi.prototype,Kt.prototype,{constructor:yi,signed:!0,TypedArray:Int32Array,BigIntArray:BigInt64Array});Object.assign(vi.prototype,Kt.prototype,{constructor:vi,signed:!1,TypedArray:Uint32Array,BigIntArray:BigUint64Array});Object.assign(Ar.prototype,Kt.prototype,{constructor:Ar,signed:!0,TypedArray:Uint32Array,BigIntArray:BigUint64Array});const bA=BigInt(4294967296)*BigInt(4294967296),yA=bA-BigInt(1);function xm(n,e){const{buffer:t,byteOffset:i,byteLength:r,signed:s}=n,o=new BigUint64Array(t,i,r/8),a=s&&o.at(-1)&BigInt(1)<<BigInt(63);let c=BigInt(0),l=0;if(a){for(const u of o)c|=(u^yA)*(BigInt(1)<<BigInt(64*l++));c*=BigInt(-1),c-=BigInt(1)}else for(const u of o)c|=u*(BigInt(1)<<BigInt(64*l++));if(typeof e=="number"&&e>0){const u=BigInt("1".padEnd(e+1,"0")),h=c/u,f=a?-(c%u):c%u,d=it(h),p=`${f}`.padStart(e,"0");return+`${a&&d===0?"-":""}${d}.${p}`}return it(c)}function Cr(n){if(n.byteLength===8)return`${new n.BigIntArray(n.buffer,n.byteOffset,1)[0]}`;if(!n.signed)return xa(n);let e=new Uint16Array(n.buffer,n.byteOffset,n.byteLength/2);if(new Int16Array([e.at(-1)])[0]>=0)return xa(n);e=e.slice();let i=1;for(let s=0;s<e.length;s++){const o=e[s],a=~o+i;e[s]=a,i&=o===0?1:0}return`-${xa(e)}`}function vA(n){return n.byteLength===8?new n.BigIntArray(n.buffer,n.byteOffset,1)[0]:Cr(n)}function xa(n){let e="";const t=new Uint32Array(2);let i=new Uint16Array(n.buffer,n.byteOffset,n.byteLength/2);const r=new Uint32Array((i=new Uint16Array(i).reverse()).buffer);let s=-1;const o=i.length-1;do{for(t[0]=i[s=0];s<o;)i[s++]=t[1]=t[0]/10,t[0]=(t[0]-t[1]*10<<16)+i[s];i[s]=t[1]=t[0]/10,t[0]=t[0]-t[1]*10,e=`${t[0]}${e}`}while(r[0]||r[1]||r[2]||r[3]);return e??"0"}class Rl{static new(e,t){switch(t){case!0:return new yi(e);case!1:return new vi(e)}switch(e.constructor){case Int8Array:case Int16Array:case Int32Array:case BigInt64Array:return new yi(e)}return e.byteLength===16?new Ar(e):new vi(e)}static signed(e){return new yi(e)}static unsigned(e){return new vi(e)}static decimal(e){return new Ar(e)}constructor(e,t){return Rl.new(e,t)}}var Sm,wm,Mm,Tm,Am,Cm,Im,Em,Lm,Rm,Pm,Nm,Bm,Om,Dm,Fm,Um,Vm,km,Gm,$m,zm,Hm,jm,Wm;const Km=Symbol.for("apache-arrow/DataType");class se{static isDataType(e){return e?.[Km]===!0}static isNull(e){return e?.typeId===w.Null}static isInt(e){return e?.typeId===w.Int}static isFloat(e){return e?.typeId===w.Float}static isBinary(e){return e?.typeId===w.Binary}static isBinaryView(e){return e?.typeId===w.BinaryView}static isLargeBinary(e){return e?.typeId===w.LargeBinary}static isUtf8(e){return e?.typeId===w.Utf8}static isUtf8View(e){return e?.typeId===w.Utf8View}static isLargeUtf8(e){return e?.typeId===w.LargeUtf8}static isBool(e){return e?.typeId===w.Bool}static isDecimal(e){return e?.typeId===w.Decimal}static isDate(e){return e?.typeId===w.Date}static isTime(e){return e?.typeId===w.Time}static isTimestamp(e){return e?.typeId===w.Timestamp}static isInterval(e){return e?.typeId===w.Interval}static isDuration(e){return e?.typeId===w.Duration}static isList(e){return e?.typeId===w.List}static isLargeList(e){return e?.typeId===w.LargeList}static isStruct(e){return e?.typeId===w.Struct}static isUnion(e){return e?.typeId===w.Union}static isFixedSizeBinary(e){return e?.typeId===w.FixedSizeBinary}static isFixedSizeList(e){return e?.typeId===w.FixedSizeList}static isMap(e){return e?.typeId===w.Map}static isDictionary(e){return e?.typeId===w.Dictionary}static isDenseUnion(e){return se.isUnion(e)&&e.mode===an.Dense}static isSparseUnion(e){return se.isUnion(e)&&e.mode===an.Sparse}constructor(e){this.typeId=e}}Sm=Symbol.toStringTag;se[Sm]=(n=>(n.children=null,n.ArrayType=Array,n.OffsetArrayType=Int32Array,n[Km]=!0,n[Symbol.toStringTag]="DataType"))(se.prototype);class Ir extends se{constructor(){super(w.Null)}toString(){return"Null"}}wm=Symbol.toStringTag;Ir[wm]=(n=>n[Symbol.toStringTag]="Null")(Ir.prototype);class cn extends se{constructor(e,t){super(w.Int),this.isSigned=e,this.bitWidth=t}get ArrayType(){switch(this.bitWidth){case 8:return this.isSigned?Int8Array:Uint8Array;case 16:return this.isSigned?Int16Array:Uint16Array;case 32:return this.isSigned?Int32Array:Uint32Array;case 64:return this.isSigned?BigInt64Array:BigUint64Array}throw new Error(`Unrecognized ${this[Symbol.toStringTag]} type`)}toString(){return`${this.isSigned?"I":"Ui"}nt${this.bitWidth}`}}Mm=Symbol.toStringTag;cn[Mm]=(n=>(n.isSigned=null,n.bitWidth=null,n[Symbol.toStringTag]="Int"))(cn.prototype);class qm extends cn{constructor(){super(!0,8)}get ArrayType(){return Int8Array}}class Xm extends cn{constructor(){super(!0,16)}get ArrayType(){return Int16Array}}class Pl extends cn{constructor(){super(!0,32)}get ArrayType(){return Int32Array}}class Nl extends cn{constructor(){super(!0,64)}get ArrayType(){return BigInt64Array}}class Ym extends cn{constructor(){super(!1,8)}get ArrayType(){return Uint8Array}}class Zm extends cn{constructor(){super(!1,16)}get ArrayType(){return Uint16Array}}class Jm extends cn{constructor(){super(!1,32)}get ArrayType(){return Uint32Array}}class Qm extends cn{constructor(){super(!1,64)}get ArrayType(){return BigUint64Array}}Object.defineProperty(qm.prototype,"ArrayType",{value:Int8Array});Object.defineProperty(Xm.prototype,"ArrayType",{value:Int16Array});Object.defineProperty(Pl.prototype,"ArrayType",{value:Int32Array});Object.defineProperty(Nl.prototype,"ArrayType",{value:BigInt64Array});Object.defineProperty(Ym.prototype,"ArrayType",{value:Uint8Array});Object.defineProperty(Zm.prototype,"ArrayType",{value:Uint16Array});Object.defineProperty(Jm.prototype,"ArrayType",{value:Uint32Array});Object.defineProperty(Qm.prototype,"ArrayType",{value:BigUint64Array});class no extends se{constructor(e){super(w.Float),this.precision=e}get ArrayType(){switch(this.precision){case pt.HALF:return Uint16Array;case pt.SINGLE:return Float32Array;case pt.DOUBLE:return Float64Array}throw new Error(`Unrecognized ${this[Symbol.toStringTag]} type`)}toString(){return`Float${this.precision<<5||16}`}}Tm=Symbol.toStringTag;no[Tm]=(n=>(n.precision=null,n[Symbol.toStringTag]="Float"))(no.prototype);class eg extends no{constructor(){super(pt.SINGLE)}}class zr extends no{constructor(){super(pt.DOUBLE)}}Object.defineProperty(eg.prototype,"ArrayType",{value:Float32Array});Object.defineProperty(zr.prototype,"ArrayType",{value:Float64Array});class Af extends se{constructor(){super(w.Binary)}toString(){return"Binary"}}Am=Symbol.toStringTag;Af[Am]=(n=>(n.ArrayType=Uint8Array,n[Symbol.toStringTag]="Binary"))(Af.prototype);class Se extends se{constructor(){super(w.BinaryView)}toString(){return"BinaryView"}}Cm=Symbol.toStringTag;Se.ELEMENT_WIDTH=16;Se.INLINE_CAPACITY=12;Se.LENGTH_OFFSET=0;Se.INLINE_OFFSET=4;Se.BUFFER_INDEX_OFFSET=8;Se.BUFFER_OFFSET_OFFSET=12;Se[Cm]=(n=>(n.ArrayType=Uint8Array,n[Symbol.toStringTag]="BinaryView"))(Se.prototype);class Cf extends se{constructor(){super(w.LargeBinary)}toString(){return"LargeBinary"}}Im=Symbol.toStringTag;Cf[Im]=(n=>(n.ArrayType=Uint8Array,n.OffsetArrayType=BigInt64Array,n[Symbol.toStringTag]="LargeBinary"))(Cf.prototype);class xc extends se{constructor(){super(w.Utf8)}toString(){return"Utf8"}}Em=Symbol.toStringTag;xc[Em]=(n=>(n.ArrayType=Uint8Array,n[Symbol.toStringTag]="Utf8"))(xc.prototype);class Er extends se{constructor(){super(w.Utf8View)}toString(){return"Utf8View"}}Lm=Symbol.toStringTag;Er.ELEMENT_WIDTH=Se.ELEMENT_WIDTH;Er.INLINE_CAPACITY=Se.INLINE_CAPACITY;Er[Lm]=(n=>(n.ArrayType=Uint8Array,n[Symbol.toStringTag]="Utf8View"))(Er.prototype);class If extends se{constructor(){super(w.LargeUtf8)}toString(){return"LargeUtf8"}}Rm=Symbol.toStringTag;If[Rm]=(n=>(n.ArrayType=Uint8Array,n.OffsetArrayType=BigInt64Array,n[Symbol.toStringTag]="LargeUtf8"))(If.prototype);class Sc extends se{constructor(){super(w.Bool)}toString(){return"Bool"}}Pm=Symbol.toStringTag;Sc[Pm]=(n=>(n.ArrayType=Uint8Array,n[Symbol.toStringTag]="Bool"))(Sc.prototype);class Ef extends se{constructor(e,t,i=128){super(w.Decimal),this.scale=e,this.precision=t,this.bitWidth=i}toString(){return`Decimal[${this.precision}e${this.scale>0?"+":""}${this.scale}]`}}Nm=Symbol.toStringTag;Ef[Nm]=(n=>(n.scale=null,n.precision=null,n.ArrayType=Uint32Array,n[Symbol.toStringTag]="Decimal"))(Ef.prototype);class Lf extends se{constructor(e){super(w.Date),this.unit=e}toString(){return`Date${(this.unit+1)*32}<${Nn[this.unit]}>`}get ArrayType(){return this.unit===Nn.DAY?Int32Array:BigInt64Array}}Bm=Symbol.toStringTag;Lf[Bm]=(n=>(n.unit=null,n[Symbol.toStringTag]="Date"))(Lf.prototype);class Rf extends se{constructor(e,t){super(w.Time),this.unit=e,this.bitWidth=t}toString(){return`Time${this.bitWidth}<${he[this.unit]}>`}get ArrayType(){switch(this.bitWidth){case 32:return Int32Array;case 64:return BigInt64Array}throw new Error(`Unrecognized ${this[Symbol.toStringTag]} type`)}}Om=Symbol.toStringTag;Rf[Om]=(n=>(n.unit=null,n.bitWidth=null,n[Symbol.toStringTag]="Time"))(Rf.prototype);class wc extends se{constructor(e,t){super(w.Timestamp),this.unit=e,this.timezone=t}toString(){return`Timestamp<${he[this.unit]}${this.timezone?`, ${this.timezone}`:""}>`}}Dm=Symbol.toStringTag;wc[Dm]=(n=>(n.unit=null,n.timezone=null,n.ArrayType=BigInt64Array,n[Symbol.toStringTag]="Timestamp"))(wc.prototype);class _A extends wc{constructor(e){super(he.MILLISECOND,e)}}class Pf extends se{constructor(e){super(w.Interval),this.unit=e}toString(){return`Interval<${Ut[this.unit]}>`}}Fm=Symbol.toStringTag;Pf[Fm]=(n=>(n.unit=null,n.ArrayType=Int32Array,n[Symbol.toStringTag]="Interval"))(Pf.prototype);class Nf extends se{constructor(e){super(w.Duration),this.unit=e}toString(){return`Duration<${he[this.unit]}>`}}Um=Symbol.toStringTag;Nf[Um]=(n=>(n.unit=null,n.ArrayType=BigInt64Array,n[Symbol.toStringTag]="Duration"))(Nf.prototype);class Wt extends se{constructor(e){super(w.List),this.children=[e]}toString(){return`List<${this.valueType}>`}get valueType(){return this.children[0].type}get valueField(){return this.children[0]}get ArrayType(){return this.valueType.ArrayType}}Vm=Symbol.toStringTag;Wt[Vm]=(n=>(n.children=null,n[Symbol.toStringTag]="List"))(Wt.prototype);class Mc extends se{constructor(e){super(w.LargeList),this.children=[e]}toString(){return`LargeList<${this.valueType}>`}get valueType(){return this.children[0].type}get valueField(){return this.children[0]}get ArrayType(){return this.valueType.ArrayType}}km=Symbol.toStringTag;Mc[km]=(n=>(n.children=null,n.OffsetArrayType=BigInt64Array,n[Symbol.toStringTag]="LargeList"))(Mc.prototype);class Lt extends se{constructor(e){super(w.Struct),this.children=e}toString(){return`Struct<{${this.children.map(e=>`${e.name}:${e.type}`).join(", ")}}>`}}Gm=Symbol.toStringTag;Lt[Gm]=(n=>(n.children=null,n[Symbol.toStringTag]="Struct"))(Lt.prototype);class Tc extends se{constructor(e,t,i){super(w.Union),this.mode=e,this.children=i,this.typeIds=t=Int32Array.from(t),this.typeIdToChildIndex=t.reduce((r,s,o)=>(r[s]=o)&&r||r,Object.create(null))}toString(){return`${this[Symbol.toStringTag]}<${this.children.map(e=>`${e.type}`).join(" | ")}>`}}$m=Symbol.toStringTag;Tc[$m]=(n=>(n.mode=null,n.typeIds=null,n.children=null,n.typeIdToChildIndex=null,n.ArrayType=Int8Array,n[Symbol.toStringTag]="Union"))(Tc.prototype);class Bf extends se{constructor(e){super(w.FixedSizeBinary),this.byteWidth=e}toString(){return`FixedSizeBinary[${this.byteWidth}]`}}zm=Symbol.toStringTag;Bf[zm]=(n=>(n.byteWidth=null,n.ArrayType=Uint8Array,n[Symbol.toStringTag]="FixedSizeBinary"))(Bf.prototype);class ln extends se{constructor(e,t){super(w.FixedSizeList),this.listSize=e,this.children=[t]}get valueType(){return this.children[0].type}get valueField(){return this.children[0]}get ArrayType(){return this.valueType.ArrayType}toString(){return`FixedSizeList[${this.listSize}]<${this.valueType}>`}}Hm=Symbol.toStringTag;ln[Hm]=(n=>(n.children=null,n.listSize=null,n[Symbol.toStringTag]="FixedSizeList"))(ln.prototype);class Ac extends se{constructor(e,t=!1){var i,r,s;if(super(w.Map),this.children=[e],this.keysSorted=t,e&&(e.name="entries",!((i=e?.type)===null||i===void 0)&&i.children)){const o=(r=e?.type)===null||r===void 0?void 0:r.children[0];o&&(o.name="key");const a=(s=e?.type)===null||s===void 0?void 0:s.children[1];a&&(a.name="value")}}get keyType(){return this.children[0].type.children[0].type}get valueType(){return this.children[0].type.children[1].type}get childType(){return this.children[0].type}toString(){return`Map<{${this.children[0].type.children.map(e=>`${e.name}:${e.type}`).join(", ")}}>`}}jm=Symbol.toStringTag;Ac[jm]=(n=>(n.children=null,n.keysSorted=null,n[Symbol.toStringTag]="Map_"))(Ac.prototype);const xA=(n=>()=>++n)(-1);class io extends se{constructor(e,t,i,r){super(w.Dictionary),this.indices=t,this.dictionary=e,this.isOrdered=r||!1,this.id=i==null?xA():it(i)}get children(){return this.dictionary.children}get valueType(){return this.dictionary}get ArrayType(){return this.dictionary.ArrayType}toString(){return`Dictionary<${this.indices}, ${this.dictionary}>`}}Wm=Symbol.toStringTag;io[Wm]=(n=>(n.id=null,n.indices=null,n.isOrdered=null,n.dictionary=null,n[Symbol.toStringTag]="Dictionary"))(io.prototype);function Qt(n){const e=n;switch(n.typeId){case w.Decimal:return n.bitWidth/32;case w.Interval:return e.unit===Ut.MONTH_DAY_NANO?4:1+e.unit;case w.BinaryView:case w.Utf8View:return 16;case w.FixedSizeList:return e.listSize;case w.FixedSizeBinary:return e.byteWidth;default:return 1}}class me{visitMany(e,...t){return e.map((i,r)=>this.visit(i,...t.map(s=>s[r])))}visit(...e){return this.getVisitFn(e[0],!1).apply(this,e)}getVisitFn(e,t=!0){return SA(this,e,t)}getVisitFnByTypeId(e,t=!0){return li(this,e,t)}visitNull(e,...t){return null}visitBool(e,...t){return null}visitInt(e,...t){return null}visitFloat(e,...t){return null}visitUtf8(e,...t){return null}visitLargeUtf8(e,...t){return null}visitUtf8View(e,...t){return null}visitBinary(e,...t){return null}visitLargeBinary(e,...t){return null}visitBinaryView(e,...t){return null}visitFixedSizeBinary(e,...t){return null}visitDate(e,...t){return null}visitTimestamp(e,...t){return null}visitTime(e,...t){return null}visitDecimal(e,...t){return null}visitList(e,...t){return null}visitLargeList(e,...t){return null}visitStruct(e,...t){return null}visitUnion(e,...t){return null}visitDictionary(e,...t){return null}visitInterval(e,...t){return null}visitDuration(e,...t){return null}visitFixedSizeList(e,...t){return null}visitMap(e,...t){return null}}function SA(n,e,t=!0){return typeof e=="number"?li(n,e,t):typeof e=="string"&&e in w?li(n,w[e],t):e&&e instanceof se?li(n,Of(e),t):e?.type&&e.type instanceof se?li(n,Of(e.type),t):li(n,w.NONE,t)}function li(n,e,t=!0){let i=null;switch(e){case w.Null:i=n.visitNull;break;case w.Bool:i=n.visitBool;break;case w.Int:i=n.visitInt;break;case w.Int8:i=n.visitInt8||n.visitInt;break;case w.Int16:i=n.visitInt16||n.visitInt;break;case w.Int32:i=n.visitInt32||n.visitInt;break;case w.Int64:i=n.visitInt64||n.visitInt;break;case w.Uint8:i=n.visitUint8||n.visitInt;break;case w.Uint16:i=n.visitUint16||n.visitInt;break;case w.Uint32:i=n.visitUint32||n.visitInt;break;case w.Uint64:i=n.visitUint64||n.visitInt;break;case w.Float:i=n.visitFloat;break;case w.Float16:i=n.visitFloat16||n.visitFloat;break;case w.Float32:i=n.visitFloat32||n.visitFloat;break;case w.Float64:i=n.visitFloat64||n.visitFloat;break;case w.Utf8:i=n.visitUtf8;break;case w.LargeUtf8:i=n.visitLargeUtf8;break;case w.Utf8View:i=n.visitUtf8View||n.visitUtf8;break;case w.Binary:i=n.visitBinary;break;case w.LargeBinary:i=n.visitLargeBinary;break;case w.BinaryView:i=n.visitBinaryView||n.visitBinary;break;case w.FixedSizeBinary:i=n.visitFixedSizeBinary;break;case w.Date:i=n.visitDate;break;case w.DateDay:i=n.visitDateDay||n.visitDate;break;case w.DateMillisecond:i=n.visitDateMillisecond||n.visitDate;break;case w.Timestamp:i=n.visitTimestamp;break;case w.TimestampSecond:i=n.visitTimestampSecond||n.visitTimestamp;break;case w.TimestampMillisecond:i=n.visitTimestampMillisecond||n.visitTimestamp;break;case w.TimestampMicrosecond:i=n.visitTimestampMicrosecond||n.visitTimestamp;break;case w.TimestampNanosecond:i=n.visitTimestampNanosecond||n.visitTimestamp;break;case w.Time:i=n.visitTime;break;case w.TimeSecond:i=n.visitTimeSecond||n.visitTime;break;case w.TimeMillisecond:i=n.visitTimeMillisecond||n.visitTime;break;case w.TimeMicrosecond:i=n.visitTimeMicrosecond||n.visitTime;break;case w.TimeNanosecond:i=n.visitTimeNanosecond||n.visitTime;break;case w.Decimal:i=n.visitDecimal;break;case w.List:i=n.visitList;break;case w.LargeList:i=n.visitLargeList;break;case w.Struct:i=n.visitStruct;break;case w.Union:i=n.visitUnion;break;case w.DenseUnion:i=n.visitDenseUnion||n.visitUnion;break;case w.SparseUnion:i=n.visitSparseUnion||n.visitUnion;break;case w.Dictionary:i=n.visitDictionary;break;case w.Interval:i=n.visitInterval;break;case w.IntervalDayTime:i=n.visitIntervalDayTime||n.visitInterval;break;case w.IntervalYearMonth:i=n.visitIntervalYearMonth||n.visitInterval;break;case w.IntervalMonthDayNano:i=n.visitIntervalMonthDayNano||n.visitInterval;break;case w.Duration:i=n.visitDuration;break;case w.DurationSecond:i=n.visitDurationSecond||n.visitDuration;break;case w.DurationMillisecond:i=n.visitDurationMillisecond||n.visitDuration;break;case w.DurationMicrosecond:i=n.visitDurationMicrosecond||n.visitDuration;break;case w.DurationNanosecond:i=n.visitDurationNanosecond||n.visitDuration;break;case w.FixedSizeList:i=n.visitFixedSizeList;break;case w.Map:i=n.visitMap;break}if(typeof i=="function")return i;if(!t)return()=>null;throw new Error(`Unrecognized type '${w[e]}'`)}function Of(n){switch(n.typeId){case w.Null:return w.Null;case w.Int:{const{bitWidth:e,isSigned:t}=n;switch(e){case 8:return t?w.Int8:w.Uint8;case 16:return t?w.Int16:w.Uint16;case 32:return t?w.Int32:w.Uint32;case 64:return t?w.Int64:w.Uint64}return w.Int}case w.Float:switch(n.precision){case pt.HALF:return w.Float16;case pt.SINGLE:return w.Float32;case pt.DOUBLE:return w.Float64}return w.Float;case w.Binary:return w.Binary;case w.LargeBinary:return w.LargeBinary;case w.BinaryView:return w.BinaryView;case w.Utf8:return w.Utf8;case w.LargeUtf8:return w.LargeUtf8;case w.Utf8View:return w.Utf8View;case w.Bool:return w.Bool;case w.Decimal:return w.Decimal;case w.Time:switch(n.unit){case he.SECOND:return w.TimeSecond;case he.MILLISECOND:return w.TimeMillisecond;case he.MICROSECOND:return w.TimeMicrosecond;case he.NANOSECOND:return w.TimeNanosecond}return w.Time;case w.Timestamp:switch(n.unit){case he.SECOND:return w.TimestampSecond;case he.MILLISECOND:return w.TimestampMillisecond;case he.MICROSECOND:return w.TimestampMicrosecond;case he.NANOSECOND:return w.TimestampNanosecond}return w.Timestamp;case w.Date:switch(n.unit){case Nn.DAY:return w.DateDay;case Nn.MILLISECOND:return w.DateMillisecond}return w.Date;case w.Interval:switch(n.unit){case Ut.DAY_TIME:return w.IntervalDayTime;case Ut.YEAR_MONTH:return w.IntervalYearMonth;case Ut.MONTH_DAY_NANO:return w.IntervalMonthDayNano}return w.Interval;case w.Duration:switch(n.unit){case he.SECOND:return w.DurationSecond;case he.MILLISECOND:return w.DurationMillisecond;case he.MICROSECOND:return w.DurationMicrosecond;case he.NANOSECOND:return w.DurationNanosecond}return w.Duration;case w.Map:return w.Map;case w.List:return w.List;case w.LargeList:return w.LargeList;case w.Struct:return w.Struct;case w.Union:switch(n.mode){case an.Dense:return w.DenseUnion;case an.Sparse:return w.SparseUnion}return w.Union;case w.FixedSizeBinary:return w.FixedSizeBinary;case w.FixedSizeList:return w.FixedSizeList;case w.Dictionary:return w.Dictionary}throw new Error(`Unrecognized type '${w[n.typeId]}'`)}me.prototype.visitInt8=null;me.prototype.visitInt16=null;me.prototype.visitInt32=null;me.prototype.visitInt64=null;me.prototype.visitUint8=null;me.prototype.visitUint16=null;me.prototype.visitUint32=null;me.prototype.visitUint64=null;me.prototype.visitFloat16=null;me.prototype.visitFloat32=null;me.prototype.visitFloat64=null;me.prototype.visitDateDay=null;me.prototype.visitDateMillisecond=null;me.prototype.visitTimestampSecond=null;me.prototype.visitTimestampMillisecond=null;me.prototype.visitTimestampMicrosecond=null;me.prototype.visitTimestampNanosecond=null;me.prototype.visitTimeSecond=null;me.prototype.visitTimeMillisecond=null;me.prototype.visitTimeMicrosecond=null;me.prototype.visitTimeNanosecond=null;me.prototype.visitDenseUnion=null;me.prototype.visitSparseUnion=null;me.prototype.visitIntervalDayTime=null;me.prototype.visitIntervalYearMonth=null;me.prototype.visitIntervalMonthDayNano=null;me.prototype.visitDuration=null;me.prototype.visitDurationSecond=null;me.prototype.visitDurationMillisecond=null;me.prototype.visitDurationMicrosecond=null;me.prototype.visitDurationNanosecond=null;const tg=new Float64Array(1),ri=new Uint32Array(tg.buffer);function ng(n){const e=(n&31744)>>10,t=(n&1023)/1024,i=Math.pow(-1,(n&32768)>>15);switch(e){case 31:return i*(t?Number.NaN:1/0);case 0:return i*(t?6103515625e-14*t:0)}return i*Math.pow(2,e-15)*(1+t)}function ig(n){if(n!==n)return 32256;tg[0]=n;const e=(ri[1]&2147483648)>>16&65535;let t=ri[1]&2146435072,i=0;return t>=1089470464?ri[0]>0?t=31744:(t=(t&2080374784)>>16,i=(ri[1]&1048575)>>10):t<=1056964608?(i=1048576+(ri[1]&1048575),i=1048576+(i<<(t>>20)-998)>>21,t=0):(t=t-1056964608>>10,i=(ri[1]&1048575)+512>>10),e|t|i&65535}class ee extends me{}function ie(n){return(e,t,i)=>{if(e.setValid(t,i!=null))return n(e,t,i)}}const wA=(n,e,t)=>{n[e]=Math.floor(t/864e5)},rg=(n,e,t,i)=>{if(t+1<e.length){const r=it(e[t]),s=it(e[t+1]);n.set(i.subarray(0,s-r),r)}},MA=({offset:n,values:e},t,i)=>{const r=n+t;i?e[r>>3]|=1<<r%8:e[r>>3]&=~(1<<r%8)},bn=({values:n},e,t)=>{n[e]=t},Bl=({values:n},e,t)=>{n[e]=t},sg=({values:n},e,t)=>{n[e]=ig(t)},TA=(n,e,t)=>{switch(n.type.precision){case pt.HALF:return sg(n,e,t);case pt.SINGLE:case pt.DOUBLE:return Bl(n,e,t)}},Ol=({values:n},e,t)=>{wA(n,e,t.valueOf())},Dl=({values:n},e,t)=>{n[e]=BigInt(t)},og=({stride:n,values:e},t,i)=>{e.set(i.subarray(0,n),n*t)},ag=({values:n,valueOffsets:e},t,i)=>rg(n,e,t,i),AA=n=>{let e=n.variadicBuffers;return(!Array.isArray(e)||Object.isFrozen(e))&&(e=Array.from(e),n.variadicBuffers=e),e},cg=(n,e,t)=>{var i,r,s,o;const a=n.values;if(!a)throw new Error("BinaryView data is missing view buffer");const c=Se.ELEMENT_WIDTH,l=e*c,u=l+c;if(l<0||u>a.length)throw new RangeError(`BinaryView index ${e} out of bounds`);a.fill(0,l,u);const h=new DataView(a.buffer,a.byteOffset+l,c),f=t.length;if(h.setInt32(Se.LENGTH_OFFSET,f,!0),f<=Se.INLINE_CAPACITY){a.set(t,l+Se.INLINE_OFFSET);return}const d=((i=t[0])!==null&&i!==void 0?i:0)|((r=t[1])!==null&&r!==void 0?r:0)<<8|((s=t[2])!==null&&s!==void 0?s:0)<<16|((o=t[3])!==null&&o!==void 0?o:0)<<24;h.setUint32(Se.INLINE_OFFSET,d>>>0,!0);const p=AA(n),m=t.slice(),g=p.push(m)-1;h.setInt32(Se.BUFFER_INDEX_OFFSET,g,!0),h.setInt32(Se.BUFFER_OFFSET_OFFSET,0,!0)},CA=(n,e,t)=>{const i=t instanceof Uint8Array?t:new Uint8Array(t);cg(n,e,i)},lg=({values:n,valueOffsets:e},t,i)=>rg(n,e,t,Di(i)),IA=(n,e,t)=>{const i=Di(t);cg(n,e,i)},ug=(n,e,t)=>{n.type.unit===Nn.DAY?Ol(n,e,t):Dl(n,e,t)},Fl=({values:n},e,t)=>{n[e]=BigInt(t/1e3)},Ul=({values:n},e,t)=>{n[e]=BigInt(t)},Vl=({values:n},e,t)=>{n[e]=BigInt(t*1e3)},kl=({values:n},e,t)=>{n[e]=BigInt(t*1e6)},hg=(n,e,t)=>{switch(n.type.unit){case he.SECOND:return Fl(n,e,t);case he.MILLISECOND:return Ul(n,e,t);case he.MICROSECOND:return Vl(n,e,t);case he.NANOSECOND:return kl(n,e,t)}},Gl=({values:n},e,t)=>{n[e]=t},$l=({values:n},e,t)=>{n[e]=t},zl=({values:n},e,t)=>{n[e]=t},Hl=({values:n},e,t)=>{n[e]=t},fg=(n,e,t)=>{switch(n.type.unit){case he.SECOND:return Gl(n,e,t);case he.MILLISECOND:return $l(n,e,t);case he.MICROSECOND:return zl(n,e,t);case he.NANOSECOND:return Hl(n,e,t)}},dg=({values:n,stride:e},t,i)=>{n.set(i.subarray(0,e),e*t)},pg=(n,e,t)=>{const i=n.children[0],r=n.valueOffsets,s=Vt.getVisitFn(i),o=it(r[e]),a=it(r[e+1]);if(Array.isArray(t))for(let c=-1,l=o;l<a;)s(i,l++,t[++c]);else for(let c=-1,l=o;l<a;)s(i,l++,t.get(++c))},EA=(n,e,t)=>{const i=n.children[0],{valueOffsets:r}=n,s=Vt.getVisitFn(i);let{[e]:o,[e+1]:a}=r;const c=t instanceof Map?t.entries():Object.entries(t);for(const l of c)if(s(i,o,l),++o>=a)break},LA=(n,e)=>(t,i,r,s)=>i&&t(i,n,e[s]),RA=(n,e)=>(t,i,r,s)=>i&&t(i,n,e.get(s)),PA=(n,e)=>(t,i,r,s)=>i&&t(i,n,e.get(r.name)),NA=(n,e)=>(t,i,r,s)=>i&&t(i,n,e[r.name]),BA=(n,e,t)=>{const i=n.type.children.map(s=>Vt.getVisitFn(s.type)),r=t instanceof Map?PA(e,t):t instanceof ce?RA(e,t):Array.isArray(t)?LA(e,t):NA(e,t);n.type.children.forEach((s,o)=>r(i[o],n.children[o],s,o))},OA=(n,e,t)=>{n.type.mode===an.Dense?mg(n,e,t):gg(n,e,t)},mg=(n,e,t)=>{const i=n.type.typeIdToChildIndex[n.typeIds[e]],r=n.children[i];Vt.visit(r,n.valueOffsets[e],t)},gg=(n,e,t)=>{const i=n.type.typeIdToChildIndex[n.typeIds[e]],r=n.children[i];Vt.visit(r,e,t)},DA=(n,e,t)=>{var i;(i=n.dictionary)===null||i===void 0||i.set(n.values[e],t)},bg=(n,e,t)=>{switch(n.type.unit){case Ut.YEAR_MONTH:return Wl(n,e,t);case Ut.DAY_TIME:return jl(n,e,t);case Ut.MONTH_DAY_NANO:return Kl(n,e,t)}},jl=({values:n},e,t)=>{n.set(t.subarray(0,2),2*e)},Wl=({values:n},e,t)=>{n[e]=t[0]*12+t[1]%12},Kl=({values:n,stride:e},t,i)=>{n.set(i.subarray(0,e),e*t)},ql=({values:n},e,t)=>{n[e]=t},Xl=({values:n},e,t)=>{n[e]=t},Yl=({values:n},e,t)=>{n[e]=t},Zl=({values:n},e,t)=>{n[e]=t},yg=(n,e,t)=>{switch(n.type.unit){case he.SECOND:return ql(n,e,t);case he.MILLISECOND:return Xl(n,e,t);case he.MICROSECOND:return Yl(n,e,t);case he.NANOSECOND:return Zl(n,e,t)}},FA=(n,e,t)=>{const{stride:i}=n,r=n.children[0],s=Vt.getVisitFn(r);if(Array.isArray(t))for(let o=-1,a=e*i;++o<i;)s(r,a+o,t[o]);else for(let o=-1,a=e*i;++o<i;)s(r,a+o,t.get(o))};ee.prototype.visitBool=ie(MA);ee.prototype.visitInt=ie(bn);ee.prototype.visitInt8=ie(bn);ee.prototype.visitInt16=ie(bn);ee.prototype.visitInt32=ie(bn);ee.prototype.visitInt64=ie(bn);ee.prototype.visitUint8=ie(bn);ee.prototype.visitUint16=ie(bn);ee.prototype.visitUint32=ie(bn);ee.prototype.visitUint64=ie(bn);ee.prototype.visitFloat=ie(TA);ee.prototype.visitFloat16=ie(sg);ee.prototype.visitFloat32=ie(Bl);ee.prototype.visitFloat64=ie(Bl);ee.prototype.visitUtf8=ie(lg);ee.prototype.visitLargeUtf8=ie(lg);ee.prototype.visitUtf8View=ie(IA);ee.prototype.visitBinary=ie(ag);ee.prototype.visitLargeBinary=ie(ag);ee.prototype.visitBinaryView=ie(CA);ee.prototype.visitFixedSizeBinary=ie(og);ee.prototype.visitDate=ie(ug);ee.prototype.visitDateDay=ie(Ol);ee.prototype.visitDateMillisecond=ie(Dl);ee.prototype.visitTimestamp=ie(hg);ee.prototype.visitTimestampSecond=ie(Fl);ee.prototype.visitTimestampMillisecond=ie(Ul);ee.prototype.visitTimestampMicrosecond=ie(Vl);ee.prototype.visitTimestampNanosecond=ie(kl);ee.prototype.visitTime=ie(fg);ee.prototype.visitTimeSecond=ie(Gl);ee.prototype.visitTimeMillisecond=ie($l);ee.prototype.visitTimeMicrosecond=ie(zl);ee.prototype.visitTimeNanosecond=ie(Hl);ee.prototype.visitDecimal=ie(dg);ee.prototype.visitList=ie(pg);ee.prototype.visitLargeList=ie(pg);ee.prototype.visitStruct=ie(BA);ee.prototype.visitUnion=ie(OA);ee.prototype.visitDenseUnion=ie(mg);ee.prototype.visitSparseUnion=ie(gg);ee.prototype.visitDictionary=ie(DA);ee.prototype.visitInterval=ie(bg);ee.prototype.visitIntervalDayTime=ie(jl);ee.prototype.visitIntervalYearMonth=ie(Wl);ee.prototype.visitIntervalMonthDayNano=ie(Kl);ee.prototype.visitDuration=ie(yg);ee.prototype.visitDurationSecond=ie(ql);ee.prototype.visitDurationMillisecond=ie(Xl);ee.prototype.visitDurationMicrosecond=ie(Yl);ee.prototype.visitDurationNanosecond=ie(Zl);ee.prototype.visitFixedSizeList=ie(FA);ee.prototype.visitMap=ie(EA);const Vt=new ee,zt=Symbol.for("parent"),_i=Symbol.for("rowIndex");class Jl{constructor(e,t){return this[zt]=e,this[_i]=t,new Proxy(this,kA)}toArray(){return Object.values(this.toJSON())}toJSON(){const e=this[_i],t=this[zt],i=t.type.children,r={};for(let s=-1,o=i.length;++s<o;)r[i[s].name]=Ct.visit(t.children[s],e);return r}toString(){return`{${[...this].map(([e,t])=>`${Xn(e)}: ${Xn(t)}`).join(", ")}}`}[Symbol.for("nodejs.util.inspect.custom")](){return this.toString()}[Symbol.iterator](){return new UA(this[zt],this[_i])}}class UA{constructor(e,t){this.childIndex=0,this.children=e.children,this.rowIndex=t,this.childFields=e.type.children,this.numChildren=this.childFields.length}[Symbol.iterator](){return this}next(){const e=this.childIndex;return e<this.numChildren?(this.childIndex=e+1,{done:!1,value:[this.childFields[e].name,Ct.visit(this.children[e],this.rowIndex)]}):{done:!0,value:null}}}Object.defineProperties(Jl.prototype,{[Symbol.toStringTag]:{enumerable:!1,configurable:!1,value:"Row"},[zt]:{writable:!0,enumerable:!1,configurable:!1,value:null},[_i]:{writable:!0,enumerable:!1,configurable:!1,value:-1}});class VA{isExtensible(){return!1}deleteProperty(){return!1}preventExtensions(){return!0}ownKeys(e){return e[zt].type.children.map(t=>t.name)}has(e,t){return e[zt].type.children.some(i=>i.name===t)}getOwnPropertyDescriptor(e,t){if(e[zt].type.children.some(i=>i.name===t))return{writable:!0,enumerable:!0,configurable:!0}}get(e,t){if(Reflect.has(e,t))return e[t];const i=e[zt].type.children.findIndex(r=>r.name===t);if(i!==-1){const r=Ct.visit(e[zt].children[i],e[_i]);return Reflect.set(e,t,r),r}}set(e,t,i){const r=e[zt].type.children.findIndex(s=>s.name===t);return r!==-1?(Vt.visit(e[zt].children[r],e[_i],i),Reflect.set(e,t,i)):Reflect.has(e,t)||typeof t=="symbol"?Reflect.set(e,t,i):!1}}const kA=new VA;class q extends me{}function te(n){return(e,t)=>e.getValid(t)?n(e,t):null}const GA=(n,e)=>864e5*n[e],si=16,$A=12,zA=(n,e)=>null,vg=(n,e,t)=>{if(t+1>=e.length)return null;const i=it(e[t]),r=it(e[t+1]);return n.subarray(i,r)},HA=({offset:n,values:e},t)=>{const i=n+t;return(e[i>>3]&1<<i%8)!==0},_g=({values:n},e)=>GA(n,e),xg=({values:n},e)=>it(n[e]),On=({stride:n,values:e},t)=>e[n*t],jA=({stride:n,values:e},t)=>ng(e[n*t]),Sg=({values:n},e)=>n[e],WA=({stride:n,values:e},t)=>e.subarray(n*t,n*(t+1)),wg=({values:n,valueOffsets:e},t)=>vg(n,e,t),Mg=(n,e)=>{var t;const i=n.values;if(!i)throw new Error("BinaryView data is missing view buffer");const r=e*si,s=r+si;if(r<0||s>i.length)throw new Error(`BinaryView data buffer is too short: expected ${si} bytes, got ${Math.max(0,i.length-r)}`);const o=i.subarray(r,s);if(o.length<si)throw new Error(`BinaryView data buffer is too short: expected ${si} bytes, got ${o.length}`);const a=new DataView(i.buffer,o.byteOffset,si),c=a.getInt32(0,!0);if(c<=0)return new Uint8Array(0);if(c<=$A)return o.subarray(4,4+c);const l=a.getInt32(8,!0),u=a.getInt32(12,!0),h=(t=n.variadicBuffers)===null||t===void 0?void 0:t[l];if(!h)throw new Error(`BinaryView variadic buffer ${l} is missing`);return h.subarray(u,u+c)},KA=(n,e)=>Mg(n,e),Tg=({values:n,valueOffsets:e},t)=>{const i=vg(n,e,t);return i!==null?ym(i):null},qA=(n,e)=>{const t=Mg(n,e);return ym(t)},XA=({values:n},e)=>n[e],YA=({type:n,values:e},t)=>n.precision!==pt.HALF?e[t]:ng(e[t]),ZA=(n,e)=>n.type.unit===Nn.DAY?_g(n,e):xg(n,e),Ag=({values:n},e)=>1e3*it(n[e]),Cg=({values:n},e)=>it(n[e]),Ig=({values:n},e)=>_m(n[e],BigInt(1e3)),Eg=({values:n},e)=>_m(n[e],BigInt(1e6)),JA=(n,e)=>{switch(n.type.unit){case he.SECOND:return Ag(n,e);case he.MILLISECOND:return Cg(n,e);case he.MICROSECOND:return Ig(n,e);case he.NANOSECOND:return Eg(n,e)}},Lg=({values:n},e)=>n[e],Rg=({values:n},e)=>n[e],Pg=({values:n},e)=>n[e],Ng=({values:n},e)=>n[e],QA=(n,e)=>{switch(n.type.unit){case he.SECOND:return Lg(n,e);case he.MILLISECOND:return Rg(n,e);case he.MICROSECOND:return Pg(n,e);case he.NANOSECOND:return Ng(n,e)}},eC=({values:n,stride:e},t)=>Rl.decimal(n.subarray(e*t,e*(t+1))),Bg=(n,e)=>{const{valueOffsets:t,stride:i,children:r}=n,s=it(t[e*i]),o=it(t[e*i+1]),c=r[0].slice(s,o-s);return new ce([c])},tC=(n,e)=>{const{valueOffsets:t,children:i}=n,{[e]:r,[e+1]:s}=t,o=i[0];return new Lo(o.slice(r,s-r))},nC=(n,e)=>new Jl(n,e),iC=(n,e)=>n.type.mode===an.Dense?Og(n,e):Dg(n,e),Og=(n,e)=>{const t=n.type.typeIdToChildIndex[n.typeIds[e]],i=n.children[t];return Ct.visit(i,n.valueOffsets[e])},Dg=(n,e)=>{const t=n.type.typeIdToChildIndex[n.typeIds[e]],i=n.children[t];return Ct.visit(i,e)},rC=(n,e)=>{var t;return(t=n.dictionary)===null||t===void 0?void 0:t.get(n.values[e])},sC=(n,e)=>n.type.unit===Ut.MONTH_DAY_NANO?Vg(n,e):n.type.unit===Ut.DAY_TIME?Fg(n,e):Ug(n,e),Fg=({values:n},e)=>n.subarray(2*e,2*(e+1)),Ug=({values:n},e)=>{const t=n[e],i=new Int32Array(2);return i[0]=Math.trunc(t/12),i[1]=Math.trunc(t%12),i},Vg=({values:n},e)=>n.subarray(4*e,4*(e+1)),kg=({values:n},e)=>n[e],Gg=({values:n},e)=>n[e],$g=({values:n},e)=>n[e],zg=({values:n},e)=>n[e],oC=(n,e)=>{switch(n.type.unit){case he.SECOND:return kg(n,e);case he.MILLISECOND:return Gg(n,e);case he.MICROSECOND:return $g(n,e);case he.NANOSECOND:return zg(n,e)}},aC=(n,e)=>{const{stride:t,children:i}=n,s=i[0].slice(e*t,t);return new ce([s])};q.prototype.visitNull=te(zA);q.prototype.visitBool=te(HA);q.prototype.visitInt=te(XA);q.prototype.visitInt8=te(On);q.prototype.visitInt16=te(On);q.prototype.visitInt32=te(On);q.prototype.visitInt64=te(Sg);q.prototype.visitUint8=te(On);q.prototype.visitUint16=te(On);q.prototype.visitUint32=te(On);q.prototype.visitUint64=te(Sg);q.prototype.visitFloat=te(YA);q.prototype.visitFloat16=te(jA);q.prototype.visitFloat32=te(On);q.prototype.visitFloat64=te(On);q.prototype.visitUtf8=te(Tg);q.prototype.visitLargeUtf8=te(Tg);q.prototype.visitUtf8View=te(qA);q.prototype.visitBinary=te(wg);q.prototype.visitLargeBinary=te(wg);q.prototype.visitBinaryView=te(KA);q.prototype.visitFixedSizeBinary=te(WA);q.prototype.visitDate=te(ZA);q.prototype.visitDateDay=te(_g);q.prototype.visitDateMillisecond=te(xg);q.prototype.visitTimestamp=te(JA);q.prototype.visitTimestampSecond=te(Ag);q.prototype.visitTimestampMillisecond=te(Cg);q.prototype.visitTimestampMicrosecond=te(Ig);q.prototype.visitTimestampNanosecond=te(Eg);q.prototype.visitTime=te(QA);q.prototype.visitTimeSecond=te(Lg);q.prototype.visitTimeMillisecond=te(Rg);q.prototype.visitTimeMicrosecond=te(Pg);q.prototype.visitTimeNanosecond=te(Ng);q.prototype.visitDecimal=te(eC);q.prototype.visitList=te(Bg);q.prototype.visitLargeList=te(Bg);q.prototype.visitStruct=te(nC);q.prototype.visitUnion=te(iC);q.prototype.visitDenseUnion=te(Og);q.prototype.visitSparseUnion=te(Dg);q.prototype.visitDictionary=te(rC);q.prototype.visitInterval=te(sC);q.prototype.visitIntervalDayTime=te(Fg);q.prototype.visitIntervalYearMonth=te(Ug);q.prototype.visitIntervalMonthDayNano=te(Vg);q.prototype.visitDuration=te(oC);q.prototype.visitDurationSecond=te(kg);q.prototype.visitDurationMillisecond=te(Gg);q.prototype.visitDurationMicrosecond=te($g);q.prototype.visitDurationNanosecond=te(zg);q.prototype.visitFixedSizeList=te(aC);q.prototype.visitMap=te(tC);const Ct=new q,zn=Symbol.for("keys"),xi=Symbol.for("vals"),ui=Symbol.for("kKeysAsStrings"),Cc=Symbol.for("_kKeysAsStrings");class Lo{constructor(e){return this[zn]=new ce([e.children[0]]).memoize(),this[xi]=e.children[1],new Proxy(this,new lC)}get[ui](){return this[Cc]||(this[Cc]=Array.from(this[zn].toArray(),String))}[Symbol.iterator](){return new cC(this[zn],this[xi])}get size(){return this[zn].length}toArray(){return Object.values(this.toJSON())}toJSON(){const e=this[zn],t=this[xi],i={};for(let r=-1,s=e.length;++r<s;)i[e.get(r)]=Ct.visit(t,r);return i}toString(){return`{${[...this].map(([e,t])=>`${Xn(e)}: ${Xn(t)}`).join(", ")}}`}[Symbol.for("nodejs.util.inspect.custom")](){return this.toString()}}class cC{constructor(e,t){this.keys=e,this.vals=t,this.keyIndex=0,this.numKeys=e.length}[Symbol.iterator](){return this}next(){const e=this.keyIndex;return e===this.numKeys?{done:!0,value:null}:(this.keyIndex++,{done:!1,value:[this.keys.get(e),Ct.visit(this.vals,e)]})}}class lC{isExtensible(){return!1}deleteProperty(){return!1}preventExtensions(){return!0}ownKeys(e){return e[ui]}has(e,t){return e[ui].includes(t)}getOwnPropertyDescriptor(e,t){if(e[ui].indexOf(t)!==-1)return{writable:!0,enumerable:!0,configurable:!0}}get(e,t){if(Reflect.has(e,t))return e[t];const i=e[ui].indexOf(t);if(i!==-1){const r=Ct.visit(Reflect.get(e,xi),i);return Reflect.set(e,t,r),r}}set(e,t,i){const r=e[ui].indexOf(t);return r!==-1?(Vt.visit(Reflect.get(e,xi),r,i),Reflect.set(e,t,i)):Reflect.has(e,t)?Reflect.set(e,t,i):!1}}Object.defineProperties(Lo.prototype,{[Symbol.toStringTag]:{enumerable:!1,configurable:!1,value:"Row"},[zn]:{writable:!0,enumerable:!1,configurable:!1,value:null},[xi]:{writable:!0,enumerable:!1,configurable:!1,value:null},[Cc]:{writable:!0,enumerable:!1,configurable:!1,value:null}});let Df;function Hg(n,e,t,i){const{length:r=0}=n;let s=typeof e!="number"?0:e,o=typeof t!="number"?r:t;return s<0&&(s=(s%r+r)%r),o<0&&(o=(o%r+r)%r),o<s&&(Df=s,s=o,o=Df),o>r&&(o=r),i?i(n,s,o):[s,o]}const Ql=(n,e)=>n<0?e+n:n,Ff=n=>n!==n;function Fi(n){if(typeof n!=="object"||n===null)return Ff(n)?Ff:t=>t===n;if(n instanceof Date){const t=n.valueOf();return i=>i instanceof Date?i.valueOf()===t:!1}return ArrayBuffer.isView(n)?t=>t?pA(n,t):!1:n instanceof Map?hC(n):Array.isArray(n)?uC(n):n instanceof ce?fC(n):dC(n,!0)}function uC(n){const e=[];for(let t=-1,i=n.length;++t<i;)e[t]=Fi(n[t]);return Ro(e)}function hC(n){let e=-1;const t=[];for(const i of n.values())t[++e]=Fi(i);return Ro(t)}function fC(n){const e=[];for(let t=-1,i=n.length;++t<i;)e[t]=Fi(n.get(t));return Ro(e)}function dC(n,e=!1){const t=Object.keys(n);if(!e&&t.length===0)return()=>!1;const i=[];for(let r=-1,s=t.length;++r<s;)i[r]=Fi(n[t[r]]);return Ro(i,t)}function Ro(n,e){return t=>{if(!t||typeof t!="object")return!1;switch(t.constructor){case Array:return pC(n,t);case Map:return Uf(n,t,t.keys());case Lo:case Jl:case Object:case void 0:return Uf(n,t,e||Object.keys(t))}return t instanceof ce?mC(n,t):!1}}function pC(n,e){const t=n.length;if(e.length!==t)return!1;for(let i=-1;++i<t;)if(!n[i](e[i]))return!1;return!0}function mC(n,e){const t=n.length;if(e.length!==t)return!1;for(let i=-1;++i<t;)if(!n[i](e.get(i)))return!1;return!0}function Uf(n,e,t){const i=t[Symbol.iterator](),r=e instanceof Map?e.keys():Object.keys(e)[Symbol.iterator](),s=e instanceof Map?e.values():Object.values(e)[Symbol.iterator]();let o=0;const a=n.length;let c=s.next(),l=i.next(),u=r.next();for(;o<a&&!l.done&&!u.done&&!c.done&&!(l.value!==u.value||!n[o](c.value));++o,l=i.next(),u=r.next(),c=s.next());return o===a&&l.done&&u.done&&c.done?!0:(i.return&&i.return(),r.return&&r.return(),s.return&&s.return(),!1)}function jg(n,e,t,i){return(t&1<<i)!==0}function gC(n,e,t,i){return(t&1<<i)>>i}function Vf(n,e,t){const i=t.byteLength+7&-8;if(n>0||t.byteLength<i){const r=new Uint8Array(i);return r.set(n%8===0?t.subarray(n>>3):bC(new eu(t,n,e,null,jg)).subarray(0,i)),r}return t}function bC(n){const e=[];let t=0,i=0,r=0;for(const o of n)o&&(r|=1<<i),++i===8&&(e[t++]=r,r=i=0);(t===0||i>0)&&(e[t++]=r);const s=new Uint8Array(e.length+7&-8);return s.set(e),s}class eu{constructor(e,t,i,r,s){this.bytes=e,this.length=i,this.context=r,this.get=s,this.bit=t%8,this.byteIndex=t>>3,this.byte=e[this.byteIndex++],this.index=0}next(){return this.index<this.length?(this.bit===8&&(this.bit=0,this.byte=this.bytes[this.byteIndex++]),{value:this.get(this.context,this.index++,this.byte,this.bit++)}):{done:!0,value:null}}[Symbol.iterator](){return this}}function Ic(n,e,t){if(t-e<=0)return 0;if(t-e<8){let s=0;for(const o of new eu(n,e,t-e,n,gC))s+=o;return s}const i=t>>3<<3,r=e+(e%8===0?0:8-e%8);return Ic(n,e,r)+Ic(n,i,t)+yC(n,r>>3,i-r>>3)}function yC(n,e,t){let i=0,r=Math.trunc(e);const s=new DataView(n.buffer,n.byteOffset,n.byteLength),o=t===void 0?n.byteLength:r+t;for(;o-r>=4;)i+=Sa(s.getUint32(r)),r+=4;for(;o-r>=2;)i+=Sa(s.getUint16(r)),r+=2;for(;o-r>=1;)i+=Sa(s.getUint8(r)),r+=1;return i}function Sa(n){let e=Math.trunc(n);return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}const vC=-1,Wg=Symbol.for("apache-arrow/Data");class de{static isData(e){return e?.[Wg]===!0}get typeId(){return this.type.typeId}get ArrayType(){return this.type.ArrayType}get buffers(){return[this.valueOffsets,this.values,this.nullBitmap,this.typeIds]}get nullable(){if(this._nullCount!==0){const{type:e}=this;return se.isSparseUnion(e)?this.children.some(t=>t.nullable):se.isDenseUnion(e)?this.children.some(t=>t.nullable):this.nullBitmap&&this.nullBitmap.byteLength>0}return!0}get byteLength(){let e=0;const{valueOffsets:t,values:i,nullBitmap:r,typeIds:s}=this;return t&&(e+=t.byteLength),i&&(e+=i.byteLength),r&&(e+=r.byteLength),s&&(e+=s.byteLength),e+=this.variadicBuffers.reduce((o,a)=>{var c;return o+((c=a?.byteLength)!==null&&c!==void 0?c:0)},0),this.children.reduce((o,a)=>o+a.byteLength,e)}get nullCount(){if(se.isUnion(this.type))return this.children.reduce((i,r)=>i+r.nullCount,0);let e=this._nullCount,t;return e<=vC&&(t=this.nullBitmap)&&(this._nullCount=e=t.length===0?0:this.length-Ic(t,this.offset,this.offset+this.length)),e}constructor(e,t,i,r,s,o=[],a,c=[]){var l;this.type=e,this.children=o,this.dictionary=a,this.offset=Math.floor(Math.max(t||0,0)),this.length=Math.floor(Math.max(i||0,0)),this._nullCount=Math.floor(Math.max(r||0,-1));let u;s instanceof de?(this.stride=s.stride,this.values=s.values,this.typeIds=s.typeIds,this.nullBitmap=s.nullBitmap,this.valueOffsets=s.valueOffsets,this.variadicBuffers=s.variadicBuffers):(this.stride=Qt(e),s&&((u=s[0])&&(this.valueOffsets=u),(u=s[1])&&(this.values=u),(u=s[2])&&(this.nullBitmap=u),(u=s[3])&&(this.typeIds=u)),this.variadicBuffers=c),(l=this.variadicBuffers)!==null&&l!==void 0||(this.variadicBuffers=[])}getValid(e){const{type:t}=this;if(se.isUnion(t)){const i=t,r=this.typeIds[e],s=i.typeIdToChildIndex[r],o=this.children[s],a=this.valueOffsets,c=i.mode===an.Dense&&a?Number(a[e]):e;return o.getValid(c)}if(this.nullable&&this.nullCount>0){const i=this.offset+e;return(this.nullBitmap[i>>3]&1<<i%8)!==0}return!0}setValid(e,t){let i;const{type:r}=this;if(se.isUnion(r)){const s=r,o=this.typeIds[e],a=s.typeIdToChildIndex[o],c=this.children[a],l=this.valueOffsets,u=s.mode===an.Dense&&l?Number(l[e]):e;i=c.getValid(u),c.setValid(u,t)}else{let{nullBitmap:s}=this;const{offset:o,length:a}=this,c=o+e,l=1<<c%8,u=c>>3;(!s||s.byteLength<=u)&&(s=new Uint8Array((o+a+63&-64)>>3).fill(255),this.nullCount>0?(s.set(Vf(o,a,this.nullBitmap),0),Object.assign(this,{nullBitmap:s})):Object.assign(this,{nullBitmap:s,_nullCount:0}));const h=s[u];i=(h&l)!==0,s[u]=t?h|l:h&~l}return i!==!!t&&(this._nullCount=this.nullCount+(t?-1:1)),t}clone(e=this.type,t=this.offset,i=this.length,r=this._nullCount,s=this,o=this.children,a=this.variadicBuffers){return new de(e,t,i,r,s,o,this.dictionary,a)}slice(e,t){const{stride:i,typeId:r,children:s}=this,o=+(this._nullCount===0)-1,a=r===16?i:1,c=this._sliceBuffers(e,t,i,r);return this.clone(this.type,this.offset+e,t,o,c,s.length===0||this.valueOffsets?s:this._sliceChildren(s,a*e,a*t),this.variadicBuffers)}_changeLengthAndBackfillNullBitmap(e){if(this.typeId===w.Null)return this.clone(this.type,0,e,0,this.buffers,this.children,this.variadicBuffers);const{length:t,nullCount:i}=this,r=new Uint8Array((e+63&-64)>>3).fill(255,0,t>>3);r[t>>3]=(1<<t-(t&-8))-1,i>0&&r.set(Vf(this.offset,t,this.nullBitmap),0);const s=this.buffers;return s[Gt.VALIDITY]=r,this.clone(this.type,0,e,i+(e-t),s,this.children,this.variadicBuffers)}_sliceBuffers(e,t,i,r){let s;const{buffers:o}=this;if((s=o[Gt.TYPE])&&(o[Gt.TYPE]=s.subarray(e,e+t)),se.isBinaryView(this.type)||se.isUtf8View(this.type)){const a=Se.ELEMENT_WIDTH;(s=o[Gt.DATA])&&(o[Gt.DATA]=s.subarray(e*a,(e+t)*a))}else(s=o[Gt.OFFSET])&&(o[Gt.OFFSET]=s.subarray(e,e+t+1))||(s=o[Gt.DATA])&&(o[Gt.DATA]=r===6?s:s.subarray(i*e,i*(e+t)));return o}_sliceChildren(e,t,i){return e.map(r=>r.slice(t,i))}}de.prototype.children=Object.freeze([]);de.prototype[Wg]=!0;Object.defineProperty(de,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===de&&de.isData(e)}});class gr extends me{visit(e){return this.getVisitFn(e.type).call(this,e)}visitNull(e){const{["type"]:t,["offset"]:i=0,["length"]:r=0}=e;return new de(t,i,r,r)}visitBool(e){const{["type"]:t,["offset"]:i=0}=e,r=Ce(e.nullBitmap),s=Xe(t.ArrayType,e.data),{["length"]:o=s.length>>3,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new de(t,i,o,a,[void 0,s,r])}visitInt(e){const{["type"]:t,["offset"]:i=0}=e,r=Ce(e.nullBitmap),s=Xe(t.ArrayType,e.data),{["length"]:o=s.length,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new de(t,i,o,a,[void 0,s,r])}visitFloat(e){const{["type"]:t,["offset"]:i=0}=e,r=Ce(e.nullBitmap),s=Xe(t.ArrayType,e.data),{["length"]:o=s.length,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new de(t,i,o,a,[void 0,s,r])}visitUtf8(e){const{["type"]:t,["offset"]:i=0}=e,r=Ce(e.data),s=Ce(e.nullBitmap),o=tr(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new de(t,i,a,c,[o,r,s])}visitUtf8View(e){var t;const{["type"]:i,["offset"]:r=0}=e,s=Xe(i.ArrayType,e.views),o=Ce(e.nullBitmap),a=(e.variadicBuffers||[]).map(u=>Ce(u)),c=(t=e.length)!==null&&t!==void 0?t:Math.trunc(s.length/Er.ELEMENT_WIDTH),l=e.nullBitmap?-1:0;return new de(i,r,c,l,[void 0,s,o],[],void 0,a)}visitLargeUtf8(e){const{["type"]:t,["offset"]:i=0}=e,r=Ce(e.data),s=Ce(e.nullBitmap),o=_a(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new de(t,i,a,c,[o,r,s])}visitBinary(e){const{["type"]:t,["offset"]:i=0}=e,r=Ce(e.data),s=Ce(e.nullBitmap),o=tr(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new de(t,i,a,c,[o,r,s])}visitBinaryView(e){var t;const{["type"]:i,["offset"]:r=0}=e,s=Xe(i.ArrayType,e.views),o=Ce(e.nullBitmap),a=(e.variadicBuffers||[]).map(u=>Ce(u)),c=(t=e.length)!==null&&t!==void 0?t:Math.trunc(s.length/Se.ELEMENT_WIDTH),l=e.nullBitmap?-1:0;return new de(i,r,c,l,[void 0,s,o],[],void 0,a)}visitLargeBinary(e){const{["type"]:t,["offset"]:i=0}=e,r=Ce(e.data),s=Ce(e.nullBitmap),o=_a(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new de(t,i,a,c,[o,r,s])}visitFixedSizeBinary(e){const{["type"]:t,["offset"]:i=0}=e,r=Ce(e.nullBitmap),s=Xe(t.ArrayType,e.data),{["length"]:o=s.length/Qt(t),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new de(t,i,o,a,[void 0,s,r])}visitDate(e){const{["type"]:t,["offset"]:i=0}=e,r=Ce(e.nullBitmap),s=Xe(t.ArrayType,e.data),{["length"]:o=s.length/Qt(t),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new de(t,i,o,a,[void 0,s,r])}visitTimestamp(e){const{["type"]:t,["offset"]:i=0}=e,r=Ce(e.nullBitmap),s=Xe(t.ArrayType,e.data),{["length"]:o=s.length/Qt(t),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new de(t,i,o,a,[void 0,s,r])}visitTime(e){const{["type"]:t,["offset"]:i=0}=e,r=Ce(e.nullBitmap),s=Xe(t.ArrayType,e.data),{["length"]:o=s.length/Qt(t),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new de(t,i,o,a,[void 0,s,r])}visitDecimal(e){const{["type"]:t,["offset"]:i=0}=e,r=Ce(e.nullBitmap),s=Xe(t.ArrayType,e.data),{["length"]:o=s.length/Qt(t),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new de(t,i,o,a,[void 0,s,r])}visitList(e){const{["type"]:t,["offset"]:i=0,["child"]:r}=e,s=Ce(e.nullBitmap),o=tr(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new de(t,i,a,c,[o,void 0,s],[r])}visitLargeList(e){const{["type"]:t,["offset"]:i=0,["child"]:r}=e,s=Ce(e.nullBitmap),o=_a(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new de(t,i,a,c,[o,void 0,s],[r])}visitStruct(e){const{["type"]:t,["offset"]:i=0,["children"]:r=[]}=e,s=Ce(e.nullBitmap),{length:o=r.reduce((c,{length:l})=>Math.max(c,l),0),nullCount:a=e.nullBitmap?-1:0}=e;return new de(t,i,o,a,[void 0,void 0,s],r)}visitUnion(e){const{["type"]:t,["offset"]:i=0,["children"]:r=[]}=e,s=Xe(t.ArrayType,e.typeIds),{["length"]:o=s.length,["nullCount"]:a=-1}=e;if(se.isSparseUnion(t))return new de(t,i,o,a,[void 0,void 0,void 0,s],r);const c=tr(e.valueOffsets);return new de(t,i,o,a,[c,void 0,void 0,s],r)}visitDictionary(e){const{["type"]:t,["offset"]:i=0}=e,r=Ce(e.nullBitmap),s=Xe(t.indices.ArrayType,e.data),{["dictionary"]:o=new ce([new gr().visit({type:t.dictionary})])}=e,{["length"]:a=s.length,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new de(t,i,a,c,[void 0,s,r],[],o)}visitInterval(e){const{["type"]:t,["offset"]:i=0}=e,r=Ce(e.nullBitmap),s=Xe(t.ArrayType,e.data),{["length"]:o=s.length/Qt(t),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new de(t,i,o,a,[void 0,s,r])}visitDuration(e){const{["type"]:t,["offset"]:i=0}=e,r=Ce(e.nullBitmap),s=Xe(t.ArrayType,e.data),{["length"]:o=s.length,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new de(t,i,o,a,[void 0,s,r])}visitFixedSizeList(e){const{["type"]:t,["offset"]:i=0,["child"]:r=new gr().visit({type:t.valueType})}=e,s=Ce(e.nullBitmap),{["length"]:o=r.length/Qt(t),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new de(t,i,o,a,[void 0,void 0,s],[r])}visitMap(e){const{["type"]:t,["offset"]:i=0,["child"]:r=new gr().visit({type:t.childType})}=e,s=Ce(e.nullBitmap),o=tr(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new de(t,i,a,c,[o,void 0,s],[r])}}const _C=new gr;function Pe(n){return _C.visit(n)}class kf{constructor(e=0,t){this.numChunks=e,this.getChunkIterator=t,this.chunkIndex=0,this.chunkIterator=this.getChunkIterator(0)}next(){for(;this.chunkIndex<this.numChunks;){const e=this.chunkIterator.next();if(!e.done)return e;++this.chunkIndex<this.numChunks&&(this.chunkIterator=this.getChunkIterator(this.chunkIndex))}return{done:!0,value:null}}[Symbol.iterator](){return this}}function xC(n){return n.some(e=>e.nullable)}function Kg(n){return n.reduce((e,t)=>e+t.nullCount,0)}function qg(n){return n.reduce((e,t,i)=>(e[i+1]=e[i]+t.length,e),new Uint32Array(n.length+1))}function Xg(n,e,t,i){const r=[];for(let s=-1,o=n.length;++s<o;){const a=n[s],c=e[s],{length:l}=a;if(c>=i)break;if(t>=c+l)continue;if(c>=t&&c+l<=i){r.push(a);continue}const u=Math.max(0,t-c),h=Math.min(i-c,l);r.push(a.slice(u,h-u))}return r.length===0&&r.push(n[0].slice(0,0)),r}function tu(n,e,t,i){let r=0,s=0,o=e.length-1;do{if(r>=o-1)return t<e[o]?i(n,r,t-e[r]):null;s=r+Math.trunc((o-r)*.5),t<e[s]?o=s:r=s}while(r<o)}function nu(n,e){return n.getValid(e)}function ro(n){function e(t,i,r){return n(t[i],r)}return function(t){const i=this.data;return tu(i,this._offsets,t,e)}}function Yg(n){let e;function t(i,r,s){return n(i[r],s,e)}return function(i,r){const s=this.data;e=r;const o=tu(s,this._offsets,i,t);return e=void 0,o}}function Zg(n){let e;function t(i,r,s){let o=s,a=0,c=0;for(let l=r-1,u=i.length;++l<u;){const h=i[l];if(~(a=n(h,e,o)))return c+a;o=0,c+=h.length}return-1}return function(i,r){e=i;const s=this.data,o=typeof r!="number"?t(s,0,0):tu(s,this._offsets,r,t);return e=void 0,o}}class X extends me{}function SC(n,e){return e===null&&n.length>0?0:-1}function wC(n,e){const{nullBitmap:t}=n;if(!t||n.nullCount<=0)return-1;let i=0;for(const r of new eu(t,n.offset+(e||0),n.length,t,jg)){if(!r)return i;++i}return-1}function oe(n,e,t){if(e===void 0)return-1;if(e===null)switch(n.typeId){case w.Union:break;case w.Dictionary:break;default:return wC(n,t)}const i=Ct.getVisitFn(n),r=Fi(e);for(let s=(t||0)-1,o=n.length;++s<o;)if(r(i(n,s)))return s;return-1}function Jg(n,e,t){const i=Ct.getVisitFn(n),r=Fi(e);for(let s=(t||0)-1,o=n.length;++s<o;)if(r(i(n,s)))return s;return-1}X.prototype.visitNull=SC;X.prototype.visitBool=oe;X.prototype.visitInt=oe;X.prototype.visitInt8=oe;X.prototype.visitInt16=oe;X.prototype.visitInt32=oe;X.prototype.visitInt64=oe;X.prototype.visitUint8=oe;X.prototype.visitUint16=oe;X.prototype.visitUint32=oe;X.prototype.visitUint64=oe;X.prototype.visitFloat=oe;X.prototype.visitFloat16=oe;X.prototype.visitFloat32=oe;X.prototype.visitFloat64=oe;X.prototype.visitUtf8=oe;X.prototype.visitLargeUtf8=oe;X.prototype.visitUtf8View=oe;X.prototype.visitBinary=oe;X.prototype.visitLargeBinary=oe;X.prototype.visitBinaryView=oe;X.prototype.visitFixedSizeBinary=oe;X.prototype.visitDate=oe;X.prototype.visitDateDay=oe;X.prototype.visitDateMillisecond=oe;X.prototype.visitTimestamp=oe;X.prototype.visitTimestampSecond=oe;X.prototype.visitTimestampMillisecond=oe;X.prototype.visitTimestampMicrosecond=oe;X.prototype.visitTimestampNanosecond=oe;X.prototype.visitTime=oe;X.prototype.visitTimeSecond=oe;X.prototype.visitTimeMillisecond=oe;X.prototype.visitTimeMicrosecond=oe;X.prototype.visitTimeNanosecond=oe;X.prototype.visitDecimal=oe;X.prototype.visitList=oe;X.prototype.visitLargeList=oe;X.prototype.visitStruct=oe;X.prototype.visitUnion=oe;X.prototype.visitDenseUnion=Jg;X.prototype.visitSparseUnion=Jg;X.prototype.visitDictionary=oe;X.prototype.visitInterval=oe;X.prototype.visitIntervalDayTime=oe;X.prototype.visitIntervalYearMonth=oe;X.prototype.visitIntervalMonthDayNano=oe;X.prototype.visitDuration=oe;X.prototype.visitDurationSecond=oe;X.prototype.visitDurationMillisecond=oe;X.prototype.visitDurationMicrosecond=oe;X.prototype.visitDurationNanosecond=oe;X.prototype.visitFixedSizeList=oe;X.prototype.visitMap=oe;const so=new X;class Y extends me{}function ne(n){const{type:e}=n;if(n.nullCount===0&&n.stride===1&&(se.isInt(e)&&e.bitWidth!==64||se.isTime(e)&&e.bitWidth!==64||se.isFloat(e)&&e.precision!==pt.HALF))return new kf(n.data.length,i=>{const r=n.data[i];return r.values.subarray(0,r.length)[Symbol.iterator]()});let t=0;return new kf(n.data.length,i=>{const s=n.data[i].length,o=n.slice(t,t+s);return t+=s,new MC(o)})}class MC{constructor(e){this.vector=e,this.index=0}next(){return this.index<this.vector.length?{value:this.vector.get(this.index++)}:{done:!0,value:null}}[Symbol.iterator](){return this}}Y.prototype.visitNull=ne;Y.prototype.visitBool=ne;Y.prototype.visitInt=ne;Y.prototype.visitInt8=ne;Y.prototype.visitInt16=ne;Y.prototype.visitInt32=ne;Y.prototype.visitInt64=ne;Y.prototype.visitUint8=ne;Y.prototype.visitUint16=ne;Y.prototype.visitUint32=ne;Y.prototype.visitUint64=ne;Y.prototype.visitFloat=ne;Y.prototype.visitFloat16=ne;Y.prototype.visitFloat32=ne;Y.prototype.visitFloat64=ne;Y.prototype.visitUtf8=ne;Y.prototype.visitLargeUtf8=ne;Y.prototype.visitUtf8View=ne;Y.prototype.visitBinary=ne;Y.prototype.visitLargeBinary=ne;Y.prototype.visitBinaryView=ne;Y.prototype.visitFixedSizeBinary=ne;Y.prototype.visitDate=ne;Y.prototype.visitDateDay=ne;Y.prototype.visitDateMillisecond=ne;Y.prototype.visitTimestamp=ne;Y.prototype.visitTimestampSecond=ne;Y.prototype.visitTimestampMillisecond=ne;Y.prototype.visitTimestampMicrosecond=ne;Y.prototype.visitTimestampNanosecond=ne;Y.prototype.visitTime=ne;Y.prototype.visitTimeSecond=ne;Y.prototype.visitTimeMillisecond=ne;Y.prototype.visitTimeMicrosecond=ne;Y.prototype.visitTimeNanosecond=ne;Y.prototype.visitDecimal=ne;Y.prototype.visitList=ne;Y.prototype.visitLargeList=ne;Y.prototype.visitStruct=ne;Y.prototype.visitUnion=ne;Y.prototype.visitDenseUnion=ne;Y.prototype.visitSparseUnion=ne;Y.prototype.visitDictionary=ne;Y.prototype.visitInterval=ne;Y.prototype.visitIntervalDayTime=ne;Y.prototype.visitIntervalYearMonth=ne;Y.prototype.visitIntervalMonthDayNano=ne;Y.prototype.visitDuration=ne;Y.prototype.visitDurationSecond=ne;Y.prototype.visitDurationMillisecond=ne;Y.prototype.visitDurationMicrosecond=ne;Y.prototype.visitDurationNanosecond=ne;Y.prototype.visitFixedSizeList=ne;Y.prototype.visitMap=ne;const iu=new Y;var Qg;const e0=Symbol.for("apache-arrow/Vector"),t0={},n0={};class ce{static isVector(e){return e?.[e0]===!0}constructor(e){var t,i,r;const s=e[0]instanceof ce?e.flatMap(a=>a.data):e;if(s.length===0||s.some(a=>!(a instanceof de)))throw new TypeError("Vector constructor expects an Array of Data instances.");const o=(t=s[0])===null||t===void 0?void 0:t.type;switch(s.length){case 0:this._offsets=[0];break;case 1:{const{get:a,set:c,indexOf:l}=t0[o.typeId],u=s[0];this.isValid=h=>nu(u,h),this.get=h=>a(u,h),this.set=(h,f)=>c(u,h,f),this.indexOf=h=>l(u,h),this._offsets=[0,u.length];break}default:Object.setPrototypeOf(this,n0[o.typeId]),this._offsets=qg(s);break}this.data=s,this.type=o,this.stride=Qt(o),this.numChildren=(r=(i=o.children)===null||i===void 0?void 0:i.length)!==null&&r!==void 0?r:0,this.length=this._offsets.at(-1)}get byteLength(){return this.data.reduce((e,t)=>e+t.byteLength,0)}get nullable(){return xC(this.data)}get nullCount(){return Kg(this.data)}get ArrayType(){return this.type.ArrayType}get[Symbol.toStringTag](){return`${this.VectorName}<${this.type[Symbol.toStringTag]}>`}get VectorName(){return`${w[this.type.typeId]}Vector`}isValid(e){return!1}get(e){return null}at(e){return this.get(Ql(e,this.length))}set(e,t){}indexOf(e,t){return-1}includes(e,t){return this.indexOf(e,t)>-1}[Symbol.iterator](){return iu.visit(this)}concat(...e){return new ce(this.data.concat(e.flatMap(t=>t.data).flat(Number.POSITIVE_INFINITY)))}slice(e,t){return new ce(Hg(this,e,t,({data:i,_offsets:r},s,o)=>Xg(i,r,s,o)))}toJSON(){return[...this]}toArray(){const{type:e,data:t,length:i,stride:r,ArrayType:s}=this;switch(e.typeId){case w.Int:case w.Float:case w.Decimal:case w.Time:case w.Timestamp:switch(t.length){case 0:return new s;case 1:return t[0].values.subarray(0,i*r);default:return t.reduce((o,{values:a,length:c})=>(o.array.set(a.subarray(0,c*r),o.offset),o.offset+=c*r,o),{array:new s(i*r),offset:0}).array}}return[...this]}toString(){return`[${[...this].join(",")}]`}getChild(e){var t;return this.getChildAt((t=this.type.children)===null||t===void 0?void 0:t.findIndex(i=>i.name===e))}getChildAt(e){return e>-1&&e<this.numChildren?new ce(this.data.map(({children:t})=>t[e])):null}get isMemoized(){return se.isDictionary(this.type)?this.data[0].dictionary.isMemoized:!1}memoize(){if(se.isDictionary(this.type)){const e=new oo(this.data[0].dictionary),t=this.data.map(i=>{const r=i.clone();return r.dictionary=e,r});return new ce(t)}return new oo(this)}unmemoize(){if(se.isDictionary(this.type)&&this.isMemoized){const e=this.data[0].dictionary.unmemoize(),t=this.data.map(i=>{const r=i.clone();return r.dictionary=e,r});return new ce(t)}return this}}Qg=Symbol.toStringTag;ce[Qg]=(n=>{n.type=se.prototype,n.data=[],n.length=0,n.stride=1,n.numChildren=0,n._offsets=new Uint32Array([0]),n[Symbol.isConcatSpreadable]=!0,n[e0]=!0;const e=Object.keys(w).map(t=>w[t]).filter(t=>typeof t=="number"&&t!==w.NONE);for(const t of e){const i=Ct.getVisitFnByTypeId(t),r=Vt.getVisitFnByTypeId(t),s=so.getVisitFnByTypeId(t);t0[t]={get:i,set:r,indexOf:s},n0[t]=Object.create(n,{isValid:{value:ro(nu)},get:{value:ro(Ct.getVisitFnByTypeId(t))},set:{value:Yg(Vt.getVisitFnByTypeId(t))},indexOf:{value:Zg(so.getVisitFnByTypeId(t))}})}return"Vector"})(ce.prototype);Object.defineProperty(ce,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===ce&&ce.isVector(e)}});class oo extends ce{constructor(e){super(e.data);const t=this.get,i=this.set,r=this.slice,s=new Array(this.length);Object.defineProperty(this,"get",{value(o){const a=s[o];if(a!==void 0)return a;const c=t.call(this,o);return s[o]=c,c}}),Object.defineProperty(this,"set",{value(o,a){i.call(this,o,a),s[o]=a}}),Object.defineProperty(this,"slice",{value:(o,a)=>new oo(r.call(this,o,a))}),Object.defineProperty(this,"isMemoized",{value:!0}),Object.defineProperty(this,"unmemoize",{value:()=>new ce(this.data)}),Object.defineProperty(this,"memoize",{value:()=>this})}}function i0(n){if(n){if(n instanceof de)return new ce([n]);if(n instanceof ce)return new ce(n.data);if(n.type instanceof se)return new ce([Pe(n)]);if(Array.isArray(n))return new ce(n.flatMap(e=>TC(e)));if(ArrayBuffer.isView(n)){n instanceof DataView&&(n=new Uint8Array(n.buffer));const e={offset:0,length:n.length,nullCount:-1,data:n};if(n instanceof Int8Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new qm}))]);if(n instanceof Int16Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new Xm}))]);if(n instanceof Int32Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new Pl}))]);if(n instanceof BigInt64Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new Nl}))]);if(n instanceof Uint8Array||n instanceof Uint8ClampedArray)return new ce([Pe(Object.assign(Object.assign({},e),{type:new Ym}))]);if(n instanceof Uint16Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new Zm}))]);if(n instanceof Uint32Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new Jm}))]);if(n instanceof BigUint64Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new Qm}))]);if(n instanceof Float32Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new eg}))]);if(n instanceof Float64Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new zr}))]);throw new Error("Unrecognized input")}}throw new Error("Unrecognized input")}function TC(n){return n instanceof de?[n]:n instanceof ce?n.data:i0(n).data}function AC(n){if(!n||n.length<=0)return function(r){return!0};let e="";const t=n.filter(i=>i===i);return t.length>0&&(e=`
    switch (x) {${t.map(i=>`
        case ${CC(i)}:`).join("")}
            return false;
    }`),n.length!==t.length&&(e=`if (x !== x) return false;
${e}`),new Function("x",`${e}
return true;`)}function CC(n){return typeof n!="bigint"?Xn(n):`${Xn(n)}n`}function wa(n,e){const t=Math.ceil(n)*e-1;return(t-t%64+64||64)/e}function Gf(n,e=0){return n.length>=e?n.subarray(0,e):dA(new n.constructor(e),n,0)}class Yn{constructor(e,t=0,i=1){this.length=Math.ceil(t/i),this.buffer=new e(this.length),this.stride=i,this.BYTES_PER_ELEMENT=e.BYTES_PER_ELEMENT,this.ArrayType=e}get byteLength(){return Math.ceil(this.length*this.stride)*this.BYTES_PER_ELEMENT}get reservedLength(){return this.buffer.length/this.stride}get reservedByteLength(){return this.buffer.byteLength}set(e,t){return this}append(e){return this.set(this.length,e)}reserve(e){if(e>0){this.length+=e;const t=this.stride,i=this.length*t,r=this.buffer.length;i>=r&&this._resize(r===0?wa(i*1,this.BYTES_PER_ELEMENT):wa(i*2,this.BYTES_PER_ELEMENT))}return this}flush(e=this.length){e=wa(e*this.stride,this.BYTES_PER_ELEMENT);const t=Gf(this.buffer,e);return this.clear(),t}clear(){return this.length=0,this.buffer=new this.ArrayType,this}_resize(e){return this.buffer=Gf(this.buffer,e)}}class Hr extends Yn{last(){return this.get(this.length-1)}get(e){return this.buffer[e]}set(e,t){return this.reserve(e-this.length+1),this.buffer[e*this.stride]=t,this}}class r0 extends Hr{constructor(){super(Uint8Array,0,1/8),this.numValid=0}get numInvalid(){return this.length-this.numValid}get(e){return this.buffer[e>>3]>>e%8&1}set(e,t){const{buffer:i}=this.reserve(e-this.length+1),r=e>>3,s=e%8,o=i[r]>>s&1;return t?o===0&&(i[r]|=1<<s,++this.numValid):o===1&&(i[r]&=~(1<<s),--this.numValid),this}clear(){return this.numValid=0,super.clear()}}class ru extends Hr{constructor(e){super(e.OffsetArrayType,1,1)}append(e){return this.set(this.length-1,e)}set(e,t){const i=this.length-1,r=this.reserve(e-i+1).buffer;return i<e++&&i>=0&&r.fill(r[i],i,e),r[e]=r[e-1]+t,this}flush(e=this.length-1){return e>this.length&&this.set(e-1,this.BYTES_PER_ELEMENT>4?BigInt(0):0),super.flush(e+1)}}class bt{static throughNode(e){throw new Error('"throughNode" not available in this environment')}static throughDOM(e){throw new Error('"throughDOM" not available in this environment')}constructor({type:e,nullValues:t}){this.length=0,this.finished=!1,this.type=e,this.children=[],this.nullValues=t,this.stride=Qt(e),this._nulls=new r0,t&&t.length>0&&(this._isValid=AC(t))}toVector(){return new ce([this.flush()])}get ArrayType(){return this.type.ArrayType}get nullCount(){return this._nulls.numInvalid}get numChildren(){return this.children.length}get byteLength(){let e=0;const{_offsets:t,_values:i,_nulls:r,_typeIds:s,children:o}=this;return t&&(e+=t.byteLength),i&&(e+=i.byteLength),r&&(e+=r.byteLength),s&&(e+=s.byteLength),o.reduce((a,c)=>a+c.byteLength,e)}get reservedLength(){return this._nulls.reservedLength}get reservedByteLength(){let e=0;return this._offsets&&(e+=this._offsets.reservedByteLength),this._values&&(e+=this._values.reservedByteLength),this._nulls&&(e+=this._nulls.reservedByteLength),this._typeIds&&(e+=this._typeIds.reservedByteLength),this.children.reduce((t,i)=>t+i.reservedByteLength,e)}get valueOffsets(){return this._offsets?this._offsets.buffer:null}get values(){return this._values?this._values.buffer:null}get nullBitmap(){return this._nulls?this._nulls.buffer:null}get typeIds(){return this._typeIds?this._typeIds.buffer:null}append(e){return this.set(this.length,e)}isValid(e){return this._isValid(e)}set(e,t){return this.setValid(e,this.isValid(t))&&this.setValue(e,t),this}setValue(e,t){this._setValue(this,e,t)}setValid(e,t){return this.length=this._nulls.set(e,+t).length,t}addChild(e,t=`${this.numChildren}`){throw new Error(`Cannot append children to non-nested type "${this.type}"`)}getChildAt(e){return this.children[e]||null}flush(){let e,t,i,r;const{type:s,length:o,nullCount:a,_typeIds:c,_offsets:l,_values:u,_nulls:h}=this;(t=c?.flush(o))?r=l?.flush(o):(r=l?.flush(o))?e=u?.flush(l.last()):e=u?.flush(o),a>0&&(i=h?.flush(o));const f=this.children.map(d=>d.flush());return this.clear(),Pe({type:s,length:o,nullCount:a,children:f,child:f[0],data:e,typeIds:t,nullBitmap:i,valueOffsets:r})}finish(){this.finished=!0;for(const e of this.children)e.finish();return this}clear(){var e,t,i,r;this.length=0,(e=this._nulls)===null||e===void 0||e.clear(),(t=this._values)===null||t===void 0||t.clear(),(i=this._offsets)===null||i===void 0||i.clear(),(r=this._typeIds)===null||r===void 0||r.clear();for(const s of this.children)s.clear();return this}}bt.prototype.length=1;bt.prototype.stride=1;bt.prototype.children=null;bt.prototype.finished=!1;bt.prototype.nullValues=null;bt.prototype._isValid=()=>!0;class yn extends bt{constructor(e){super(e),this._values=new Hr(this.ArrayType,0,this.stride)}setValue(e,t){const i=this._values;return i.reserve(e-i.length+1),super.setValue(e,t)}}class Qn extends bt{constructor(e){super(e),this._pendingLength=0,this._offsets=new ru(e.type)}setValue(e,t){const i=this._pending||(this._pending=new Map),r=i.get(e);r&&(this._pendingLength-=r.length),this._pendingLength+=t instanceof Lo?t[zn].length:t.length,i.set(e,t)}setValid(e,t){return super.setValid(e,t)?!0:((this._pending||(this._pending=new Map)).set(e,void 0),!1)}clear(){return this._pendingLength=0,this._pending=void 0,super.clear()}flush(){return this._flush(),super.flush()}finish(){return this._flush(),super.finish()}_flush(){const e=this._pending,t=this._pendingLength;return this._pendingLength=0,this._pending=void 0,e&&e.size>0&&this._flushPending(e,t),this}}const s0=Symbol.for("apache-arrow/Schema"),o0=Symbol.for("apache-arrow/Field");class Oe{static isSchema(e){return e?.[s0]===!0}constructor(e=[],t,i,r=_c.V5){this.fields=e||[],this.metadata=t||new Map,i||(i=Ec(this.fields)),this.dictionaries=i,this.metadataVersion=r}get[Symbol.toStringTag](){return"Schema"}get names(){return this.fields.map(e=>e.name)}toString(){return`Schema<{ ${this.fields.map((e,t)=>`${t}: ${e}`).join(", ")} }>`}select(e){const t=new Set(e),i=this.fields.filter(r=>t.has(r.name));return new Oe(i,this.metadata)}selectAt(e){const t=e.map(i=>this.fields[i]).filter(Boolean);return new Oe(t,this.metadata)}assign(...e){const t=e[0]instanceof Oe?e[0]:Array.isArray(e[0])?new Oe(e[0]):new Oe(e),i=[...this.fields],r=Ss(Ss(new Map,this.metadata),t.metadata),s=t.fields.filter(a=>{const c=i.findIndex(l=>l.name===a.name);return~c?(i[c]=a.clone({metadata:Ss(Ss(new Map,i[c].metadata),a.metadata)}))&&!1:!0}),o=Ec(s,new Map);return new Oe([...i,...s],r,new Map([...this.dictionaries,...o]))}}Oe.prototype.fields=null;Oe.prototype.metadata=null;Oe.prototype.dictionaries=null;Oe.prototype[s0]=!0;Object.defineProperty(Oe,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===Oe&&Oe.isSchema(e)}});class Re{static isField(e){return e?.[o0]===!0}static new(...e){let[t,i,r,s]=e;return e[0]&&typeof e[0]=="object"&&({name:t}=e[0],i===void 0&&(i=e[0].type),r===void 0&&(r=e[0].nullable),s===void 0&&(s=e[0].metadata)),new Re(`${t}`,i,r,s)}constructor(e,t,i=!1,r){this.name=e,this.type=t,this.nullable=i,this.metadata=r||new Map}get typeId(){return this.type.typeId}get[Symbol.toStringTag](){return"Field"}toString(){return`${this.name}: ${this.type}`}clone(...e){let[t,i,r,s]=e;return!e[0]||typeof e[0]!="object"?[t=this.name,i=this.type,r=this.nullable,s=this.metadata]=e:{name:t=this.name,type:i=this.type,nullable:r=this.nullable,metadata:s=this.metadata}=e[0],Re.new(t,i,r,s)}}Re.prototype.type=null;Re.prototype.name=null;Re.prototype.nullable=null;Re.prototype.metadata=null;Re.prototype[o0]=!0;Object.defineProperty(Re,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===Re&&Re.isField(e)}});function Ss(n,e){return new Map([...n||new Map,...e||new Map])}function Ec(n,e=new Map){for(let t=-1,i=n.length;++t<i;){const s=n[t].type;if(se.isDictionary(s)){if(!e.has(s.id))e.set(s.id,s.dictionary);else if(e.get(s.id)!==s.dictionary)throw new Error("Cannot create Schema containing two different dictionaries with the same Id")}s.children&&s.children.length>0&&Ec(s.children,e)}return e}class a0 extends Qn{constructor(e){super(e),this._values=new Yn(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,t){return super.setValue(e,Ce(t))}_flushPending(e,t){const i=this._offsets,r=this._values.reserve(t).buffer;let s=0;for(const[o,a]of e)if(a===void 0)i.set(o,0);else{const c=a.length;r.set(a,s),i.set(o,c),s+=c}}}class c0 extends Qn{constructor(e){super(e),this._values=new Yn(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,t){return super.setValue(e,Ce(t))}_flushPending(e,t){const i=this._offsets,r=this._values.reserve(t).buffer;let s=0;for(const[o,a]of e)if(a===void 0)i.set(o,BigInt(0));else{const c=a.length;r.set(a,s),i.set(o,BigInt(c)),s+=c}}}class IC extends bt{constructor(e){super(e),this._values=new r0}setValue(e,t){this._values.set(e,+t)}}class Po extends yn{}Po.prototype._setValue=ug;class l0 extends Po{}l0.prototype._setValue=Ol;class u0 extends Po{}u0.prototype._setValue=Dl;class h0 extends yn{}h0.prototype._setValue=dg;class EC extends bt{constructor({type:e,nullValues:t,dictionaryHashFunction:i}){super({type:new io(e.dictionary,e.indices,e.id,e.isOrdered)}),this._nulls=null,this._dictionaryOffset=0,this._keysToIndices=Object.create(null),this.indices=ao({type:this.type.indices,nullValues:t}),this.dictionary=ao({type:this.type.dictionary,nullValues:null}),typeof i=="function"&&(this.valueToKey=i)}get values(){return this.indices.values}get nullCount(){return this.indices.nullCount}get nullBitmap(){return this.indices.nullBitmap}get byteLength(){return this.indices.byteLength+this.dictionary.byteLength}get reservedLength(){return this.indices.reservedLength+this.dictionary.reservedLength}get reservedByteLength(){return this.indices.reservedByteLength+this.dictionary.reservedByteLength}isValid(e){return this.indices.isValid(e)}setValid(e,t){const i=this.indices;return t=i.setValid(e,t),this.length=i.length,t}setValue(e,t){const i=this._keysToIndices,r=this.valueToKey(t);let s=i[r];return s===void 0&&(i[r]=s=this._dictionaryOffset+this.dictionary.append(t).length-1),this.indices.setValue(e,s)}flush(){const e=this.type,t=this._dictionary,i=this.dictionary.toVector(),r=this.indices.flush().clone(e);return r.dictionary=t?t.concat(i):i,this.finished||(this._dictionaryOffset+=i.length),this._dictionary=r.dictionary,this.clear(),r}finish(){return this.indices.finish(),this.dictionary.finish(),this._dictionaryOffset=0,this._keysToIndices=Object.create(null),super.finish()}clear(){return this.indices.clear(),this.dictionary.clear(),super.clear()}valueToKey(e){return typeof e=="string"?e:`${e}`}}class f0 extends yn{}f0.prototype._setValue=og;class LC extends bt{setValue(e,t){const[i]=this.children,r=e*this.stride;for(let s=-1,o=this.stride;++s<o;)i.set(r+s,t[s])}setValid(e,t){return super.setValid(e,t)||this.children[0].setValid((e+1)*this.stride-1,!1),t}addChild(e,t="0"){if(this.numChildren>0)throw new Error("FixedSizeListBuilder can only have one child.");const i=this.children.push(e);return this.type=new ln(this.type.listSize,new Re(t,e.type,!0)),i}}class No extends yn{setValue(e,t){this._values.set(e,t)}}class RC extends No{setValue(e,t){super.setValue(e,ig(t))}}class PC extends No{}class NC extends No{}class jr extends yn{}jr.prototype._setValue=bg;class d0 extends jr{}d0.prototype._setValue=jl;class p0 extends jr{}p0.prototype._setValue=Wl;class m0 extends jr{}m0.prototype._setValue=Kl;class Ui extends yn{}Ui.prototype._setValue=yg;class g0 extends Ui{}g0.prototype._setValue=ql;class b0 extends Ui{}b0.prototype._setValue=Xl;class y0 extends Ui{}y0.prototype._setValue=Yl;class v0 extends Ui{}v0.prototype._setValue=Zl;class vn extends yn{setValue(e,t){this._values.set(e,t)}}class BC extends vn{}class OC extends vn{}class DC extends vn{}class FC extends vn{}class UC extends vn{}class VC extends vn{}class kC extends vn{}class GC extends vn{}class $C extends Qn{constructor(e){super(e),this._offsets=new ru(e.type)}addChild(e,t="0"){if(this.numChildren>0)throw new Error("ListBuilder can only have one child.");return this.children[this.numChildren]=e,this.type=new Wt(new Re(t,e.type,!0)),this.numChildren-1}_flushPending(e){const t=this._offsets,[i]=this.children;for(const[r,s]of e)if(typeof s>"u")t.set(r,0);else{const o=s,a=o.length,c=t.set(r,a).buffer[r];for(let l=-1;++l<a;)i.set(c+l,o[l])}}}class zC extends Qn{constructor(e){super(e),this._offsets=new ru(e.type)}addChild(e,t="0"){if(this.numChildren>0)throw new Error("LargeListBuilder can only have one child.");return this.children[this.numChildren]=e,this.type=new Mc(new Re(t,e.type,!0)),this.numChildren-1}_flushPending(e){const t=this._offsets,[i]=this.children;for(const[r,s]of e)if(typeof s>"u")t.set(r,BigInt(0));else{const o=s,a=o.length,c=it(t.set(r,BigInt(a)).buffer[r]);for(let l=-1;++l<a;)i.set(c+l,o[l])}}}class HC extends Qn{set(e,t){return super.set(e,t)}setValue(e,t){const i=t instanceof Map?t:new Map(Object.entries(t)),r=this._pending||(this._pending=new Map),s=r.get(e);s&&(this._pendingLength-=s.size),this._pendingLength+=i.size,r.set(e,i)}addChild(e,t=`${this.numChildren}`){if(this.numChildren>0)throw new Error("ListBuilder can only have one child.");return this.children[this.numChildren]=e,this.type=new Ac(new Re(t,e.type,!0),this.type.keysSorted),this.numChildren-1}_flushPending(e){const t=this._offsets,[i]=this.children;for(const[r,s]of e)if(s===void 0)t.set(r,0);else{let{[r]:o,[r+1]:a}=t.set(r,s.size).buffer;for(const c of s.entries())if(i.set(o,c),++o>=a)break}}}class jC extends bt{setValue(e,t){}setValid(e,t){return this.length=Math.max(e+1,this.length),t}}class WC extends bt{setValue(e,t){const{children:i,type:r}=this;switch(Array.isArray(t)||t.constructor){case!0:return r.children.forEach((s,o)=>i[o].set(e,t[o]));case Map:return r.children.forEach((s,o)=>i[o].set(e,t.get(s.name)));default:return r.children.forEach((s,o)=>i[o].set(e,t[s.name]))}}setValid(e,t){return super.setValid(e,t)||this.children.forEach(i=>i.setValid(e,t)),t}addChild(e,t=`${this.numChildren}`){const i=this.children.push(e);return this.type=new Lt([...this.type.children,new Re(t,e.type,!0)]),i}}class Vi extends yn{}Vi.prototype._setValue=hg;class _0 extends Vi{}_0.prototype._setValue=Fl;class x0 extends Vi{}x0.prototype._setValue=Ul;class S0 extends Vi{}S0.prototype._setValue=Vl;class w0 extends Vi{}w0.prototype._setValue=kl;class ki extends yn{}ki.prototype._setValue=fg;class M0 extends ki{}M0.prototype._setValue=Gl;class T0 extends ki{}T0.prototype._setValue=$l;class A0 extends ki{}A0.prototype._setValue=zl;class C0 extends ki{}C0.prototype._setValue=Hl;class su extends bt{constructor(e){super(e),this._typeIds=new Hr(Int8Array,0,1),typeof e.valueToChildTypeId=="function"&&(this._valueToChildTypeId=e.valueToChildTypeId)}get typeIdToChildIndex(){return this.type.typeIdToChildIndex}append(e,t){return this.set(this.length,e,t)}set(e,t,i){return i===void 0&&(i=this._valueToChildTypeId(this,t,e)),this.setValue(e,t,i),this}setValue(e,t,i){this._typeIds.set(e,i);const r=this.type.typeIdToChildIndex[i],s=this.children[r];s?.set(e,t),this.length=Math.max(e+1,this.length)}addChild(e,t=`${this.children.length}`){const i=this.children.push(e),{type:{children:r,mode:s,typeIds:o}}=this,a=[...r,new Re(t,e.type)];return this.type=new Tc(s,[...o,i],a),i}_valueToChildTypeId(e,t,i){throw new Error("Cannot map UnionBuilder value to child typeId. Pass the `childTypeId` as the second argument to unionBuilder.append(), or supply a `valueToChildTypeId` function as part of the UnionBuilder constructor options.")}}class KC extends su{}class qC extends su{constructor(e){super(e),this._offsets=new Hr(Int32Array)}setValue(e,t,i){const r=this._typeIds.set(e,i).buffer[e],s=this.getChildAt(this.type.typeIdToChildIndex[r]),o=this._offsets.set(e,s.length).buffer[e];s?.set(o,t),this.length=Math.max(e+1,this.length)}}class I0 extends Qn{constructor(e){super(e),this._values=new Yn(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,t){return super.setValue(e,Di(t))}_flushPending(e,t){}}I0.prototype._flushPending=a0.prototype._flushPending;class E0 extends Qn{constructor(e){super(e),this._values=new Yn(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,t){return super.setValue(e,Di(t))}_flushPending(e,t){}}E0.prototype._flushPending=c0.prototype._flushPending;class L0 extends bt{constructor(e){super(e),this._variadicBuffers=[],this._currentBuffer=null,this._currentBufferIndex=0,this._currentBufferOffset=0,this._bufferSize=32*1024*1024,this._views=new Yn(Uint8Array)}get byteLength(){let e=0;this._views&&(e+=this._views.byteLength),this._nulls&&(e+=this._nulls.byteLength);for(const t of this._variadicBuffers)e+=t.byteLength;return this._currentBuffer&&(e+=this._currentBuffer.byteLength),e}setValue(e,t){return this.writeBinaryValue(e,this.encodeValue(t))}writeBinaryValue(e,t){const i=t.length,r=(e+1)*Se.ELEMENT_WIDTH,s=this._views.length;r>s&&this._views.reserve(r-s);const o=this._views.buffer,a=e*Se.ELEMENT_WIDTH,c=new DataView(o.buffer,o.byteOffset+a,Se.ELEMENT_WIDTH);if(c.setInt32(Se.LENGTH_OFFSET,i,!0),i<=Se.INLINE_CAPACITY){o.set(t,a+Se.INLINE_OFFSET);for(let l=i;l<Se.INLINE_CAPACITY;l++)o[a+Se.INLINE_OFFSET+l]=0}else{const l=new DataView(t.buffer,t.byteOffset,Math.min(4,i));c.setUint32(Se.INLINE_OFFSET,l.getUint32(0,!0),!0),(!this._currentBuffer||this._currentBufferOffset+i>this._bufferSize)&&(this._currentBuffer&&this._variadicBuffers.push(this._currentBuffer.buffer.slice(0,this._currentBufferOffset)),this._currentBuffer=new Yn(Uint8Array),this._currentBufferIndex=this._variadicBuffers.length,this._currentBufferOffset=0),this._currentBuffer.reserve(i).buffer.set(t,this._currentBufferOffset),c.setInt32(Se.BUFFER_INDEX_OFFSET,this._currentBufferIndex,!0),c.setInt32(Se.BUFFER_OFFSET_OFFSET,this._currentBufferOffset,!0),this._currentBufferOffset+=i}return this}encodeValue(e){return Ce(e)}setValid(e,t){const i=(e+1)*Se.ELEMENT_WIDTH,r=this._views.length;i>r&&this._views.reserve(i-r);const s=super.setValid(e,t);if(!s){const o=this._views.buffer,a=e*Se.ELEMENT_WIDTH;for(let c=0;c<Se.ELEMENT_WIDTH;c++)o[a+c]=0}return s}clear(){return this._variadicBuffers=[],this._currentBuffer=null,this._currentBufferIndex=0,this._currentBufferOffset=0,this._views.clear(),super.clear()}flush(){const{type:e,length:t,nullCount:i,_views:r,_nulls:s}=this;this._currentBuffer&&this._currentBufferOffset>0&&(this._variadicBuffers.push(this._currentBuffer.buffer.slice(0,this._currentBufferOffset)),this._currentBuffer=null,this._currentBufferOffset=0);const o=r.flush(t*Se.ELEMENT_WIDTH),a=i>0?s.flush(t):void 0,c=this._variadicBuffers.slice();return this._variadicBuffers=[],this._currentBufferIndex=0,this.clear(),Pe({type:e,length:t,nullCount:i,nullBitmap:a,views:o,variadicBuffers:c})}finish(){return this.finished=!0,this}}class XC extends L0{constructor(e){super(e)}setValue(e,t){return this.writeBinaryValue(e,Di(t))}}class YC extends me{visitNull(){return jC}visitBool(){return IC}visitInt(){return vn}visitInt8(){return BC}visitInt16(){return OC}visitInt32(){return DC}visitInt64(){return FC}visitUint8(){return UC}visitUint16(){return VC}visitUint32(){return kC}visitUint64(){return GC}visitFloat(){return No}visitFloat16(){return RC}visitFloat32(){return PC}visitFloat64(){return NC}visitUtf8(){return I0}visitLargeUtf8(){return E0}visitBinary(){return a0}visitLargeBinary(){return c0}visitFixedSizeBinary(){return f0}visitDate(){return Po}visitDateDay(){return l0}visitDateMillisecond(){return u0}visitTimestamp(){return Vi}visitTimestampSecond(){return _0}visitTimestampMillisecond(){return x0}visitTimestampMicrosecond(){return S0}visitTimestampNanosecond(){return w0}visitTime(){return ki}visitTimeSecond(){return M0}visitTimeMillisecond(){return T0}visitTimeMicrosecond(){return A0}visitTimeNanosecond(){return C0}visitDecimal(){return h0}visitList(){return $C}visitLargeList(){return zC}visitStruct(){return WC}visitUnion(){return su}visitDenseUnion(){return qC}visitSparseUnion(){return KC}visitDictionary(){return EC}visitInterval(){return jr}visitIntervalDayTime(){return d0}visitIntervalYearMonth(){return p0}visitIntervalMonthDayNano(){return m0}visitDuration(){return Ui}visitDurationSecond(){return g0}visitDurationMillisecond(){return b0}visitDurationMicrosecond(){return y0}visitDurationNanosecond(){return v0}visitFixedSizeList(){return LC}visitMap(){return HC}visitBinaryView(){return L0}visitUtf8View(){return XC}}const ZC=new YC;class Z extends me{compareSchemas(e,t){return e===t||t instanceof e.constructor&&this.compareManyFields(e.fields,t.fields)}compareManyFields(e,t){return e===t||Array.isArray(e)&&Array.isArray(t)&&e.length===t.length&&e.every((i,r)=>this.compareFields(i,t[r]))}compareFields(e,t){return e===t||t instanceof e.constructor&&e.name===t.name&&e.nullable===t.nullable&&this.visit(e.type,t.type)}}function yt(n,e){return e instanceof n.constructor}function _n(n,e){return n===e||yt(n,e)}function xn(n,e){return n===e||yt(n,e)&&n.bitWidth===e.bitWidth&&n.isSigned===e.isSigned}function Bo(n,e){return n===e||yt(n,e)&&n.precision===e.precision}function JC(n,e){return n===e||yt(n,e)&&n.byteWidth===e.byteWidth}function ou(n,e){return n===e||yt(n,e)&&n.unit===e.unit}function Wr(n,e){return n===e||yt(n,e)&&n.unit===e.unit&&n.timezone===e.timezone}function Kr(n,e){return n===e||yt(n,e)&&n.unit===e.unit&&n.bitWidth===e.bitWidth}function R0(n,e){return n===e||yt(n,e)&&n.children.length===e.children.length&&gn.compareManyFields(n.children,e.children)}function QC(n,e){return n===e||yt(n,e)&&n.children.length===e.children.length&&gn.compareManyFields(n.children,e.children)}function au(n,e){return n===e||yt(n,e)&&n.mode===e.mode&&n.typeIds.every((t,i)=>t===e.typeIds[i])&&gn.compareManyFields(n.children,e.children)}function e2(n,e){return n===e||yt(n,e)&&n.id===e.id&&n.isOrdered===e.isOrdered&&gn.visit(n.indices,e.indices)&&gn.visit(n.dictionary,e.dictionary)}function Oo(n,e){return n===e||yt(n,e)&&n.unit===e.unit}function qr(n,e){return n===e||yt(n,e)&&n.unit===e.unit}function t2(n,e){return n===e||yt(n,e)&&n.listSize===e.listSize&&n.children.length===e.children.length&&gn.compareManyFields(n.children,e.children)}function n2(n,e){return n===e||yt(n,e)&&n.keysSorted===e.keysSorted&&n.children.length===e.children.length&&gn.compareManyFields(n.children,e.children)}Z.prototype.visitNull=_n;Z.prototype.visitBool=_n;Z.prototype.visitInt=xn;Z.prototype.visitInt8=xn;Z.prototype.visitInt16=xn;Z.prototype.visitInt32=xn;Z.prototype.visitInt64=xn;Z.prototype.visitUint8=xn;Z.prototype.visitUint16=xn;Z.prototype.visitUint32=xn;Z.prototype.visitUint64=xn;Z.prototype.visitFloat=Bo;Z.prototype.visitFloat16=Bo;Z.prototype.visitFloat32=Bo;Z.prototype.visitFloat64=Bo;Z.prototype.visitUtf8=_n;Z.prototype.visitLargeUtf8=_n;Z.prototype.visitUtf8View=_n;Z.prototype.visitBinary=_n;Z.prototype.visitLargeBinary=_n;Z.prototype.visitBinaryView=_n;Z.prototype.visitFixedSizeBinary=JC;Z.prototype.visitDate=ou;Z.prototype.visitDateDay=ou;Z.prototype.visitDateMillisecond=ou;Z.prototype.visitTimestamp=Wr;Z.prototype.visitTimestampSecond=Wr;Z.prototype.visitTimestampMillisecond=Wr;Z.prototype.visitTimestampMicrosecond=Wr;Z.prototype.visitTimestampNanosecond=Wr;Z.prototype.visitTime=Kr;Z.prototype.visitTimeSecond=Kr;Z.prototype.visitTimeMillisecond=Kr;Z.prototype.visitTimeMicrosecond=Kr;Z.prototype.visitTimeNanosecond=Kr;Z.prototype.visitDecimal=_n;Z.prototype.visitList=R0;Z.prototype.visitLargeList=R0;Z.prototype.visitStruct=QC;Z.prototype.visitUnion=au;Z.prototype.visitDenseUnion=au;Z.prototype.visitSparseUnion=au;Z.prototype.visitDictionary=e2;Z.prototype.visitInterval=Oo;Z.prototype.visitIntervalDayTime=Oo;Z.prototype.visitIntervalYearMonth=Oo;Z.prototype.visitIntervalMonthDayNano=Oo;Z.prototype.visitDuration=qr;Z.prototype.visitDurationSecond=qr;Z.prototype.visitDurationMillisecond=qr;Z.prototype.visitDurationMicrosecond=qr;Z.prototype.visitDurationNanosecond=qr;Z.prototype.visitFixedSizeList=t2;Z.prototype.visitMap=n2;const gn=new Z;function i2(n,e){return gn.compareSchemas(n,e)}function r2(n,e){return gn.visit(n,e)}function ao(n){const e=n.type,t=new(ZC.getVisitFn(e)())(n);if(e.children&&e.children.length>0){const i=n.children||[],r={nullValues:n.nullValues},s=Array.isArray(i)?((o,a)=>i[a]||r):(({name:o})=>i[o]||r);for(const[o,a]of e.children.entries()){const{type:c}=a,l=s(a,o);t.children.push(ao(Object.assign(Object.assign({},l),{type:c})))}}return t}function P0(n,e){if(n instanceof de||n instanceof ce||n.type instanceof se||ArrayBuffer.isView(n))return i0(n);const t={type:e??Us(n),nullValues:[null]},i=[...s2(t)(n)],r=i.length===1?i[0]:i.reduce((s,o)=>s.concat(o));return se.isDictionary(r.type)?r.memoize():r}function Us(n){if(n.length===0)return new Ir;let e=0,t=0,i=0,r=0,s=0,o=0,a=0,c=0;for(const l of n){if(l==null){++e;continue}switch(typeof l){case"bigint":++o;continue;case"boolean":++a;continue;case"number":++r;continue;case"string":++s;continue;case"object":Array.isArray(l)?++t:Object.prototype.toString.call(l)==="[object Date]"?++c:++i;continue}throw new TypeError("Unable to infer Vector type from input values, explicit type declaration expected.")}if(r+e===n.length)return new zr;if(s+e===n.length)return new io(new xc,new Pl);if(o+e===n.length)return new Nl;if(a+e===n.length)return new Sc;if(c+e===n.length)return new _A;if(t+e===n.length){const l=n,u=Us(l[l.findIndex(h=>h!=null)]);if(l.every(h=>h==null||r2(u,Us(h))))return new Wt(new Re("",u,!0))}else if(i+e===n.length){const l=new Map;for(const u of n)for(const h of Object.keys(u))!l.has(h)&&u[h]!=null&&l.set(h,new Re(h,Us([u[h]]),!0));return new Lt([...l.values()])}throw new TypeError("Unable to infer Vector type from input values, explicit type declaration expected.")}function s2(n){const{["queueingStrategy"]:e="count"}=n,{["highWaterMark"]:t=e!=="bytes"?Number.POSITIVE_INFINITY:Math.pow(2,14)}=n,i=e!=="bytes"?"length":"byteLength";return function*(r){let s=0;const o=ao(n);for(const a of r)o.append(a)[i]>=t&&++s&&(yield o.toVector());(o.finish().length>0||s===0)&&(yield o.toVector())}}function Ma(n,e){return o2(n,e.map(t=>t.data.concat()))}function o2(n,e){const t=[...n.fields],i=[],r={numBatches:e.reduce((h,f)=>Math.max(h,f.length),0)};let s=0,o=0,a=-1;const c=e.length;let l,u=[];for(;r.numBatches-- >0;){for(o=Number.POSITIVE_INFINITY,a=-1;++a<c;)u[a]=l=e[a].shift(),o=Math.min(o,l?l.length:o);Number.isFinite(o)&&(u=a2(t,o,u,e,r),o>0&&(i[s++]=Pe({type:new Lt(t),length:o,nullCount:0,children:u.slice()})))}return[n=n.assign(t),i.map(h=>new at(n,h))]}function a2(n,e,t,i,r){var s;const o=(e+63&-64)>>3;for(let a=-1,c=i.length;++a<c;){const l=t[a],u=l?.length;if(u>=e)u===e?t[a]=l:(t[a]=l.slice(0,e),r.numBatches=Math.max(r.numBatches,i[a].unshift(l.slice(e,u-e))));else{const h=n[a];n[a]=h.clone({nullable:!0}),t[a]=(s=l?._changeLengthAndBackfillNullBitmap(e))!==null&&s!==void 0?s:Pe({type:h.type,length:e,nullCount:e,nullBitmap:new Uint8Array(o)})}}return t}var N0;const B0=Symbol.for("apache-arrow/Table");class At{static isTable(e){return e?.[B0]===!0}constructor(...e){var t,i;if(e.length===0)return this.batches=[],this.schema=new Oe([]),this._offsets=[0],this;let r,s;e[0]instanceof Oe&&(r=e.shift()),e.at(-1)instanceof Uint32Array&&(s=e.pop());const o=c=>{if(c){if(c instanceof at)return[c];if(c instanceof At)return c.batches;if(c instanceof de){if(c.type instanceof Lt)return[new at(new Oe(c.type.children),c)]}else{if(Array.isArray(c))return c.flatMap(l=>o(l));if(typeof c[Symbol.iterator]=="function")return[...c].flatMap(l=>o(l));if(typeof c=="object"){const l=Object.keys(c),u=l.map(d=>new ce([c[d]])),h=r??new Oe(l.map((d,p)=>new Re(String(d),u[p].type,u[p].nullable))),[,f]=Ma(h,u);return f.length===0?[new at(c)]:f}}}return[]},a=e.flatMap(c=>o(c));if(r=(i=r??((t=a[0])===null||t===void 0?void 0:t.schema))!==null&&i!==void 0?i:new Oe([]),!(r instanceof Oe))throw new TypeError("Table constructor expects a [Schema, RecordBatch[]] pair.");for(const c of a){if(!(c instanceof at))throw new TypeError("Table constructor expects a [Schema, RecordBatch[]] pair.");if(!i2(r,c.schema))throw new TypeError("Table and inner RecordBatch schemas must be equivalent.")}this.schema=r,this.batches=a,this._offsets=s??qg(this.data)}get data(){return this.batches.map(({data:e})=>e)}get numCols(){return this.schema.fields.length}get numRows(){return this.data.reduce((e,t)=>e+t.length,0)}get nullCount(){return this._nullCount===-1&&(this._nullCount=Kg(this.data)),this._nullCount}isValid(e){return!1}get(e){return null}at(e){return this.get(Ql(e,this.numRows))}set(e,t){}indexOf(e,t){return-1}[Symbol.iterator](){return this.batches.length>0?iu.visit(new ce(this.data)):new Array(0)[Symbol.iterator]()}toArray(){return[...this]}toString(){return`[
  ${this.toArray().join(`,
  `)}
]`}concat(...e){const t=this.schema,i=this.data.concat(e.flatMap(({data:r})=>r));return new At(t,i.map(r=>new at(t,r)))}slice(e,t){const i=this.schema;[e,t]=Hg({length:this.numRows},e,t);const r=Xg(this.data,this._offsets,e,t);return new At(i,r.map(s=>new at(i,s)))}getChild(e){return this.getChildAt(this.schema.fields.findIndex(t=>t.name===e))}getChildAt(e){if(e>-1&&e<this.schema.fields.length){const t=this.data.map(i=>i.children[e]);if(t.length===0){const{type:i}=this.schema.fields[e],r=Pe({type:i,length:0,nullCount:0});t.push(r._changeLengthAndBackfillNullBitmap(this.numRows))}return new ce(t)}return null}setChild(e,t){var i;return this.setChildAt((i=this.schema.fields)===null||i===void 0?void 0:i.findIndex(r=>r.name===e),t)}setChildAt(e,t){let i=this.schema,r=[...this.batches];if(e>-1&&e<this.numCols){t||(t=new ce([Pe({type:new Ir,length:this.numRows})]));const s=i.fields.slice(),o=s[e].clone({type:t.type}),a=this.schema.fields.map((c,l)=>this.getChildAt(l));[s[e],a[e]]=[o,t],[i,r]=Ma(i,a)}return new At(i,r)}select(e){const t=this.schema.fields.reduce((i,r,s)=>i.set(r.name,s),new Map);return this.selectAt(e.map(i=>t.get(i)).filter(i=>i>-1))}selectAt(e){const t=this.schema.selectAt(e),i=this.batches.map(r=>r.selectAt(e));return new At(t,i)}assign(e){const t=this.schema.fields,[i,r]=e.schema.fields.reduce((a,c,l)=>{const[u,h]=a,f=t.findIndex(d=>d.name===c.name);return~f?h[f]=l:u.push(l),a},[[],[]]),s=this.schema.assign(e.schema),o=[...t.map((a,c)=>[c,r[c]]).map(([a,c])=>c===void 0?this.getChildAt(a):e.getChildAt(c)),...i.map(a=>e.getChildAt(a))].filter(Boolean);return new At(...Ma(s,o))}}N0=Symbol.toStringTag;At[N0]=(n=>(n.schema=null,n.batches=[],n._offsets=new Uint32Array([0]),n._nullCount=-1,n[Symbol.isConcatSpreadable]=!0,n[B0]=!0,n.isValid=ro(nu),n.get=ro(Ct.getVisitFn(w.Struct)),n.set=Yg(Vt.getVisitFn(w.Struct)),n.indexOf=Zg(so.getVisitFn(w.Struct)),"Table"))(At.prototype);Object.defineProperty(At,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===At&&At.isTable(e)}});function $f(n){const e={},t=Object.entries(n);for(const[i,r]of t)e[i]=P0(r);return new At(e)}var O0;const D0=Symbol.for("apache-arrow/RecordBatch");class at{static isRecordBatch(e){return e?.[D0]===!0}constructor(...e){switch(e.length){case 3:case 2:{if([this.schema]=e,!(this.schema instanceof Oe))throw new TypeError("RecordBatch constructor expects a [Schema, Data] pair.");if([,this.data=Pe({nullCount:0,type:new Lt(this.schema.fields),children:this.schema.fields.map(t=>Pe({type:t.type,nullCount:0}))}),this._metadata=new Map]=e,!(this.data instanceof de))throw new TypeError("RecordBatch constructor expects a [Schema, Data] pair.");[this.schema,this.data]=zf(this.schema,this.data.children,this.data.length);break}case 1:{const[t]=e,{fields:i,children:r,length:s}=Object.keys(t).reduce((c,l,u)=>(c.children[u]=t[l],c.length=Math.max(c.length,t[l].length),c.fields[u]=Re.new({name:l,type:t[l].type,nullable:!0}),c),{length:0,fields:new Array,children:new Array}),o=new Oe(i),a=Pe({type:new Lt(i),length:s,children:r,nullCount:0});[this.schema,this.data]=zf(o,a.children,s),this._metadata=new Map;break}default:throw new TypeError("RecordBatch constructor expects an Object mapping names to child Data, or a [Schema, Data] pair.")}}get metadata(){return this._metadata}get dictionaries(){return this._dictionaries||(this._dictionaries=F0(this.schema.fields,this.data.children))}get numCols(){return this.schema.fields.length}get numRows(){return this.data.length}get nullCount(){return this.data.nullCount}isValid(e){return this.data.getValid(e)}get(e){return Ct.visit(this.data,e)}at(e){return this.get(Ql(e,this.numRows))}set(e,t){return Vt.visit(this.data,e,t)}indexOf(e,t){return so.visit(this.data,e,t)}[Symbol.iterator](){return iu.visit(new ce([this.data]))}toArray(){return[...this]}concat(...e){return new At(this.schema,[this,...e])}slice(e,t){const[i]=new ce([this.data]).slice(e,t).data;return new at(this.schema,i,this._metadata)}getChild(e){var t;return this.getChildAt((t=this.schema.fields)===null||t===void 0?void 0:t.findIndex(i=>i.name===e))}getChildAt(e){return e>-1&&e<this.schema.fields.length?new ce([this.data.children[e]]):null}setChild(e,t){var i;return this.setChildAt((i=this.schema.fields)===null||i===void 0?void 0:i.findIndex(r=>r.name===e),t)}setChildAt(e,t){let i=this.schema,r=this.data;if(e>-1&&e<this.numCols){t||(t=new ce([Pe({type:new Ir,length:this.numRows})]));const s=i.fields.slice(),o=r.children.slice(),a=s[e].clone({type:t.type});[s[e],o[e]]=[a,t.data[0]],i=new Oe(s,new Map(this.schema.metadata)),r=Pe({type:new Lt(s),length:r.length,children:o})}return new at(i,r,this._metadata)}select(e){const t=this.schema.select(e),i=new Lt(t.fields),r=[];for(const s of e){const o=this.schema.fields.findIndex(a=>a.name===s);~o&&(r[o]=this.data.children[o])}return new at(t,Pe({type:i,length:this.numRows,children:r}),this._metadata)}selectAt(e){const t=this.schema.selectAt(e),i=e.map(s=>this.data.children[s]).filter(Boolean),r=Pe({type:new Lt(t.fields),length:this.numRows,children:i});return new at(t,r,this._metadata)}}O0=Symbol.toStringTag;at[O0]=(n=>(n._nullCount=-1,n[Symbol.isConcatSpreadable]=!0,n[D0]=!0,"RecordBatch"))(at.prototype);Object.defineProperty(at,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===at&&at.isRecordBatch(e)}});function zf(n,e,t=e.reduce((i,r)=>Math.max(i,r.length),0)){var i;const r=[...n.fields],s=[...e],o=(t+63&-64)>>3;for(const[a,c]of n.fields.entries()){const l=e[a];(!l||l.length!==t)&&(r[a]=c.clone({nullable:!0}),s[a]=(i=l?._changeLengthAndBackfillNullBitmap(t))!==null&&i!==void 0?i:Pe({type:c.type,length:t,nullCount:t,nullBitmap:new Uint8Array(o)}))}return[n.assign(r),Pe({type:new Lt(r),length:t,children:s})]}function F0(n,e,t=new Map){var i,r;if(((i=n?.length)!==null&&i!==void 0?i:0)>0&&n?.length===e?.length)for(let s=-1,o=n.length;++s<o;){const{type:a}=n[s],c=e[s];for(const l of[c,...((r=c?.dictionary)===null||r===void 0?void 0:r.data)||[]])F0(a.children,l?.children,t);if(se.isDictionary(a)){const{id:l}=a;if(!t.has(l))c?.dictionary&&t.set(l,c.dictionary);else if(t.get(l)!==c.dictionary)throw new Error("Cannot create Schema containing two different dictionaries with the same Id")}}return t}const Hf=new WeakMap;function Xr(n,e){let t=Hf.get(n);if(t||(t=new Array(n.length),Hf.set(n,t)),e in t)return t[e];const i=n.geometryColumn??"geometry",r={};for(const o of n.arrow.schema.fields){if(o.name===i)continue;const a=n.arrow.getChild(o.name)?.get(e);if(a!=null)if(o.type instanceof Lt&&o.name==="properties")for(const[c,l]of Object.entries(a))c!=="__proto__"&&l!==null&&l!==""&&(r[c]=l);else o.name!=="__proto__"&&(r[o.name]=a)}const s=Object.keys(r).length>0?r:null;return t[e]=s,s}function c2(n){return typeof n.build=="function"&&typeof n.draw=="function"&&typeof n.pick=="function"&&typeof n.destroy=="function"}function l2(n=0){const[e=0,t=e,i=e,r=t]=typeof n=="number"?[n]:n;return[e,t,i,r]}function u2(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"value"in n}function h2(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"field"in n}function f2(n){const e=n.split(".");return U(e.every(Boolean),"channel.field must be a non-empty dot-separated path"),e}function d2(n,e){let t=n;for(const i of e){if(typeof t!="object"||t===null||i==="__proto__"||!Object.prototype.hasOwnProperty.call(t,i))return;t=t[i]}return t}function nr(n){if("fallback"in n)return n.fallback;if(n.scale&&"unknown"in n.scale)return n.scale.unknown;U(!1,`Cannot map field "${n.field}"; set fallback or scale.unknown`)}function p2(n,e){if(e)return U(e.length===2&&e.every(r=>typeof r=="number"&&Number.isFinite(r)),"Continuous scale domain must contain two finite numbers"),[e[0],e[1]];let t=1/0,i=-1/0;for(const r of n)typeof r!="number"||!Number.isFinite(r)||(r<t&&(t=r),r>i&&(i=r));return U(Number.isFinite(t),"Numeric scale requires at least one finite value"),[t,i]}function m2(n,e){let t=0,i=n.length;for(;t<i;){const r=t+i>>>1;e>=n[r]?t=r+1:i=r}return t}function Ta(n,e){return e==="log"?Math.log(n):e==="sqrt"?Math.sign(n)*Math.sqrt(Math.abs(n)):n}function g2(n,e,t){if(typeof n=="number"&&typeof e=="number")return n+(e-n)*t;if((typeof n=="string"&&n.startsWith("#")||Array.isArray(n))&&(typeof e=="string"&&e.startsWith("#")||Array.isArray(e))){const r=nt(n),s=nt(e);return r.map((o,a)=>Math.max(0,Math.min(1,o+(s[a]-o)*t)))}return t<.5?n:e}function b2(n,e){if(U(n.length>0,"scale.range must not be empty"),n.length===1)return n[0];const t=e*(n.length-1),i=Math.max(0,Math.min(n.length-2,Math.floor(t)));return g2(n[i],n[i+1],t-i)}function y2(n,e){const t=e.scale;if(!t||t.type==null||t.type==="identity")return U(!t?.domain&&!t?.range,"Identity scales do not accept domain or range; set scale.type"),n.map(l=>l??nr(e));const i=t.type,r=t.range;if(U(r?.length,`${i} scale requires a non-empty range`),i==="ordinal"){const l=t.domain??[...new Set(n.filter(h=>h!=null))];U(l.every(h=>typeof h=="string"||typeof h=="boolean"||typeof h=="number"&&Number.isFinite(h)),"Ordinal scale domain must contain only strings, finite numbers, or booleans"),U(new Set(l).size===l.length,"Ordinal scale domain must not contain duplicates");const u=new Map(l.map((h,f)=>[h,f]));return n.map(h=>{const f=u.get(h);return f===void 0?nr(e):r[f%r.length]})}if(i==="threshold"){const l=t.domain;U(l?.every(u=>typeof u=="number"&&Number.isFinite(u)),"Threshold scale domain must contain only finite numbers");for(let u=1;u<l.length;u++)U(!(l[u]<=l[u-1]),"Threshold scale domain must be strictly increasing");return U(r.length===l.length+1,"Threshold scale range must have one more entry than its domain"),n.map(u=>typeof u!="number"||!Number.isFinite(u)?nr(e):r[m2(l,u)])}const[s,o]=p2(n,t.domain);U(i!=="log"||!(s<=0||o<=0),"Log scale domain must be greater than 0");const a=Ta(s,i),c=Ta(o,i);return n.map(l=>{if(typeof l!="number"||!Number.isFinite(l)||i==="log"&&l<=0)return nr(e);let u=c===a?.5:(Ta(l,i)-a)/(c-a);if(t.clamp&&(u=Math.max(0,Math.min(1,u))),i==="quantize"){const h=Math.max(0,Math.min(r.length-1,Math.floor(u*r.length)));return r[h]}return b2(r,u)})}function cu(n,e,t){if(e===0)return[];if(typeof t=="function")return Array.from({length:e},(s,o)=>{const a=n(o)??{};return t({properties:a,index:o},o)});const i=u2(t),r=h2(t);if(U(!(i&&r),"ChannelSpec cannot specify both value and field"),i)return new Array(e).fill(t.value);if(r){const s=f2(t.field),o=Array.from({length:e},(a,c)=>d2(n(c)??{},s));return y2(o,t)}return new Array(e).fill(t)}function jt(n,e){return cu(t=>Xr(n,t),n.length,e)}function un(n,e,t=1){return lu(i=>Xr(n,i),n.length,e,t)}function lu(n,e,t,i=1){const r=cu(n,e,t),s=new Float32Array(e*4);for(let o=0;o<e;o++){const[a,c,l,u]=nt(r[o]);s[o*4]=a,s[o*4+1]=c,s[o*4+2]=l,s[o*4+3]=u*i}return s}function We(n,e){return U0(jt(n,e))}function v2(n,e,t){return U0(cu(n,e,t))}function U0(n){return U(n.every(e=>typeof e=="number"&&Number.isFinite(e)),"Numeric channel must resolve to finite numbers"),Float32Array.from(n)}const vt=`
uniform mat4 u_view_projection;
uniform float u_center_world_x;
uniform bool u_wrap_longitude;
uniform float u_units_per_meter;
uniform vec2 u_viewport;
uniform float u_dpr;
uniform float u_projection;
uniform float u_mercator_weight;
uniform mat4 u_mercator_matrix;
uniform float u_mercator_units_per_meter;
uniform bool u_mercator_relative;
uniform mat4 u_mercator_relative_matrix;
uniform vec4 u_mercator_origin;

vec3 globeNormal(vec2 pos) {
  vec2 angle = radians(pos);
  return vec3(cos(angle.y) * cos(angle.x), cos(angle.y) * sin(angle.x), sin(angle.y));
}

float mercatorLatitude(float latitude) {
  return asinh(tan(radians(clamp(latitude, -85.05112878, 85.05112878))));
}

vec3 mercatorPosition(vec2 pos, float elevation, float unitsPerMeter, float wrapAnchor) {
  float x = (pos.x / 360.0 + 0.5) * 512.0;
  float y = (0.5 + mercatorLatitude(pos.y) / 6.283185307179586) * 512.0;
#ifndef PROJECT_UNWRAPPED
  float anchorX = (wrapAnchor / 360.0 + 0.5) * 512.0;
  if (u_wrap_longitude) x -= floor((anchorX - u_center_world_x) / 512.0 + 0.5) * 512.0;
#endif
  return vec3(x, y, elevation * unitsPerMeter);
}

vec3 mercatorPosition(vec2 pos, float elevation, float unitsPerMeter) {
  return mercatorPosition(pos, elevation, unitsPerMeter, pos.x);
}

vec4 projectRelativeMercator(vec2 pos, vec3 offset) {
  float x = (pos.x - u_mercator_origin.x) * (512.0 / 360.0);
#ifndef PROJECT_UNWRAPPED
  if (u_wrap_longitude) x -= floor(x / 512.0 + 0.5) * 512.0;
#endif
  float latitude = clamp(pos.y, -85.05112878, 85.05112878);
  float delta = radians(latitude - u_mercator_origin.y);
  float sineDifference = 2.0 * sin(delta * 0.5) * cos(radians(u_mercator_origin.y) + delta * 0.5);
  float ratio = sineDifference / (u_mercator_origin.w - u_mercator_origin.z * sineDifference);
  float y = abs(ratio) < 0.01
    ? ratio * (1.0 + ratio * ratio / 3.0)
    : atanh(clamp(ratio, -0.99999994, 0.99999994));
  vec3 world = vec3(x, y * (512.0 / 6.283185307179586), 0.0) + offset * u_units_per_meter;
  return u_mercator_relative_matrix * vec4(world, 1.0);
}

vec3 worldPosition(vec2 pos, float elevation) {
  if (u_projection == 1.0) return vec3(pos, elevation * u_units_per_meter);
  if (u_projection == 2.0) return globeNormal(pos) * (1.0 + elevation * u_units_per_meter);
  return mercatorPosition(pos, elevation, u_units_per_meter);
}

vec4 mixProjection(vec4 globe, vec4 mercator) {
  vec3 ndc = mix(globe.xyz, mercator.xyz / max(mercator.w, 1e-6), u_mercator_weight);
  if (globe.z > 1.0) ndc.z = globe.z;
  float w = mix(1.0, max(mercator.w, 1e-6), u_mercator_weight);
  return vec4(ndc * w, w);
}

// A shared longitude keeps all vertices of a surface in the same world copy.
vec4 projectPosition(vec2 pos, float elevation, float wrapAnchor) {
  if (u_mercator_relative) return projectRelativeMercator(pos, vec3(0.0, 0.0, elevation));
  vec3 world = u_projection == 0.0 ? mercatorPosition(pos, elevation, u_units_per_meter, wrapAnchor) : worldPosition(pos, elevation);
  vec4 clip = u_view_projection * vec4(world, 1.0);
  if (u_mercator_weight == 0.0) return clip;
  return mixProjection(clip, u_mercator_matrix * vec4(mercatorPosition(pos, elevation, u_mercator_units_per_meter, wrapAnchor), 1.0));
}

vec4 projectPosition(vec2 pos, float elevation) {
  return projectPosition(pos, elevation, pos.x);
}

vec4 projectOffset(vec2 pos, vec3 offset) {
  if (u_mercator_relative) return projectRelativeMercator(pos, offset);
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
  vec4 clip = u_view_projection * vec4(world, 1.0);
  if (u_mercator_weight == 0.0) return clip;
  vec3 mercator = mercatorPosition(pos, offset.z, u_mercator_units_per_meter);
  mercator.xy += offset.xy * u_mercator_units_per_meter;
  return mixProjection(clip, u_mercator_matrix * vec4(mercator, 1.0));
}

vec3 clipToScreen(vec4 clip) {
  vec2 ndc = clip.xy / clip.w;
  return vec3(
    (ndc.x + 1.0) * 0.5 * u_viewport.x,
    (1.0 - ndc.y) * 0.5 * u_viewport.y,
    u_projection == 2.0 ? clip.z / clip.w : 0.0
  );
}

vec3 projectToScreen(vec2 pos, float elevation, float wrapAnchor) {
  return clipToScreen(projectPosition(pos, elevation, wrapAnchor));
}

vec3 projectToScreen(vec2 pos, float elevation) {
  return projectToScreen(pos, elevation, pos.x);
}

vec3 projectToScreen(vec2 pos) {
  return projectToScreen(pos, 0.0);
}

// screen.xy 是 y 向下的画布像素，screen.z 保留地球背面裁剪深度。
vec4 screenToNdc(vec3 screen) {
  return vec4(
    screen.x / u_viewport.x * 2.0 - 1.0,
    1.0 - screen.y / u_viewport.y * 2.0,
    screen.z, 1.0
  );
}
`;function _2(n){const[e,t]=In(n.centerWorld).map(Math.fround),[i,r]=ct([e,t]),s=n.viewProjectionMatrix.slice();for(let a=0;a<4;a++)s[12+a]+=s[a]*i+s[4+a]*r;const o=t*Math.PI/180;return{u_mercator_relative_matrix:s,u_mercator_origin:[e,t,Math.sin(o),Math.cos(o)**2]}}function _t(n){const e=n,t=e instanceof ht?e:void 0,i=t?.mercator,r=e instanceof mt&&e.zoom+Math.log2(e.dpr)>=15;return{u_mercator_relative:r,...r&&_2(e),u_mercator_weight:t?.mercatorWeight??0,...i&&{u_mercator_matrix:i.viewProjectionMatrix,u_mercator_units_per_meter:i.unitsPerMeter},u_view_projection:e.viewProjectionMatrix,u_center_world_x:(i??e).centerWorld[0],u_wrap_longitude:(i??e).wrapLongitude!==!1,u_units_per_meter:e.unitsPerMeter,u_viewport:[e.width,e.height],u_dpr:e.dpr,u_projection:e.projection==="globe"?2:e.projection==="cartesian"?1:0}}function uu(n){const e=n;return e?[e.get(0),e.get(1)]:null}function x2(n){const e=n;if(!e)return null;const t=e.get(0),i=e.get(1),r=e.length>2?e.get(2):null;return typeof r=="number"?[t,i,r]:[t,i]}function V0(n,e){const t=[];for(let i=0;i<n.length;i++){const r=e(n.get(i));r&&t.push(r)}return t}function hu(n,e){const t=[];for(let i=0;i<n.length;i++){const r=n.get(i);r&&t.push(V0(r,e))}return t}function k0(n){return $0(n,uu)}function G0(n){return $0(n,x2)}function $0(n,e){if(n.length===0)return[];const t=n.arrow.getChild(n.geometryColumn??"geometry");U(t,"Layer data requires a geometry column");const i=t.type.children[0].type;U(i instanceof ln||i instanceof Wt,"Expected LineString or MultiLineString geometry");const r=[];for(let s=0;s<n.length;s++){const o=t.get(s);o?r.push(i instanceof ln?[V0(o,e)]:hu(o,e)):r.push([])}return r}function S2(n){const e=[];for(let t=0;t<n.length;t++){const i=n.get(t);i&&e.push(hu(i,uu))}return e}function z0(n){if(n.length===0)return[];const e=n.arrow.getChild(n.geometryColumn??"geometry");U(e,"Layer data requires a geometry column");const t=e.type.children[0].type;U(t instanceof Wt,"Expected Polygon or MultiPolygon geometry");const i=t.children[0].type instanceof ln,r=[];for(let s=0;s<n.length;s++){const o=e.get(s);o?r.push(i?[hu(o,uu)]:S2(o)):r.push([])}return r}function Dn(n){if(n.length===0)return new Float32Array(0);const e=n.arrow.getChild(n.geometryColumn??"geometry");U(e?.type instanceof ln&&(e.type.listSize===2||e.type.listSize===3),"Expected Point geometry");const t=new Float32Array(n.length*2),{listSize:i}=e.type,r=e.getChildAt(0);for(let s=0;s<n.length;s++)t[s*2]=r.get(s*i),t[s*2+1]=r.get(s*i+1);return t}function w2(n){const e=n.arrow.getChild(n.geometryColumn??"geometry");if(!(e?.type instanceof ln)||e.type.listSize!==3)return;const t=e.getChildAt(0);return Float32Array.from({length:n.length},(i,r)=>t.get(r*3+2)??0)}var Ye={};Ye.Constants={};Ye.Math={};Ye.Accumulator={};(function(n){n.WGS84={a:6378137,f:1/298.257223563},n.version={major:2,minor:2,patch:0},n.version_string="2.2.0"})(Ye.Constants);(function(n){n.digits=53,n.epsilon=Math.pow(.5,n.digits-1),n.degree=Math.PI/180,n.sq=function(e){return e*e},n.hypot=function(e,t){return Math.sqrt(e*e+t*t)},n.cbrt=Math.cbrt||function(e){var t=Math.pow(Math.abs(e),.3333333333333333);return e>0?t:e<0?-t:e},n.log1p=Math.log1p||function(e){var t=1+e,i=t-1;return i===0?e:e*Math.log(t)/i},n.atanh=Math.atanh||function(e){var t=Math.abs(e);return t=n.log1p(2*t/(1-t))/2,e>0?t:e<0?-t:e},n.copysign=function(e,t){return Math.abs(e)*(t<0||t===0&&1/t<0?-1:1)},n.sum=function(e,t){var i=e+t,r=i-t,s=i-r,o;return r-=e,s-=t,o=i&&0-(r+s),{s:i,t:o}},n.polyval=function(e,t,i,r){for(var s=e<0?0:t[i++];--e>=0;)s=s*r+t[i++];return s},n.AngRound=function(e){var t=.0625,i=Math.abs(e);return i=i<t?t-(t-i):i,n.copysign(i,e)},n.remainder=function(e,t){return e%=t,e<-t/2?e+t:e<t/2?e:e-t},n.AngNormalize=function(e){var t=n.remainder(e,360);return Math.abs(t)===180?n.copysign(180,e):t},n.LatFix=function(e){return Math.abs(e)>90?NaN:e},n.AngDiff=function(e,t){var i=n.sum(n.remainder(-e,360),n.remainder(t,360)),r,s;return i=n.sum(n.remainder(i.s,360),i.t),r=i.s,s=i.t,(r===0||Math.abs(r)===180)&&(r=n.copysign(r,s===0?t-e:-s)),{d:r,e:s}},n.sincosd=function(e){var t,i,r,s,o,a,c;switch(t=e%360,r=Math.round(t/90),t-=90*r,i=t*this.degree,s=Math.sin(i),o=Math.cos(i),Math.abs(t)===45?(o=Math.sqrt(.5),s=n.copysign(o,i)):Math.abs(t)===30&&(o=Math.sqrt(.75),s=n.copysign(.5,i)),r&3){case 0:a=s,c=o;break;case 1:a=o,c=-s;break;case 2:a=-s,c=-o;break;default:a=-o,c=s;break}return c+=0,a===0&&(a=n.copysign(a,e)),{s:a,c}},n.sincosde=function(e,t){var i,r,s,o,a,c,l;switch(i=e%360,s=Math.round(i/90),i=n.AngRound(i-90*s+t),r=i*this.degree,o=Math.sin(r),a=Math.cos(r),Math.abs(i)===45?(a=Math.sqrt(.5),o=n.copysign(a,r)):Math.abs(i)===30&&(a=Math.sqrt(.75),o=n.copysign(.5,r)),s&3){case 0:c=o,l=a;break;case 1:c=a,l=-o;break;case 2:c=-o,l=-a;break;default:c=-a,l=o;break}return l+=0,c===0&&(c=n.copysign(c,e+t)),{s:c,c:l}},n.atan2d=function(e,t){var i=0,r;switch(Math.abs(e)>Math.abs(t)&&([e,t]=[t,e],i=2),n.copysign(1,t)<0&&(t=-t,++i),r=Math.atan2(e,t)/this.degree,i){case 1:r=n.copysign(180,e)-r;break;case 2:r=90-r;break;case 3:r=-90+r;break}return r}})(Ye.Math);(function(n,e){n.Accumulator=function(t){this.Set(t)},n.Accumulator.prototype.Set=function(t){t||(t=0),t.constructor===n.Accumulator?(this._s=t._s,this._t=t._t):(this._s=t,this._t=0)},n.Accumulator.prototype.Add=function(t){var i=e.sum(t,this._t),r=e.sum(i.s,this._s);i=i.t,this._s=r.s,this._t=r.t,this._s===0?this._s=i:this._t+=i},n.Accumulator.prototype.Sum=function(t){var i;return t?(i=new n.Accumulator(this),i.Add(t),i._s):this._s},n.Accumulator.prototype.Negate=function(){this._s*=-1,this._t*=-1},n.Accumulator.prototype.Remainder=function(t){this._s=e.remainder(this._s,t),this.Add(0)}})(Ye.Accumulator,Ye.Math);Ye.Geodesic={};Ye.GeodesicLine={};Ye.PolygonArea={};(function(n,e,t,i,r){var s=6,o=s,a=s,c=s,l=c,u,h,f=20,d=f+i.digits+10,p=i.epsilon,m=200*p,g=Math.sqrt(p),y=p,v=1e3*g,b=0,x=31,_=32640,S,A,M,L,R,B,N,D,O;n.tiny_=Math.sqrt(Number.MIN_VALUE/Number.EPSILON),n.nC1_=s,n.nC1p_=s,n.nC2_=s,n.nC3_=s,n.nC4_=s,u=n.nC3_*(n.nC3_-1)/2,h=n.nC4_*(n.nC4_+1)/2,n.CAP_C1=1,n.CAP_C1p=2,n.CAP_C2=4,n.CAP_C3=8,n.CAP_C4=16,n.NONE=0,n.ARC=64,n.LATITUDE=128|b,n.LONGITUDE=256|n.CAP_C3,n.AZIMUTH=512|b,n.DISTANCE=1024|n.CAP_C1,n.STANDARD=n.LATITUDE|n.LONGITUDE|n.AZIMUTH|n.DISTANCE,n.DISTANCE_IN=2048|n.CAP_C1|n.CAP_C1p,n.REDUCEDLENGTH=4096|n.CAP_C1|n.CAP_C2,n.GEODESICSCALE=8192|n.CAP_C1|n.CAP_C2,n.AREA=16384|n.CAP_C4,n.ALL=_|x,n.LONG_UNROLL=32768,n.OUT_MASK=_|n.LONG_UNROLL,n.SinCosSeries=function(C,I,P,F,T){if(T!==void 0){var E=T/2,V=Math.sin(E),H=Math.cos(E);return-2*n.SinCosSeries(!1,P*H-I*V,I*H+P*V,F.map(function(K,G){return(G%2?-K:K)*Math.sin((2*G+1)*E)}))}var fe=F.length,J=fe-(C?1:0),le=2*(P-I)*(P+I),z=J&1?F[--fe]:0,j=0;for(J=Math.floor(J/2);J--;)j=le*z-j+F[--fe],z=le*j-z+F[--fe];return C?2*I*P*z:P*(z-j)},S=function(C,I){var P,F=i.sq(C),T=i.sq(I),E=(F+T-1)/6,V,H,fe,J,le,z,j,K,G,re,ae;return T===0&&E<=0?P=0:(V=F*T/4,H=i.sq(E),fe=E*H,J=V*(V+2*fe),le=E,J>=0?(z=V+fe,z+=z<0?-Math.sqrt(J):Math.sqrt(J),j=i.cbrt(z),le+=j+(j!==0?H/j:0)):(K=Math.atan2(Math.sqrt(-J),-(V+fe)),le+=2*E*Math.cos(K/3)),G=Math.sqrt(i.sq(le)+T),re=le<0?T/(G-le):le+G,ae=(re-T)/(2*G),P=re/(Math.sqrt(re+i.sq(ae))+ae)),P},A=[1,4,64,0,256],n.A1m1f=function(C){var I=Math.floor(o/2),P=i.polyval(I,A,0,i.sq(C))/A[I+1];return(P+C)/(1-C)},M=[-1,6,-16,32,-9,64,-128,2048,9,-16,768,3,-5,512,-7,1280,-7,2048],n.C1f=function(C,I){var P=i.sq(C),F=C,T=0,E,V;for(E=1;E<=n.nC1_;++E)V=Math.floor((n.nC1_-E)/2),I[E]=F*i.polyval(V,M,T,P)/M[T+V+1],T+=V+2,F*=C},L=[205,-432,768,1536,4005,-4736,3840,12288,-225,116,384,-7173,2695,7680,3467,7680,38081,61440],n.C1pf=function(C,I){var P=i.sq(C),F=C,T=0,E,V;for(E=1;E<=n.nC1p_;++E)V=Math.floor((n.nC1p_-E)/2),I[E]=F*i.polyval(V,L,T,P)/L[T+V+1],T+=V+2,F*=C},R=[-11,-28,-192,0,256],n.A2m1f=function(C){var I=Math.floor(a/2),P=i.polyval(I,R,0,i.sq(C))/R[I+1];return(P-C)/(1+C)},B=[1,2,16,32,35,64,384,2048,15,80,768,7,35,512,63,1280,77,2048],n.C2f=function(C,I){var P=i.sq(C),F=C,T=0,E,V;for(E=1;E<=n.nC2_;++E)V=Math.floor((n.nC2_-E)/2),I[E]=F*i.polyval(V,B,T,P)/B[T+V+1],T+=V+2,F*=C},n.Geodesic=function(C,I){if(this.a=C,this.f=I,this._f1=1-this.f,this._e2=this.f*(2-this.f),this._ep2=this._e2/i.sq(this._f1),this._n=this.f/(2-this.f),this._b=this.a*this._f1,this._c2=(i.sq(this.a)+i.sq(this._b)*(this._e2===0?1:(this._e2>0?i.atanh(Math.sqrt(this._e2)):Math.atan(Math.sqrt(-this._e2)))/Math.sqrt(Math.abs(this._e2))))/2,this._etol2=.1*g/Math.sqrt(Math.max(.001,Math.abs(this.f))*Math.min(1,1-this.f/2)/2),!(isFinite(this.a)&&this.a>0))throw new Error("Equatorial radius is not positive");if(!(isFinite(this._b)&&this._b>0))throw new Error("Polar semi-axis is not positive");this._A3x=new Array(l),this._C3x=new Array(u),this._C4x=new Array(h),this.A3coeff(),this.C3coeff(),this.C4coeff()},N=[-3,128,-2,-3,64,-1,-3,-1,16,3,-1,-2,8,1,-1,2,1,1],n.Geodesic.prototype.A3coeff=function(){var C=0,I=0,P,F;for(P=c-1;P>=0;--P)F=Math.min(c-P-1,P),this._A3x[I++]=i.polyval(F,N,C,this._n)/N[C+F+1],C+=F+2},D=[3,128,2,5,128,-1,3,3,64,-1,0,1,8,-1,1,4,5,256,1,3,128,-3,-2,3,64,1,-3,2,32,7,512,-10,9,384,5,-9,5,192,7,512,-14,7,512,21,2560],n.Geodesic.prototype.C3coeff=function(){var C=0,I=0,P,F,T;for(P=1;P<n.nC3_;++P)for(F=n.nC3_-1;F>=P;--F)T=Math.min(n.nC3_-F-1,F),this._C3x[I++]=i.polyval(T,D,C,this._n)/D[C+T+1],C+=T+2},O=[97,15015,1088,156,45045,-224,-4784,1573,45045,-10656,14144,-4576,-858,45045,64,624,-4576,6864,-3003,15015,100,208,572,3432,-12012,30030,45045,1,9009,-2944,468,135135,5792,1040,-1287,135135,5952,-11648,9152,-2574,135135,-64,-624,4576,-6864,3003,135135,8,10725,1856,-936,225225,-8448,4992,-1144,225225,-1440,4160,-4576,1716,225225,-136,63063,1024,-208,105105,3584,-3328,1144,315315,-128,135135,-2560,832,405405,128,99099],n.Geodesic.prototype.C4coeff=function(){var C=0,I=0,P,F,T;for(P=0;P<n.nC4_;++P)for(F=n.nC4_-1;F>=P;--F)T=n.nC4_-F-1,this._C4x[I++]=i.polyval(T,O,C,this._n)/O[C+T+1],C+=T+2},n.Geodesic.prototype.A3f=function(C){return i.polyval(l-1,this._A3x,0,C)},n.Geodesic.prototype.C3f=function(C,I){var P=1,F=0,T,E;for(T=1;T<n.nC3_;++T)E=n.nC3_-T-1,P*=C,I[T]=P*i.polyval(E,this._C3x,F,C),F+=E+1},n.Geodesic.prototype.C4f=function(C,I){var P=1,F=0,T,E;for(T=0;T<n.nC4_;++T)E=n.nC4_-T-1,I[T]=P*i.polyval(E,this._C4x,F,C),F+=E+1,P*=C},n.Geodesic.prototype.Lengths=function(C,I,P,F,T,E,V,H,fe,J,le,z,j){le&=n.OUT_MASK;var K={},G=0,re=0,ae=0,pe=0,xe,Ae,Ie,He,Je;if(le&(n.DISTANCE|n.REDUCEDLENGTH|n.GEODESICSCALE)&&(ae=n.A1m1f(C),n.C1f(C,z),le&(n.REDUCEDLENGTH|n.GEODESICSCALE)&&(pe=n.A2m1f(C),n.C2f(C,j),G=ae-pe,pe=1+pe),ae=1+ae),le&n.DISTANCE)xe=n.SinCosSeries(!0,E,V,z)-n.SinCosSeries(!0,P,F,z),K.s12b=ae*(I+xe),le&(n.REDUCEDLENGTH|n.GEODESICSCALE)&&(Ae=n.SinCosSeries(!0,E,V,j)-n.SinCosSeries(!0,P,F,j),re=G*I+(ae*xe-pe*Ae));else if(le&(n.REDUCEDLENGTH|n.GEODESICSCALE)){for(Ie=1;Ie<=n.nC2_;++Ie)j[Ie]=ae*z[Ie]-pe*j[Ie];re=G*I+(n.SinCosSeries(!0,E,V,j)-n.SinCosSeries(!0,P,F,j))}return le&n.REDUCEDLENGTH?(K.m0=G,K.m12b=H*(F*E)-T*(P*V)-F*V*re):K.m12b=NaN,le&n.GEODESICSCALE&&(He=F*V+P*E,Je=this._ep2*(fe-J)*(fe+J)/(T+H),K.M12=He+(Je*E-V*re)*P/T,K.M21=He-(Je*P-F*re)*E/H),K},n.Geodesic.prototype.InverseStart=function(C,I,P,F,T,E,V,H,fe,J,le){var z={},j=F*I-T*C,K=T*I+F*C,G,re,ae,pe,xe,Ae,Ie,He,Je,be,ge,ye,De,Qe,Sn,wn,$i,qt,Me,ft,st,xt,It;return z.sig12=-1,G=F*I,G+=T*C,re=K>=0&&j<.5&&T*V<.5,re?(pe=i.sq(C+F),pe/=pe+i.sq(I+T),z.dnm=Math.sqrt(1+this._ep2*pe),ae=V/(this._f1*z.dnm),xe=Math.sin(ae),Ae=Math.cos(ae)):(xe=H,Ae=fe),z.salp1=T*xe,z.calp1=Ae>=0?j+T*C*i.sq(xe)/(1+Ae):G-T*C*i.sq(xe)/(1-Ae),He=i.hypot(z.salp1,z.calp1),Je=C*F+I*T*Ae,re&&He<this._etol2?(z.salp2=I*xe,z.calp2=j-I*F*(Ae>=0?i.sq(xe)/(1+Ae):1-Ae),Ie=i.hypot(z.salp2,z.calp2),z.salp2/=Ie,z.calp2/=Ie,z.sig12=Math.atan2(He,Je)):Math.abs(this._n)>.1||Je>=0||He>=6*Math.abs(this._n)*Math.PI*i.sq(I)||(It=Math.atan2(-H,-fe),this.f>=0?(Qe=i.sq(C)*this._ep2,Sn=Qe/(2*(1+Math.sqrt(1+Qe))+Qe),ye=this.f*I*this.A3f(Sn)*Math.PI,De=ye*I,be=It/ye,ge=G/De):(wn=T*I-F*C,$i=Math.atan2(G,wn),ft=this.Lengths(this._n,Math.PI+$i,C,-I,P,F,T,E,I,T,n.REDUCEDLENGTH,J,le),qt=ft.m12b,Me=ft.m0,be=-1+qt/(I*T*Me*Math.PI),De=be<-.01?G/be:-this.f*i.sq(I)*Math.PI,ye=De/I,ge=V/ye),ge>-m&&be>-1-v?this.f>=0?(z.salp1=Math.min(1,-be),z.calp1=-Math.sqrt(1-i.sq(z.salp1))):(z.calp1=Math.max(be>-m?0:-1,be),z.salp1=Math.sqrt(1-i.sq(z.calp1))):(st=S(be,ge),xt=ye*(this.f>=0?-be*st/(1+st):-ge*(1+st)/st),xe=Math.sin(xt),Ae=-Math.cos(xt),z.salp1=T*xe,z.calp1=G-T*C*i.sq(xe)/(1-Ae))),z.salp1<=0?(z.salp1=1,z.calp1=0):(Ie=i.hypot(z.salp1,z.calp1),z.salp1/=Ie,z.calp1/=Ie),z},n.Geodesic.prototype.Lambda12=function(C,I,P,F,T,E,V,H,fe,J,le,z,j,K){var G={},re,ae,pe,xe,Ae,Ie,He,Je,be,ge,ye,De,Qe;return C===0&&H===0&&(H=-n.tiny_),ae=V*I,pe=i.hypot(H,V*C),G.ssig1=C,xe=ae*C,G.csig1=Ae=H*I,re=i.hypot(G.ssig1,G.csig1),G.ssig1/=re,G.csig1/=re,G.salp2=T!==I?ae/T:V,G.calp2=T!==I||Math.abs(F)!==-C?Math.sqrt(i.sq(H*I)+(I<-C?(T-I)*(I+T):(C-F)*(C+F)))/T:Math.abs(H),G.ssig2=F,Ie=ae*F,G.csig2=He=G.calp2*T,re=i.hypot(G.ssig2,G.csig2),G.ssig2/=re,G.csig2/=re,G.sig12=Math.atan2(Math.max(0,G.csig1*G.ssig2-G.ssig1*G.csig2),G.csig1*G.csig2+G.ssig1*G.ssig2),Je=Math.max(0,Ae*Ie-xe*He),be=Ae*He+xe*Ie,ye=Math.atan2(Je*J-be*fe,be*J+Je*fe),De=i.sq(pe)*this._ep2,G.eps=De/(2*(1+Math.sqrt(1+De))+De),this.C3f(G.eps,K),ge=n.SinCosSeries(!0,G.ssig2,G.csig2,K)-n.SinCosSeries(!0,G.ssig1,G.csig1,K),G.domg12=-this.f*this.A3f(G.eps)*ae*(G.sig12+ge),G.lam12=ye+G.domg12,le&&(G.calp2===0?G.dlam12=-2*this._f1*P/C:(Qe=this.Lengths(G.eps,G.sig12,G.ssig1,G.csig1,P,G.ssig2,G.csig2,E,I,T,n.REDUCEDLENGTH,z,j),G.dlam12=Qe.m12b,G.dlam12*=this._f1/(G.calp2*T))),G},n.Geodesic.prototype.Inverse=function(C,I,P,F,T){var E,V;return T||(T=n.STANDARD),T===n.LONG_UNROLL&&(T|=n.STANDARD),T&=n.OUT_MASK,E=this.InverseInt(C,I,P,F,T),V=E.vals,T&n.AZIMUTH&&(V.azi1=i.atan2d(E.salp1,E.calp1),V.azi2=i.atan2d(E.salp2,E.calp2)),V},n.Geodesic.prototype.InverseInt=function(C,I,P,F,T){var E={},V,H,fe,J,le,z,j,K,G,re,ae,pe,xe,Ae,Ie,He,Je,be,ge,ye,De,Qe,Sn,wn,$i,qt,Me,ft,st,xt,It,Yr,Zr,ei,Fn,zi,Hi,ji,Wi,Jr,Uo,ti,Vo,Qr,ko,Go,$o,Tu,zo,es,Ho,ts,Au,Ki,Cu,Iu,qi,ns,Xi,jo,Wo,is,rs,Ko,qo;if(E.lat1=C=i.LatFix(C),E.lat2=P=i.LatFix(P),C=i.AngRound(C),P=i.AngRound(P),V=i.AngDiff(I,F),H=V.e,V=V.d,T&n.LONG_UNROLL?(E.lon1=I,E.lon2=I+V+H):(E.lon1=i.AngNormalize(I),E.lon2=i.AngNormalize(F)),fe=i.copysign(1,V),V*=fe,H*=fe,Ie=V*i.degree,J=i.sincosde(V,H),He=J.s,Je=J.c,H=180-V-H,le=Math.abs(C)<Math.abs(P)||isNaN(P)?-1:1,le<0&&(fe*=-1,[P,C]=[C,P]),z=i.copysign(1,-C),C*=z,P*=z,J=i.sincosd(C),j=this._f1*J.s,K=J.c,J=i.hypot(j,K),j/=J,K/=J,K=Math.max(n.tiny_,K),J=i.sincosd(P),G=this._f1*J.s,re=J.c,J=i.hypot(G,re),G/=J,re/=J,re=Math.max(n.tiny_,re),K<-j?re===K&&(G=i.copysign(j,G)):Math.abs(G)===-j&&(re=K),xe=Math.sqrt(1+this._ep2*i.sq(j)),Ae=Math.sqrt(1+this._ep2*i.sq(G)),Sn=new Array(n.nC1_+1),wn=new Array(n.nC2_+1),$i=new Array(n.nC3_),qt=C===-90||He===0,qt&&(ge=Je,ye=He,De=1,Qe=0,ft=j,st=ge*K,xt=G,It=De*re,be=Math.atan2(Math.max(0,st*xt-ft*It),st*It+ft*xt),Me=this.Lengths(this._n,be,ft,st,xe,xt,It,Ae,K,re,T|n.DISTANCE|n.REDUCEDLENGTH,Sn,wn),ae=Me.s12b,pe=Me.m12b,T&n.GEODESICSCALE&&(E.M12=Me.M12,E.M21=Me.M21),be<g||pe>=0?((be<3*n.tiny_||be<p&&(ae<0||pe<0))&&(be=pe=ae=0),pe*=this._b,ae*=this._b,E.a12=be/i.degree):qt=!1),qi=2,!qt&&j===0&&(this.f<=0||H>=this.f*180))ge=De=0,ye=Qe=1,ae=this.a*Ie,be=Zr=Ie/this._f1,pe=this._b*Math.sin(be),T&n.GEODESICSCALE&&(E.M12=E.M21=Math.cos(be)),E.a12=V/this._f1;else if(!qt)if(Me=this.InverseStart(j,K,xe,G,re,Ae,Ie,He,Je,Sn,wn),be=Me.sig12,ye=Me.salp1,ge=Me.calp1,be>=0)Qe=Me.salp2,De=Me.calp2,ei=Me.dnm,ae=be*this._b*ei,pe=i.sq(ei)*this._b*Math.sin(be/ei),T&n.GEODESICSCALE&&(E.M12=E.M21=Math.cos(be/ei)),E.a12=be/i.degree,Zr=Ie/(this._f1*ei);else{for(Fn=0,zi=n.tiny_,Hi=1,ji=n.tiny_,Wi=-1,Jr=!1,Uo=!1;Me=this.Lambda12(j,K,xe,G,re,Ae,ye,ge,He,Je,Fn<f,Sn,wn,$i),ti=Me.lam12,Qe=Me.salp2,De=Me.calp2,be=Me.sig12,ft=Me.ssig1,st=Me.csig1,xt=Me.ssig2,It=Me.csig2,Yr=Me.eps,Xi=Me.domg12,Vo=Me.dlam12,!(Uo||!(Math.abs(ti)>=(Jr?8:1)*p)||Fn==d);++Fn){if(ti>0&&(Fn<f||ge/ye>Wi/ji)?(ji=ye,Wi=ge):ti<0&&(Fn<f||ge/ye<Hi/zi)&&(zi=ye,Hi=ge),Fn<f&&Vo>0&&(Qr=-ti/Vo,Math.abs(Qr)<Math.PI&&(ko=Math.sin(Qr),Go=Math.cos(Qr),$o=ye*Go+ge*ko,$o>0))){ge=ge*Go-ye*ko,ye=$o,J=i.hypot(ye,ge),ye/=J,ge/=J,Jr=Math.abs(ti)<=16*p;continue}ye=(zi+ji)/2,ge=(Hi+Wi)/2,J=i.hypot(ye,ge),ye/=J,ge/=J,Jr=!1,Uo=Math.abs(zi-ye)+(Hi-ge)<y||Math.abs(ye-ji)+(ge-Wi)<y}Tu=T|(T&(n.REDUCEDLENGTH|n.GEODESICSCALE)?n.DISTANCE:n.NONE),Me=this.Lengths(Yr,be,ft,st,xe,xt,It,Ae,K,re,Tu,Sn,wn),ae=Me.s12b,pe=Me.m12b,T&n.GEODESICSCALE&&(E.M12=Me.M12,E.M21=Me.M21),pe*=this._b,ae*=this._b,E.a12=be/i.degree,T&n.AREA&&(Ko=Math.sin(Xi),qo=Math.cos(Xi),qi=He*qo-Je*Ko,ns=Je*qo+He*Ko)}return T&n.DISTANCE&&(E.s12=0+ae),T&n.REDUCEDLENGTH&&(E.m12=0+pe),T&n.AREA&&(zo=ye*K,es=i.hypot(ge,ye*j),es!==0&&zo!==0?(ft=j,st=ge*K,xt=G,It=De*re,ts=i.sq(es)*this._ep2,Yr=ts/(2*(1+Math.sqrt(1+ts))+ts),Au=i.sq(this.a)*es*zo*this._e2,J=i.hypot(ft,st),ft/=J,st/=J,J=i.hypot(xt,It),xt/=J,It/=J,Ki=new Array(n.nC4_),this.C4f(Yr,Ki),Cu=n.SinCosSeries(!1,ft,st,Ki),Iu=n.SinCosSeries(!1,xt,It,Ki),E.S12=Au*(be<.01?n.SinCosSeries(!1,ft,st,Ki,be):Iu-Cu)):E.S12=0,!qt&&qi==2&&(qi=Math.sin(Zr),ns=Math.cos(Zr)),!qt&&ns>-.7071&&G-j<1.75?(Xi=1+ns,jo=1+K,Wo=1+re,Ho=2*Math.atan2(qi*(j*Wo+G*jo),Xi*(j*G+jo*Wo))):(is=Qe*ge-De*ye,rs=De*ge+Qe*ye,is===0&&rs<0&&(is=n.tiny_*ge,rs=-1),Ho=Math.atan2(is,rs)),E.S12+=this._c2*Ho,E.S12*=le*fe*z,E.S12+=0),le<0&&([Qe,ye]=[ye,Qe],[De,ge]=[ge,De],T&n.GEODESICSCALE&&([E.M21,E.M12]=[E.M12,E.M21])),ye*=le*fe,ge*=le*z,Qe*=le*fe,De*=le*z,{vals:E,salp1:ye,calp1:ge,salp2:Qe,calp2:De}},n.Geodesic.prototype.GenDirect=function(C,I,P,F,T,E){var V;return E?E===n.LONG_UNROLL&&(E|=n.STANDARD):E=n.STANDARD,F||(E|=n.DISTANCE_IN),V=new e.GeodesicLine(this,C,I,P,E),V.GenPosition(F,T,E)},n.Geodesic.prototype.Direct=function(C,I,P,F,T){return this.GenDirect(C,I,P,!1,F,T)},n.Geodesic.prototype.ArcDirect=function(C,I,P,F,T){return this.GenDirect(C,I,P,!0,F,T)},n.Geodesic.prototype.Line=function(C,I,P,F){return new e.GeodesicLine(this,C,I,P,F)},n.Geodesic.prototype.DirectLine=function(C,I,P,F,T){return this.GenDirectLine(C,I,P,!1,F,T)},n.Geodesic.prototype.ArcDirectLine=function(C,I,P,F,T){return this.GenDirectLine(C,I,P,!0,F,T)},n.Geodesic.prototype.GenDirectLine=function(C,I,P,F,T,E){var V;return E||(E=n.STANDARD|n.DISTANCE_IN),F||(E|=n.DISTANCE_IN),V=new e.GeodesicLine(this,C,I,P,E),V.GenSetDistance(F,T),V},n.Geodesic.prototype.InverseLine=function(C,I,P,F,T){var E,V,H;return T||(T=n.STANDARD|n.DISTANCE_IN),E=this.InverseInt(C,I,P,F,n.ARC),H=i.atan2d(E.salp1,E.calp1),T&(n.OUT_MASK&n.DISTANCE_IN)&&(T|=n.DISTANCE),V=new e.GeodesicLine(this,C,I,H,T,E.salp1,E.calp1),V.SetArc(E.vals.a12),V},n.Geodesic.prototype.Polygon=function(C){return new t.PolygonArea(this,C)},n.WGS84=new n.Geodesic(r.WGS84.a,r.WGS84.f)})(Ye.Geodesic,Ye.GeodesicLine,Ye.PolygonArea,Ye.Math,Ye.Constants);(function(n,e,t){e.GeodesicLine=function(i,r,s,o,a,c,l){var u,h,f,d,p,m;a||(a=n.STANDARD|n.DISTANCE_IN),this.a=i.a,this.f=i.f,this._b=i._b,this._c2=i._c2,this._f1=i._f1,this.caps=a|n.LATITUDE|n.AZIMUTH|n.LONG_UNROLL,this.lat1=t.LatFix(r),this.lon1=s,typeof c>"u"||typeof l>"u"?(this.azi1=t.AngNormalize(o),u=t.sincosd(t.AngRound(this.azi1)),this.salp1=u.s,this.calp1=u.c):(this.azi1=o,this.salp1=c,this.calp1=l),u=t.sincosd(t.AngRound(this.lat1)),f=this._f1*u.s,h=u.c,u=t.hypot(f,h),f/=u,h/=u,h=Math.max(n.tiny_,h),this._dn1=Math.sqrt(1+i._ep2*t.sq(f)),this._salp0=this.salp1*h,this._calp0=t.hypot(this.calp1,this.salp1*f),this._ssig1=f,this._somg1=this._salp0*f,this._csig1=this._comg1=f!==0||this.calp1!==0?h*this.calp1:1,u=t.hypot(this._ssig1,this._csig1),this._ssig1/=u,this._csig1/=u,this._k2=t.sq(this._calp0)*i._ep2,d=this._k2/(2*(1+Math.sqrt(1+this._k2))+this._k2),this.caps&n.CAP_C1&&(this._A1m1=n.A1m1f(d),this._C1a=new Array(n.nC1_+1),n.C1f(d,this._C1a),this._B11=n.SinCosSeries(!0,this._ssig1,this._csig1,this._C1a),p=Math.sin(this._B11),m=Math.cos(this._B11),this._stau1=this._ssig1*m+this._csig1*p,this._ctau1=this._csig1*m-this._ssig1*p),this.caps&n.CAP_C1p&&(this._C1pa=new Array(n.nC1p_+1),n.C1pf(d,this._C1pa)),this.caps&n.CAP_C2&&(this._A2m1=n.A2m1f(d),this._C2a=new Array(n.nC2_+1),n.C2f(d,this._C2a),this._B21=n.SinCosSeries(!0,this._ssig1,this._csig1,this._C2a)),this.caps&n.CAP_C3&&(this._C3a=new Array(n.nC3_),i.C3f(d,this._C3a),this._A3c=-this.f*this._salp0*i.A3f(d),this._B31=n.SinCosSeries(!0,this._ssig1,this._csig1,this._C3a)),this.caps&n.CAP_C4&&(this._C4a=new Array(n.nC4_),i.C4f(d,this._C4a),this._A4=t.sq(this.a)*this._calp0*this._salp0*i._e2,this._B41=n.SinCosSeries(!1,this._ssig1,this._csig1,this._C4a)),this.a13=this.s13=NaN},e.GeodesicLine.prototype.GenPosition=function(i,r,s,o={}){var a,c,l,u,h,f,d,p,m,g,y,v,b,x,_,S,A,M,L,R,B,N,D,O,C,I,P,F,T;return s?s===n.LONG_UNROLL&&(s|=n.STANDARD):s=n.STANDARD,s&=this.caps&n.OUT_MASK,o.lat1=this.lat1,o.azi1=this.azi1,o.lon1=s&n.LONG_UNROLL?this.lon1:t.AngNormalize(this.lon1),i?o.a12=r:o.s12=r,i||this.caps&n.DISTANCE_IN&n.OUT_MASK?(u=0,h=0,i?(a=r*t.degree,I=t.sincosd(r),c=I.s,l=I.c):(p=r/(this._b*(1+this._A1m1)),m=Math.sin(p),g=Math.cos(p),u=-n.SinCosSeries(!0,this._stau1*g+this._ctau1*m,this._ctau1*g-this._stau1*m,this._C1pa),a=p-(u-this._B11),c=Math.sin(a),l=Math.cos(a),Math.abs(this.f)>.01&&(f=this._ssig1*l+this._csig1*c,d=this._csig1*l-this._ssig1*c,u=n.SinCosSeries(!0,f,d,this._C1a),y=(1+this._A1m1)*(a+(u-this._B11))-r/this._b,a=a-y/Math.sqrt(1+this._k2*t.sq(f)),c=Math.sin(a),l=Math.cos(a))),f=this._ssig1*l+this._csig1*c,d=this._csig1*l-this._ssig1*c,N=Math.sqrt(1+this._k2*t.sq(f)),s&(n.DISTANCE|n.REDUCEDLENGTH|n.GEODESICSCALE)&&((i||Math.abs(this.f)>.01)&&(u=n.SinCosSeries(!0,f,d,this._C1a)),h=(1+this._A1m1)*(u-this._B11)),S=this._calp0*f,A=t.hypot(this._salp0,this._calp0*d),A===0&&(A=d=n.tiny_),R=this._salp0,B=this._calp0*d,i&&s&n.DISTANCE&&(o.s12=this._b*((1+this._A1m1)*a+h)),s&n.LONGITUDE&&(M=this._salp0*f,L=d,_=t.copysign(1,this._salp0),v=s&n.LONG_UNROLL?_*(a-(Math.atan2(f,d)-Math.atan2(this._ssig1,this._csig1))+(Math.atan2(_*M,L)-Math.atan2(_*this._somg1,this._comg1))):Math.atan2(M*this._comg1-L*this._somg1,L*this._comg1+M*this._somg1),b=v+this._A3c*(a+(n.SinCosSeries(!0,f,d,this._C3a)-this._B31)),x=b/t.degree,o.lon2=s&n.LONG_UNROLL?this.lon1+x:t.AngNormalize(t.AngNormalize(this.lon1)+t.AngNormalize(x))),s&n.LATITUDE&&(o.lat2=t.atan2d(S,this._f1*A)),s&n.AZIMUTH&&(o.azi2=t.atan2d(R,B)),s&(n.REDUCEDLENGTH|n.GEODESICSCALE)&&(D=n.SinCosSeries(!0,f,d,this._C2a),O=(1+this._A2m1)*(D-this._B21),C=(this._A1m1-this._A2m1)*a+(h-O),s&n.REDUCEDLENGTH&&(o.m12=this._b*(N*(this._csig1*f)-this._dn1*(this._ssig1*d)-this._csig1*d*C)),s&n.GEODESICSCALE&&(I=this._k2*(f-this._ssig1)*(f+this._ssig1)/(this._dn1+N),o.M12=l+(I*f-d*C)*this._ssig1/this._dn1,o.M21=l-(I*this._ssig1-this._csig1*C)*f/N)),s&n.AREA&&(P=n.SinCosSeries(!1,f,d,this._C4a),this._calp0===0||this._salp0===0?(F=R*this.calp1-B*this.salp1,T=B*this.calp1+R*this.salp1):(F=this._calp0*this._salp0*(l<=0?this._csig1*(1-l)+c*this._ssig1:c*(this._csig1*c/(1+l)+this._ssig1)),T=t.sq(this._salp0)+t.sq(this._calp0)*this._csig1*d),o.S12=this._c2*Math.atan2(F,T)+this._A4*(Math.abs(a)<.01?n.SinCosSeries(!1,this._ssig1,this._csig1,this._C4a,a):P-this._B41)),i||(o.a12=a/t.degree),o):(o.a12=NaN,o)},e.GeodesicLine.prototype.Position=function(i,r){return this.GenPosition(!1,i,r)},e.GeodesicLine.prototype.ArcPosition=function(i,r){return this.GenPosition(!0,i,r)},e.GeodesicLine.prototype.GenSetDistance=function(i,r){i?this.SetArc(r):this.SetDistance(r)},e.GeodesicLine.prototype.SetDistance=function(i){var r;this.s13=i,r=this.GenPosition(!1,this.s13,n.ARC),this.a13=0+r.a12},e.GeodesicLine.prototype.SetArc=function(i){var r;this.a13=i,r=this.GenPosition(!0,this.a13,n.DISTANCE),this.s13=0+r.s12}})(Ye.Geodesic,Ye.GeodesicLine,Ye.Math);const Wn=Ye.Geodesic;class M2{constructor({semiMajorAxis:e,semiMinorAxis:t}){this.engine=T2({semiMajorAxis:e,semiMinorAxis:t})}get surfaceArea(){return 4*Math.PI*this.engine._c2}inverse(e,t,i,r,s={}){return Aa(e,t),Aa(i,r),this.engine.Inverse(e,t,i,r,jf(s))}direct(e,t,i,r,s={}){return this.line(e,t,i,s).position(r)}arcDirect(e,t,i,r,s={}){return this.line(e,t,i,s).arcPosition(r)}line(e,t,i,r={}){Aa(e,t),br(i);const s=jf(r),o=this.engine.Line(e,t,i,s|Wn.DISTANCE_IN);return{position(a,c,l,u){return br(a),o.GenPosition(!1,a,s,u)},arcPosition(a){return br(a),o.ArcPosition(a,s)}}}}function Aa(n,e){if(!(Number.isFinite(n)&&Math.abs(n)<=90&&Number.isFinite(e)))throw new Error("Invalid geodesic coordinates")}function jf(n){return Wn.ALL&~(n.area?0:Wn.AREA)|(n.unrollLongitude?Wn.LONG_UNROLL:0)}function br(n){if(!Number.isFinite(n))throw new Error("Nonfinite axis, azimuth, distance or arc")}Wn.ALL&~Wn.AREA;function T2({semiMajorAxis:n,semiMinorAxis:e}){return br(n),br(e),new Wn.Geodesic(n,(n-e)/n)}const A2=6378137,C2=6356752314245179e-9;let Ca;class I2{constructor(e,t,i={}){if(Wf(e),Wf(t),e.length!==t.length)throw new RangeError("Geodesic endpoint dimensions must match");const r=i.geodesic||E2(),s=r.inverse(e[1],e[0],t[1],t[0],{unrollLongitude:!0});if(!Number.isFinite(s.s12)||s.s12<0||!Number.isFinite(s.azi1)||!Number.isFinite(s.lon2))throw new RangeError("Unresolved geodesic path");this.size=e.length,this.length=s.s12,this.first=Object.freeze(Array.from(e));const o=Array.from(t);o[0]=s.lon2,this.length===0&&(o[0]=e[0],o[1]=e[1]),this.last=Object.freeze(o),this.line=r.line(e[1],e[0],s.azi1,{unrollLongitude:!0})}get start(){return this.first.slice()}get end(){return this.last.slice()}sample(e,t=new Array(this.size)){if(!Number.isFinite(e)||e<0||e>1)throw new RangeError("Geodesic fraction must be in [0, 1]");if(t.length!==this.size)throw new RangeError("Invalid geodesic sample output length");let i,r;if(e===0||this.length===0)i=this.first[0],r=this.first[1];else if(e===1)i=this.last[0],r=this.last[1];else{const o=this.line.position(this.length*e);i=o.lon2,r=o.lat2}const s=this.size===3?this.first[2]*(1-e)+this.last[2]*e:0;if(![i,r,s].every(Number.isFinite)||t instanceof Float32Array&&![i,r,s].every(o=>Number.isFinite(Math.fround(o))))throw new RangeError("Unrepresentable geodesic sample");return t[0]=i,t[1]=r,this.size===3&&(t[2]=s),t}sampleByDistance(e,t=new Array(this.size)){if(!Number.isFinite(e)||e<0||e>this.length)throw new RangeError("Distance must be within the geodesic path");return this.sample(this.length===0?0:e/this.length,t)}}function Wf(n){if(n.length!==2&&n.length!==3||!Array.from(n).every(Number.isFinite)||Math.abs(n[1])>90)throw new RangeError("Expected finite longitude/latitude[/height], latitude in [-90, 90]")}function E2(){return Ca||(Ca=new M2({semiMajorAxis:A2,semiMinorAxis:C2})),Ca}const L2=222e3,R2=6370972,Kf=50,oi=Math.PI/180;function H0(n,e,t=4){const i=new I2(n,e);if(i.length<7&&t===4)return[n,e];const r=Math.min(64,Math.max(4,Math.round(i.length/L2))),s=t===4?r:Math.max(t,r+r%2);return Array.from({length:s+1},(o,a)=>{const c=i.sample(a/s);return[c[0],c[1]]})}function j0(n){if(n.length<2)return n;const e=[];for(let t=0;t<n.length-1;t++){const i=H0(n[t],n[t+1]);e.push(...i.slice(0,-1))}return e.push(n[n.length-1]),e}function P2(n,e){const t=[];for(let i=1;i<n.length;i++){const[r,s,o=0]=n[i-1],[a,c,l=0]=n[i],u=H0([r,s],[a,c],16),h=u.length-1;for(let f=0;f<h;f++){const d=f/h,[p,m]=u[f],g=o+(l-o)*d+4*e*d*(1-d);t.push([p,m,g])}}return n.length&&t.push(n[n.length-1]),t}function N2(n,e){const t=[];for(let i=1;i<n.length;i++){const[r,s,o=0]=n[i-1],[a,c,l=0]=n[i],u=Math.sin((c-s)*oi/2)**2+Math.cos(s*oi)*Math.cos(c*oi)*Math.sin((a-r)*oi/2)**2,h=2*Math.asin(Math.sqrt(Math.min(1,u))),f=nn([r,s]),d=nn([a,c]),p=R2*h*Math.max(0,e),m=l-o;t.push(n[i-1]);for(let g=1;g<Kf-1;g++){const y=g/(Kf-1),v=y*y*(3-2*y);let b=r+(a-r)*v,x=s+(c-s)*v;if(h>0&&Math.abs(Math.PI-h)>=.001){const A=Math.sin((1-v)*h),M=Math.sin(v*h),L=f[0]*A+d[0]*M,R=f[1]*A+d[1]*M,B=f[2]*A+d[2]*M;b=Math.atan2(R,L)/oi,x=Math.atan2(B,Math.hypot(L,R))/oi}const _=m<0?1-v:v,S=p===0?o+m*v:Math.min(o,l)+Math.sqrt(_*(p**2*(1-_)+m**2));t.push([b,x,S])}}return n.length&&t.push(n[n.length-1]),t}function W0(n,e,t){const i=K0(e[0]-n[0]),r=e[1]-n[1],s=Math.max(1,Math.ceil(Math.hypot(i,r)/2));t(n,0);for(let o=1;o<s;o++){const a=o/s;t([n[0]+i*a,n[1]+r*a],a)}}function K0(n){return Math.abs(n)>180&&Math.abs(n)<360?n-360*Math.sign(n):n}const Lr=new Set,Lc=[];let Rc=!1;function B2(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;Lr.size&&Lr.clear();let s=q0(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a=0,c=0,l=0;if(i&&(s=k2(n,e,s,t)),n.length>80*t){a=n[0],c=n[1];let u=a,h=c;for(let f=t;f<r;f+=t){const d=n[f],p=n[f+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}for(qf(s,o,a,c,l);Lc.length;)qf(Lc.pop(),o,a,c,l);return o}function q0(n,e,t,i,r){let s=null;if(r===Q2(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Zf(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Zf(o/i|0,n[o],n[o+1],s);return s&&Rr(s,s.next)&&(Nr(s),s=s.next),s}function Zn(n,e=n){const t=e===n;let i=n,r;do r=!1,i!==i.next&&(Lr.size===0||!Lr.has(i))&&(Rr(i,i.next)||Ue(i.prev,i,i.next)===0)?((t||i===e)&&(e=i.prev),Rc=!0,Nr(i),i=i.prev,r=!0):(t||i!==e)&&(i=i.next,r=!t);while(r||i!==e);return e}function qf(n,e,t,i,r){r&&K2(n,t,i,r);let s=n,o=!1,a=r?O2(n):!1;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(Ue(c,n,l)<0&&(a||(r?F2(n,t,i,r):D2(n)))){e.push(c.i,n.i,l.i),Nr(n),n=l,s=l;continue}if(a=!1,n=l,n===s){if(Rc=!1,n=Zn(n),Rc){s=n;continue}if(!o){n=U2(n,e),s=n,o=!0;continue}V2(n);break}}}function O2(n){let e=n;do{if(Ue(e.prev,e,e.next)>=0)return!1;e=e.next}while(e!==n);return!0}function D2(n){const e=n.prev,t=n,i=n.next,r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),h=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l);let p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&!(r===p.x&&a===p.y)&&lo(r,a,s,c,o,l,p.x,p.y)&&Ue(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function F2(n,e,t,i){const r=n.prev,s=n,o=n.next,a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,c,l),p=Math.min(u,h,f),m=Math.max(a,c,l),g=Math.max(u,h,f),y=Oc(d,p,e,t,i),v=Oc(m,g,e,t,i);let b=n.prevZ;for(;b&&b.z>=y;){if(b.x>=d&&b.x<=m&&b.y>=p&&b.y<=g&&b!==o&&!(a===b.x&&u===b.y)&&lo(a,u,c,h,l,f,b.x,b.y)&&Ue(b.prev,b,b.next)>=0)return!1;b=b.prevZ}let x=n.nextZ;for(;x&&x.z<=v;){if(x.x>=d&&x.x<=m&&x.y>=p&&x.y<=g&&x!==o&&!(a===x.x&&u===x.y)&&lo(a,u,c,h,l,f,x.x,x.y)&&Ue(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function U2(n,e){let t=n,i=!1;do{const r=t.prev,s=t.next.next;Z0(r,t,t.next,s,!1)&&Pr(r,s)&&Pr(s,r)&&(e.push(r.i,t.i,s.i),Nr(t),Nr(t.next),t=n=s,i=!0),t=t.next}while(t!==n);return i?Zn(t):t}function V2(n){let e=n;do{let t=e.next.next;for(;t!==e.prev;){if(e.i!==t.i&&Y2(e,t)){let i=J0(e,t);e=Zn(e,e.next),i=Zn(i,i.next),Lc.push(i,e);return}t=t.next}e=e.next}while(e!==n)}let Pc=!1;function k2(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=q0(n,a,c,i,!1);l===l.next&&Lr.add(l),r.push(X2(l))}r.sort(G2),z2(n.length/i,e.length),Y0(t,t),Pc=!0;for(let s=0;s<r.length;s++)t=$2(r[s],t);return Pc=!1,Zn(t)}function G2(n,e){return n.x-e.x||n.y-e.y||(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)}function $2(n,e){const t=j2(n,e);if(!t)return e;const i=J0(t,n),r=i.next;Y0(t,r.next),Zn(i.prev,i);const s=t.prev;return Ue(s,t,n)===0&&(s.x-t.x)*(n.x-t.x)+(s.y-t.y)*(n.y-t.y)<0?t:Zn(t,t.next)}const X0=16;let Fe=new Float64Array(0),co=0;const Nc=[],Bc=[];function z2(n,e){const t=Math.ceil((n+2*e)/X0)+e+2;Fe.length<t*4&&(Fe=new Float64Array(t*4)),co=0}function Y0(n,e){let t=n;do{const i=co++;Nc[i]=t;let r=t.x,s=t.y,o=t.x,a=t.y,c=0;do{const u=t.next;t.z=i,u.x<r&&(r=u.x),u.x>o&&(o=u.x),u.y<s&&(s=u.y),u.y>a&&(a=u.y),t=u}while(++c<X0&&t!==e);Bc[i]=t;const l=i*4;Fe[l]=r,Fe[l+1]=s,Fe[l+2]=o,Fe[l+3]=a}while(t!==e)}function H2(n,e){const t=n.z*4;e.x<Fe[t]&&(Fe[t]=e.x),e.y<Fe[t+1]&&(Fe[t+1]=e.y),e.x>Fe[t+2]&&(Fe[t+2]=e.x),e.y>Fe[t+3]&&(Fe[t+3]=e.y)}function Xf(n){let e=Bc[n];for(;e.prev.next!==e;)e=e.next;return Bc[n]=e,e}function Yf(n){let e=Nc[n];for(;e.prev.next!==e;)e=e.next;return Nc[n]=e,e}function j2(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Rr(n,t))return t;for(let f=0,d=0;f<co;f++,d+=4){if(r<Fe[d+1]||r>Fe[d+3]||Fe[d]>i||Fe[d+2]<=s)continue;const p=Xf(f);t=Yf(f);do{if(Rr(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const m=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=i&&m>s&&(s=m,o=t.x<t.next.x?t:t.next,m===i))return o}t=t.next}while(t!==p)}if(!o)return null;const a=o.x,c=o.y,l=Math.min(r,c),u=Math.max(r,c);let h=1/0;for(let f=0,d=0;f<co;f++,d+=4){if(Fe[d+2]<a||Fe[d]>i||Fe[d+3]<l||Fe[d+1]>u)continue;const p=Xf(f);t=Yf(f);do{if(i>=t.x&&t.x>=a&&i!==t.x&&lo(r<c?i:s,r,a,c,r<c?s:i,r,t.x,t.y)){const m=Math.abs(r-t.y)/(i-t.x);(Pr(t,n)||t.y===r&&t.next.y===r&&t.next.x>i)&&(m<h||m===h&&(t.x>o.x||t.x===o.x&&W2(o,t)))&&(o=t,h=m)}t=t.next}while(t!==p)}return o}function W2(n,e){return Ue(n.prev,n,e.prev)<0&&Ue(e.next,n,n.next)<0}const Et=[];let hi=[],Vn=new Uint32Array(0),ir=new Uint32Array(0);const rr=new Uint32Array(256);function K2(n,e,t,i){let r=n,s=0;do r.z=Oc(r.x,r.y,e,t,i),Et[s++]=r,r=r.next;while(r!==n);q2(s);let o=null;for(let a=0;a<s;a++){const c=Et[a];c.prevZ=o,o&&(o.nextZ=c),o=c}o.nextZ=null,Et.fill(null,0,s),hi.fill(null,0,s)}function q2(n){if(n<=32){for(let e=1;e<n;e++){const t=Et[e],i=t.z;let r=e-1;for(;r>=0&&Et[r].z>i;)Et[r+1]=Et[r],r--;Et[r+1]=t}return}Vn.length<n&&(Vn=new Uint32Array(n),ir=new Uint32Array(n),hi=new Array(n));for(let e=0;e<n;e++)Vn[e]=Et[e].z;ws(n,Et,Vn,hi,ir,0),ws(n,hi,ir,Et,Vn,8),ws(n,Et,Vn,hi,ir,16),ws(n,hi,ir,Et,Vn,24)}function ws(n,e,t,i,r,s){rr.fill(0);for(let a=0;a<n;a++)rr[t[a]>>>s&255]++;let o=0;for(let a=0;a<256;a++){const c=rr[a];rr[a]=o,o+=c}for(let a=0;a<n;a++){const c=t[a],l=rr[c>>>s&255]++;i[l]=e[a],r[l]=c}}function Oc(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function X2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function lo(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Y2(n,e){const t=Rr(n,e)&&Ue(n.prev,n,n.next)>0&&Ue(e.prev,e,e.next)>0;return n.next.i!==e.i&&(t||Pr(n,e)&&Pr(e,n)&&(Ue(n.prev,n,e.prev)!==0||Ue(n,e.prev,e)!==0))&&!Z2(n,e)&&(t||J2(n,e))}function Ue(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Rr(n,e){return n.x===e.x&&n.y===e.y}function Z0(n,e,t,i,r=!0){const s=Ue(n,e,t),o=Ue(n,e,i),a=Ue(t,i,n),c=Ue(t,i,e);return(s>0&&o<0||s<0&&o>0)&&(a>0&&c<0||a<0&&c>0)?!0:r?!!(s===0&&Ms(n,t,e)||o===0&&Ms(n,i,e)||a===0&&Ms(t,n,i)||c===0&&Ms(t,e,i)):!1}function Ms(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Z2(n,e){const t=Math.min(n.x,e.x),i=Math.max(n.x,e.x),r=Math.min(n.y,e.y),s=Math.max(n.y,e.y);let o=n;do{const a=o.next;if(o.x>i&&a.x>i||o.x<t&&a.x<t||o.y>s&&a.y>s||o.y<r&&a.y<r){o=a;continue}if(o.i!==n.i&&a.i!==n.i&&o.i!==e.i&&a.i!==e.i&&Z0(o,a,n,e))return!0;o=a}while(o!==n);return!1}function Pr(n,e){return Ue(n.prev,n,n.next)<0?Ue(n,e,n.next)>=0&&Ue(n,n.prev,e)>=0:Ue(n,e,n.prev)<0||Ue(n,n.next,e)<0}function J2(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do{const o=t.next;t.y>s!=o.y>s&&r<(o.x-t.x)*(s-t.y)/(o.y-t.y)+t.x&&(i=!i),t=o}while(t!==n);return i}function J0(n,e){const t=Dc(n.i,n.x,n.y),i=Dc(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Zf(n,e,t,i){const r=Dc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Nr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ),Pc&&H2(n.prev,n.next)}function Dc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function Q2(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}function eI(n,e){const t=[],i=[],r=[];for(const a of n)if(!(a.length<3)){t.length>0&&r.push(t.length/2);for(const c of a){const[l,u]=e?e(c):c;t.push(l,u),i.push(c)}}if(t.length===0)return[];const s=B2(t,r),o=[];for(let a=0;a<s.length;a+=3)o.push([i[s[a]],i[s[a+1]],i[s[a+2]]]);return o}function Fc(n,e,t,i){return[n[0]*e+n[4]*t+n[8]*i+n[12],n[1]*e+n[5]*t+n[9]*i+n[13],n[2]*e+n[6]*t+n[10]*i+n[14],n[3]*e+n[7]*t+n[11]*i+n[15]]}function Jf(n,e,t,i,r,s){const[o,a]=ct([e[0],Math.max(-85.05112878,Math.min(85.05112878,e[1]))]),c=s===void 0?o:(s/360+.5)*512,l=n.wrapLongitude===!1?0:Math.floor((c-n.centerWorld[0])/512+.5),u=n.unitsPerMeter;return Fc(n.viewProjectionMatrix,o-l*512+i*u,a+r*u,t*u)}function Br(n,e,t,i=0,r=0,s){if(!(n instanceof ht)){if(n.projection==="cartesian"){const M=n.unitsPerMeter;return Fc(n.viewProjectionMatrix,e[0]+i*M,e[1]+r*M,t*M)}return Jf(n,e,t,i,r,s)}const[o,a,c]=nn(e),l=e[0]*Math.PI/180,u=Math.sin(l),h=Math.cos(l),f=n.unitsPerMeter,d=1+t*f,p=Fc(n.viewProjectionMatrix,o*d-(u*i+c*h*r)*f,a*d+(h*i-c*u*r)*f,c*d+(o*h+a*u)*r*f),{mercator:m,mercatorWeight:g}=n;if(!m||g===0)return p;const[y,v,b,x]=Jf(m,e,t,i,r,s),_=Math.max(1e-6,x),S=1+(_-1)*g,A=p[2]>1?p[2]:p[2]+(b/_-p[2])*g;return[(p[0]+(y/_-p[0])*g)*S,(p[1]+(v/_-p[1])*g)*S,A*S,S]}function fu(n,e){return[2*n[0]/e.width-1,1-2*n[1]/e.height]}function Q0(n,e,[t,i]){const r=n[e+3],s=n[e+7],o=n[e+11],a=n[e]-t*r,c=n[e+1]-i*r,l=n[e+4]-t*s,u=n[e+5]-i*s,h=n[e+8]-t*o,f=n[e+9]-i*o,d=l*f-u*h,p=h*c-f*a,m=a*u-c*l;if((d<0||p<0||m<0)&&(d>0||p>0||m>0))return 1/0;const g=d*r+p*s+m*o;if(g*(d+p+m)<=0)return 1/0;const y=(d*n[e+2]+p*n[e+6]+m*n[e+10])/g;return Math.abs(y)<=1?y:1/0}function tI(n,e){return n[0]===e[0]&&n[1]===e[1]}function nI([n,e]){return ct([n,Math.max(-Bt,Math.min(Bt,e))])}const Qf=new WeakMap,ed=new WeakMap;function eb(n,e){return n+360*Math.round((e-n)/360)}function td(n,e){if(!n.length)return n;let t=n[0][0],i=eb(t,e);return n.map(([r,s])=>(i+=K0(r-t),t=r,[i,s]))}function tb(n){let e=n[0]?.[0]??0,t=e;for(const[i]of n)e=Math.min(e,i),t=Math.max(t,i);return(e+t)/2}function nb(n){const e=ed.get(n);if(e!==void 0)return e;const t=tb(n[0]??[]);return ed.set(n,t),t}function ib(n){const e=Qf.get(n);if(e)return e;const t=n[0]?.[0]?.[0]??0,i=td(n[0]??[],t),r=tb(i),s={rings:[i,...n.slice(1).map(o=>td(o,r))],longitude:r};return Qf.set(n,s),s}function pi(n,e,t,i){const r=Math.hypot(e[0]-n[0],e[1]-n[1]),s=Math.hypot(t[0]-e[0],t[1]-e[1]),o=Math.hypot(n[0]-t[0],n[1]-t[1]);if(Math.max(r,s,o)<=8){i(n),i(e),i(t);return}if(s>r&&s>=o)return pi(e,t,n,i);if(o>r)return pi(t,n,e,i);const a=[(n[0]+e[0])/2,(n[1]+e[1])/2];pi(n,a,t,i),pi(a,e,t,i)}function rb(n,e,t,i){const r=[],s=[],o=[],a=i==="globe",c=i===void 0?nI:void 0;for(let l=0;l<n.length;l++){const u=t?Math.max(0,e[l]??0):0;for(const h of n[l]){const f=a?ib(h):void 0,d=f?.rings??h,p=f?.longitude??nb(h),m=(g,y,v)=>{r.push(g[0],g[1],y,p),s.push(l),o.push(v)};for(const g of eI(d,c))if(a)pi(g[0],g[1],g[2],y=>m(y,u,1));else for(const y of g)m(y,u,1);if(!(!t||u===0))for(const g of d){if(g.length<2)continue;const y=tI(g[0],g[g.length-1])?g.length-1:g.length;for(let v=0;v<y;v++){const b=g[v],x=g[(v+1)%y],_=x[0]-b[0],S=x[1]-b[1],A=Math.hypot(_,S)||1,M=Math.max(.48,Math.min(.86,.66+(S*-.4-_*.6)/A*.18));m(b,0,M),m(x,0,M),m(x,u,M),m(b,0,M),m(x,u,M),m(b,u,M)}}}}return{positions:Float32Array.from(r),featureIndexes:Uint32Array.from(s),shades:Float32Array.from(o)}}function sb(n,e,t,i){return t.projection==="globe"?du([n],e,t):i!==void 0&&t instanceof mt&&t.wrapLongitude?uo(n,fu(e,t),r=>{const[s,o,,a]=Br(t,r,0,0,0,i);return[s/a,o/a]}):uo(n,e,r=>t.project(r))}function uo(n,e,t){if(n.length<3)return!1;let i=!1;const r=n[n.length-1];let[s,o]=t?t(r):r;for(const a of n){const[c,l]=t?t(a):a;o>e[1]!=l>e[1]&&e[0]<s+(c-s)*(e[1]-o)/(l-o)&&(i=!i),s=c,o=l}return i}function du(n,e,t){if(t.projection==="globe"){const[s,o]=t.unproject(e),a=ib(n),c=eb(s,a.longitude);let l=!1;for(const u of a.rings)uo(u,[c,o])&&(l=!l);return l}let i=!1;const r=nb(n);for(const s of n)sb(s,e,t,r)&&(i=!i);return i}const ho=40075016686e-3,nd=85.05112878;function iI(n,e){const t=Math.max(-nd,Math.min(nd,e)),i=(n+180)/360*ho,r=ho/(2*Math.PI)*(Math.PI-Math.asinh(Math.tan(t*Math.PI/180)));return[i,r]}function rI(n,e){const t=n/ho*360-180,i=Math.atan(Math.sinh(Math.PI-2*Math.PI*e/ho))*180/Math.PI;return[t,i]}function sI(n,e,t,i){const r=new Map;for(let o=0;o<n.length;o+=2){const[a,c]=iI(n[o],n[o+1]),l=t(a,c);let u=r.get(l);u||r.set(l,u={count:0,weightSum:0}),u.count++,u.weightSum+=e[o/2]}const s=[];for(const[o,a]of r){const c=i(o).map(([u,h])=>rI(u,h)),l=c.reduce((u,[h])=>u+h,0)/c.length;s.push({ring:c,stats:a,centerLongitude:l})}return s}function oI(n,e,t=!1){const i=[],r=[];for(let s=0;s<n.length;s++){const{ring:o,centerLongitude:a}=n[s],c=[e[s*4],e[s*4+1],e[s*4+2],e[s*4+3]],l=u=>{i.push(u[0],u[1],a),r.push(c[0],c[1],c[2],c[3])};for(let u=1;u<o.length-1;u++)t?pi(o[0],o[u],o[u+1],l):(l(o[0]),l(o[u]),l(o[u+1]))}return{positions:Float32Array.from(i),vertColors:Float32Array.from(r)}}function aI(n,e,t){if(t.projection==="globe"){const[i,r]=t.unproject(e);if(!Number.isFinite(i))return null;for(let s=0;s<n.length;s++){const{ring:o,centerLongitude:a}=n[s],c=i+360*Math.round((a-i)/360);if(uo(o,[c,r]))return s}return null}for(let i=0;i<n.length;i++){const{ring:r,centerLongitude:s}=n[i];if(sb(r,e,t,s))return i}return null}function ob(n,e){if(!e)return;const t=Math.max(0,Math.min(1,e.opacity??.5));if(!t)return;const i=We(n,e.radius).map(s=>Number.isFinite(s)?Math.max(0,s):0);if(!i.some(s=>s>0))return;const r=e.color===void 0?[0,0,0,-1]:nt(e.color);if(r[3]!==0)return{radii:i,uniforms:{u_glow_color:r,u_glow_opacity:t}}}const ab=`
uniform vec4 u_glow_color;
uniform float u_glow_opacity;

vec4 shadeGlow(vec4 source, float edge, float distance) {
  // Negative alpha selects the feature's own color.
  vec4 color = u_glow_color.a < 0.0 ? vec4(source.rgb, 1.0) : u_glow_color;
  color.a *= source.a * u_glow_opacity * (1.0 - smoothstep(edge, 1.0, distance));
  if (color.a <= 0.0) discard;
  return color;
}
`,cb=`#version 300 es
in vec2 a_pos;
in float a_size;
in vec4 a_color;
out vec4 v_color;
#ifdef POINT_PULSE
uniform float u_pulse_scale;
uniform float u_pulse_opacity;
#endif
#ifdef POINT_GLOW
in float a_glow_radius;
out float v_core_radius;
#endif
#ifdef POINT_ELEVATION
in float a_elevation;
#endif
#ifdef POINT_STROKE
in float a_stroke_width;
in vec4 a_stroke_color;
out float v_inner_radius;
out vec4 v_stroke_color;
#ifdef POINT_GLOW
out float v_stroke_outer;
#endif
#endif
${vt}
void main(void) {
#ifdef POINT_ELEVATION
  gl_Position = screenToNdc(projectToScreen(a_pos, a_elevation));
#else
  gl_Position = screenToNdc(projectToScreen(a_pos));
#endif
  float core_diameter = a_size;
#ifdef POINT_PULSE
  core_diameter *= u_pulse_scale;
#endif
  float diameter = core_diameter;
#ifdef POINT_GLOW
  if (core_diameter > 0.0) diameter += 2.0 * a_glow_radius;
#endif
#ifdef POINT_STROKE
  // 描边以边界为中心线（半内半外，同 SVG/canvas），精灵直径外扩 strokeWidth 容纳外侧一半
  diameter += a_stroke_width;
#endif
#ifdef POINT_GLOW
  v_core_radius = core_diameter / max(2.0 * diameter, 0.001);
#endif
  gl_PointSize = diameter * u_dpr;
  v_color = a_color;
#ifdef POINT_PULSE
  v_color.a *= u_pulse_opacity;
#endif
#ifdef POINT_STROKE
  v_inner_radius = max(0.0, (core_diameter - a_stroke_width) / max(2.0 * diameter, 0.001));
#ifdef POINT_GLOW
  v_stroke_outer = (core_diameter + a_stroke_width) / max(2.0 * diameter, 0.001);
#endif
  v_stroke_color = a_stroke_color;
#ifdef POINT_PULSE
  v_stroke_color.a *= u_pulse_opacity;
#endif
#endif
}
`,lb=`#version 300 es
precision highp float;
in vec4 v_color;
#ifdef POINT_GLOW
in float v_core_radius;
${ab}
#endif
#ifdef POINT_STROKE
in float v_inner_radius;
in vec4 v_stroke_color;
#ifdef POINT_GLOW
in float v_stroke_outer;
#endif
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
  if (radius > 0.5 || v_color.a < 0.0) discard;
#ifdef POINT_STROKE
  if (radius > v_inner_radius) {
#ifdef POINT_GLOW
    // 描边外侧一半压在辉光区上，描边优先；再往外继续画辉光
    if (radius > v_stroke_outer) {
      fragColor = shadeGlow(v_color, 2.0 * v_core_radius, 2.0 * radius);
      return;
    }
#endif
    fragColor = v_stroke_color;
    return;
  }
#endif
#ifdef POINT_GLOW
  if (v_core_radius < 0.5 && radius > v_core_radius) {
    fragColor = shadeGlow(v_color, 2.0 * v_core_radius, 2.0 * radius);
    return;
  }
#endif
  fragColor = v_color;
}
`;function cI(n,e,t,i){const r=new Float32Array(n.length*4),s=new Float32Array(n.length*3);return n.forEach((o,a)=>{const c=e[o];U(c,`Icon missing from iconMapping: ${o}`),U(!(c.width<=0||c.height<=0),`iconMapping.${o} requires positive width and height`),r.set([c.x/t,c.y/i,(c.x+c.width)/t,(c.y+c.height)/i],a*4),s.set([c.width/c.height,(c.anchorX??c.width/2)/c.width,(c.anchorY??c.height/2)/c.height],a*3)}),{uvRects:r,layouts:s}}function Jn(n,e){return new Promise((t,i)=>{const r=new Image,s=()=>{r.onload=null,r.onerror=null,e?.removeEventListener("abort",o)},o=()=>{s(),r.src="",i(new DOMException("Image load canceled","AbortError"))};if(e?.aborted){o();return}r.crossOrigin="anonymous",r.onload=()=>{s(),t(r)},r.onerror=()=>{s(),i(new Error(`[l7] Image load failed: ${n}`))},e?.addEventListener("abort",o,{once:!0}),r.src=n})}const lI=Symbol.for("@antv/l7@3/loaders");function pu(){const n=globalThis;return n[lI]??={}}function uI(n,e,t){const i=Math.min(1,t/Math.max(n,e));return[Math.max(1,Math.round(n*i)),Math.max(1,Math.round(e*i))]}async function hI(n,e,t){if(e.getWidth()===t)return e;const i=await n.getImageCount();let r=e;for(let s=1;s<i;s++){const o=await n.getImage(s);Math.abs(o.getWidth()-t)<Math.abs(r.getWidth()-t)&&(r=o)}return r}async function mu(n,e,t,i=64*1024){const r=pu().cog;U(r,'Import "@antv/l7/loaders/cog" before loading a COG URL'),U(Number.isSafeInteger(i)&&i>0,"COG blockSize must be a positive integer");const s=r.fromUrl,a=await s(n,{blockSize:i},t),c=await a.getImage(),[l,u]=uI(c.getWidth(),c.getHeight(),e),h=await hI(a,c,l);return{base:c,image:h,width:l,height:u,bounds:c.getBoundingBox()}}async function fI(n,e,t,i){const{image:r,width:s,height:o,bounds:a}=await mu(n,e,t,i),c=await r.readRGB({width:s,height:o,interleave:!0,resampleMethod:"bilinear",signal:t}),l=Math.max(3,Math.floor(c.length/(s*o))),u=new Uint8Array(s*o*4);for(let h=0;h<s*o;h++)u[h*4]=c[h*l],u[h*4+1]=c[h*l+1],u[h*4+2]=c[h*l+2],u[h*4+3]=l>3?c[h*l+3]:255;return{bounds:a,width:s,height:o,pixels:u}}async function dI(n,e,t,i,r){const{base:s,image:o,width:a,height:c,bounds:l}=await mu(n,e,i,r),u=await o.readRasters({samples:t,width:a,height:c,resampleMethod:"nearest",signal:i});return{bounds:l,width:a,height:c,bands:u,noData:o.getGDALNoData()??s.getGDALNoData()}}async function pI(n,e,t){const{image:i,width:r,height:s,bounds:o}=await mu(n,e,t),a=await i.readRasters({samples:[0],width:r,height:s,interleave:!0,resampleMethod:"bilinear",signal:t}),c=i.getGDALNoData(),l=Float32Array.from(a,u=>Number.isFinite(u)&&u!==c?u:0);return{bounds:o,width:r,height:s,elevations:l}}function ub(n,e,t,i){if(!Number.isFinite(e)||e===i)return null;if(n==="band")return e;if(!Number.isFinite(t)||t===i)return null;let r;switch(n){case"add":r=e+t;break;case"subtract":r=e-t;break;case"multiply":r=e*t;break;case"divide":r=e/t;break;case"normalizedDifference":r=(e-t)/(e+t);break}return Number.isFinite(r)?r:null}function mI(n,e){const{bounds:t,width:i,height:r,bands:[s,o],noData:a}=n,[c,l]=e.domain??(e.operation==="normalizedDifference"?[-1,1]:[0,255]);U(c<l,"Raster analysis domain must be strictly increasing");const u=e.colorRamp?.map(nt);U(!u||u.length>=2,"Raster analysis colorRamp needs at least two colors");const h=new Uint8Array(i*r*4);for(let f=0;f<i*r;f++){const d=ub(e.operation,s[f],o?.[f],a);if(d===null)continue;const p=f*4,m=Math.max(0,Math.min(1,(d-c)/(l-c)));if(u){const g=m*(u.length-1),y=Math.min(Math.floor(g),u.length-2),v=g-y,b=u[y],x=u[y+1];for(let _=0;_<3;_++)h[p+_]=Math.round(255*(b[_]+(x[_]-b[_])*v))}else h.fill(Math.round(255*m),p,p+3);h[p+3]=255}return{bounds:t,width:i,height:r,pixels:h}}function gI(){const n=[{shade:1,vertices:[[-1,-1,1],[1,-1,1],[1,1,1],[-1,-1,1],[1,1,1],[-1,1,1]]},{shade:.82,vertices:[[-1,-1,0],[1,-1,0],[1,-1,1],[-1,-1,0],[1,-1,1],[-1,-1,1]]},{shade:.7,vertices:[[1,-1,0],[1,1,0],[1,1,1],[1,-1,0],[1,1,1],[1,-1,1]]},{shade:.62,vertices:[[1,1,0],[-1,1,0],[-1,1,1],[1,1,0],[-1,1,1],[1,1,1]]},{shade:.74,vertices:[[-1,1,0],[-1,-1,0],[-1,-1,1],[-1,1,0],[-1,-1,1],[-1,1,1]]}],e=[],t=[];for(const i of n)for(const r of i.vertices)e.push(...r),t.push(i.shade);return{corners:Float32Array.from(e),shades:Float32Array.from(t)}}function bI(){const e=new Float32Array(432),t=new Float32Array(144);for(let i=0;i<16;i++){const r=2*Math.PI*i/16,s=2*Math.PI*(i+1)/16,o=Math.cos(r),a=Math.sin(r),c=Math.cos(s),l=Math.sin(s),u=.75+.18*Math.cos(r+Math.PI/3),h=.75+.18*Math.cos(s+Math.PI/3);e.set([0,0,1,o,a,1,c,l,1,o,a,0,c,l,0,c,l,1,o,a,0,c,l,1,o,a,1],i*27),t.set([1,1,1,u,h,h,u,h,u],i*9)}return{corners:e,shades:t}}function yI(n){const[e,t,i,r]=n.bounds,s=new Float32Array((n.width-1)*(n.height-1)*6*3),o=new Float32Array((n.width-1)*(n.height-1)*6*2);let a=0,c=0;const l=(u,h)=>{const f=u/(n.width-1),d=h/(n.height-1);s[a++]=e+f*(i-e),s[a++]=r-d*(r-t),s[a++]=n.elevations[h*n.width+u],o[c++]=f,o[c++]=d};for(let u=0;u<n.height-1;u++)for(let h=0;h<n.width-1;h++)l(h,u),l(h+1,u),l(h+1,u+1),l(h,u),l(h+1,u+1),l(h,u+1);return{positions:s,uvs:o}}function vI(n){const e=Array.isArray(n)?n:n&&typeof n=="object"&&"length"in n&&"get"in n?Array.from({length:n.length},(t,i)=>n.get(i)):[];return U(e.every(t=>typeof t=="number"&&Number.isFinite(t)),"trips.timestamps must contain only finite numbers"),e}function mn(n,e){this.x=n,this.y=e}mn.prototype={clone(){return new mn(this.x,this.y)},add(n){return this.clone()._add(n)},sub(n){return this.clone()._sub(n)},multByPoint(n){return this.clone()._multByPoint(n)},divByPoint(n){return this.clone()._divByPoint(n)},mult(n){return this.clone()._mult(n)},div(n){return this.clone()._div(n)},rotate(n){return this.clone()._rotate(n)},rotateAround(n,e){return this.clone()._rotateAround(n,e)},matMult(n){return this.clone()._matMult(n)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(n){return this.x===n.x&&this.y===n.y},dist(n){return Math.sqrt(this.distSqr(n))},distSqr(n){const e=n.x-this.x,t=n.y-this.y;return e*e+t*t},angle(){return Math.atan2(this.y,this.x)},angleTo(n){return Math.atan2(this.y-n.y,this.x-n.x)},angleWith(n){return this.angleWithSep(n.x,n.y)},angleWithSep(n,e){return Math.atan2(this.x*e-this.y*n,this.x*n+this.y*e)},_matMult(n){const e=n[0]*this.x+n[1]*this.y,t=n[2]*this.x+n[3]*this.y;return this.x=e,this.y=t,this},_add(n){return this.x+=n.x,this.y+=n.y,this},_sub(n){return this.x-=n.x,this.y-=n.y,this},_mult(n){return this.x*=n,this.y*=n,this},_div(n){return this.x/=n,this.y/=n,this},_multByPoint(n){return this.x*=n.x,this.y*=n.y,this},_divByPoint(n){return this.x/=n.x,this.y/=n.y,this},_unit(){return this._div(this.mag()),this},_perp(){const n=this.y;return this.y=this.x,this.x=-n,this},_rotate(n){const e=Math.cos(n),t=Math.sin(n),i=e*this.x-t*this.y,r=t*this.x+e*this.y;return this.x=i,this.y=r,this},_rotateAround(n,e){const t=Math.cos(n),i=Math.sin(n),r=e.x+t*(this.x-e.x)-i*(this.y-e.y),s=e.y+i*(this.x-e.x)+t*(this.y-e.y);return this.x=r,this.y=s,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:mn};mn.convert=function(n){if(n instanceof mn)return n;if(Array.isArray(n))return new mn(+n[0],+n[1]);if(n.x!==void 0&&n.y!==void 0)return new mn(+n.x,+n.y);throw new Error("Expected [x, y] or {x, y} point format")};class hb{constructor(e,t,i,r,s){for(this.properties=Object.create(null),this.extent=i,this.type=0,this.id=void 0,this._pbf=e,this._geometry=-1,this._keys=r,this._values=s;e.pos<t;){const o=e.readVarint();if(o===8)this.id=e.readVarint();else if(o===18){const a=e.readVarint()+e.pos;for(;e.pos<a;){const c=r[e.readVarint()],l=s[e.readVarint()];this.properties[c]=l}}else o===24?this.type=e.readVarint():(o===34&&(this._geometry=e.pos),e.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");const e=this._pbf;e.pos=this._geometry;const t=e.readVarint()+e.pos,i=[];let r,s=1,o=0,a=0,c=0;for(;e.pos<t;){if(o<=0){const l=e.readVarint();if(s=l&7,o=l>>3,o===0)continue}if(o--,s===1)a+=e.readSVarint(),c+=e.readSVarint(),r&&i.push(r),r=[new mn(a,c)];else if(s===2)a+=e.readSVarint(),c+=e.readSVarint(),r&&r.push(new mn(a,c));else if(s===7)r&&r.push(r[0].clone());else throw new Error(`unknown command ${s}`)}return r&&i.push(r),i}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");const e=this._pbf;e.pos=this._geometry;const t=e.readVarint()+e.pos;let i=1,r=0,s=0,o=0,a=1/0,c=-1/0,l=1/0,u=-1/0;for(;e.pos<t;){if(r<=0){const h=e.readVarint();if(i=h&7,r=h>>3,r===0)continue}if(r--,i===1||i===2)s+=e.readSVarint(),o+=e.readSVarint(),s<a&&(a=s),s>c&&(c=s),o<l&&(l=o),o>u&&(u=o);else if(i!==7)throw new Error(`unknown command ${i}`)}return[a,l,c,u]}toGeoJSON(e,t,i){const r=this.extent*Math.pow(2,i),s=this.extent*e,o=this.extent*t,a=this.loadGeometry();function c(f){return[(f.x+s)*360/r-180,360/Math.PI*Math.atan(Math.exp((1-(f.y+o)*2/r)*Math.PI))-90]}function l(f){return f.map(c)}let u;if(this.type===1){const f=[];for(const p of a)f.push(p[0]);const d=l(f);u=f.length===1?{type:"Point",coordinates:d[0]}:{type:"MultiPoint",coordinates:d}}else if(this.type===2){const f=a.map(l);u=f.length===1?{type:"LineString",coordinates:f[0]}:{type:"MultiLineString",coordinates:f}}else if(this.type===3){const f=_I(a),d=[];for(const p of f)d.push(p.map(l));u=d.length===1?{type:"Polygon",coordinates:d[0]}:{type:"MultiPolygon",coordinates:d}}else throw new Error("unknown feature type");const h={type:"Feature",geometry:u,properties:this.properties};return this.id!=null&&(h.id=this.id),h}}hb.types=["Unknown","Point","LineString","Polygon"];function _I(n){const e=n.length;if(e<=1)return[n];const t=[];let i,r;for(let s=0;s<e;s++){const o=xI(n[s]);o!==0&&(r===void 0&&(r=o<0),r===o<0?(i&&t.push(i),i=[n[s]]):i&&i.push(n[s]))}return i&&t.push(i),t}function xI(n){let e=0;for(let t=0,i=n.length,r=i-1,s,o;t<i;r=t++)s=n[t],o=n[r],e+=(o.x-s.x)*(s.y+o.y);return e}class SI{constructor(e,t){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=e,this._keys=[],this._values=[],this._features=[],t===void 0&&(t=e.length);e.pos<t;){const i=e.readVarint();i===10?this.name=e.readString():i===18?(this._features.push(e.pos),e.skip(i)):i===26?this._keys.push(e.readString()):i===34?this._values.push(wI(e)):i===40?this.extent=e.readVarint():i===120?this.version=e.readVarint():e.skip(i)}this.length=this._features.length}feature(e){if(e<0||e>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[e];const t=this._pbf.readVarint()+this._pbf.pos;return new hb(this._pbf,t,this.extent,this._keys,this._values)}}function wI(n){let e=null;const t=n.readVarint()+n.pos;for(;n.pos<t;){const i=n.readVarint();e=i===10?n.readString():i===21?n.readFloat():i===25?n.readDouble():i===32?n.readVarint(!0):i===40?n.readVarint():i===48?n.readSVarint():i===56?n.readBoolean():(n.skip(i),null)}if(e==null)throw new Error("unknown feature value");return e}class MI{constructor(e,t=e.length){const i=Object.create(null);for(;e.pos<t;){const r=e.readVarint();if(r===26){const s=new SI(e,e.readVarint()+e.pos);s.length&&(i[s.name]=s)}else e.skip(r)}this.layers=i}}const id=65536*65536,TI=12,AI=32,fb=new TextDecoder,CI=0,II=1,rd=2,EI=5;class LI{constructor(e){this.buf=ArrayBuffer.isView(e)?e:new Uint8Array(e),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(e,t,i=this.length){let r;for(;r=this.nextField(i);)e(r,t,this);return t}readMessage(e,t){return this.readFields(e,t,this.readVarint()+this.pos)}readFixed32(){const e=this.dataView.getUint32(this.pos,!0);return this.pos+=4,e}readSFixed32(){const e=this.dataView.getInt32(this.pos,!0);return this.pos+=4,e}readFixed64(){const e=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*id;return this.pos+=8,e}readSFixed64(){const e=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*id;return this.pos+=8,e}readFloat(){const e=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,e}readDouble(){const e=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,e}readVarint(e){const t=this.buf,i=t[this.pos++];if(i<128)return i;let r=i&127,s;return s=t[this.pos++],r|=(s&127)<<7,s<128||(s=t[this.pos++],r|=(s&127)<<14,s<128)||(s=t[this.pos++],r|=(s&127)<<21,s<128)?r:(s=t[this.pos],r|=(s&15)<<28,RI(r,e,this))}readSVarint(){const e=this.readVarint();return e<4294967296?e>>>1^-(e&1):e%2===1?(e+1)/-2:e/2}readBoolean(){return!!this.readVarint()}readString(){const e=this.readVarint()+this.pos,t=this.pos;return this.pos=e,e-t>=(this.buf[t]<128?TI:AI)?fb.decode(this.buf.subarray(t,e)):PI(this.buf,t,e)}readBytes(){const e=this.readVarint()+this.pos,t=this.buf.subarray(this.pos,e);return this.pos=e,t}readPackedVarint(e=[],t){const i=this.readPackedEnd(),r=this.buf;let s=this.pos;for(;s<i;){const o=r[s];if(o<128){e.push(o),s++;continue}const a=r[s+1];if(a<128){e.push(o&127|a<<7),s+=2;continue}this.pos=s,e.push(this.readVarint(t)),s=this.pos}return this.pos=s,e}readPackedSVarint(e=[]){const t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readSVarint());return e}readPackedBoolean(e=[]){const t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readBoolean());return e}readPackedFloat(e=[]){const t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readFloat());return e}readPackedDouble(e=[]){const t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readDouble());return e}readPackedFixed32(e=[]){const t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readFixed32());return e}readPackedSFixed32(e=[]){const t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readSFixed32());return e}readPackedFixed64(e=[]){const t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readFixed64());return e}readPackedSFixed64(e=[]){const t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readSFixed64());return e}readPackedEnd(){return this.type===rd?this.readVarint()+this.pos:this.pos+1}nextField(e=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=e)return 0;const t=this.readVarint();return this.type=t&7,this._valueStart=this.pos,t>>>3}skip(e){const t=e&7;if(t===CI)for(;this.buf[this.pos++]>127;);else if(t===rd)this.pos=this.readVarint()+this.pos;else if(t===EI)this.pos+=4;else if(t===II)this.pos+=8;else throw new Error(`Unimplemented type: ${t}`)}}function RI(n,e,t){const i=t.buf;let r,s;if(s=i[t.pos++],r=(s&112)>>4,s<128||(s=i[t.pos++],r|=(s&127)<<3,s<128)||(s=i[t.pos++],r|=(s&127)<<10,s<128)||(s=i[t.pos++],r|=(s&127)<<17,s<128)||(s=i[t.pos++],r|=(s&127)<<24,s<128)||(s=i[t.pos++],r|=(s&1)<<31,s<128))return ai(n,r,e);throw new Error("Expected varint not more than 10 bytes")}function ai(n,e,t){return t?e*4294967296+(n>>>0):(e>>>0)*4294967296+(n>>>0)}function PI(n,e,t){let i="";for(let r=e;r<t;r++){let s=n[r];if(s>127){const o=n[r+1]^128,a=n[r+2]^128;if(s>=194&&s<224&&o<64&&r+1<t)s=(s&31)<<6|o,r++;else if((s&240)===224&&o<64&&a<64&&r+2<t&&(s=(s&15)<<12|o<<6|a)>=2048&&(s<55296||s>57343))r+=2;else return fb.decode(n.subarray(e,t))}i+=String.fromCharCode(s)}return i}function NI(n,{z:e,x:t,y:i},r){const s=new MI(new LI(n)),o=new Map;for(const[a,c]of Object.entries(s.layers)){const l=typeof r=="string"?r:r?.[a];let u;o.set(a,()=>u??=Array.from({length:c.length},(h,f)=>{const d=c.feature(f),p=d.properties;let m;return{properties:p,getFeature:()=>{if(m)return m;const g=l===void 0?d.id:p[l];return m={...typeof g=="string"||typeof g=="number"?{id:JSON.stringify(l===void 0?[a,e,t,i,g]:[a,g])}:{},geometry:d.toGeoJSON(t,i,e).geometry,properties:{...p,sourceLayer:a,...d.id===void 0?{}:{id:d.id}}},m}}}))}return o}function BI(n,e,t){const i={points:[],lines:[],polygons:[]};for(const r of e??n.keys())for(const{getFeature:s,properties:o}of n.get(r)?.()??[]){if(t&&!t(o,r))continue;const a=s();switch(a.geometry.type){case"Point":case"MultiPoint":i.points.push(a);break;case"LineString":case"MultiLineString":i.lines.push(a);break;case"Polygon":case"MultiPolygon":i.polygons.push(a);break}}return i}const sd=200;function OI(n,e,t){const i=[...e.filter((a,c)=>c%16===0),...e.filter((a,c)=>c%4===0&&c%16!==0),...e.filter((a,c)=>c%4!==0)],r=new Float32Array(i.length*3),s=new Float32Array(i.length*4),o=[0,0,0];for(let a=0;a<i.length;a++){const c=i[a];r.set(n.positions.subarray(c*3,c*3+3),a*3),s.set(n.colors.subarray(c*4,c*4+4),a*4),o[0]+=n.positions[c*3],o[1]+=n.positions[c*3+1],o[2]+=n.positions[c*3+2]}return i.length&&(o[0]/=i.length,o[1]/=i.length,o[2]/=i.length),{positions:r,colors:s,center:o,counts:[Math.ceil(i.length/16),Math.ceil(i.length/4),i.length],...t&&{indexes:Uint32Array.from(i)}}}function DI(n,e,t=!1){if(!e||n.pointCount===0)return[{positions:n.positions,colors:n.colors,center:[0,0,0],counts:[n.pointCount,n.pointCount,n.pointCount]}];const i=new Map;for(let r=0;r<n.pointCount;r++){const s=n.positions[r*3],o=n.positions[r*3+1],a=`${Math.floor(s/sd)},${Math.floor(o/sd)}`,c=i.get(a);c?c.push(r):i.set(a,[r])}return[...i.values()].map(r=>OI(n,r,t))}function FI(n,e,t){return e<.03||t>.45?n[0]:e<.1||t>.22?n[1]:n[2]}function UI(n,e){const t=n[1]+e[1]/111320;return[n[0]+e[0]/(111320*Math.cos(n[1]*Math.PI/180)),t]}async function VI(n,e){const t=pu().pointCloud;U(t,'Import "@antv/l7/loaders/point-cloud" before loading a point cloud URL');const i=t.load,r=await i(n,[t.PLYLoader,t.LASLoader],{core:{worker:!0,fetch:{signal:e}}}),s=r.attributes.POSITION?.value;U(s,"Point cloud file is missing the POSITION attribute");const o=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let l=0;l<s.length;l+=3)o[0]=Math.min(o[0],s[l]),o[1]=Math.min(o[1],s[l+1]),o[2]=Math.min(o[2],s[l+2]),o[3]=Math.max(o[3],s[l]),o[4]=Math.max(o[4],s[l+1]),o[5]=Math.max(o[5],s[l+2]);const a=[(o[0]+o[3])/2,(o[1]+o[4])/2,o[2]],c=new Float32Array(s.length);for(let l=0;l<s.length;l+=3)c[l]=s[l]-a[0],c[l+1]=s[l+1]-a[1],c[l+2]=s[l+2]-a[2];return{positions:c,colors:r.attributes.COLOR_0?.value}}function kI(n,e,t){U(n.positions.length%3===0,"point-cloud.positions length must be a multiple of 3");const i=n.positions.length/3,r=n.positions instanceof Float32Array?n.positions:Float32Array.from(n.positions),s=new Float32Array(i*4),o=nt(e);if(!n.colors){for(let c=0;c<i;c++)s.set([o[0],o[1],o[2],o[3]*t],c*4);return{positions:r,colors:s,pointCount:i}}const a=n.colors.length/i;U(a===3||a===4,"point-cloud.colors must contain RGB or RGBA values for each point");for(let c=0;c<i;c++){const l=c*a,u=c*4;s[u]=n.colors[l]/255,s[u+1]=n.colors[l+1]/255,s[u+2]=n.colors[l+2]/255,s[u+3]=(a===4?n.colors[l+3]/255:1)*t}return{positions:r,colors:s,pointCount:i}}function Ts(n){return Array.isArray(n)&&n.length===2&&n.every(e=>typeof e=="number"&&Number.isFinite(e))}function db(n){if(Array.isArray(n)){U(n.length===4&&n.every(s=>typeof s=="number"&&Number.isFinite(s)),"bitmap.bounds must contain four finite numbers");const[e,t,i,r]=n;return[[e,r],[i,r],[i,t],[e,t]]}return U(n&&Ts(n.topLeft)&&Ts(n.topRight)&&Ts(n.bottomRight)&&Ts(n.bottomLeft),"bitmap.bounds requires four corners with finite coordinates"),[n.topLeft,n.topRight,n.bottomRight,n.bottomLeft]}function fo(n,e=1,t){const[i,r,s,o]=n,a=new Float32Array(e*e*12),c=new Float32Array(a.length),l=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];let u=0;for(let h=0;h<e;h++)for(let f=0;f<e;f++)for(const[d,p]of l){const m=(f+d)/e,g=(h+p)/e,y=(1-g)*(1-m),v=(1-g)*m;a[u]=y*i[0]+v*r[0]+g*(m*s[0]+(1-m)*o[0]),a[u+1]=t?.(g)??y*i[1]+v*r[1]+g*(m*s[1]+(1-m)*o[1]),c[u]=m,c[u+1]=g,u+=2}return{positions:a,uvs:c}}const pb=`
in vec2 a_pos;
in vec2 a_uv;
out vec2 v_uv;
${vt}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  v_uv = a_uv;
}
`,GI=`#version 300 es${pb}`,$I=`#version 300 es
#define PROJECT_UNWRAPPED${pb}`,zI=`#version 300 es
#define PROJECT_UNWRAPPED
in vec2 a_pos;
out vec2 v_lon_mercator_y;
uniform float u_longitude_offset;
${vt}
void main(void) {
  v_lon_mercator_y = vec2(a_pos.x, mercatorLatitude(a_pos.y));
  vec4 clip = projectPosition(a_pos + vec2(u_longitude_offset, 0.0), 0.0);
  gl_Position = vec4(clip.xy, 0.0, clip.w);
}
`,HI=`#version 300 es
precision highp float;
in vec2 v_lon_mercator_y;
uniform sampler2D u_texture;
uniform float u_opacity;
uniform vec4 u_image_bounds;
out vec4 fragColor;
void main(void) {
  vec2 coordinate = vec2(v_lon_mercator_y.x, degrees(atan(sinh(v_lon_mercator_y.y))));
  vec2 uv = (coordinate - u_image_bounds.xw) / (u_image_bounds.zy - u_image_bounds.xw);
  vec4 c = texture(u_texture, uv);
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`,mb=`#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_texture;
uniform float u_opacity;
out vec4 fragColor;
void main(void) {
  vec4 c = texture(u_texture, v_uv);
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`;function Uc(n,e,t,i,r,s=GI,o=mb){const a=e.add(gb(n,`${t}-texture`,r));return bb(n,e,t,i,a,s,o)}function gb(n,e,t){return n.createTexture({id:e,data:"pixels"in t?t.pixels:t,width:t.width,height:t.height,format:"rgba8unorm",sampler:{magFilter:"linear",minFilter:"linear"}})}function bb(n,e,t,i,r,s,o=mb){return e.add(new ke(n,{id:t,vs:s,fs:o,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_uv",stepMode:"vertex",format:"float32x2"}],vertexCount:i.positions.length/2,attributes:{a_pos:e.add(n.createBuffer({data:i.positions})),a_uv:e.add(n.createBuffer({data:i.uvs}))},bindings:{u_texture:r},parameters:rt}))}function po(n,e,t,i,r={}){n.props.uniforms={..._t(t),u_opacity:i,...r},n.draw(e)}const As=85.05112878,jI=256;function yb(n,e,t){const i=2**n,r=e/i*360-180,s=(e+1)/i*360-180,o=Vc(t,n),a=Vc(t+1,n);return[[r,o],[s,o],[s,a],[r,a]]}function WI({z:n,x:e,y:t},i,r=n){const s=yb(n,e,t),o=2**Math.max(0,6-n),a=i?fo(s,o,c=>Vc(t+c,n)):fo(s);if(r<n){const c=2**(n-r),l=gu(e,c),u=t%c;for(let h=0;h<a.uvs.length;h+=2)a.uvs[h]=(l+a.uvs[h])/c,a.uvs[h+1]=(u+a.uvs[h+1])/c}return a}function En(n,e){const t=2**(n.z-e);return{z:e,x:Math.floor(n.x/t),y:Math.floor(n.y/t)}}function Do(n,e=22,t=!1,i=1/0,r=0){const s=Math.max(0,Math.min(e,Math.floor(n.zoom)+r));if(n instanceof ht)return _b(n,s);if(n.projection)return[];const o=2**s;let a=1/0,c=-1/0,l=1/0,u=-1/0;for(const[y,v]of[[0,0],[n.width,0],[0,n.height],[n.width,n.height]]){const[b,x]=n.unproject([y,v]);a=Math.min(a,b),c=Math.max(c,b),l=Math.min(l,Math.max(-As,Math.min(As,x))),u=Math.max(u,Math.max(-As,Math.min(As,x)))}const h=Math.max(0,Math.floor(od(u,o))-1),f=Math.min(o-1,Math.floor(od(l,o))+1);let d=Math.floor((a+180)/360*o)-1,p=Math.floor((c+180)/360*o)+1;if(Number.isFinite(i)&&(n.wrapLongitude===!1&&(d=Math.max(0,d),p=Math.min(o-1,p)),(p-d+1)*(f-h+1)>i)){if(s>0)return Do(n,s-1,t,i,r);const y=Math.floor(n.centerWorld[0]/512);d=Math.max(d,y-Math.floor(i/2)),p=Math.min(p,d+i-1)}const m=new Set;if(t)for(let y=d;y<=p;y++)m.add(y);else if(c-a>=360)for(let y=0;y<o;y++)m.add(y);else for(let y=d;y<=p;y++)m.add(gu(y,o));const g=[];for(const y of m)for(let v=h;v<=f;v++)g.push({z:s,x:y,y:v});return g}function vb(n,e){if(!(n instanceof ht))return Do(n,e,!0);const t=2*Math.PI*n.radius,i=Math.max(0,Math.min(Math.floor(e),Math.round(Math.log2(t/jI)))),r=_b(n,i);if(!n.mercator?.wrapLongitude)return r;const s=2**i,o=n.mercator.centerWorld[0]*s/512;return r.map(a=>({...a,x:a.x-Math.round((a.x+.5-o)/s)*s}))}function _b(n,e){const t=[],i=(r,s,o)=>{const[a,,c]=yb(r,s,o),[l,u]=a,[h,f]=c,d=(u+f)/2,p=[(l+h)/2,d],m=(u-f+(h-l)*Math.cos(d*Math.PI/180))*Math.PI/360,g=2*Math.sin(Math.min(Math.PI,m)/2)+1e-12;if(n.projectDepth(p)>1+g)return;const[y,v]=n.projectGlobe(p),b=g*n.radius;if(!(y+b<0||y-b>n.width||v+b<0||v-b>n.height)){if(r===e){t.push({z:r,x:s,y:o});return}for(let x=0;x<2;x++)for(let _=0;_<2;_++)i(r+1,s*2+_,o*2+x)}};return i(0,0,0),t}function Vc(n,e){return Math.atan(Math.sinh(Math.PI*(1-2*n/2**e)))*180/Math.PI}function od(n,e){const t=n*Math.PI/180;return(1-Math.asinh(Math.tan(t))/Math.PI)/2*e}function Te(n){return`${n.z}/${n.x}/${n.y}`}function yr(n){const[e,t,i]=n.split("/").map(Number);return{z:e,x:t,y:i}}function kn(n){return{...n,x:gu(n.x,2**n.z)}}function gu(n,e){return(n%e+e)%e}function Ke(n,e){return n.id??e}function qe(n){return n.visible??!0}function ze(n){return n.opacity??1}function kt(n){return n.pickable??!!(n.onHover||n.onClick)}function xb(n,e,t,i,r="circle",s,o="nearest",a,c=1,l){let u=-1,h=1/0;for(let f=0;f<n.length;f+=2){const d=o==="topmost"?n.length-2-f:f;if(s&&!s(d/2))continue;const p=(typeof i=="number"?i:i[d/2]*c/2+Math.max(2,(l?.[d/2]??0)/2))*t.dpr,m=[n[d],n[d+1]],g=a?.[d/2];if((t.projectDepth?.(m,g)??0)>1)continue;const[y,v]=t.project(m,g),b=y-e[0],x=v-e[1],_=b*b+x*x,S=r==="square"?Math.max(Math.abs(b),Math.abs(x))<=p:r==="diamond"?Math.abs(b)+Math.abs(x)<=p:_<=p*p;if(S&&o==="topmost")return d/2;S&&_<h&&(u=d/2,h=_)}return u>=0?u:null}class Ze{constructor(){this.resources=[]}add(e){return this.resources.push(e),e}destroy(){for(let e=this.resources.length-1;e>=0;e--)this.resources[e].destroy();this.resources.length=0}}class Or{constructor(e,t,i,r){this.baseColors=i,this.opacity=r,this.states=new Map,this.highlights=new Map,this.offsets=new Uint32Array,this.colors=new Float32Array,this.ids=t===void 0?e.featureIds:jt(e,t)}idAt(e){return this.ids?.[e]??e}hasStableId(e){return this.ids?.includes(e)??!1}visibleAt(e){return this.states.get(this.idAt(e))?.visible!==!1}build(e,t){this.offsets=t,this.colors=new Float32Array(t[t.length-1]*4);for(let i=0;i<t.length-1;i++)this.paint(i);return this.buffer=e.createBuffer({data:this.colors,usage:W.VERTEX|W.COPY_DST}),this.buffer}detach(){this.buffer=void 0}set(e,t,i=!1){if(e.size===0)return;const r=i?this.highlights:this.states,s=this.baseColors.length/4;if(this.ids&&!this.rows){this.rows=new Map;for(let c=0;c<s;c++){const l=this.idAt(c),u=this.rows.get(l);u?u.push(c):this.rows.set(l,[c])}}let o=1/0,a=0;for(const[c,l]of e){let u=this.rows?.get(c);if(!this.rows&&typeof c=="number"&&Number.isInteger(c)&&c>=0&&c<s&&(u=[c]),!!u){if(l===null){if(!r.delete(c))continue}else{const h=l[t];r.set(c,{visible:l.visible,color:Array.isArray(h)?[...h]:h})}if(this.buffer)for(const h of u)this.paint(h),o=Math.min(o,this.offsets[h]),a=Math.max(a,this.offsets[h+1])}}o<a&&this.buffer?.write(this.colors.subarray(o*4,a*4),o*4*Float32Array.BYTES_PER_ELEMENT)}paint(e){const t=this.idAt(e),i=this.states.get(t),r=this.highlights.get(t)?.color??i?.color,[s,o,a,c]=r===void 0?this.baseColors.subarray(e*4,e*4+4):nt(r),l=i?.visible===!1?-1:r===void 0?c:c*this.opacity;for(let u=this.offsets[e]*4;u<this.offsets[e+1]*4;u+=4)this.colors[u]=s,this.colors[u+1]=o,this.colors[u+2]=a,this.colors[u+3]=l}}class Sb{constructor(e,t={}){this.pulseStart=0,this.radiusScale=1,this.resources=new Ze,this.model=null,this.id=Ke(t,"point-layer"),this.data=e,this.shape=t.shape??"circle",this.positions=Dn(e),this.elevations=w2(e);const i=We(e,t.radius??5);for(let s=0;s<i.length;s++)i[s]=i[s]*2;this.sizes=i;const r=ze(t);this.offsets=Uint32Array.from({length:e.length+1},(s,o)=>o),this.styles=new Or(e,t.featureId,un(e,t.fill??"#1890ff",r),r),this.glow=ob(e,t.glow),t.pulse&&t.pulse.duration>0&&(this.pulse=t.pulse),t.strokeWidth!==void 0&&(this.stroke={widths:We(e,t.strokeWidth),styles:new Or(e,t.featureId,un(e,t.stroke??"#000000",r),r)}),this.visible=qe(t),this.pickable=kt(t),this.onHover=t.onHover,this.onClick=t.onClick}build({device:e,invalidate:t}){if(this.positions.length===0)return;this.resources.destroy(),this.invalidate=t,this.pulseStart=performance.now();const{glow:i,stroke:r}=this;this.model=this.resources.add(new ke(e,{id:this.id,vs:cb,fs:lb,defines:{...this.elevations&&{POINT_ELEVATION:!0},...r&&{POINT_STROKE:!0},...i&&{POINT_GLOW:!0},...this.pulse&&{POINT_PULSE:!0},...this.shape==="square"&&{POINT_SQUARE:!0},...this.shape==="diamond"&&{POINT_DIAMOND:!0}},topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_size",stepMode:"vertex",format:"float32"},{name:"a_color",stepMode:"vertex",format:"float32x4"},...i?[{name:"a_glow_radius",format:"float32"}]:[],...this.elevations?[{name:"a_elevation",format:"float32"}]:[],...r?[{name:"a_stroke_width",format:"float32"},{name:"a_stroke_color",format:"float32x4"}]:[]],vertexCount:this.positions.length/2,attributes:{a_pos:this.resources.add(e.createBuffer({data:this.positions})),a_size:this.resources.add(e.createBuffer({data:this.sizes})),a_color:this.resources.add(this.styles.build(e,this.offsets)),...i&&{a_glow_radius:this.resources.add(e.createBuffer({data:i.radii}))},...this.elevations&&{a_elevation:this.resources.add(e.createBuffer({data:this.elevations}))},...r&&{a_stroke_width:this.resources.add(e.createBuffer({data:r.widths})),a_stroke_color:this.resources.add(r.styles.build(e,this.offsets))}},parameters:rt}))}draw(e,t){const i=this.model;if(!i)return;const r=_t(t);if(this.glow&&Object.assign(r,this.glow.uniforms),this.pulse){const{duration:s,radiusScale:o=2}=this.pulse,a=(performance.now()-this.pulseStart)%s/s;this.radiusScale=1+(o-1)*a,Object.assign(r,{u_pulse_scale:this.radiusScale,u_pulse_opacity:1-a}),this.invalidate?.()}i.props.uniforms=r,i.draw(e)}pick(e,t){return xb(this.positions,e,t,this.sizes,this.shape,i=>this.styles.visibleAt(i),"topmost",this.elevations,this.radiusScale,this.stroke?.widths)}getFeatureId(e){return this.styles.idAt(e)}hasStableFeatureId(e){return this.styles.hasStableId(e)}setFeatureStates(e){this.styles.set(e,"fill"),this.stroke?.styles.set(e,"stroke"),this.invalidate?.()}setFeatureHighlights(e){this.styles.set(e,"fill",!0),this.stroke?.styles.set(e,"stroke",!0),this.invalidate?.()}destroy(){this.resources.destroy(),this.styles.detach(),this.stroke?.styles.detach(),this.invalidate=void 0,this.model=null}}function ad(n,e,t){const i=t[0]-e[0],r=t[1]-e[1],s=n[0]-e[0],o=n[1]-e[1],a=i*i+r*r,c=a===0?0:Math.max(0,Math.min(1,(s*i+o*r)/a)),l=s-c*i,u=o-c*r;return l*l+u*u}const wb=`
bool crossesWrapCut(vec2 a, vec2 b) {
  if (u_projection != 0.0 || !u_wrap_longitude) return false;
  float center = (u_center_world_x / 512.0 - 0.5) * 360.0;
  return floor((a.x - center) / 360.0 + 0.5) != floor((b.x - center) / 360.0 + 0.5);
}
`;function Dr(n,e,t=1){return n.length===2?e.project(n):e.project([n[0],n[1]],n[2]*t)}function mo(n,e,t=1){return e.projectDepth?n.length===2?e.projectDepth(n):e.projectDepth([n[0],n[1]],n[2]*t):0}function Si(n,e,t){if(!(t instanceof mt)||!t.wrapLongitude)return!1;const i=(t.centerWorld[0]/512-.5)*360;return Math.round((n[0]-i)/360)!==Math.round((e[0]-i)/360)}const Mb=`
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
`;function Tb(n){const e=n[n.length-1];return n.length>2&&n[0][0]===e[0]&&n[0][1]===e[1]&&(n[0][2]??0)===(e[2]??0)}function KI(n,e){const t=new Float64Array(n.length),i=([s,o,a=0])=>{if(e.projection==="cartesian")return[s,o,a/(e.metersPerUnit??1)];const c=1+a/63710088e-1;return nn([s,o]).map(l=>l*c)};let r=i(n[0]);for(let s=1;s<n.length;s++){const o=i(n[s]);t[s]=t[s-1]+Math.hypot(o[0]-r[0],o[1]-r[1],o[2]-r[2]),r=o}return t}function Ab(n,e){return n!==void 0&&n.width===e.width&&n.height===e.height&&n.dpr===e.dpr&&n.projection===e.projection&&n.wrapLongitude===e.wrapLongitude&&n.centerWorld[0]===e.centerWorld[0]&&(!(n instanceof ht)||!(e instanceof ht)||n.mercatorWeight===e.mercatorWeight&&(!n.mercator||!e.mercator||Ab(n.mercator,e.mercator)))&&n.viewProjectionMatrix.every((t,i)=>t===e.viewProjectionMatrix[i])}function qI(n,e,t,i,r=1){let s=0;for(const[o,a]of n.entries()){const c=t[o];for(const l of a){if(l.length<2)continue;if(!c){s+=(l.length-1)*2;continue}const u=c[0]+c[1];let h=0,f=Dr(l[0],i,r);for(let d=1;d<l.length;d++){const p=Dr(l[d],i,r),m=Si(l[d-1],l[d],i)?0:Math.hypot(p[0]-f[0],p[1]-f[1])/i.dpr;e[s++]=h,e[s++]=m,h=(h+m)%u,f=p}}}}function cd(n,e,t,i){const r=Math.hypot(...n),s=Math.hypot(...e),o=Math.min(r,s),a=[t[1]*i,-t[0]*i];if(o<1e-6)return a;const c=n[0]/r,l=n[1]/r,u=e[0]/s,h=e[1]/s;if(c*u+l*h<-.999)return a;const f=Math.hypot(c+u,l+h),d=(l+h)/f,p=-(c+u)/f,m=i/Math.max(d*h-p*u,.25),g=.5*o/Math.max(Math.abs(d*u+p*h),1e-6);return[d*Math.min(m,g),p*Math.min(m,g)]}function Ia(n,e,t,i){const r=t[0]-e[0],s=t[1]-e[1],o=i[0]-e[0],a=i[1]-e[1],c=n[0]-e[0],l=n[1]-e[1],u=r*a-s*o;if(Math.abs(u)<1e-6)return;const h=(c*a-l*o)/u,f=(r*l-s*c)/u;if(h>=0&&f>=0&&h+f<=1)return f}function XI(n,e,t,i,r,s="butt",o="miter",a=1){const c=n.map(p=>Dr(p,i,a)),l=t*i.dpr*.5,u=4*Math.abs(l),h=r?r[0]+r[1]:1,f=Tb(n);let d=0;for(let p=0;p<c.length-1;p++){if(Si(n[p],n[p+1],i))continue;const m=c[p],g=c[p+1],y=g[0]-m[0],v=g[1]-m[1],b=Math.hypot(y,v),x=b/i.dpr,_=d;if(d=(d+x)%h,b<1e-6||e[0]<Math.min(m[0],g[0])-u||e[0]>Math.max(m[0],g[0])+u||e[1]<Math.min(m[1],g[1])-u||e[1]>Math.max(m[1],g[1])+u)continue;const S=[y/b,v/b],A=p>0?p-1:f?c.length-2:-1,M=p+2<c.length?p+2:f?1:-1,L=A>=0&&!Si(n[A],n[p],i)?c[A]:m,R=M>=0&&!Si(n[p+1],n[M],i)?c[M]:g,B=[y,v],N=[m[0]-L[0],m[1]-L[1]],D=[R[0]-g[0],R[1]-g[1]],O=cd(N,B,S,l),C=cd(B,D,S,l),I=N[0]*v-N[1]*y,P=y*D[1]-v*D[0],F=[S[1]*l,-S[0]*l],T=(j,K,G,re)=>{const ae=o!=="miter"&&G*re>0?F:K;return[j[0]+re*ae[0],j[1]+re*ae[1]]},E=T(m,O,I,-1),V=T(m,O,I,1),H=T(g,C,P,-1),fe=T(g,C,P,1),J=Ia(e,E,V,H),le=J===void 0?Ia(e,H,fe,V):void 0;let z=J??(le===void 0?void 0:1-le);if(z===void 0&&s!=="butt")for(const[j,K]of[[m,0],[g,1]]){if(K===0?A>=0:M>=0)continue;const G=e[0]-j[0],re=e[1]-j[1],ae=(G*S[0]+re*S[1])*(K===0?-1:1),pe=G*S[1]-re*S[0];ae>=0&&ae<=l&&Math.abs(pe)<=l&&(s==="square"||Math.hypot(G,re)<=l)&&(z=K)}if(z===void 0&&o!=="miter"&&I!==0){const j=Math.sign(I),K=Math.atan2(-N[0]*j,N[1]*j),G=Math.atan2(-y*j,v*j),re=Math.atan2(Math.sin(G-K),Math.cos(G-K)),ae=T(m,O,I,-j),pe=o==="round"?8:1;for(let xe=0;xe<pe;xe++){const Ae=Ie=>[m[0]+Math.cos(K+re*Ie)*l,m[1]+Math.sin(K+re*Ie)*l];Ia(e,ae,Ae(xe/pe),Ae((xe+1)/pe))!==void 0&&(z=0)}}if(z!==void 0&&(!r||(_+z*x)%h<r[0])){const j=mo(n[p],i,a),K=mo(n[p+1],i,a);if(j+(K-j)*z<=1)return!0}}return!1}function YI(n,e,t,i,r=1){if(n.length<2)return!1;let s=Dr(n[0],i,r),o=mo(n[0],i,r);for(let a=1;a<n.length;a++){const c=Dr(n[a],i,r),l=mo(n[a],i,r);if((o<=1||l<=1)&&(s[0]!==c[0]||s[1]!==c[1]||r!==0)&&!Si(n[a-1],n[a],i)){if(o>1||l>1){const u=(1-o)/(l-o),h=[s[0]+(c[0]-s[0])*u,s[1]+(c[1]-s[1])*u];if(ad(e,o>1?h:s,l>1?h:c)<=t)return!0}else if(ad(e,s,c)<=t)return!0}s=c,o=l}return!1}class Cb{constructor({elevationScale:e=1,transitions:t}){const i=t?.elevationScale;this.target=e,this.duration=i?.duration??0,this.from=i?.from??e,this.active=this.duration>0&&this.from!==this.target,this.value=this.active?this.from:this.target}inherit(e){if(e.target===this.target&&e.duration===this.duration){this.from=e.from,this.value=e.value,this.start=e.start,this.active=e.active;return}this.restart(e.value)}setTarget(e){e!==this.target&&(this.target=e,this.restart(this.value))}restart(e){this.from=e,this.start=void 0,this.active=this.duration>0&&this.from!==this.target,this.value=this.active?this.from:this.target}sample(e){if(!this.active)return this.value;const t=performance.now();this.start??=t;const i=Math.min(1,(t-this.start)/this.duration),r=i*i*(3-2*i);return this.active=i<1,this.value=this.active?this.from+(this.target-this.from)*r:this.target,this.active&&e?.(),this.value}}const Ea=new Float32Array([0,-1,1,-1,0,1,1,-1,1,1,0,1]),ZI=`#version 300 es
in vec2 a_start;
in vec2 a_end;
in vec4 a_neighbors;
#ifdef ELEVATED
in vec4 a_elevation;
uniform float u_elevation_scale;
#endif
in vec2 a_corner;
in vec4 a_color;
in float a_width;
out vec4 v_color;
#ifdef STROKE_GRADIENT
in vec4 a_end_color;
in vec2 a_gradient_progress;
#endif
#ifdef STROKE_GLOW
in float a_glow_radius;
out vec2 v_glow_coord;
flat out float v_core_radius;
#endif
#ifdef STROKE_ANIMATION
in vec2 a_path_progress;
out float v_path_progress;
#endif
#ifdef ROUND_CAP
out vec2 v_cap;
#endif
#ifdef DASHED
in vec2 a_dash_distance;
in vec2 a_dash_array;
out float v_distance;
flat out vec2 v_dash_array;
#endif
${vt}
${Mb}
${wb}
void main(void) {
  if (crossesWrapCut(a_start, a_end)) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    return;
  }
#ifdef ELEVATED
  vec4 elevation = a_elevation * u_elevation_scale;
#else
  vec4 elevation = vec4(0.0);
#endif
  vec3 start = projectToScreen(a_start, elevation.x);
  vec3 end = projectToScreen(a_end, elevation.y);
  vec2 s = start.xy;
  vec2 e = end.xy;
  vec2 dir = e - s;
  float segmentLength = length(dir);
  vec2 direction = dir / max(segmentLength, 1e-6);
  float radius = a_width * 0.5 * u_dpr;
#ifdef STROKE_GLOW
  float coreRadius = radius;
  if (radius > 0.0) radius += a_glow_radius * u_dpr;
  v_core_radius = radius > 0.0 ? coreRadius / radius : 1.0;
  v_glow_coord = vec2(0.0, a_corner.y);
#endif
  vec2 previous = crossesWrapCut(a_neighbors.xy, a_start) ? s : projectToScreen(a_neighbors.xy, elevation.z).xy;
  vec2 next = crossesWrapCut(a_end, a_neighbors.zw) ? e : projectToScreen(a_neighbors.zw, elevation.w).xy;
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
    bool endpoint = progress == 0.0 ? all(equal(a_neighbors.xy, a_start)) && elevation.z == elevation.x
      : all(equal(a_neighbors.zw, a_end)) && elevation.w == elevation.y;
    float extension = endpoint && segmentLength > 1e-6 ? a_corner.x : 0.0;
    pos = mix(s, e, progress) + a_corner.y * normal + (2.0 * progress - 1.0) * extension * direction * radius;
#ifdef STROKE_GLOW
    v_glow_coord.x = extension;
#endif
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
  float depth = mix(start.z, end.z, progress);
#ifdef ELEVATED
  // Keep high arcs within the globe's near plane while preserving horizon clipping.
  depth = max(depth, -1.0);
#endif
  gl_Position = screenToNdc(vec3(pos, depth));
  v_color = a_color;
#ifdef STROKE_GRADIENT
  v_color = mix(a_color, a_end_color, mix(a_gradient_progress.x, a_gradient_progress.y, progress));
#endif
#ifdef STROKE_ANIMATION
  v_path_progress = mix(a_path_progress.x, a_path_progress.y, progress);
#endif
#ifdef DASHED
  v_distance = a_dash_distance.x + progress * a_dash_distance.y;
  v_dash_array = a_dash_array;
#endif
}
`,JI=`#version 300 es
precision highp float;
in vec4 v_color;
#ifdef STROKE_GLOW
in vec2 v_glow_coord;
flat in float v_core_radius;
${ab}
#endif
#ifdef STROKE_ANIMATION
in float v_path_progress;
uniform float u_stroke_animation_progress;
#endif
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
#ifdef STROKE_ANIMATION
  if (u_stroke_animation_progress >= 0.0) {
    float age = fract(u_stroke_animation_progress - v_path_progress);
    fragColor.a *= mix(1.0, 0.28, smoothstep(0.0, 0.24, age));
  }
#endif
#ifdef STROKE_GLOW
#ifdef ROUND_CAP
  float distance = length(v_glow_coord);
#else
  float distance = max(abs(v_glow_coord.x), abs(v_glow_coord.y));
#endif
  if (v_core_radius < 1.0 && distance > v_core_radius) {
    fragColor = shadeGlow(fragColor, v_core_radius, distance);
  }
#endif
}
`;class Kn{constructor(e,t={},i){this.device=null,this.globe=!1,this.resources=new Ze,this.model=null,this.id=Ke(t,"line-layer"),this.elevationScale=new Cb(t),this.data=e,this.visible=qe(t),this.pickable=kt(t),this.onHover=t.onHover,this.onClick=t.onClick,this.strokeAnimationDuration=t.strokeAnimation?.duration??0,this.strokeAnimationDelay=t.strokeAnimation?.delay??0,this.cap=t.strokeLinecap??"butt",this.join=t.strokeLinejoin??"miter",this.greatCircle=t.curve==="great-circle",this.sourcePaths=i?[]:G0(e).map(s=>s.map(o=>o.filter(([a,c,l=0],u)=>u===0||a!==o[u-1][0]||c!==o[u-1][1]||l!==(o[u-1][2]??0)))),this.elevated=(i??this.sourcePaths).some(s=>s.some(o=>o.some(a=>!!a[2]))),this.paths=i??(this.greatCircle?this.sourcePaths.map(s=>s.map(o=>this.elevated?P2(o,0):j0(o.map(([a,c])=>[a,c])))):this.sourcePaths),this.widths=We(e,t.strokeWidth??1);const r=ze(t);this.styles=new Or(e,t.featureId,un(e,t.stroke??"#1890ff",r),r),t.strokeEnd!==void 0&&(this.endStyles=new Or(e,t.featureId,un(e,t.strokeEnd,r),r)),this.glow=ob(e,t.glow),t.strokeDasharray&&(this.dashArrays=jt(e,t.strokeDasharray).map(s=>{if(s==null)return null;const[o,a]=s;return U(o>0&&a>0&&Number.isFinite(o+a),"strokeDasharray requires two positive finite lengths",RangeError),[o,a]}))}build({device:e,viewport:t,invalidate:i}){this.invalidate=i,this.device=e,this.buildModel(e,t)}buildModel(e,t){const i=t.projection==="globe";this.resources.destroy(),this.styles.detach(),this.endStyles?.detach(),this.model=null,this.dashBuffer=void 0,this.dashViewport=void 0,this.globe=i,this.greatCircle||(this.paths=i?this.sourcePaths.map(v=>v.map(b=>{if(b.length<2)return b;const x=[];for(let _=1;_<b.length;_++){const[S,A,M=0]=b[_-1],[L,R,B=0]=b[_];W0([S,A],[L,R],(N,D)=>{x.push(this.elevated?[N[0],N[1],M+(B-M)*D]:N)})}return x.push(b[b.length-1]),x})):this.sourcePaths);let r=0;for(const v of this.paths)for(const b of v)r+=Math.max(b.length-1,0);if(r===0)return;const s=new Float32Array(r*2),o=new Float32Array(r*2),a=new Float32Array(r*4),c=this.elevated?new Float32Array(r*4):void 0,l=new Float32Array(r),u=this.glow&&new Float32Array(r),h=this.endStyles&&new Float32Array(r*2),f=new Uint32Array(this.paths.length+1),d=this.dashArrays&&new Float32Array(r*2),p=this.strokeAnimationDuration>0?new Float32Array(r*2):void 0;this.dashDistances=this.dashArrays&&new Float32Array(r*2);let m=0;for(let v=0;v<this.paths.length;v++){const b=this.widths[v],x=v*.61803398875%1;for(const _ of this.paths[v]){if(_.length<2)continue;const S=Tb(_),A=h&&KI(_,t),M=A?.[_.length-1]||1;for(let L=0;L<_.length-1;L++){const R=m*2;s[R]=_[L][0],s[R+1]=_[L][1],o[R]=_[L+1][0],o[R+1]=_[L+1][1];const B=m*4,N=_[L-1]??(S?_[_.length-2]:_[L]),D=_[L+2]??(S?_[1]:_[L+1]);a[B]=N[0],a[B+1]=N[1],a[B+2]=D[0],a[B+3]=D[1],c&&(c[B]=_[L][2]??0,c[B+1]=_[L+1][2]??0,c[B+2]=N[2]??0,c[B+3]=D[2]??0),l[m]=b,u&&(u[m]=this.glow.radii[v]);const O=this.dashArrays?.[v];O&&d.set(O,R),h&&A&&(h[R]=A[L]/M,h[R+1]=A[L+1]/M),p&&(p[R]=x+L/(_.length-1),p[R+1]=x+(L+1)/(_.length-1)),m++}}f[v+1]=m}this.dashBuffer=this.dashDistances&&this.resources.add(e.createBuffer({data:this.dashDistances,usage:W.VERTEX|W.COPY_DST}));const g=[...Ea];this.cap!=="butt"&&g.push(...Ea,...Ea);const y=g.length/2;if(this.join!=="miter"){const v=this.join==="round"?8:1;for(let b=0;b<v;b++)g.push(0,0,b/v,1,(b+1)/v,1)}this.model=this.resources.add(new ke(e,{id:this.id,vs:ZI,fs:JI,defines:{...c&&{ELEVATED:!0},...p&&{STROKE_ANIMATION:!0},...u&&{STROKE_GLOW:!0},...h&&{STROKE_GRADIENT:!0},...this.dashBuffer&&{DASHED:!0},...this.cap!=="butt"&&{CUSTOM_CAP:!0},...this.cap==="round"&&{ROUND_CAP:!0},...this.join!=="miter"&&{CUSTOM_JOIN:!0,JOIN_START:y}},topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_start",stepMode:"instance",format:"float32x2"},{name:"a_end",stepMode:"instance",format:"float32x2"},{name:"a_neighbors",stepMode:"instance",format:"float32x4"},...c?[{name:"a_elevation",stepMode:"instance",format:"float32x4"}]:[],{name:"a_corner",stepMode:"vertex",format:"float32x2"},{name:"a_color",stepMode:"instance",format:"float32x4"},{name:"a_width",stepMode:"instance",format:"float32"},...u?[{name:"a_glow_radius",stepMode:"instance",format:"float32"}]:[],...h?[{name:"a_end_color",stepMode:"instance",format:"float32x4"},{name:"a_gradient_progress",stepMode:"instance",format:"float32x2"}]:[],...p?[{name:"a_path_progress",stepMode:"instance",format:"float32x2"}]:[],...this.dashBuffer?[{name:"a_dash_distance",stepMode:"instance",format:"float32x2"},{name:"a_dash_array",stepMode:"instance",format:"float32x2"}]:[]],vertexCount:g.length/2,instanceCount:r,attributes:{a_start:this.resources.add(e.createBuffer({data:s})),a_end:this.resources.add(e.createBuffer({data:o})),a_neighbors:this.resources.add(e.createBuffer({data:a})),...c&&{a_elevation:this.resources.add(e.createBuffer({data:c}))},a_corner:this.resources.add(e.createBuffer({data:Float32Array.from(g)})),a_color:this.resources.add(this.styles.build(e,f)),a_width:this.resources.add(e.createBuffer({data:l})),...u&&{a_glow_radius:this.resources.add(e.createBuffer({data:u}))},...h&&this.endStyles&&{a_end_color:this.resources.add(this.endStyles.build(e,f)),a_gradient_progress:this.resources.add(e.createBuffer({data:h}))},...p&&{a_path_progress:this.resources.add(e.createBuffer({data:p}))},...this.dashBuffer&&{a_dash_distance:this.dashBuffer,a_dash_array:this.resources.add(e.createBuffer({data:d}))}},parameters:rt}))}draw(e,t){const i=t.projection==="globe";this.device&&!this.greatCircle&&i!==this.globe&&this.buildModel(this.device,t);const r=this.model;if(!r)return;const s=_t(t),o=this.elevated?this.elevationScale.sample(this.invalidate):1;if(this.elevated&&(s.u_elevation_scale=o),this.glow&&Object.assign(s,this.glow.uniforms),this.dashArrays&&this.dashDistances&&this.dashBuffer){const a=t;(this.dashElevationScale!==o||!Ab(this.dashViewport,a))&&(qI(this.paths,this.dashDistances,this.dashArrays,t,o),this.dashBuffer.write(this.dashDistances),this.dashViewport=a,this.dashElevationScale=o)}if(this.strokeAnimationDuration>0){const a=performance.now();this.startedAt??=a;const c=a-this.startedAt-this.strokeAnimationDelay;s.u_stroke_animation_progress=c<0?-1:c%this.strokeAnimationDuration/this.strokeAnimationDuration,this.invalidate?.()}r.props.uniforms=s,r.draw(e)}pick(e,t){const i=this.elevationScale.value;for(let r=this.paths.length-1;r>=0;r--){if(!this.styles.visibleAt(r)||this.widths[r]<=0)continue;const s=this.dashArrays?.[r]??void 0,o=this.cap!=="butt"||this.join!=="miter",a=((this.widths[r]/2+2)*t.dpr)**2;for(const c of this.paths[r])if(!o&&!s&&YI(c,e,a,t,i)||(o||s||c.length>2)&&XI(c,e,this.widths[r],t,s,this.cap,this.join,i))return r}return null}getFeatureId(e){return this.styles.idAt(e)}hasStableFeatureId(e){return this.styles.hasStableId(e)}setFeatureStates(e){this.styles.set(e,"stroke"),this.endStyles?.set(e,"stroke"),this.invalidate?.()}setFeatureHighlights(e){this.styles.set(e,"stroke",!0),this.endStyles?.set(e,"stroke",!0),this.invalidate?.()}destroy(){this.resources.destroy(),this.device=null,this.styles.detach(),this.endStyles?.detach(),this.model=null,this.invalidate=void 0,this.dashBuffer=void 0,this.dashViewport=void 0}}class QI extends Kn{constructor(e,t={}){const{arcHeight:i,...r}=t,s=i===void 0?void 0:We(e,i),o=G0(e).map((a,c)=>a.map(l=>{const u=l.filter(([f,d,p=0],m)=>m===0||f!==l[m-1][0]||d!==l[m-1][1]||p!==(l[m-1][2]??0)),h=Math.max(0,s?.[c]??0);return h>0||u.some(f=>f[2])?N2(u,h):j0(u.map(([f,d])=>[f,d]))}));super(e,{...r,id:t.id??"arc-layer",curve:"great-circle"},o)}}class bu{constructor(e){this.options=e,this.cache=new Map,this.inflight=new Map,this.visible=new Set}setVisible(e){if(this.visible=new Set(e),this.options.cancelInvisibleRequests)for(const[t,i]of this.inflight)this.visible.has(t)||(i.abort(),this.inflight.delete(t));this.evict()}has(e){return this.cache.has(e)}get(e){const t=this.cache.get(e);if(t!==void 0)return this.cache.delete(e),this.cache.set(e,t),t}ensure(e){if(this.cache.has(e)||this.inflight.has(e)||this.inflight.size>=(this.options.maxConcurrentRequests??1/0))return;const t=new AbortController;this.inflight.set(e,t),this.options.load(e,t.signal).then(i=>{t.signal.aborted||(this.cache.delete(e),this.cache.set(e,i),this.evict(),this.options.maxConcurrentRequests===void 0&&this.options.invalidate())}).catch(i=>{t.signal.aborted||i instanceof DOMException&&i.name==="AbortError"||this.options.onError?.(e,i)}).finally(()=>{this.inflight.get(e)===t&&(this.inflight.delete(e),this.options.maxConcurrentRequests!==void 0&&this.options.invalidate())})}clear(){for(const e of this.inflight.values())e.abort();this.inflight.clear(),this.cache.clear(),this.visible.clear()}evict(){for(;this.cache.size>this.options.maxCacheSize;){const e=[...this.cache.keys()].find(t=>!this.visible.has(t));if(!e)return;this.cache.delete(e)}}}const Ib=new ln(2,new Re("xy",new zr)),Eb=new Wt(new Re("coords",Ib)),Lb=new ln(3,new Re("xyz",new zr)),Rb=new Wt(new Re("coords",Lb)),eE=new Wt(new Re("paths",Rb)),Pb=new Wt(new Re("paths",Eb)),tE=new Wt(new Re("rings",Pb));function nE(n){switch(n){case"Point":return Ib;case"LineString":return Eb;case"MultiLineString":case"Polygon":return Pb;case"MultiPolygon":return tE;default:U(!1,`Unsupported GeoJSON geometry: ${n}`)}}function wi(n){U(n?.type==="FeatureCollection"&&Array.isArray(n.features),"Expected a GeoJSON FeatureCollection: { type: 'FeatureCollection', features }",TypeError);const e=n.features.flatMap((c,l)=>{const{geometry:u}=c;return U(u.coordinates!==null,`features[${l}].geometry.coordinates must not be null`,TypeError),u.type==="MultiPoint"?u.coordinates.map(h=>({...c,geometry:{type:"Point",coordinates:h}})):[c]});if(e.length===0)return{arrow:$f({}),length:0};let t=e[0].geometry.type;for(const c of e){const l=c.geometry.type;l===t||`Multi${l}`===t||(U(l===`Multi${t}`,`Cannot mix ${t} and ${l} geometries in one FeatureCollection`),t=l)}const i=e.map(({geometry:c})=>c.type===t?c.coordinates:[c.coordinates]);let r=nE(t);if(t==="Point"&&i.some(c=>c.length===3)){r=Lb;for(const[c,[l,u,h=0]]of i.entries())i[c]=[l,u,h]}else if(t==="LineString"||t==="MultiLineString"){const c=t==="LineString"?i.map(l=>[l]):i;if(c.some(l=>l.some(u=>u.some(h=>h.length===3)))){r=t==="LineString"?Rb:eE;for(const[l,u]of c.entries()){const h=u.map(f=>f.map(([d,p,m=0])=>[d,p,m]));i[l]=t==="LineString"?h[0]:h}}}const s=P0(i,r),o=$f({geometry:s,properties:e.map(c=>c.properties??{})}),a=e.some(({id:c})=>c!==void 0)?e.map(({id:c})=>c):void 0;return{arrow:o,geometryColumn:"geometry",length:o.numRows,...a&&{featureIds:a}}}const iE=async n=>{let e;if(typeof n=="string"){const t=await fetch(n);U(t.ok,`GeoJSON request failed: ${t.status}`),e=await t.text()}else e=new TextDecoder().decode(n);return wi(JSON.parse(e))};function rE(n){return typeof n=="object"&&n!==null&&"arrow"in n&&"length"in n}async function St(n){return rE(n)?n:typeof n=="string"||n instanceof Uint8Array?iE(n):wi(n)}const sE=`#version 300 es
in vec4 a_pos;
in vec4 a_color;
in float a_shade;
out vec4 v_color;
${vt}
void main(void) {
  gl_Position = projectPosition(a_pos.xy, a_pos.z, a_pos.w);
  v_color = vec4(a_color.rgb * a_shade, a_color.a);
}
`,oE=`#version 300 es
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
`;class Nb{constructor(e,t={}){this.resources=new Ze,this.device=null,this.model=null,this.id=Ke(t,"polygon-layer"),this.data=e,this.visible=qe(t),this.pickable=kt(t),this.onHover=t.onHover,this.onClick=t.onClick,this.polygons=z0(e),this.extruded=t.extruded??t.elevation!==void 0;const i=ze(t);if(this.patternUrl=this.extruded?void 0:t.fillPatternUrl,this.patternSize=t.fillPatternSize,this.styles=new Or(e,t.featureId,un(e,t.fill??(this.patternUrl?"#ffffff":"#1890ff"),i),i),this.elevations=We(e,t.elevation??0),!this.extruded&&t.strokeWidth!==void 0){const r=We(e,t.strokeWidth),s=jt(e,t.stroke??"#000000"),o=wi({type:"FeatureCollection",features:this.polygons.map((a,c)=>({id:this.styles.idAt(c),geometry:{type:"MultiLineString",coordinates:a.flat()}}))});this.outline=new Kn(o,{id:this.id+"-outline",opacity:i,strokeWidth:(a,c)=>r[c],stroke:(a,c)=>s[c]})}}build(e,t){const{device:i,viewport:r,invalidate:s}=e;if(this.device=i,this.invalidate=s,this.patternUrl&&this.data.length>0)return Jn(this.patternUrl,t).then(o=>{t?.throwIfAborted(),this.pattern?.destroy(),this.pattern=i.createTexture({id:this.id+"-pattern",data:o,width:o.width,height:o.height,sampler:{addressModeU:"repeat",addressModeV:"repeat",magFilter:"linear",minFilter:"linear"}}),this.patternSize??=[o.width,o.height],this.buildModel(i,r.projection),this.outline?.build(e)});this.buildModel(i,r.projection),this.outline?.build(e)}buildModel(e,t){this.resources.destroy(),this.styles.detach(),this.model=null,this.projection=t;const i=rb(this.polygons,this.elevations,this.extruded,t);if(this.mesh=this.extruded?{positions:i.positions,featureIndexes:i.featureIndexes}:void 0,this.projectedMesh=void 0,i.positions.length===0)return;const r=new Uint32Array(this.data.length+1);for(const s of i.featureIndexes)r[s+1]++;for(let s=1;s<r.length;s++)r[s]+=r[s-1];this.model=this.resources.add(new ke(e,{id:this.id,vs:sE,fs:oE,defines:this.pattern?{PATTERN:!0}:{},...this.pattern&&{bindings:{u_pattern:this.pattern}},topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x4"},{name:"a_color",stepMode:"vertex",format:"float32x4"},{name:"a_shade",stepMode:"vertex",format:"float32"}],vertexCount:i.featureIndexes.length,attributes:{a_pos:this.resources.add(e.createBuffer({data:i.positions})),a_color:this.resources.add(this.styles.build(e,r)),a_shade:this.resources.add(e.createBuffer({data:i.shades}))},parameters:{...rt,depthWriteEnabled:this.extruded,depthCompare:"less-equal"}}))}draw(e,t){this.device&&t.projection!==this.projection&&this.buildModel(this.device,t.projection);const i=this.model;i&&(i.props.uniforms={..._t(t),...this.pattern&&{u_pattern_size:this.patternSize,u_pattern_viewport:[t.height,t.dpr]}},i.draw(e),this.outline?.draw(e,t))}pick(e,t){const i=this.pickDepth(e,t);if(i!==void 0)return i?.featureIndex??null;const r=this.outline?.pick(e,t);if(r!=null)return r;for(let s=this.polygons.length-1;s>=0;s--){if(!this.styles.visibleAt(s))continue;let o=!1;for(const a of this.polygons[s])du(a,e,t)&&(o=!o);if(o)return s}return null}pickDepth(e,t){if(!this.mesh||!("viewProjectionMatrix"in t))return;const{positions:i,featureIndexes:r}=this.mesh;if(this.projectedMesh?.viewport!==t){const l=new Float64Array(r.length*4);for(let u=0;u<r.length;u++){const h=u*4;l.set(Br(t,[i[h],i[h+1]],i[h+2],0,0,i[h+3]),h)}this.projectedMesh={viewport:t,vertices:l}}const{vertices:s}=this.projectedMesh,o=fu(e,t);let a=null,c=1/0;for(let l=r.length-3;l>=0;l-=3){const u=r[l];if(!this.styles.visibleAt(u))continue;const h=Q0(s,l*4,o);h<c&&(c=h,a=u)}return a===null?null:{featureIndex:a,depth:c}}getFeatureId(e){return this.styles.idAt(e)}hasStableFeatureId(e){return this.styles.hasStableId(e)}setFeatureStates(e){this.styles.set(e,"fill"),this.outline?.setFeatureStates(e),this.invalidate?.()}setFeatureHighlights(e){this.styles.set(e,"fill",!0),this.outline?.setFeatureHighlights(e),this.invalidate?.()}destroy(){this.outline?.destroy(),this.resources.destroy(),this.pattern?.destroy(),this.pattern=void 0,this.styles.detach(),this.device=null,this.invalidate=void 0,this.model=null,this.mesh=void 0,this.projectedMesh=void 0}}const aE=["#0000ff00","#0000ff","#00ffff","#00ff00","#ffff00","#ff0000"];function cE(n){U(Array.isArray(n)&&n.length>=2,"heatmap.colorRamp must be an array of at least two colors");const e=n.map(r=>nt(r)),t=e.map((r,s)=>`const vec4 RAMP_${s} = vec4(${r.map(o=>o.toFixed(4)).join(", ")});`).join(`
`),i=e.slice(1).map((r,s)=>`c = mix(c, RAMP_${s+1}, clamp(s - ${s}.0, 0.0, 1.0));`).join(`
  `);return`#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_density;
uniform float u_opacity;
uniform float u_globe_radius;
uniform vec2 u_globe_center;
out vec4 fragColor;
${t}
void main(void) {
  if (u_globe_radius > 0.0 && distance(gl_FragCoord.xy, u_globe_center) > u_globe_radius) discard;
  float density = texture(u_density, v_uv).r;
  if (density <= 0.0) discard;
  float s = clamp(density, 0.0, 1.0) * ${e.length-1}.0;
  vec4 c = RAMP_0;
  ${i}
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`}const lE=`#version 300 es
in vec2 a_pos;
in float a_weight;
uniform float u_radius;
out float v_weight;
${vt}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  gl_PointSize = u_radius * u_dpr * 2.0;
  v_weight = a_weight;
}
`,uE=`#version 300 es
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
`,hE=`#version 300 es
out vec2 v_uv;
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  v_uv = (pos + 1.0) * 0.5;
  gl_Position = vec4(pos, 0.0, 1.0);
}
`;class fE{constructor(e,t={}){this.pickable=!1,this.splatResources=new Ze,this.targetResources=new Ze,this.device=null,this.fbo=null,this.splatModel=null,this.colorizeModel=null,this.id=Ke(t,"heatmap-layer"),this.data=e,this.positions=Dn(e),this.weights=We(e,t.weight??1),this.radius=t.radius??30,this.intensity=t.intensity??.05,this.opacity=ze(t),this.visible=qe(t),this.colorizeFragment=cE(t.colorRamp??aE)}build({device:e}){this.splatResources.destroy(),this.targetResources.destroy(),this.fbo=null,this.colorizeModel=null,this.device=e,this.positions.length!==0&&(this.splatModel=this.splatResources.add(new ke(e,{id:`${this.id}-splat`,vs:lE,fs:uE,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_weight",stepMode:"vertex",format:"float32"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.splatResources.add(e.createBuffer({data:this.positions})),a_weight:this.splatResources.add(e.createBuffer({data:this.weights}))},parameters:{blend:!0,blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one"}})))}draw(e,t){const i=this.device,r=this.splatModel;if(!i||!r)return;const s=t;(!this.fbo||this.fbo.width!==s.width||this.fbo.height!==s.height)&&this.rebuildTargets(i,s.width,s.height);const o=i.beginRenderPass({framebuffer:this.fbo,clearColor:[0,0,0,0]});r.props.uniforms={..._t(s),u_radius:this.radius,u_intensity:this.intensity},r.draw(o),o.end();const a=this.colorizeModel,c=s instanceof ht?s:void 0,[l,u]=c?.centerPixel??[0,0];a.props.uniforms={u_opacity:this.opacity,u_globe_radius:c?.radius??0,u_globe_center:[l,s.height-u]},a.draw(e)}pick(){return null}rebuildTargets(e,t,i){this.targetResources.destroy(),this.fbo=this.targetResources.add(e.createFramebuffer({width:t,height:i,colorAttachments:["rgba8unorm"]})),this.colorizeModel=this.targetResources.add(new ke(e,{id:`${this.id}-colorize`,vs:hE,fs:this.colorizeFragment,topology:"triangle-list",vertexCount:3,bindings:{u_density:this.fbo.colorAttachments[0]},parameters:rt}))}destroy(){this.targetResources.destroy(),this.colorizeModel=null,this.splatResources.destroy(),this.splatModel=null,this.fbo=null,this.device=null}}function dE(n,e,t){const i=[...new Set(Array.from({length:e.length},(u,h)=>n[h*2]))].sort((u,h)=>u-h),r=[...new Set(Array.from({length:t.length},(u,h)=>n[h*2+1]))].sort((u,h)=>u-h),s=new Map(i.map((u,h)=>[u,h])),o=new Map(r.map((u,h)=>[u,h])),a=new Float32Array(i.length*r.length).fill(Number.NaN),c=new Float32Array(a.length).fill(Number.NaN);for(let u=0;u<e.length;u++){const h=s.get(n[u*2]),f=o.get(n[u*2+1]);a[f*i.length+h]=e[u],c[f*i.length+h]=t[u]}let l=!1;for(let u=0;u<r.length-1&&!l;u++)for(let h=0;h<i.length-1;h++)if([u*i.length+h,u*i.length+h+1,(u+1)*i.length+h,(u+1)*i.length+h+1].every(d=>Number.isFinite(a[d])&&Number.isFinite(c[d]))){l=!0;break}return U(l,"Wind layer requires at least one complete 2x2 grid cell"),{units:"m/s",west:i[0],south:r[0],east:i[i.length-1],north:r[r.length-1],columns:i.length,rows:r.length,longitudes:i,latitudes:r,u:a,v:c}}function go(n,e,t){if(e<n.west||e>n.east||t<n.south||t>n.north)return null;const i=ld(n.longitudes,e),r=ld(n.latitudes,t);if(!i||!r)return null;const[s,o]=i,[a,c]=r,l=[a*n.columns+s,a*n.columns+s+1,(a+1)*n.columns+s,(a+1)*n.columns+s+1];if(l.some(h=>!Number.isFinite(n.u[h])||!Number.isFinite(n.v[h])))return null;const u=h=>{const f=h[l[0]]*(1-o)+h[l[1]]*o,d=h[l[2]]*(1-o)+h[l[3]]*o;return f*(1-c)+d*c};return[u(n.u),u(n.v)]}function kc(n,e,t,i){const r=Tv([n,e],[t,i]);return[r[0],r[1]]}function pE(n,e,t,i,r){const s=go(n,e,t);if(!s)return null;const o=kc(e,t,s[0]*i*r*.5,s[1]*i*r*.5),a=go(n,o[0],o[1]);return a?kc(e,t,a[0]*i*r,a[1]*i*r):null}function ld(n,e){if(n.length<2||e<n[0]||e>n[n.length-1])return null;let t=0,i=n.length-1;for(;t+1<i;){const s=t+i>>1;n[s]<=e?t=s:i=s}const r=n[t+1]-n[t];return[t,r===0?0:(e-n[t])/r]}function La(n,e){const t=Math.sin((n+1)*(12.9898+e*17.23))*43758.5453;return t-Math.floor(t)}const mE=`#version 300 es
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
${vt}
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
`,gE=`#version 300 es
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
`;class bE{constructor(e,t={}){this.pickable=!1,this.seedIndex=0,this.lastFrame=0,this.resources=new Ze,this.positionBuffer=null,this.velocityBuffer=null,this.opacityBuffer=null,this.model=null,this.invalidate=()=>{},this.id=Ke(t,"wind-layer"),this.data=e,this.visible=qe(t);const i=Dn(e),r=We(e,t.u??{field:"u",fallback:0}),s=We(e,t.v??{field:"v",fallback:0}),o=We(e,t.strokeWidth??2),a=un(e,t.stroke??"#1890ff",ze(t));this.field=e.length===0?null:dE(i,r,s);const c=this.field?t.particleCount??1200:0;if(this.positions=new Float32Array(c*2),this.velocities=new Float32Array(c*2),this.sizes=new Float32Array(c),this.colors=new Float32Array(c*4),this.opacities=new Float32Array(c),this.ages=new Float32Array(c),this.maxAges=new Float32Array(c),this.speedFactor=t.speedFactor??1e4,this.trailLength=t.trailLengthPixels??12,!!this.field)for(let l=0;l<c;l++){const u=l%e.length;this.sizes[l]=o[u],this.colors.set(a.subarray(u*4,u*4+4),l*4),this.maxAges[l]=4+La(l,3)*8,this.seedParticle(l,this.field)}}build({device:e,invalidate:t}){this.field&&(this.invalidate=t,this.resources.destroy(),this.positionBuffer=this.resources.add(e.createBuffer({data:this.positions,usage:W.VERTEX|W.COPY_DST})),this.velocityBuffer=this.resources.add(e.createBuffer({data:this.velocities,usage:W.VERTEX|W.COPY_DST})),this.opacityBuffer=this.resources.add(e.createBuffer({data:this.opacities,usage:W.VERTEX|W.COPY_DST})),this.model=this.resources.add(new ke(e,{id:this.id,vs:mE,fs:gE,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_velocity",stepMode:"vertex",format:"float32x2"},{name:"a_size",stepMode:"vertex",format:"float32"},{name:"a_color",stepMode:"vertex",format:"float32x4"},{name:"a_opacity",stepMode:"vertex",format:"float32"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.positionBuffer,a_velocity:this.velocityBuffer,a_size:this.resources.add(e.createBuffer({data:this.sizes})),a_color:this.resources.add(e.createBuffer({data:this.colors})),a_opacity:this.opacityBuffer},parameters:rt})))}draw(e,t){const i=this.model;!i||!this.field||(this.advance(performance.now(),this.field),i.props.uniforms={..._t(t),u_trail_length:this.trailLength},i.draw(e),this.invalidate())}pick(){return null}destroy(){this.resources.destroy(),this.model=null,this.positionBuffer=null,this.velocityBuffer=null,this.opacityBuffer=null,this.invalidate=()=>{}}advance(e,t){if(this.lastFrame===0){this.lastFrame=e;return}const i=Math.min((e-this.lastFrame)/1e3,.05);this.lastFrame=e;for(let r=0;r<this.positions.length/2;r++){if(this.ages[r]<0){this.ages[r]-=i,this.opacities[r]=Math.max(0,1+this.ages[r]/.8),this.ages[r]<=-.8&&this.seedParticle(r,t);continue}const s=r*2,o=go(t,this.positions[s],this.positions[s+1]);if(!o||Math.hypot(o[0],o[1])<.01){this.startFadeOut(r);continue}const a=pE(t,this.positions[s],this.positions[s+1],i,this.speedFactor);if(!a){this.startFadeOut(r);continue}this.velocities[s]=a[0]-this.positions[s],this.velocities[s+1]=a[1]-this.positions[s+1],this.positions[s]=a[0],this.positions[s+1]=a[1],this.ages[r]+=i,this.opacities[r]=Math.max(0,Math.min(this.ages[r]/.3,(this.maxAges[r]-this.ages[r])/.8)),this.ages[r]>=this.maxAges[r]&&this.seedParticle(r,t)}this.positionBuffer?.write(this.positions),this.velocityBuffer?.write(this.velocities),this.opacityBuffer?.write(this.opacities)}seedParticle(e,t){const i=e*2,r=this.seedIndex++;this.positions[i]=t.west+(t.east-t.west)*La(r,1),this.positions[i+1]=t.south+(t.north-t.south)*La(r,2);const s=go(t,this.positions[i],this.positions[i+1]),o=s?kc(this.positions[i],this.positions[i+1],s[0],s[1]):null;this.velocities[i]=o?o[0]-this.positions[i]:0,this.velocities[i+1]=o?o[1]-this.positions[i+1]:0,this.ages[e]=0,this.opacities[e]=0}startFadeOut(e){this.ages[e]=Math.min(-1e-6,(this.opacities[e]-1)*.8)}}const yE=`#version 300 es
in vec3 a_pos;
in vec4 a_color;
out vec4 v_color;
${vt}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos.xy, 0.0, a_pos.z));
  v_color = a_color;
}
`,vE=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`;class Bb{constructor(e,t,i,r){this.device=null,this.globe=!1,this.resources=new Ze,this.model=null,this.id=Ke(t,i),this.data=e,this.visible=qe(t),this.pickable=kt(t),this.onHover=t.onHover,this.onClick=t.onClick,this.cells=sI(Dn(e),We(e,t.weight??1),r.key,r.ring),this.colors=lu(s=>this.cells[s].stats,this.cells.length,t.fill??"#1890ff",ze(t))}build({device:e,viewport:t}){this.device=e,this.buildModel(e,t.projection==="globe")}buildModel(e,t){this.resources.destroy(),this.model=null,this.globe=t;const{positions:i,vertColors:r}=oI(this.cells,this.colors,t);i.length!==0&&(this.model=this.resources.add(new ke(e,{id:this.id,vs:yE,fs:vE,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x3"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:i.length/3,attributes:{a_pos:this.resources.add(e.createBuffer({data:i})),a_color:this.resources.add(e.createBuffer({data:r}))},parameters:rt})))}draw(e,t){const i=t.projection==="globe";this.device&&i!==this.globe&&this.buildModel(this.device,i);const r=this.model;r&&(r.props.uniforms=_t(t),r.draw(e))}pick(e,t){return aI(this.cells,e,t)}getFeatureProperties(e){return this.cells[e].stats}destroy(){this.resources.destroy(),this.device=null,this.model=null}}class _E extends Bb{constructor(e,t={}){const i=t.cellSizeMeters??5e4;super(e,t,"grid-layer",{key:(r,s)=>`${Math.floor(r/i)}:${Math.floor(s/i)}`,ring:r=>{const[s,o]=r.split(":").map(Number),a=s*i,c=o*i,l=(s+1)*i,u=(o+1)*i;return[[a,c],[l,c],[l,u],[a,u]]}})}}function xE(n,e,t){const i=(Math.sqrt(3)/3*n-e/3)/t,r=2/3*e/t,s=i,o=r,a=-s-o;let c=Math.round(s);const l=Math.round(a);let u=Math.round(o);const h=Math.abs(c-s),f=Math.abs(l-a),d=Math.abs(u-o);return h>f&&h>d?c=-l-u:d>=f&&(u=-c-l),`${c}:${u}`}function SE(n,e){const[t,i]=n.split(":").map(Number);return[e*Math.sqrt(3)*(t+i/2),e*1.5*i]}function wE(n,e,t){const i=[];for(let r=0;r<6;r++){const s=Math.PI/6+Math.PI/3*r;i.push([n+t*Math.cos(s),e+t*Math.sin(s)])}return i}class ME extends Bb{constructor(e,t={}){const i=t.radius??5e4;super(e,t,"hexagon-layer",{key:(r,s)=>xE(r,s,i),ring:r=>{const[s,o]=SE(r,i);return wE(s,o,i)}})}}const ud=[Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array],Ra=1,sr=8,Be=new Uint32Array(96);class yu{static from(e){if(!e||e.byteLength===void 0||e.buffer)throw new Error("Data must be an instance of ArrayBuffer or SharedArrayBuffer.");const[t,i]=new Uint8Array(e,0,2);if(t!==219)throw new Error("Data does not appear to be in a KDBush format.");const r=i>>4;if(r!==Ra)throw new Error(`Got v${r} data when expected v${Ra}.`);const s=ud[i&15];if(!s)throw new Error("Unrecognized array type.");const[o]=new Uint16Array(e,2,1),[a]=new Uint32Array(e,4,1);return new yu(a,o,s,void 0,e)}constructor(e,t=64,i=Float64Array,r=ArrayBuffer,s){if(isNaN(e)||e<0)throw new Error(`Unexpected numItems value: ${e}.`);this.numItems=+e,this.nodeSize=Math.min(Math.max(+t,2),65535),this.ArrayType=i,this.IndexArrayType=e<65536?Uint16Array:Uint32Array;const o=ud.indexOf(this.ArrayType),a=e*2*this.ArrayType.BYTES_PER_ELEMENT,c=e*this.IndexArrayType.BYTES_PER_ELEMENT,l=(8-c%8)%8;if(o<0)throw new Error(`Unexpected typed array class: ${i}.`);if(s)this.data=s,this.ids=new this.IndexArrayType(s,sr,e),this.coords=new i(s,sr+c+l,e*2),this._pos=e*2,this._finished=!0;else{const u=this.data=new r(sr+a+c+l);this.ids=new this.IndexArrayType(u,sr,e),this.coords=new i(u,sr+c+l,e*2),this._pos=0,this._finished=!1,new Uint8Array(u,0,2).set([219,(Ra<<4)+o]),new Uint16Array(u,2,1)[0]=t,new Uint32Array(u,4,1)[0]=e}}add(e,t){const i=this._pos>>1;return this.ids[i]=i,this.coords[this._pos++]=e,this.coords[this._pos++]=t,i}finish(){const e=this._pos>>1;if(e!==this.numItems)throw new Error(`Added ${e} items when expected ${this.numItems}.`);return Gc(this.ids,this.coords,this.nodeSize,0,this.numItems-1,0),this._finished=!0,this}range(e,t,i,r){if(!this._finished)throw new Error("Data not yet indexed - call index.finish().");const{ids:s,coords:o,nodeSize:a}=this;Be[0]=0,Be[1]=s.length-1,Be[2]=0;let c=3;const l=[];for(;c>0;){const u=Be[--c],h=Be[--c],f=Be[--c];if(h-f<=a){for(let g=f;g<=h;g++){const y=o[2*g],v=o[2*g+1];y>=e&&y<=i&&v>=t&&v<=r&&l.push(s[g])}continue}const d=f+h>>1,p=o[2*d],m=o[2*d+1];p>=e&&p<=i&&m>=t&&m<=r&&l.push(s[d]),(u===0?e<=p:t<=m)&&(Be[c++]=f,Be[c++]=d-1,Be[c++]=1-u),(u===0?i>=p:r>=m)&&(Be[c++]=d+1,Be[c++]=h,Be[c++]=1-u)}return l}within(e,t,i){const r=[];return this.withinInto(e,t,i,r),r}withinInto(e,t,i,r){if(!this._finished)throw new Error("Data not yet indexed - call index.finish().");const{ids:s,coords:o,nodeSize:a}=this;Be[0]=0,Be[1]=s.length-1,Be[2]=0;let c=3,l=0;const u=i*i;for(;c>0;){const h=Be[--c],f=Be[--c],d=Be[--c];if(f-d<=a){for(let y=d;y<=f;y++)hd(o[2*y],o[2*y+1],e,t)<=u&&(r[l++]=s[y]);continue}const p=d+f>>1,m=o[2*p],g=o[2*p+1];hd(m,g,e,t)<=u&&(r[l++]=s[p]),(h===0?e-i<=m:t-i<=g)&&(Be[c++]=d,Be[c++]=p-1,Be[c++]=1-h),(h===0?e+i>=m:t+i>=g)&&(Be[c++]=p+1,Be[c++]=f,Be[c++]=1-h)}return l}}function Gc(n,e,t,i,r,s){if(r-i<=t)return;const o=i+r>>1;Ob(n,e,o,i,r,s),Gc(n,e,t,i,o-1,1-s),Gc(n,e,t,o+1,r,1-s)}function Ob(n,e,t,i,r,s){for(;r>i;){if(r-i>600){const l=r-i+1,u=t-i+1,h=Math.log(l),f=.5*Math.exp(2*h/3),d=.5*Math.sqrt(h*f*(l-f)/l)*(u-l/2<0?-1:1),p=Math.max(i,Math.floor(t-u*f/l+d)),m=Math.min(r,Math.floor(t+(l-u)*f/l+d));Ob(n,e,t,p,m,s)}const o=e[2*t+s];let a=i,c=r;for(or(n,e,i,t),e[2*r+s]>o&&or(n,e,i,r);a<c;){for(or(n,e,a,c),a++,c--;e[2*a+s]<o;)a++;for(;e[2*c+s]>o;)c--}e[2*i+s]===o?or(n,e,i,c):(c++,or(n,e,c,r)),c<=t&&(i=c+1),t<=c&&(r=c-1)}}function or(n,e,t,i){Pa(n,t,i),Pa(e,2*t,2*i),Pa(e,2*t+1,2*i+1)}function Pa(n,e,t){const i=n[e];n[e]=n[t],n[t]=i}function hd(n,e,t,i){const r=n-t,s=e-i;return r*r+s*s}const TE={minZoom:0,maxZoom:16,minPoints:2,radius:40,extent:512,nodeSize:64,log:!1,generateId:!1,reduce:null,map:n=>n},bo=1073741824,AE=1/bo,wt=n=>(n-.5)*bo,Cs=n=>n*AE+.5,hn=2,Gn=3,ar=4,fn=5,$c=6;class CE{constructor(e){const t=this.options=Object.assign(Object.create(TE),e);t.maxZoom=Math.min(t.maxZoom,30),t.minZoom=Math.min(t.minZoom,t.maxZoom),this.trees=new Array(t.maxZoom+1),this.stride=t.reduce?7:6,this.clusterProps=[]}load(e){const{log:t,minZoom:i,maxZoom:r}=this.options;t&&console.time("total time");const s=r+1,o=`z${s}: ${e.length} points`;t&&console.time(o);const a=this.stride;let c=e.length;for(const v of e){const b=v.geometry;b&&b.type==="MultiPoint"&&(c+=b.coordinates.length-1)}this.numPoints=c;const l=this.props=new Array(c),u=this.coords=new Float64Array(c*2);let h=null;const f=new Int32Array(c*a);let d=0,p=0;for(const v of e){const b=v.geometry;if(!b){p++;continue}const x=b.coordinates,_=b.type==="MultiPoint";for(let S=0,A=_?x.length:1;S<A;S++,p++){const[M,L]=_?x[S]:x,R=Na(M),B=Ba(L);u[2*p]=R,u[2*p+1]=B,f[d]=wt(R),f[d+1]=wt(B),f[d+hn]=s,f[d+Gn]=p,f[d+ar]=-1,f[d+fn]=1,l[p]=v.properties,v.id!==void 0&&(h||(h=new Array(c)),h[p]=v.id),d+=a}}this.ids=h;let m=d===f.length?f:f.subarray(0,d),g=d/a;this.trees[r+1]=this._createTree(m,g),t&&console.timeEnd(o);let y=null;for(let v=r;v>=i;v--){const b=performance.now(),x=y||new Int32Array(g*a);y=null;const _=this._cluster(m,g,v,x);_===g?(this.trees[v]=this.trees[v+1],y=x):(this.trees[v]=this._createTree(x,_),m=x,g=_),t&&console.log(`z${v}: ${this.trees[v].numItems} clusters in ${(performance.now()-b).toFixed(2)}ms`)}return t&&console.timeEnd("total time"),this}getClusters(e,t){let i=((e[0]+180)%360+360)%360-180;const r=Math.max(-90,Math.min(90,e[1]));let s=e[2]===180?180:((e[2]+180)%360+360)%360-180;const o=Math.max(-90,Math.min(90,e[3]));if(e[2]-e[0]>=360)i=-180,s=180;else if(i>s){const h=this.getClusters([i,r,180,o],t),f=this.getClusters([-180,r,s,o],t);return h.concat(f)}const a=this.trees[this._limitZoom(t)],c=a.range(wt(Na(i)),wt(Ba(o)),wt(Na(s)),wt(Ba(r))),l=a.data,u=[];for(const h of c)u.push(this._featureJSON(l,this.stride*h));return u}getChildren(e){const t=this._getOriginId(e),i=this._getOriginZoom(e),r="No cluster with the specified id.",s=this.trees[i];if(!s)throw new Error(r);const o=s.data;if(t>=s.numItems)throw new Error(r);const a=this.options.radius/(this.options.extent*Math.pow(2,i-1)),c=o[t*this.stride],l=o[t*this.stride+1],u=s.within(c,l,a*bo),h=[];for(const f of u){const d=f*this.stride;o[d+ar]===e&&h.push(this._featureJSON(o,d))}if(h.length===0)throw new Error(r);return h}getLeaves(e,t,i){t=t||10,i=i||0;const r=[];return this._appendLeaves(r,e,t,i,0),r}getTile(e,t,i){return this._getTile(e,t,i,!1)}getTileRaw(e,t,i){return this._getTile(e,t,i,!0)}_getTile(e,t,i,r){const s=this.trees[this._limitZoom(e)],o=Math.pow(2,e),{extent:a,radius:c}=this.options,l=c/a,u=wt((i-l)/o),h=wt((i+1+l)/o),f={features:[]};return this._addTileFeatures(s.range(wt((t-l)/o),u,wt((t+1+l)/o),h),s.data,t,i,o,f,r),t===0&&this._addTileFeatures(s.range(wt(1-l/o),u,wt(1),h),s.data,o,i,o,f,r),t===o-1&&this._addTileFeatures(s.range(wt(0),u,wt(l/o),h),s.data,-1,i,o,f,r),f.features.length?f:null}getClusterExpansionZoom(e){let t=this._getOriginZoom(e)-1;for(;t<=this.options.maxZoom;){const i=this.getChildren(e);if(t++,i.length!==1)break;e=i[0].properties.cluster_id}return t}_appendLeaves(e,t,i,r,s){const o=this.getChildren(t);for(const a of o){const c=a.properties;if(c&&c.cluster?s+c.point_count<=r?s+=c.point_count:s=this._appendLeaves(e,c.cluster_id,i,r,s):s<r?s++:e.push(a),e.length===i)break}return s}_createTree(e,t){const i=new yu(t,this.options.nodeSize,Int32Array),r=this.stride;for(let s=0;s<t;s++)i.add(e[s*r],e[s*r+1]);return i.finish(),i.data=e,i}_addTileFeatures(e,t,i,r,s,o,a){for(const c of e){const l=c*this.stride,u=t[l+fn]>1;let h,f,d;if(u)h=fd(t,l,this.clusterProps),f=Cs(t[l]),d=Cs(t[l+1]);else{const b=t[l+Gn];h=this.props[b],f=this.coords[2*b],d=this.coords[2*b+1]}const p=Math.round(this.options.extent*(f*s-i)),m=Math.round(this.options.extent*(d*s-r)),g=a?{type:4,x:p,y:m,tags:h}:{type:1,geometry:[[p,m]],tags:h},y=t[l+Gn],v=u||this.options.generateId?y:this.ids?this.ids[y]:void 0;v!==void 0&&(g.id=v),o.features.push(g)}}_limitZoom(e){return Math.max(this.options.minZoom,Math.min(Math.floor(+e),this.options.maxZoom+1))}_cluster(e,t,i,r){const{radius:s,extent:o,reduce:a,minPoints:c,maxZoom:l}=this.options,u=s/(o*(1<<i))*bo,h=l+1,f=this.trees[i+1],d=this.stride,p=t*d,m=new Uint32Array(t);let g=0;for(let y=0;y<p;y+=d){if(e[y+hn]<=i)continue;e[y+hn]=i;const v=e[y],b=e[y+1],x=f.withinInto(v,b,u,m),_=e[y+fn];let S=_;for(let A=0;A<x;A++){const M=m[A]*d;e[M+hn]>i&&(S+=e[M+fn])}if(S>_&&S>=c){let A=v*_,M=b*_,L,R=-1;const B=((y/d|0)<<5)+(i+1)+this.numPoints;for(let N=0;N<x;N++){const D=m[N]*d;if(e[D+hn]<=i)continue;e[D+hn]=i;const O=e[D+fn];A+=e[D]*O,M+=e[D+1]*O,e[D+ar]=B,a&&(L||(L=this._map(e,y,!0),R=this.clusterProps.length,this.clusterProps.push(L)),a(L,this._map(e,D)))}e[y+ar]=B,r[g]=A/S,r[g+1]=M/S,r[g+hn]=h,r[g+Gn]=B,r[g+ar]=-1,r[g+fn]=S,a&&(r[g+$c]=R),g+=d}else{for(let A=0;A<d;A++)r[g+A]=e[y+A];if(g+=d,S>1)for(let A=0;A<x;A++){const M=m[A]*d;if(!(e[M+hn]<=i)){e[M+hn]=i;for(let L=0;L<d;L++)r[g+L]=e[M+L];g+=d}}}}return g/d}_getOriginId(e){return e-this.numPoints>>5}_getOriginZoom(e){return(e-this.numPoints)%32}_featureJSON(e,t){const i=e[t+Gn],r=e[t+fn]>1,s=r?i:this.ids?this.ids[i]:void 0,o=r?fd(e,t,this.clusterProps):this.props[i],a=r?[dd(Cs(e[t])),pd(Cs(e[t+1]))]:[dd(this.coords[2*i]),pd(this.coords[2*i+1])],c={type:"Feature",properties:o,geometry:{type:"Point",coordinates:a}};return s!==void 0&&(c.id=s),c}_map(e,t,i){if(e[t+fn]>1){const o=this.clusterProps[e[t+$c]];return i?Object.assign({},o):o}const r=this.props[e[t+Gn]],s=this.options.map(r);return i&&s===r?Object.assign({},s):s}}function fd(n,e,t){const i=n[e+fn],r=i>=1e4?`${Math.round(i/1e3)}k`:i>=1e3?`${Math.round(i/100)/10}k`:i,s=n[e+$c],o=s===-1?{}:Object.assign({},t[s]);return Object.assign(o,{cluster:!0,cluster_id:n[e+Gn],point_count:i,point_count_abbreviated:r})}function Na(n){return n/360+.5}function Ba(n){const e=Math.sin(n*Math.PI/180),t=.5-.25*Math.log((1+e)/(1-e))/Math.PI;return t<0?0:t>1?1:t}function dd(n){return(n-.5)*360}function pd(n){const e=(180-n*360)*Math.PI/180;return 360*Math.atan(Math.exp(e))/Math.PI-90}const IE=[-180,-85,180,85];class EE{constructor(e,t={}){this.features=[],this.positions=new Float32Array(0),this.sizes=new Float32Array(0),this.colors=new Float32Array(0),this.clusteredZoom=-1,this.modelResources=new Ze,this.device=null,this.model=null,this.id=Ke(t,"cluster-layer"),this.data=e,this.visible=qe(t),this.pickable=kt(t),this.onHover=t.onHover,this.onClick=t.onClick,this.maxZoom=t.maxClusterZoom??16,this.radiusOption=t.radius??5,this.colorOption=t.fill??"#1890ff",this.opacity=ze(t);const i=Dn(e),r=[];for(let s=0;s<e.length;s++)r.push({type:"Feature",geometry:{type:"Point",coordinates:[i[s*2],i[s*2+1]]},properties:Xr(e,s)??{}});this.index=new CE({radius:t.clusterRadius??40,maxZoom:this.maxZoom,minPoints:t.minPoints??2}),this.index.load(r),this.applyClusters(0)}build({device:e}){this.modelResources.destroy(),this.device=e,this.model=this.createModel(e)}draw(e,t){const i=t,r=Math.max(0,Math.min(this.maxZoom+1,Math.floor(i.zoom)));r!==this.clusteredZoom&&this.applyClusters(r);const s=this.model;s&&(s.props.uniforms=_t(i),s.draw(e))}pick(e,t){return xb(this.positions,e,t,this.sizes)}getFeatureProperties(e){return this.features[e].properties}destroy(){this.modelResources.destroy(),this.model=null,this.device=null}applyClusters(e){this.clusteredZoom=e,this.features=this.index.getClusters(IE,e).map(r=>{const o={...r.properties??{}},a=o.cluster,c=o.cluster_id,l=o.point_count;return delete o.cluster,delete o.cluster_id,delete o.point_count,delete o.point_count_abbreviated,{...r,properties:a?{...o,isCluster:!0,clusterId:c,pointCount:l}:{...o,isCluster:!1}}});const t=this.features.length;this.positions=new Float32Array(t*2);for(let r=0;r<t;r++){const[s,o]=this.features[r].geometry.coordinates;this.positions[r*2]=s,this.positions[r*2+1]=o}const i=v2(r=>this.features[r].properties,t,this.radiusOption);for(let r=0;r<i.length;r++)i[r]=i[r]*2;this.sizes=i,this.colors=lu(r=>this.features[r].properties,t,this.colorOption,this.opacity),this.modelResources.destroy(),this.model=null,this.device&&(this.model=this.createModel(this.device))}createModel(e){return this.positions.length===0?null:this.modelResources.add(new ke(e,{id:this.id,vs:cb,fs:lb,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_size",stepMode:"vertex",format:"float32"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.modelResources.add(e.createBuffer({data:this.positions})),a_size:this.modelResources.add(e.createBuffer({data:this.sizes})),a_color:this.modelResources.add(e.createBuffer({data:this.colors}))},parameters:rt}))}}class LE{constructor(e){this.pickable=!1,this.resources=new Ze,this.device=null,this.image=null,this.globe=!1,this.model=null,this.id=Ke(e,"bitmap-layer"),this.visible=qe(e),this.url=e.image,this.opacity=ze(e),this.coordinates=db(e.bounds)}async build({device:e,viewport:t},i){this.destroy();const r=await Jn(this.url,i);this.device=e,this.image=r,this.buildModel(e,r,t.projection==="globe")}buildModel(e,t,i){this.resources.destroy(),this.globe=i;const r=fo(this.coordinates,i?64:1);this.model=Uc(e,this.resources,this.id,r,t)}draw(e,t){const i=t.projection==="globe";this.device&&this.image&&i!==this.globe&&this.buildModel(this.device,this.image,i),this.model&&po(this.model,e,t,this.opacity)}pick(){return null}destroy(){this.resources.destroy(),this.device=null,this.image=null,this.model=null}}const RE=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]),PE=`#version 300 es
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
${vt}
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
`,NE=`#version 300 es
precision highp float;
in vec2 v_uv;
in vec4 v_color;
uniform sampler2D u_icon;
out vec4 fragColor;
void main(void) {
  vec4 c = texture(u_icon, v_uv);
  fragColor = vec4(c.rgb * v_color.rgb, c.a * v_color.a);
}
`;class BE{constructor(e,t){this.resources=new Ze,this.model=null,this.id=Ke(t,"icon-layer"),this.data=e,U(t.iconUrl,"Icon layer requires iconUrl"),U(!t.iconMapping||Object.keys(t.iconMapping).length>0,"iconMapping must not be empty"),this.iconUrl=t.iconUrl,this.iconMapping=t.iconMapping;const i=t.iconMapping?Object.keys(t.iconMapping)[0]:"__single__";this.iconNames=jt(e,t.iconKey??i),U(this.iconNames.every(o=>typeof o=="string"&&o.length>0),"icon.iconKey must resolve to non-empty strings"),this.visible=qe(t),this.pickable=kt(t),this.onHover=t.onHover,this.onClick=t.onClick,this.positions=Dn(e),this.collisionGroup=t.collisionGroup,this.sizes=We(e,t.height??16),this.colors=un(e,t.tint??"#ffffff",ze(t)),this.anchors=t.anchor===void 0?void 0:jt(e,t.anchor);const r=jt(e,t.offset??[0,0]),s=We(e,t.rotation??0);if(this.transforms=new Float32Array(e.length*4),r.forEach(([o,a],c)=>{const l=s[c]*Math.PI/180;this.transforms.set([o,a,Math.cos(l),Math.sin(l)],c*4)}),t.collision||this.collisionGroup!==void 0){const o=We(e,t.collisionPriority??0);this.getCollisionSymbols=()=>this.bounds?.flatMap((a,c)=>this.sizes[c]<=0||this.colors[c*4+3]<=0?[]:[{index:c,position:[this.positions[c*2],this.positions[c*2+1]],bounds:rA(a,this.transforms,c),priority:o[c],featureId:e.featureIds?.[c]}])??[]}}async build({device:e},t){if(this.positions.length===0)return;this.resources.destroy();const i=await Jn(this.iconUrl,t),r=this.iconMapping??{__single__:{x:0,y:0,width:i.width,height:i.height}},s=cI(this.iconNames,r,i.width,i.height);this.bounds=this.iconNames.map((a,c)=>{const l=c*3,u=this.sizes[c],h=s.layouts[l]*u;this.anchors&&s.layouts.set(this.anchors[c],l+1);const f=-s.layouts[l+1]*h,d=-s.layouts[l+2]*u;return[f,d,f+h,d+u]});const o=this.resources.add(e.createTexture({id:`${this.id}-texture`,data:i,width:i.width,height:i.height,sampler:{magFilter:"linear",minFilter:"linear"}}));this.getCollisionSymbols&&(this.visibilityBuffer=this.resources.add(e.createBuffer({data:new Float32Array(this.data.length).fill(1),usage:W.VERTEX|W.COPY_DST}))),this.model=this.resources.add(new ke(e,{id:this.id,vs:PE,fs:NE,defines:this.visibilityBuffer?{COLLISION:!0}:{},topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_pos",stepMode:"instance",format:"float32x2"},{name:"a_uv",stepMode:"vertex",format:"float32x2"},{name:"a_uv_rect",stepMode:"instance",format:"float32x4"},{name:"a_layout",stepMode:"instance",format:"float32x3"},{name:"a_transform",stepMode:"instance",format:"float32x4"},{name:"a_size",stepMode:"instance",format:"float32"},{name:"a_color",stepMode:"instance",format:"float32x4"},...this.visibilityBuffer?[{name:"a_visible",stepMode:"instance",format:"float32"}]:[]],vertexCount:6,instanceCount:this.data.length,attributes:{a_pos:this.resources.add(e.createBuffer({data:this.positions})),a_uv:this.resources.add(e.createBuffer({data:RE})),a_uv_rect:this.resources.add(e.createBuffer({data:s.uvRects})),a_layout:this.resources.add(e.createBuffer({data:s.layouts})),a_transform:this.resources.add(e.createBuffer({data:this.transforms})),a_size:this.resources.add(e.createBuffer({data:this.sizes})),a_color:this.resources.add(e.createBuffer({data:this.colors})),...this.visibilityBuffer&&{a_visible:this.visibilityBuffer}},bindings:{u_icon:o},parameters:rt}))}draw(e,t){const i=this.model;i&&(i.props.uniforms=_t(t),i.draw(e))}pick(e,t){const i=this.visibleBounds??this.bounds;return i?yc(this.positions,i,e,t,this.transforms):null}applyCollisionSymbols(e){if(!this.bounds||!this.visibilityBuffer)return;this.visibleBounds=this.bounds.map((i,r)=>e.has(r)?i:void 0);const t=new Float32Array(this.bounds.length);for(const i of e.keys())t[i]=1;this.visibilityBuffer.write(t)}destroy(){this.resources.destroy(),this.model=null,this.bounds=void 0,this.visibleBounds=void 0,this.visibilityBuffer=void 0}}const vr=1e20,vu=new Float64Array(256);for(let n=0;n<256;n++){const e=.5-Math.pow(n/255,.45454545454545453);vu[n]=e*Math.abs(e)}vu[255]=-vr;class OE{constructor({fontSize:e=24,buffer:t=3,radius:i=8,cutoff:r=.25,fontFamily:s="sans-serif",fontWeight:o="normal",fontStyle:a="normal",lang:c=null}={}){t=this.buffer=Math.round(t),this.radius=i,this.cutoff=r,this.lang=c;const l=this.size=Math.ceil(e)+t*4,u=this._createCanvas(l),h=this.ctx=u.getContext("2d",{willReadFrequently:!0});h.font=`${a} ${o} ${e}px ${s}`,h.textBaseline="alphabetic",h.textAlign="left",h.fillStyle="black",c&&(h.lang=c);const d=(this.maxGlyphDim=l-t)+2*t;this.gridOuter=new Float64Array(d*d),this.gridInner=new Float64Array(d*d),this.f=new Float64Array(d),this.z=new Float64Array(d+1),this.v=new Uint16Array(d)}_createCanvas(e){if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(e,e);const t=document.createElement("canvas");return t.width=t.height=e,t}draw(e){const{width:t,actualBoundingBoxAscent:i,actualBoundingBoxDescent:r,actualBoundingBoxLeft:s,actualBoundingBoxRight:o}=this.ctx.measureText(e),a=Math.ceil(i),c=Math.floor(-s),l=Math.max(0,Math.min(this.maxGlyphDim,Math.ceil(o)-c)),u=Math.max(0,Math.min(this.maxGlyphDim,a+Math.ceil(r))),h=l+2*this.buffer,f=u+2*this.buffer,d=h*f,p=new Uint8ClampedArray(d),m={data:p,width:h,height:f,glyphWidth:l,glyphHeight:u,glyphTop:a,glyphLeft:c,glyphAdvance:t};if(l===0||u===0)return m;const{ctx:g,buffer:y,gridInner:v,gridOuter:b}=this;g.clearRect(y,y,l,u),g.fillText(e,y-c,y+a);const x=g.getImageData(y,y,l,u);b.fill(vr,0,d),v.fill(0,0,d);let _=3;for(let L=0;L<u;L++){let R=(L+y)*h+y;for(let B=0;B<l;B++,_+=4,R++){const N=x.data[_];if(N===0)continue;const D=vu[N];b[R]=Math.max(0,D),v[R]=Math.max(0,-D)}}md(b,0,0,h,f,h,this.f,this.v,this.z,y);const S=Math.min(y,1);md(v,y-S,y-S,l+2*S,u+2*S,h,this.f,this.v,this.z);const A=255/this.radius,M=255*(1-this.cutoff);for(let L=0;L<d;L++){const R=Math.sqrt(b[L])-Math.sqrt(v[L]);p[L]=M-A*R}return m}}function md(n,e,t,i,r,s,o,a,c,l=0){for(let u=e+l;u<e+i-l;u++)gd(n,t*s+u,s,r,o,a,c);for(let u=t;u<t+r;u++)gd(n,u*s+e,1,i,o,a,c)}function gd(n,e,t,i,r,s,o){s[0]=0,o[0]=-vr,o[1]=vr,r[0]=n[e];for(let a=1,c=0;a<i;a++){const l=r[a]=n[e+a*t],u=a*a;let h;do{const f=s[c];h=(l-r[f]+u-f*f)/(a-f)/2}while(h<=o[c]&&--c>-1);c++,s[c]=a,o[c]=h,o[c+1]=vr}for(let a=0,c=0;a<i;a++){for(;o[c+1]<a;)c++;const l=s[c],u=a-l;n[e+a*t]=r[l]+u*u}}function DE(n,e){const t=[];let i=0,r=0,s=0;for(const o of n)i+o.width>e&&i>0&&(i=0,r+=s,s=0),t.push([i,r]),i+=o.width,s=Math.max(s,o.height);return{positions:t,atlasHeight:r+s}}function FE(n,e,t=512){const i=Math.ceil(e.fontSize/8),r=new OE({fontSize:e.fontSize,buffer:i,radius:8,cutoff:.25,fontFamily:e.fontFamily,fontWeight:e.fontWeight}),s=[...new Set(n)],o=s.map(f=>r.draw(f)),{positions:a,atlasHeight:c}=DE(o.map(f=>({width:f.width,height:f.height})),t),l=document.createElement("canvas");l.width=t,l.height=Math.max(1,c);const u=l.getContext("2d"),h=new Map;return s.forEach((f,d)=>{const p=o[d],[m,g]=a[d],y=u.createImageData(p.width,p.height);for(let v=0;v<p.data.length;v++){const b=p.data[v];y.data[v*4]=b,y.data[v*4+1]=b,y.data[v*4+2]=b,y.data[v*4+3]=255}u.putImageData(y,m,g),h.set(f,{x:m,y:g,width:p.width,height:p.height,glyphLeft:p.glyphLeft,glyphTop:p.glyphTop,glyphHeight:p.glyphHeight,advance:p.glyphAdvance})}),{cells:h,width:l.width,height:l.height,buffer:i,texture:l}}function Oa(n,e){let t=0;for(const i of n)t+=e.get(i)?.advance??0;return t}function Da(n,e,t=.5){let i=0,r=0;for(const s of n){const o=e.get(s);o&&(i=Math.max(i,o.glyphTop),r=Math.max(r,o.glyphHeight-o.glyphTop))}return i-(i+r)*t}function UE(n,e,t,i){let r=0,s=1;for(const[o,a]of[[-e,n[0]],[e,i.width/i.dpr-n[0]],[-t,n[1]],[t,i.height/i.dpr-n[1]]])if(o<0)r=Math.max(r,a/o);else if(o>0)s=Math.min(s,a/o);else if(a<0)return;return r<s?[r,s]:void 0}function VE(n,e,t){let i;for(const u of n){const h=u.map(g=>{const[y,v]=t.project(g);return{screen:[y/t.dpr,v/t.dpr],depth:t.projectDepth?.(g)??0}});let f=[],d=0,p=0;const m=g=>(d>=e&&f.length&&(!g||d>g.length)&&(g={anchor:u[p],segments:f,length:d}),f=[],d=0,g);for(let g=1;g<h.length;g++){const y=h[g-1],v=h[g];if(y.depth>1||v.depth>1){i=m(i),p=g;continue}const b=v.screen[0]-y.screen[0],x=v.screen[1]-y.screen[1],_=Math.hypot(b,x);if(!Number.isFinite(_)||_<1e-6)continue;const S=UE(y.screen,b,x,t);if(!S){i=m(i),p=g;continue}const[A,M]=S,L=M-A,R=v.depth-y.depth;f.push({start:[y.screen[0]+b*A,y.screen[1]+x*A],depth:y.depth+R*A,endDepth:y.depth+R*M,dx:b*L,dy:x*L,length:_*L,offset:d}),d+=_*L,M<1&&(i=m(i),p=g)}i=m(i)}if(!i)return;const{anchor:r,segments:s,length:o}=i,a=s.find(u=>u.offset+u.length>=o/2),c=a.dx<0||a.dx===0&&a.dy>0;let l=c?s.length-1:0;return{anchor:r,at(u){const h=(o-e)/2+(c?e-u:u);for(;l>0&&h<s[l].offset;)l--;for(;l<s.length-1&&h>s[l].offset+s[l].length;)l++;const{start:f,depth:d,endDepth:p,dx:m,dy:g,length:y,offset:v}=s[l],b=(h-v)/y,x=c?-1:1;return{x:f[0]+m*b,y:f[1]+g*b,cos:x*m/y,sin:x*g/y,depth:d+(p-d)*b}}}}const kE=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]),Fa=24,GE=`#version 300 es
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
#ifdef LABEL_BACKGROUND
flat out vec2 v_background_size;
#endif
${vt}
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
#ifdef LABEL_BACKGROUND
  v_background_size = a_rect.zw * a_transform.z;
  if (a_tlbr.x < 0.0) v_uv = -1.0 - a_uv;
#endif
}
`,$E=`#version 300 es
precision highp float;
in vec2 v_uv;
in vec4 v_color;
uniform sampler2D u_atlas;
uniform vec4 u_outline;
#ifdef LABEL_BACKGROUND
flat in vec2 v_background_size;
uniform vec4 u_background_border_color;
uniform vec2 u_background_shape;
#endif
out vec4 fragColor;
void main(void) {
#ifdef LABEL_BACKGROUND
  if (v_uv.x < 0.0) {
    vec2 halfSize = v_background_size * 0.5;
    float radius = min(u_background_shape.x, min(halfSize.x, halfSize.y));
    vec2 q = abs((-v_uv - 1.5) * v_background_size) - halfSize + radius;
    float distance = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
    float border = u_background_shape.y;
    vec4 color = border > 0.0
      ? mix(v_color, u_background_border_color, smoothstep(-border - 0.5, -border + 0.5, distance))
      : v_color;
    float alpha = color.a * (1.0 - smoothstep(-0.75, 0.0, distance));
    if (alpha <= 0.0) discard;
    fragColor = vec4(color.rgb, alpha);
    return;
  }
#endif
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
`;class zE{constructor(e,t){this.pathGlyphs=[],this.anchorOffsets=[],this.visibleBounds=[],this.bounds=[],this.resources=new Ze,this.model=null,this.id=Ke(t,"text-layer"),this.data=e,this.visible=qe(t),this.pickable=kt(t),this.onHover=t.onHover,this.onClick=t.onClick,this.fontFamily=t.fontFamily??"sans-serif",this.fontWeight=t.fontWeight??"normal",this.texts=jt(e,t.text),U(this.texts.every(r=>typeof r=="string"),"text.text must resolve to strings"),this.paths=t.placement==="line"?k0(e):void 0,this.positions=this.paths?new Float32Array(e.length*2):Dn(e),this.pathWidths=new Float32Array(this.paths?e.length:0),this.paths&&(this.texts=this.texts.map(r=>r.replace(/[\r\n]+/g," "))),this.sizes=We(e,t.fontSize??14),this.colors=un(e,t.fill??"#333333",ze(t)),this.anchors=jt(e,t.anchor??[.5,.5]),this.offsets=jt(e,t.offset??[0,0]),this.maxWidth=t.wrapWidth??1/0,this.lineHeight=t.lineHeight??1.2,this.anchorCandidates=this.paths?void 0:t.anchorCandidates,this.collisionGroup=t.collisionGroup;const i=t.collision||this.collisionGroup!==void 0||this.anchorCandidates?.length;if(this.glyphOffsets=new Uint32Array(i||this.paths?e.length+1:0),i){const r=We(e,t.collisionPriority??0);this.collisionOrder=Array.from(r.keys()).sort((s,o)=>r[o]-r[s]),(this.collisionGroup!==void 0||this.anchorCandidates?.length)&&(this.getCollisionSymbols=s=>(this.updatePathLayout(s),this.bounds.flatMap((o,a)=>o&&this.colors[a*4+3]>0?[{index:a,bounds:o,position:[this.positions[a*2],this.positions[a*2+1]],priority:r[a],featureId:this.paths?void 0:e.featureIds?.[a],alternatives:this.anchorOffsets[a]?.map(([c,l])=>[o[0]+c,o[1]+l,o[2]+c,o[3]+l])}]:[])))}if(this.outline=nt(t.haloColor??"#00000000"),t.background&&!this.paths){const{color:r,padding:s=[6,3],borderRadius:o=4,borderWidth:a=0,borderColor:c=r}=t.background;this.background={color:nt(r),padding:s,borderColor:nt(c),shape:[o,a]},this.background.color[3]*=ze(t),this.background.borderColor[3]*=ze(t)}this.charSet=[...new Set(this.texts.join("").replace(/[\r\n]/g,""))]}async build({device:e}){if(this.charSet.length===0)return;this.resources.destroy(),this.collisionViewport=void 0,this.pathViewport=void 0,this.pathGlyphs.length=0;const t=FE(this.charSet,{fontSize:Fa,fontFamily:this.fontFamily,fontWeight:this.fontWeight}),i=this.resources.add(e.createTexture({id:`${this.id}-atlas`,data:t.texture,width:t.width,height:t.height,sampler:{magFilter:"linear",minFilter:"linear"}})),r=[],s=[],o=[],a=[],c=[];this.bounds=[],this.anchorOffsets=[];for(let u=0;u<this.texts.length;u++){this.glyphOffsets.length&&(this.glyphOffsets[u]=a.length/3);const h=this.texts[u];if(!h)continue;const f=this.sizes[u]/Fa,[d,p]=this.anchors[u],[m,g]=this.offsets[u],[y,v,b,x]=[this.colors[u*4],this.colors[u*4+1],this.colors[u*4+2],this.colors[u*4+3]],_=this.paths?[h]:sA(h,this.maxWidth/f,R=>t.cells.get(R).advance),S=this.lineHeight*Fa,A=Da(h,t.cells,p)-(_.length-1)*S*p;if(this.paths&&(this.pathWidths[u]=Oa(h,t.cells)*f),this.anchorCandidates?.length){const R=Math.max(..._.map(N=>Oa(N,t.cells))),B=Da(h,t.cells,0)-Da(h,t.cells,1)+(_.length-1)*S;this.anchorOffsets[u]=this.anchorCandidates.map(([N,D])=>[(d-N)*R*f,(p-D)*B*f])}const M=[1/0,1/0,-1/0,-1/0],L=s.length;this.background&&(r.push(this.positions[u*2],this.positions[u*2+1]),s.push(0,0,0,0),o.push(-1,0,0,0),a.push(m,g,f),c.push(...this.background.color));for(const[R,B]of _.entries()){let N=this.paths?0:-Oa(B,t.cells)*d;for(const D of B){const O=t.cells.get(D),I=(this.paths?-O.advance/2:N)+O.glyphLeft-t.buffer,P=A+R*S-O.glyphTop-t.buffer,F=O.x/t.width,T=O.y/t.height,E=(O.x+O.width)/t.width,V=(O.y+O.height)/t.height;this.paths||r.push(this.positions[u*2],this.positions[u*2+1]),s.push(I,P,O.width,O.height),o.push(F,T,E,V),a.push(m,g,f),c.push(y,v,b,x),this.paths&&this.pathGlyphs.push({advance:(N+O.advance/2)*f,bounds:[(I+t.buffer)*f,(P+t.buffer)*f,(I+O.width-t.buffer)*f,(P+O.height-t.buffer)*f]}),O.glyphHeight>0&&(M[0]=Math.min(M[0],(I+t.buffer)*f+m),M[1]=Math.min(M[1],(P+t.buffer)*f+g),M[2]=Math.max(M[2],(I+O.width-t.buffer)*f+m),M[3]=Math.max(M[3],(P+O.height-t.buffer)*f+g)),N+=O.advance}}if(M[0]!==1/0){if(this.background&&f>0){const[R,B]=this.background.padding;M[0]-=R,M[1]-=B,M[2]+=R,M[3]+=B,s[L]=(M[0]-m)/f,s[L+1]=(M[1]-g)/f,s[L+2]=(M[2]-M[0])/f,s[L+3]=(M[3]-M[1])/f}this.bounds[u]=M}}this.glyphOffsets.length&&(this.glyphOffsets[this.texts.length]=a.length/3),this.collisionOrder&&(this.visibility=new Float32Array(a.length/3),this.visibilityBuffer=this.resources.add(e.createBuffer({data:this.visibility,usage:W.VERTEX|W.COPY_DST})));const l=Float32Array.from(a);(this.paths||this.anchorCandidates?.length)&&(this.transforms=l),this.transformBuffer=this.resources.add(e.createBuffer({data:l,...this.transforms&&{usage:W.VERTEX|W.COPY_DST}})),this.paths&&(this.pathTransforms=new Float32Array(a.length),this.pathBuffer=this.resources.add(e.createBuffer({data:this.pathTransforms,usage:W.VERTEX|W.COPY_DST}))),this.model=this.resources.add(new ke(e,{id:this.id,vs:GE,fs:$E,defines:{...this.visibilityBuffer&&{COLLISION:!0},...this.pathBuffer&&{LINE_PLACEMENT:!0},...this.background&&{LABEL_BACKGROUND:!0}},topology:"triangle-list",isInstanced:!0,bufferLayout:[...this.paths?[]:[{name:"a_pos",stepMode:"instance",format:"float32x2"}],{name:"a_rect",stepMode:"instance",format:"float32x4"},{name:"a_uv",stepMode:"vertex",format:"float32x2"},{name:"a_tlbr",stepMode:"instance",format:"float32x4"},{name:"a_transform",stepMode:"instance",format:"float32x3"},...this.pathBuffer?[{name:"a_path",stepMode:"instance",format:"float32x3"}]:[],{name:"a_color",stepMode:"instance",format:"float32x4"},...this.visibilityBuffer?[{name:"a_visible",stepMode:"instance",format:"float32"}]:[]],vertexCount:6,instanceCount:a.length/3,attributes:{...!this.paths&&{a_pos:this.resources.add(e.createBuffer({data:Float32Array.from(r)}))},a_rect:this.resources.add(e.createBuffer({data:Float32Array.from(s)})),a_uv:this.resources.add(e.createBuffer({data:kE})),a_tlbr:this.resources.add(e.createBuffer({data:Float32Array.from(o)})),a_transform:this.transformBuffer,...this.pathBuffer&&{a_path:this.pathBuffer},a_color:this.resources.add(e.createBuffer({data:Float32Array.from(c)})),...this.visibilityBuffer&&{a_visible:this.visibilityBuffer}},bindings:{u_atlas:i},parameters:rt}))}draw(e,t){const i=this.model;i&&(this.updatePathLayout(t),this.updateCollision(t),i.props.uniforms={..._t(t),u_outline:this.outline,...this.background&&{u_background_border_color:this.background.borderColor,u_background_shape:this.background.shape}},i.draw(e))}pick(e,t){return this.updatePathLayout(t),this.updateCollision(t),this.paths?this.pickPath(e,t):this.collisionOrder?yc(this.positions,this.visibleBounds,e,t):yc(this.positions,this.bounds,e,t)}destroy(){this.resources.destroy(),this.model=null,this.bounds=[],this.visibleBounds=[],this.visibility=void 0,this.visibilityBuffer=void 0,this.transforms=void 0,this.transformBuffer=void 0,this.anchorOffsets=[],this.collisionViewport=void 0,this.pathViewport=void 0,this.pathBuffer=void 0,this.pathTransforms=void 0}updateCollision(e){!this.collisionOrder||!this.visibility||this.collisionViewport===e||(this.visibleBounds=oA(this.positions,this.bounds,this.collisionOrder,e),this.writeCollision(e))}applyCollisionSymbols(e,t){this.visibleBounds=this.bounds.map((i,r)=>{const s=e.get(r);if(!i||s===void 0)return;const[o,a]=this.anchorOffsets[r]?.[s-1]??[0,0];if(this.transforms&&!this.paths){const[c,l]=this.offsets[r];for(let u=this.glyphOffsets[r];u<this.glyphOffsets[r+1];u++)this.transforms[u*3]=c+o,this.transforms[u*3+1]=l+a}return[i[0]+o,i[1]+a,i[2]+o,i[3]+a]}),this.transforms&&!this.paths&&this.transformBuffer?.write(this.transforms),this.writeCollision(t)}writeCollision(e){if(this.visibility){this.collisionViewport=e;for(let t=0;t<this.texts.length;t++)this.visibility.fill(this.visibleBounds[t]?1:0,this.glyphOffsets[t],this.glyphOffsets[t+1]);this.visibilityBuffer?.write(this.visibility)}}updatePathLayout(e){if(!(!this.paths||!this.transforms||!this.pathTransforms||this.pathViewport===e)){this.pathViewport=e,this.bounds=[];for(let t=0;t<this.paths.length;t++){const i=this.glyphOffsets[t],r=this.glyphOffsets[t+1];if(i===r)continue;const s=VE(this.paths[t],this.pathWidths[t],e);if(!s){for(let h=i;h<r;h++)this.pathTransforms[h*3+2]=2;continue}this.positions.set(s.anchor,t*2);const[o,a]=e.project([this.positions[t*2],this.positions[t*2+1]]),[c,l]=this.offsets[t],u=[1/0,1/0,-1/0,-1/0];for(let h=i;h<r;h++){const{advance:f,bounds:[d,p,m,g]}=this.pathGlyphs[h],{x:y,y:v,cos:b,sin:x,depth:_}=s.at(f),S=y+c*b-l*x,A=v+c*x+l*b;if(this.transforms[h*3]=S,this.transforms[h*3+1]=A,this.pathTransforms.set([b,x,_],h*3),g<=p)continue;const M=S-o/e.dpr+(d+m)/2*b-(p+g)/2*x,L=A-a/e.dpr+(d+m)/2*x+(p+g)/2*b,R=(m-d)/2*Math.abs(b)+(g-p)/2*Math.abs(x),B=(m-d)/2*Math.abs(x)+(g-p)/2*Math.abs(b);u[0]=Math.min(u[0],M-R),u[1]=Math.min(u[1],L-B),u[2]=Math.max(u[2],M+R),u[3]=Math.max(u[3],L+B)}u[0]!==1/0&&(this.bounds[t]=u)}this.transformBuffer?.write(this.transforms),this.pathBuffer?.write(this.pathTransforms)}}pickPath(e,t){const[i,r]=e.map(o=>o/t.dpr),s=this.collisionOrder?this.visibleBounds:this.bounds;for(let o=0;o<s.length;o++)if(s[o])for(let a=this.glyphOffsets[o];a<this.glyphOffsets[o+1];a++){const c=a*3,[l,u]=this.pathTransforms.subarray(c,c+2),h=i-this.transforms[c],f=r-this.transforms[c+1],d=h*l+f*u,p=-h*u+f*l,[m,g,y,v]=this.pathGlyphs[a].bounds;if(v>g&&d>=m&&d<=y&&p>=g&&p<=v)return o}return null}}const HE=`#version 300 es
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(pos, 0.0, 1.0);
}
`,jE=`#version 300 es
precision highp float;
uniform vec4 u_color;
out vec4 fragColor;
void main(void) {
  fragColor = u_color;
}
`,WE=`#version 300 es
in vec4 a_pos;
${vt}
void main(void) {
  gl_Position = projectPosition(a_pos.xy, 0.0, a_pos.w);
}
`,KE=`#version 300 es
precision highp float;
out vec4 fragColor;
void main(void) {
  fragColor = vec4(0.0);
}
`;class qE{constructor(e,t={}){this.pickable=!1,this.resources=new Ze,this.device=null,this.veilModel=null,this.maskModel=null,this.id=Ke(t,"mask-layer"),this.data=e,this.visible=qe(t);const i=z0(e);e.length>0&&U(i[0]?.length,"Mask layer requires at least one Polygon feature"),this.polygons=i[0]??[],this.veil=nt(t.overlayColor??"#00000080");const r=ze(t);this.veil[3]*=r,t.targetLayerIds&&(U(t.targetLayerIds.length>0&&t.targetLayerIds.every(s=>s.trim().length>0),"mask.targetLayerIds must contain at least one ID and no blank IDs"),this.maskTargets=[...new Set(t.targetLayerIds)],this.maskMode=t.clipMode??"inside")}build({device:e,viewport:t}){this.polygons.length!==0&&(this.device=e,this.buildModels(e,t.projection))}buildModels(e,t){this.resources.destroy(),this.projection=t;const i=this.maskTargets?this.polygons:[[this.polygons[0][0]]],{positions:r}=rb([i],[0],!1,t);this.maskModel=this.resources.add(new ke(e,{id:`${this.id}-stencil`,vs:WE,fs:KE,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x4"}],vertexCount:r.length/4,attributes:{a_pos:this.resources.add(e.createBuffer({data:r}))},parameters:{colorMask:0,depthWriteEnabled:!1,depthCompare:"always",stencilReadMask:255,stencilWriteMask:this.maskTargets?1:2,stencilCompare:"always",stencilPassOperation:this.maskTargets?"replace":"invert"}})),!this.maskTargets&&(this.veilModel=this.resources.add(new ke(e,{id:this.id,vs:HE,fs:jE,topology:"triangle-list",vertexCount:3,parameters:rt,uniforms:{u_color:this.veil}})))}draw(e,t){this.veilModel&&(this.drawMask(e,t),this.veilModel.draw(e),this.drawMask(e,t))}drawMask(e,t){this.device&&t.projection!==this.projection&&this.buildModels(this.device,t.projection),this.maskModel&&(this.maskModel.props.uniforms=_t(t),this.maskModel.draw(e))}containsMaskPoint(e,t){return this.polygons.some(i=>du(i,e,t))}pick(){return null}destroy(){this.resources.destroy(),this.device=null,this.veilModel=null,this.maskModel=null}}class XE{constructor(e){if(this.pickable=!1,this.retryAt=new Map,this.retryTimers=new Map,this.models=new Map,this.textures=new Map,this.device=null,this.lastKey="",this.invalidate=()=>{},this.id=Ke(e,"raster-tile-layer"),this.visible=qe(e),this.tileData=Array.isArray(e.data)?[...e.data]:e.data,typeof this.tileData!="function"){const t=Array.isArray(this.tileData)?this.tileData:[this.tileData];U(t.length>0&&t.every(i=>typeof i=="string"&&["{z}","{x}","{y}"].every(r=>i.includes(r))),"raster-tile.data requires XYZ URL templates or a loader function")}this.minZoom=e.minTileZoom??0,this.maxZoom=e.maxTileZoom??20,U(!(this.maxZoom<this.minZoom),"maxTileZoom must not be less than minTileZoom"),this.opacity=ze(e),this.source=new bu({maxCacheSize:e.maxCacheSize??128,cancelInvisibleRequests:typeof this.tileData=="function",load:(t,i)=>this.loadTile(t,i),invalidate:()=>this.invalidate(),onError:(t,i)=>this.onTileError(t,i)})}build({device:e,invalidate:t}){this.device=e,this.invalidate=t}draw(e,t){const i=this.device;if(!i)return;const r=t,s=r.projection==="globe",o=Math.max(0,r.zoom)<this.minZoom?[]:vb(r,this.maxZoom),a=o.map(kn),c=new Set,l=new Set(a.map(Te)),u=[],h=Math.max(0,Math.floor(this.minZoom));for(let p=0;p<o.length;p++){const m=a[p],g=this.loadedAncestor(m,h);if(g)l.add(Te(g)),u.push({tile:o[p],source:g});else if(m.z>h){const y=Te(En(m,h));c.add(y),l.add(y)}}this.source.setVisible(l);for(const p of a)c.add(Te(p));const f=Date.now();for(const p of c)f>=(this.retryAt.get(p)??0)&&this.source.ensure(p);const d=`${s}:`+u.map(({tile:p,source:m})=>`${Te(p)}:${Te(m)}`).join("|");d!==this.lastKey&&(this.syncModels(i,u,s),this.lastKey=d);for(const{model:p}of this.models.values())po(p,e,t,this.opacity)}pick(){return null}destroy(){this.source.clear();for(const e of this.retryTimers.values())clearTimeout(e);this.retryTimers.clear();for(const{resources:e}of this.models.values())e.destroy();this.models.clear();for(const e of this.textures.values())e.destroy();this.textures.clear(),this.retryAt.clear(),this.lastKey="",this.device=null,this.invalidate=()=>{}}async loadTile(e,t){const i=yr(e),r=this.tileData,s=Array.isArray(r)?r[(i.x+i.y)%r.length]:r;if(typeof s=="function"){const c=await s(i,t);return t.throwIfAborted(),this.retryAt.delete(e),c}const o=s.replace("{z}",String(i.z)).replace("{x}",String(i.x)).replace("{y}",String(i.y)),a=await Jn(o,t);return this.retryAt.delete(e),a}onTileError(e,t){this.retryAt.set(e,Date.now()+5e3);const i=setTimeout(()=>{this.retryTimers.delete(e),this.invalidate()},5e3);this.retryTimers.set(e,i),console.warn("[l7] Raster tile load failed:",e,t)}loadedAncestor(e,t){for(let i=e.z;i>=Math.min(t,e.z);i--){const r=En(e,i);if(this.source.get(Te(r)))return r}}syncModels(e,t,i){const r=new Set,s=new Set;for(const{tile:o,source:a}of t){const c=Te(a),l=`${i}:${Te(o)}:${c}`;if(r.add(l),s.add(c),!this.models.has(l)){let u=this.textures.get(c);u||(u=gb(e,`${this.id}-${c}-texture`,this.source.get(c)).transferOwnershipTo(null),this.textures.set(c,u)),this.models.set(l,this.createModel(e,o,u,a.z,l,i))}}for(const[o,a]of this.models)r.has(o)||(a.resources.destroy(),this.models.delete(o));for(const[o,a]of this.textures)s.has(o)||(a.destroy(),this.textures.delete(o))}createModel(e,t,i,r,s,o){const a=new Ze;try{const c=WI(t,o,r);return{model:bb(e,a,`${this.id}-${s}`,c,i,$I),resources:a}}catch(c){throw a.destroy(),c}}}const YE=`
in vec3 a_pos;
in vec2 a_uv;
uniform float u_elevation_scale;
uniform float u_reference_elevation;
out vec3 v_world;
out vec2 v_uv;
#ifdef TERRAIN_TILE
in vec2 a_slope;
uniform vec2 u_tile_origin;
uniform mat4 u_tile_matrix;
out vec3 v_normal;
#endif
${vt}
void main(void) {
  float elevation = (a_pos.z - u_reference_elevation) * u_elevation_scale;
#ifdef TERRAIN_TILE
  if (u_projection == 2.0) {
    vec2 world = a_pos.xy + u_tile_origin;
    vec2 pos = vec2((world.x / 512.0 - 0.5) * 360.0, degrees(atan(sinh((world.y / 512.0 - 0.5) * 6.283185307179586))));
    vec3 radial = globeNormal(pos);
    vec3 east = vec3(-sin(radians(pos.x)), cos(radians(pos.x)), 0.0);
    vec3 north = cross(radial, east);
    float units = 512.0 * u_units_per_meter / (6.283185307179586 * cos(radians(pos.y)));
    v_world = radial * (1.0 + a_pos.z * u_elevation_scale * u_units_per_meter);
    v_normal = radial + (east * a_slope.x + north * a_slope.y) * units * u_elevation_scale;
    gl_Position = u_view_projection * vec4(v_world, 1.0);
    if (u_mercator_weight > 0.0) {
      gl_Position = mixProjection(gl_Position, u_tile_matrix * vec4(a_pos.xy, elevation * u_mercator_units_per_meter, 1.0));
      v_normal = mix(v_normal, vec3(a_slope * u_elevation_scale * u_mercator_units_per_meter, 1.0), u_mercator_weight);
    }
  } else {
    v_world = vec3(a_pos.xy, elevation * u_units_per_meter);
    v_normal = vec3(a_slope * u_elevation_scale * u_units_per_meter, 1.0);
    gl_Position = u_tile_matrix * vec4(v_world, 1.0);
  }
#else
  v_world = worldPosition(a_pos.xy, elevation);
  gl_Position = projectPosition(a_pos.xy, elevation);
#endif
  v_uv = a_uv;
}
`,ZE=`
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
`;function Db(n,e,t,i,r,s=!0){const o=`#version 300 es
${i.slopes?`#define TERRAIN_TILE
`:""}`,a=e.add(n.createTexture({id:`${t}-image`,data:r&&"pixels"in r?Uint8Array.from(r.pixels):r??new Uint8Array([255,255,255,255]),width:r?.width??1,height:r?.height??1,sampler:{magFilter:"linear",minFilter:"linear"}}));return e.add(new ke(n,{id:t,vs:o+YE,fs:o+ZE,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x3"},{name:"a_uv",stepMode:"vertex",format:"float32x2"},...i.slopes?[{name:"a_slope",stepMode:"vertex",format:"float32x2"}]:[]],vertexCount:i.positions.length/3,indexCount:i.indices?.length,indexBuffer:i.indices&&e.add(n.createBuffer({usage:W.INDEX,data:i.indices})),attributes:{a_pos:e.add(n.createBuffer({data:i.positions})),a_uv:e.add(n.createBuffer({data:i.uvs})),...i.slopes&&{a_slope:e.add(n.createBuffer({data:i.slopes}))}},bindings:{u_image:a},parameters:{...rt,depthWriteEnabled:s,depthCompare:"less-equal"}}))}function Fb(n,e,t,i,r,s,o=0,a=1,c,l){n.props.uniforms={..._t(t),...c&&{u_tile_origin:c.origin},...c?.matrix&&{u_tile_matrix:c.matrix},u_elevation_scale:i,u_reference_elevation:o,u_lighting:a,u_color:r,u_has_image:s?1:0},n.draw(e,l===void 0?void 0:{pipelineParameters:{depthWriteEnabled:l}})}const Ne=32,je=Ne+3;function JE(){const n=new Float32Array(je*je*2),e=new Uint16Array((je-1)**2*6);let t=0;for(let i=0;i<je;i++)for(let r=0;r<je;r++){const s=i*je+r;n[s*2]=Math.max(0,Math.min(Ne,r-1))/Ne,n[s*2+1]=Math.max(0,Math.min(Ne,i-1))/Ne,!(i===je-1||r===je-1)&&(e.set([s,s+1,s+je+1,s,s+je+1,s+je],t),t+=6)}return{uvs:n,indices:e}}const QE=JE();function Ub({z:n,x:e,y:t}){const i=512/2**n;return[e*i,512-t*i]}function e3(n,e){const[t,i]=Ub(e),r=n.slice();for(let s=0;s<4;s++)r[12+s]+=n[s]*t+n[4+s]*i;return r}function t3(n,e,t){const i=e*Ne,r=t*Ne,s=Math.min(Math.floor(i),Ne-1),o=Math.min(Math.floor(r),Ne-1),a=i-s,c=r-o,l=o*(Ne+1)+s,u=n[l],h=n[l+Ne+2];return a>=c?(1-a)*u+(a-c)*n[l+1]+c*h:(1-c)*u+(c-a)*n[l+Ne+1]+a*h}function n3({data:n,width:e,height:t}){const i=new Float32Array((Ne+1)**2),r=(s,o)=>{const a=(o*e+s)*4;return n[a]*256+n[a+1]+n[a+2]/256-32768};for(let s=0;s<=Ne;s++){const o=Math.max(0,Math.min(t-1,s/Ne*t-.5)),a=Math.floor(o),c=Math.min(t-1,a+1),l=o-a;for(let u=0;u<=Ne;u++){const h=Math.max(0,Math.min(e-1,u/Ne*e-.5)),f=Math.floor(h),d=Math.min(e-1,f+1),p=h-f,m=r(f,a)*(1-p)+r(d,a)*p,g=r(f,c)*(1-p)+r(d,c)*p;i[s*(Ne+1)+u]=m*(1-l)+g*l}}return i}function i3(n,e){const t=new Float32Array(je*je*3),i=new Float32Array(je*je*2),r=512/2**n.z,s=r/Ne,o=Math.max(30,16e4/2**n.z),a=(c,l)=>e[l*(Ne+1)+c];for(let c=0;c<je;c++){const l=Math.max(0,Math.min(Ne,c-1)),u=l/Ne,h=Math.max(0,l-1),f=Math.min(Ne,l+1);for(let d=0;d<je;d++){const p=Math.max(0,Math.min(Ne,d-1)),m=p/Ne,g=Math.max(0,p-1),y=Math.min(Ne,p+1),v=c*je+d,b=c===0||d===0||c===je-1||d===je-1;t[v*3]=m*r,t[v*3+1]=-u*r,t[v*3+2]=a(p,l)-(b?o:0),i[v*2]=(a(g,l)-a(y,l))/((y-g)*s),i[v*2+1]=(a(p,f)-a(p,h))/((f-h)*s)}}return{positions:t,slopes:i,...QE}}function r3(n,e){const t=new Map;for(let r of n)for(;;){if(e(Te(r))){t.set(Te(r),r);break}if(r.z===0)break;r=En(r,r.z-1)}const i=new Set;for(const r of t.values())for(let s=r.z-1;s>=0;s--){const o=Te(En(r,s));t.has(o)&&i.add(o)}return{tiles:[...t.values()].sort((r,s)=>r.z-s.z),underlays:i}}const bd=128,s3=3,yd=6;class o3{constructor(e){this.options=e,this.pickable=!1,this.models=new Map,this.retries=new Map,this.requests=new Set,this.tileKey="",this.displayed=[],this.underlays=new Set,this.viewport=null,this.referenceElevation=0,this.renderedScale=0,this.selectionDirty=!0,this.context=null,this.demContext=null,this.uploadFrame=null,this.id=Ke(e,"terrain-tile-layer"),this.visible=qe(e),this.elevationScale=e.elevationScale??1;const[t,i,r,s]=nt(e.fill??"#6c9f5d");this.color=[t,i,r,s*ze(e)],this.source=new bu({maxCacheSize:128,maxConcurrentRequests:8,cancelInvisibleRequests:!0,load:(o,a)=>this.loadTile(yr(o),a),invalidate:()=>this.context?.invalidate(),onError:o=>{this.retries.set(o,setTimeout(()=>{this.retries.delete(o),this.context?.invalidate()},5e3))}})}build(e){this.context=e,this.uploadFrame=new Ll(()=>{this.prepareModels(e.device),e.invalidate()})}setElevationScale(e){e!==this.elevationScale&&(this.elevationScale=e,this.context?.invalidate())}draw(e,t){if(!this.context)return;const i=t instanceof ht?t:void 0;this.viewport=t instanceof mt?t:null;const r=this.viewport??i?.mercator,s=this.options.maxTileZoom??15,o=i?vb(i,s):r?Do(r,s,!0,96,1):[],a=i?.isFlying??!1,c=`${a}:${o.map(Te).join("|")}`;if(c!==this.tileKey){const f=r?.centerWorld??(i&&ct(i.unproject(i.centerPixel)));this.updateRequests(o,c,f,a)}if(!i&&!r)return;for(const f of this.requests)!this.models.has(f)&&!this.retries.has(f)&&this.source.ensure(f);for(const f of this.requests)if(!(this.models.has(f)||!this.source.has(f))){this.uploadFrame?.invalidate();break}if(this.selectionDirty){const f=r3(o,d=>this.models.has(Te(kn(yr(d)))));this.displayed=f.tiles,this.underlays=f.underlays,this.selectionDirty=!1;for(const d of this.displayed){const p=Te(kn(d)),m=this.models.get(p);this.models.delete(p),this.models.set(p,m)}}const l=r&&this.options.centerOnTerrain&&this.elevationScale!==0?this.elevationAtWorld(r.centerWorld[0],r.centerWorld[1])??0:0;this.referenceElevation=l,this.renderedScale=this.elevationScale;const u=Math.min(1,Math.abs(this.elevationScale)),h=r&&this.options.centerOnTerrain&&u>0?r.terrainViewProjectionMatrix():r?.viewProjectionMatrix;for(const f of this.displayed){const{model:d}=this.models.get(Te(kn(f)));Fb(d,e,t,this.elevationScale,this.color,!!this.options.image,l,u,{origin:Ub(f),matrix:h&&e3(h,f)},this.underlays.has(Te(f))?!1:void 0)}if(this.models.size>bd){const f=new Set(this.displayed.map(d=>Te(kn(d))));for(const[d,p]of this.models){if(this.models.size<=bd)break;this.requests.has(d)||f.has(d)||(p.resources.destroy(),this.models.delete(d))}}}queryElevation([e,t]){const[i,r]=ct([e,Math.max(-Bt,Math.min(Bt,t))]);return this.elevationAtWorld(i,r,!0)}projectOnTerrain(e,t=0){if(!this.viewport)return null;const i=this.queryElevation(e);if(i===null)return null;const r=(i-this.referenceElevation)*this.renderedScale+t,[s,o]=this.viewport.project(e,r);return[s/this.viewport.dpr,o/this.viewport.dpr]}elevationAtWorld(e,t,i=!1){for(let r=this.displayed.length-1;r>=0;r--){const s=this.displayed[r],o=2**s.z,a=e*o/512,c=a-s.x+(i?Math.round((s.x+.5-a)/o)*o:0),l=(1-t/512)*o-s.y;if(!(c<0||c>1||l<0||l>1))return t3(this.models.get(Te(kn(s))).elevations,c,l)}return null}pick(){return null}destroy(){this.viewport=null,this.context=null,this.demContext=null,this.uploadFrame?.destroy(),this.uploadFrame=null,this.requests.clear(),this.tileKey="",this.displayed=[],this.underlays.clear(),this.selectionDirty=!0,this.source.clear();for(const e of this.retries.values())clearTimeout(e);this.retries.clear();for(const{resources:e}of this.models.values())e.destroy();this.models.clear()}updateRequests(e,t,i,r){this.tileKey=t,this.selectionDirty=!0,this.requests.clear();const s=e[0]?.z??0;if(i){const a=i[0]*2**s/512,c=(1-i[1]/512)*2**s,l=({x:u,y:h})=>(u+.5-a)**2+(h+.5-c)**2;e.sort((u,h)=>l(u)-l(h))}const o=r?[0,Math.max(0,s-yd),Math.max(0,s-3)]:[0,Math.max(0,s-yd),Math.max(0,s-3),Math.max(0,s-1),s];for(const a of new Set(o))for(const c of e){const l=En(c,a);this.requests.add(Te(kn(l)))}this.source.setVisible(this.requests);for(const[a,c]of this.retries)this.requests.has(a)||(clearTimeout(c),this.retries.delete(a))}async loadTile(e,t){const i=o=>o.replace("{z}",String(e.z)).replace("{x}",String(e.x)).replace("{y}",String(e.y)),r=new AbortController,s=()=>r.abort();t.addEventListener("abort",s,{once:!0});try{const[o,a]=await Promise.all([Jn(i(this.options.data),r.signal),this.options.image?Jn(i(this.options.image),r.signal):void 0]);t.throwIfAborted();const c=this.demContext??=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),{naturalWidth:l,naturalHeight:u}=o;return c.canvas.width!==l&&(c.canvas.width=l),c.canvas.height!==u&&(c.canvas.height=u),c.clearRect(0,0,l,u),c.drawImage(o,0,0),{elevations:n3(c.getImageData(0,0,l,u)),image:a}}finally{t.removeEventListener("abort",s),r.abort()}}prepareModels(e){let t=0;for(const i of this.requests){if(this.models.has(i)||!this.source.has(i))continue;if(t===s3)break;const r=this.source.get(i),s=new Ze;try{const o=i3(yr(i),r.elevations),a=Db(e,s,`${this.id}-${i}`,o,r.image,this.options.depthWrite);this.models.set(i,{model:a,resources:s,elevations:r.elevations}),this.selectionDirty=!0,t++}catch(o){throw s.destroy(),o}}}}class a3{constructor(e){this.subscribers=new Set,U(typeof e?.tiles=="string"||typeof e?.tiles=="function","MVT source requires a tiles URL template or loader",TypeError),this.minTileZoom=e.minTileZoom??0,this.maxTileZoom=e.maxTileZoom??20,this.cache=new bu({maxCacheSize:e.maxCacheSize??64,cancelInvisibleRequests:!0,load:(t,i)=>this.loadTile(t,e,i),invalidate:()=>{for(const t of this.subscribers)t.invalidate()},onError:(t,i)=>console.warn("[l7] MVT tile load failed:",t,i)})}has(e){return this.cache.has(e)}get(e){return this.cache.get(e)}subscribe(e){const t={invalidate:e,visible:[]};return this.subscribers.add(t),{get visible(){return t.visible},request:(i,r)=>{if(!(!i.length&&!r.length&&!t.visible.length)){t.visible=[...i,...r],this.updateVisible();for(const s of i)this.cache.ensure(s)}},release:()=>{this.subscribers.delete(t),this.subscribers.size?this.updateVisible():this.cache.clear()}}}updateVisible(){this.cache.setVisible([...this.subscribers].flatMap(({visible:e})=>e))}async loadTile(e,{tiles:t,promoteId:i},r){const s=yr(e);let o;if(typeof t=="function")o=await t(s,r);else{const a=t.replace("{z}",String(s.z)).replace("{x}",String(s.x)).replace("{y}",String(s.y)),c=await fetch(a,{signal:r});U(c.ok,`HTTP ${c.status} ${c.statusText}`),o=await c.arrayBuffer()}return r.throwIfAborted(),o===null?new Map:NI(o instanceof Uint8Array?o:new Uint8Array(o),s,i)}}const vd=new WeakMap;function c3(n){let e=vd.get(n);return e||(e=new a3(n),vd.set(n,e)),e}class Vs{constructor(e){this.selections=new WeakMap,this.children=[],this.tileChildren=new Map,this.displayed=[],this.featureStates=new Map,this.featureHighlights=new Map,this.context=null,this.lastKey="",this.id=Ke(e,"mvt-layer"),this.visible=qe(e),this.pickable=kt(e),this.onHover=e.onHover,this.onClick=e.onClick,this.sourceLayers=e.sourceLayer?Array.isArray(e.sourceLayer)?e.sourceLayer:[e.sourceLayer]:void 0,this.options=e;const{point:t,line:i,polygon:r}=e,s=[t?.radius,t?.fill,t?.stroke,t?.strokeWidth,i?.stroke,i?.strokeWidth,r?.fill,r?.stroke,r?.strokeWidth];this.batchStyles=s.some(o=>typeof o=="function"||typeof o=="object"&&"field"in o),this.source=c3(e.data)}build(e){this.context=e,this.subscription??=this.source.subscribe(()=>this.context?.invalidate())}draw(e,t){const i=this.context;if(!i)return;const r=t,{minTileZoom:s,maxTileZoom:o}=this.source,a=Math.max(0,r.zoom)<s?[]:Do(r,o),c=this.selectTiles(a);this.subscription?.request(a.map(Te),c.map(Te));const l=c.map(Te).join("|");l!==this.lastKey&&(this.syncChildren({...i,viewport:t},c),this.displayed=c,this.lastKey=l);for(const u of this.children)u.layer.draw(e,t)}pick(e,t){for(let i=this.children.length-1;i>=0;i--){const r=this.children[i],s=r.layer.pick(e,t);if(s!==null)return r.offset+s}return null}getFeatureProperties(e){for(const t of this.children)if(e>=t.offset&&e<t.offset+t.data.length)return Xr(t.data,e-t.offset);return null}getFeatureId(e){const t=this.children.find(({offset:i,data:r})=>e>=i&&e<i+r.length);return t?.data.featureIds?.[e-t.offset]}setFeatureStates(e){this.setStates(e,!1)}setFeatureHighlights(e){this.setStates(e,!0)}setStates(e,t){const i=t?this.featureHighlights:this.featureStates,r=new Map;for(const[s,o]of e){if(typeof s!="string")continue;const a=o&&{...o,fill:Array.isArray(o.fill)?[...o.fill]:o.fill,stroke:Array.isArray(o.stroke)?[...o.stroke]:o.stroke};a?i.set(s,a):i.delete(s),r.set(s,a)}for(const{layer:s}of this.children)t?s.setFeatureHighlights(r):s.setFeatureStates(r)}destroy(){this.subscription?.release(),this.subscription=void 0,this.featureStates.clear(),this.featureHighlights.clear(),this.clearChildren(),this.context=null}inheritVisibleTiles(e){if(this.source!==e.source||!this.visible)return;const t=e.subscription?.visible;t?.length&&this.subscription?.request([],t)}releaseVisibleTiles(){this.subscription?.request([],[]),this.clearChildren()}clearChildren(){for(const e of this.children)e.layer.destroy();this.children=[],this.tileChildren.clear(),this.displayed=[],this.lastKey=""}selectTiles(e){const t=new Map,i=Math.max(0,Math.floor(this.source.minTileZoom));for(const r of e){let s=r;for(;s.z>i&&!this.source.has(Te(s));)s=En(s,s.z-1);const o=Te(s);if(this.source.has(o))t.set(o,s);else for(const a of this.displayed)a.z>r.z&&Te(En(a,r.z))===Te(r)&&t.set(Te(a),a)}return[...t.values()].filter(r=>{for(;r.z>i;)if(r=En(r,r.z-1),t.has(Te(r)))return!1;return!0})}syncChildren(e,t){if(this.batchStyles){const r={points:[],lines:[],polygons:[]};for(const s of t){const o=this.featuresForTile(Te(s));r.points.push(...o.points),r.lines.push(...o.lines),r.polygons.push(...o.polygons)}for(const s of this.children)s.layer.destroy();this.children=this.buildChildren(e,r,this.id)}else{const r=new Set(t.map(Te));for(const[s,o]of this.tileChildren)if(!r.has(s)){for(const a of o)a.layer.destroy();this.tileChildren.delete(s)}this.children=t.flatMap(s=>{const o=Te(s);let a=this.tileChildren.get(o);return a||(a=this.buildChildren(e,this.featuresForTile(o),`${this.id}-${o}`),this.tileChildren.set(o,a)),a}).sort((s,o)=>s.order-o.order)}let i=0;for(const r of this.children)r.offset=i,i+=r.data.length}featuresForTile(e){const t=this.source.get(e);let i=this.selections.get(t);if(!i){try{i=BI(t,this.sourceLayers,this.options.filter)}catch(r){console.warn("[l7] MVT tile feature selection failed:",this.id,e,r),i={points:[],lines:[],polygons:[]}}this.selections.set(t,i)}return i}buildChildren(e,t,i){const r=[],{opacity:s,point:o,line:a,polygon:c}=this.options,l={opacity:s,pickable:this.pickable},{polygons:u,lines:h,points:f}=t;if(u.length){const d=wi({type:"FeatureCollection",features:u}),p=new Nb(d,{...l,id:`${i}-polygons`,fill:c?.fill??"#1890ff",stroke:c?.stroke,strokeWidth:c?.strokeWidth});r.push({layer:p,data:d,offset:0,order:0})}if(h.length){const d=wi({type:"FeatureCollection",features:h}),p=new Kn(d,{...l,id:`${i}-lines`,strokeWidth:a?.strokeWidth??1,stroke:a?.stroke??"#1890ff"});r.push({layer:p,data:d,offset:0,order:1})}if(f.length){const d=wi({type:"FeatureCollection",features:f}),p=new Sb(d,{...l,id:`${i}-points`,radius:o?.radius??3,fill:o?.fill??"#1890ff",stroke:o?.stroke,strokeWidth:o?.strokeWidth});r.push({layer:p,data:d,offset:0,order:2})}try{for(const{layer:d}of r)d.setFeatureStates(this.featureStates),d.setFeatureHighlights(this.featureHighlights),d.build(e)}catch(d){for(const p of r)p.layer.destroy();throw d}return r}}class l3{constructor(e){this.pickable=!1,this.resources=new Ze,this.device=null,this.globe=!1,this.model=null,this.image=null,this.raster=null,this.id=Ke(e,"cog-layer"),this.visible=qe(e),this.input=e.data,this.maxSize=e.maxSize??2048,this.blockSize=e.blockSize,this.bounds=e.bounds,this.opacity=ze(e),this.analysis=e.analysis??(typeof this.input!="string"&&"bands"in this.input?{operation:"band",bands:[0]}:void 0)}async build({device:e,viewport:t},i){this.destroy();const{analysis:r,input:s}=this;let o=null,a;if(r){if(typeof s=="string")o=await dI(s,this.maxSize,r.bands,i,this.blockSize);else if("bands"in s){const c=r.bands.map(l=>s.bands[l]);U(c.every(Boolean),"Raster analysis band index is out of range"),o={...s,bands:c}}else U(!1,"Raster analysis requires a COG URL or raw band data");a=mI(o,r)}else a=typeof s=="string"?await fI(s,this.maxSize,i,this.blockSize):s;i?.throwIfAborted(),this.bounds&&(a={...a,bounds:this.bounds}),this.device=e,this.image=a,this.raster=o,this.buildModel(e,a,t)}buildModel(e,t,i){this.resources.destroy(),this.globe=i.projection==="globe";const r=i instanceof mt,s=fo(db(t.bounds),this.globe?64:1);this.model=r?Uc(e,this.resources,this.id,s,t,zI,HI):Uc(e,this.resources,this.id,s,t)}draw(e,t){const i=t.projection==="globe";if(this.device&&this.image&&i!==this.globe&&this.buildModel(this.device,this.image,t),!(!this.model||!this.image)){if(t instanceof mt){const r=this.image.bounds,s=(t.centerWorld[0]/512-.5)*360,o=Math.round((s-(r[0]+r[2])/2)/360)*360;for(const a of t.wrapLongitude?[o-360,o,o+360]:[0])po(this.model,e,t,this.opacity,{u_image_bounds:r,u_longitude_offset:a});return}po(this.model,e,t,this.opacity)}}pick(){return null}queryPixel([e,t]){if(!this.image)return null;const{bounds:[i,r,s,o],width:a,height:c,pixels:l}=this.image,u=e>=i&&e<=s?e:e-360*Math.round((e-(i+s)/2)/360);if(!(u>=i&&u<=s&&t>=r&&t<=o))return null;const h=Math.min(a-1,Math.floor(a*(u-i)/(s-i))),f=Math.min(c-1,Math.floor(c*(o-t)/(o-r))),d=f*a+h,p=d*4,m=[l[p],l[p+1],l[p+2],l[p+3]];if(!this.raster||!this.analysis)return{column:h,row:f,rgba:m};const g=this.raster.bands.map(v=>v[d]),y=ub(this.analysis.operation,g[0],g[1],this.raster.noData);return{column:h,row:f,rgba:m,bands:g,value:y}}destroy(){this.resources.destroy(),this.device=null,this.model=null,this.image=null,this.raster=null}}function u3(n,e,t,i){const r=n[3]+(e[3]-n[3])*t,s=(n[0]+(e[0]-n[0])*t)/r,o=(n[1]+(e[1]-n[1])*t)/r;return[(s+1)*i.width/2,(1-o)*i.height/2]}function h3(n,e,t,i,r,s,o,a){if(n.length<2)return!1;const c=d=>d-o*Math.floor(d/o),l=i instanceof mt&&i.pitch!==0?i:void 0;let u=i.project(n[0]),h=i.projectDepth?.(n[0])??0,f=l&&Br(l,n[0],0);for(let d=1;d<n.length;d++){let p=u,m=i.project(n[d]);const g=h,y=i.projectDepth?.(n[d])??0,v=f,b=l&&Br(l,n[d],0);if(u=m,h=y,f=b,Si(n[d-1],n[d],i))continue;let x=e[d-1],_=e[d],S=d===1,A=d===n.length-1;if(v&&b){const B=v[2]+v[3],N=b[2]+b[3];if(B<0&&N<0)continue;if(B<0||N<0){const D=B/(B-N),O=u3(v,b,D,i),C=x+(_-x)*D;B<0?(p=O,x=C,S=!1):(m=O,_=C,A=!1)}}const M=m[0]-p[0],L=m[1]-p[1],R=Math.hypot(M,L);if(R>0){const B=t[0]-p[0],N=t[1]-p[1],D=(B*M+N*L)/R,O=(B*L-N*M)/R,C=Math.max(0,Math.min(1,D/R)),I=F=>F*F+O*O<=r*r;if((D<0?S&&I(D):D>R?A&&I(D-R):Math.abs(O)<=r)&&g+(y-g)*C<=1){const F=_-x,T=Math.max(F,1e-6),E=(s-x)/T,V=D-E*R;if(E>=0&&E<=1&&V>0){if(I(V))return!0}else{const H=(c(s-x)-a)/T,fe=D-H*R;if(H>=0&&H<1&&fe<r){if(fe>=0||I(fe))return!0}else if(c(s-x-C*F)<=a)return!0}}}}return!1}const f3=new Float32Array([0,-1,1,-1,0,1,1,-1,1,1,0,1]),d3=`#version 300 es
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
${vt}
${wb}

${Mb}

void main(void) {
  if (crossesWrapCut(a_start, a_end)) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    return;
  }
  vec4 startClip = projectPosition(a_start, 0.0);
  vec4 endClip = projectPosition(a_end, 0.0);
  float startTime = a_start_time;
  float endTime = a_end_time;
  float startCap = a_start_cap;
  float endCap = a_end_cap;
  bool mercator = u_projection == 0.0;
  float startNear = startClip.z + startClip.w;
  float endNear = endClip.z + endClip.w;
  if (mercator && min(startNear, endNear) < 0.0) {
    if (max(startNear, endNear) < 0.0) {
      gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
      return;
    }
    // Clip position and time together before the perspective divide.
    float t = startNear / (startNear - endNear);
    vec4 clipped = mix(startClip, endClip, t);
    float clippedTime = mix(startTime, endTime, t);
    if (startNear < 0.0) {
      startClip = clipped;
      startTime = clippedTime;
      startCap = 0.0;
    } else {
      endClip = clipped;
      endTime = clippedTime;
      endCap = 0.0;
    }
  }
  vec3 startScreen = clipToScreen(startClip);
  vec3 endScreen = clipToScreen(endClip);
  vec2 s = startScreen.xy;
  vec2 e = endScreen.xy;
  vec2 dir = e - s;
  float lengthPx = length(dir);
  if (lengthPx < 1e-6) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    return;
  }
  vec2 unitDir = dir / lengthPx;
  vec2 incoming = dir;
  vec2 outgoing = dir;
  if (a_start_cap < 0.5 && !crossesWrapCut(a_previous, a_start) && (!mercator || startNear >= 0.0)) {
    vec4 previous = projectPosition(a_previous, 0.0);
    if (!mercator || previous.z + previous.w >= 0.0) incoming = s - clipToScreen(previous).xy;
  }
  if (a_end_cap < 0.5 && !crossesWrapCut(a_end, a_next) && (!mercator || endNear >= 0.0)) {
    vec4 next = projectPosition(a_next, 0.0);
    if (!mercator || next.z + next.w >= 0.0) outgoing = clipToScreen(next).xy - e;
  }
  float radius = a_width * 0.5 * u_dpr;
  float start = -radius * startCap;
  float end = lengthPx + radius * endCap;
  float along = mix(start, end, a_corner.x);
  vec2 from = a_corner.x == 0.0 ? incoming : dir;
  vec2 to = a_corner.x == 0.0 ? dir : outgoing;
  vec2 offset = lineJoin(from, to, unitDir, radius);
  vec2 pos = s + unitDir * along + a_corner.y * offset;
  gl_Position = screenToNdc(vec3(pos, mix(startScreen.z, endScreen.z, a_corner.x)));
  v_color = a_color;
  v_screen_position = pos;
  v_segment_start = s;
  v_segment_direction = unitDir;
  v_segment_length = lengthPx;
  v_segment_radius = radius;
  v_segment_start_time = startTime;
  v_segment_end_time = endTime;
  v_start_cap = startCap;
  v_end_cap = endCap;
}
`,p3=`#version 300 es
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
`;class m3{constructor(e,t={}){this.device=null,this.globe=!1,this.startedAt=performance.now(),this.resources=new Ze,this.model=null,this.invalidate=()=>{},this.id=Ke(t,"trips-layer"),this.data=e,this.visible=qe(t),this.pickable=kt(t),this.onHover=t.onHover,this.onClick=t.onClick,this.sourcePaths=k0(e),this.paths=this.sourcePaths,this.widths=We(e,t.strokeWidth??2),this.featureColors=un(e,t.stroke??"#1890ff",ze(t)),this.timestamps=jt(e,t.timestamps??{field:"timestamps",fallback:[]}).map(vI),this.pathTimes=this.timestamps;let i=1/0,r=-1/0;for(let s=0;s<this.paths.length;s++){U(this.paths[s].length===1,"TripsLayer only supports LineString geometry");const o=this.paths[s][0],a=this.timestamps[s];U(a.length===o.length,"trips.timestamps must match the number of path points");for(const c of a)i=Math.min(i,c),r=Math.max(r,c)}this.minTime=i,this.loopLength=Math.max(r-i,1e-6),this.trailLength=t.trailDuration??this.loopLength*.2,this.speed=t.speed??1,this.manualTime=t.currentTime}setTime(e){this.manualTime=e,this.invalidate()}build({device:e,viewport:t,invalidate:i}){this.invalidate=i,this.device=e,this.buildModel(e,t.projection==="globe")}buildModel(e,t){this.resources.destroy(),this.model=null,this.globe=t;const i=this.timestamps.slice();this.paths=t?this.sourcePaths.map(([g],y)=>{if(g.length<2)return[g];const v=[],b=this.timestamps[y],x=[];for(let _=1;_<g.length;_++)W0(g[_-1],g[_],(S,A)=>{v.push(S),x.push(b[_-1]+(b[_]-b[_-1])*A)});return v.push(g[g.length-1]),x.push(b[b.length-1]),i[y]=x,[v]}):this.sourcePaths,this.pathTimes=i;const r=this.paths.reduce((g,[y])=>g+Math.max(0,y.length-1),0);if(r===0)return;const s=new Float32Array(r*2),o=new Float32Array(r*2),a=new Float32Array(r*2),c=new Float32Array(r*2),l=new Float32Array(r*4),u=new Float32Array(r),h=new Float32Array(r),f=new Float32Array(r),d=new Float32Array(r),p=new Float32Array(r);let m=0;for(let g=0;g<this.paths.length;g++){const y=this.paths[g][0],v=i[g];for(let b=0;b<y.length-1;b++)s.set(y[Math.max(0,b-1)],m*2),o.set(y[b],m*2),a.set(y[b+1],m*2),c.set(y[Math.min(y.length-1,b+2)],m*2),l.set(this.featureColors.subarray(g*4,g*4+4),m*4),u[m]=this.widths[g],h[m]=v[b],f[m]=v[b+1],d[m]=b===0?1:0,p[m]=b===y.length-2?1:0,m++}this.model=this.resources.add(new ke(e,{id:this.id,vs:d3,fs:p3,topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_previous",stepMode:"instance",format:"float32x2"},{name:"a_start",stepMode:"instance",format:"float32x2"},{name:"a_end",stepMode:"instance",format:"float32x2"},{name:"a_next",stepMode:"instance",format:"float32x2"},{name:"a_corner",stepMode:"vertex",format:"float32x2"},{name:"a_color",stepMode:"instance",format:"float32x4"},{name:"a_width",stepMode:"instance",format:"float32"},{name:"a_start_time",stepMode:"instance",format:"float32"},{name:"a_end_time",stepMode:"instance",format:"float32"},{name:"a_start_cap",stepMode:"instance",format:"float32"},{name:"a_end_cap",stepMode:"instance",format:"float32"}],vertexCount:6,instanceCount:r,attributes:{a_previous:this.resources.add(e.createBuffer({data:s})),a_start:this.resources.add(e.createBuffer({data:o})),a_end:this.resources.add(e.createBuffer({data:a})),a_next:this.resources.add(e.createBuffer({data:c})),a_corner:this.resources.add(e.createBuffer({data:f3})),a_color:this.resources.add(e.createBuffer({data:l})),a_width:this.resources.add(e.createBuffer({data:u})),a_start_time:this.resources.add(e.createBuffer({data:h})),a_end_time:this.resources.add(e.createBuffer({data:f})),a_start_cap:this.resources.add(e.createBuffer({data:d})),a_end_cap:this.resources.add(e.createBuffer({data:p}))},parameters:rt}))}draw(e,t){const i=t.projection==="globe";if(this.device&&i!==this.globe&&this.buildModel(this.device,i),!this.model)return;const r=(performance.now()-this.startedAt)/1e3*this.speed,s=this.manualTime??this.minTime+r%this.loopLength;this.renderedTime=s;const o={..._t(t),u_current_time:s,u_loop_length:this.loopLength,u_trail_length:Math.max(this.trailLength,1e-6)};this.model.props.uniforms=o,this.model.draw(e),this.manualTime===void 0&&this.invalidate()}pick(e,t){if(this.renderedTime===void 0)return null;for(let i=this.paths.length-1;i>=0;i--){if(this.featureColors[i*4+3]===0)continue;const r=this.widths[i]*t.dpr/2;if(h3(this.paths[i][0],this.pathTimes[i],e,t,r,this.renderedTime,this.loopLength,Math.max(this.trailLength,1e-6)))return i}return null}destroy(){this.resources.destroy(),this.device=null,this.model=null,this.renderedTime=void 0,this.invalidate=()=>{}}}const g3=`#version 300 es
in vec2 a_pos;
in float a_elevation;
in float a_radius;
in vec4 a_color;
in vec3 a_corner;
in float a_shade;
out vec4 v_color;
uniform float u_elevation_scale;
${vt}
void main(void) {
  gl_Position = projectOffset(a_pos, vec3(a_corner.xy * a_radius, a_corner.z * a_elevation * u_elevation_scale));
  v_color = vec4(a_color.rgb * a_shade, a_color.a);
}
`,b3=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`;class ks{constructor(e,t={}){this.resources=new Ze,this.model=null,this.id=Ke(t,"column-layer"),this.elevationScale=new Cb(t),this.geometry=t.shape==="cylinder"?bI():gI(),this.data=e,this.visible=qe(t),this.pickable=kt(t),this.onHover=t.onHover,this.onClick=t.onClick,this.positions=Dn(e),this.elevations=We(e,t.elevation??100),this.radii=We(e,t.radius??50),this.colors=un(e,t.fill??"#1890ff",ze(t))}build({device:e,invalidate:t}){if(this.positions.length===0)return;this.resources.destroy(),this.invalidate=t;const i=this.geometry;this.model=this.resources.add(new ke(e,{id:this.id,vs:g3,fs:b3,topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_pos",stepMode:"instance",format:"float32x2"},{name:"a_elevation",stepMode:"instance",format:"float32"},{name:"a_radius",stepMode:"instance",format:"float32"},{name:"a_color",stepMode:"instance",format:"float32x4"},{name:"a_corner",stepMode:"vertex",format:"float32x3"},{name:"a_shade",stepMode:"vertex",format:"float32"}],vertexCount:i.shades.length,instanceCount:this.data.length,attributes:{a_pos:this.resources.add(e.createBuffer({data:this.positions})),a_elevation:this.resources.add(e.createBuffer({data:this.elevations})),a_radius:this.resources.add(e.createBuffer({data:this.radii})),a_color:this.resources.add(e.createBuffer({data:this.colors})),a_corner:this.resources.add(e.createBuffer({data:i.corners})),a_shade:this.resources.add(e.createBuffer({data:i.shades}))},parameters:{...rt,depthWriteEnabled:!0,depthCompare:"less-equal"}}))}draw(e,t){this.model&&(this.model.props.uniforms={..._t(t),u_elevation_scale:this.elevationScale.sample(this.invalidate)},this.model.draw(e))}pick(e,t){return this.pickDepth(e,t)?.featureIndex??null}pickDepth(e,t){if(!("viewProjectionMatrix"in t))return null;const i=this.geometry.shades.length,r=this.elevationScale.value;if(this.projectedMesh?.viewport!==t||this.projectedMesh.scale!==r){const l=new Float64Array(this.data.length*i*4),u=this.geometry.corners;for(let h=0;h<this.data.length;h++){const f=[this.positions[h*2],this.positions[h*2+1]],d=this.radii[h],p=this.elevations[h]*r;for(let m=0;m<i;m++){const g=m*3;l.set(Br(t,f,u[g+2]*p,u[g]*d,u[g+1]*d),(h*i+m)*4)}}this.projectedMesh={viewport:t,scale:r,vertices:l}}const{vertices:s}=this.projectedMesh,o=fu(e,t);let a=1/0,c=null;for(let l=this.data.length-1;l>=0;l--){const u=l*i*4;for(let h=0;h<i;h+=3){const f=Q0(s,u+h*4,o);f<a&&(a=f,c=l)}}return c===null?null:{featureIndex:c,depth:a}}destroy(){this.resources.destroy(),this.model=null,this.projectedMesh=void 0,this.invalidate=void 0}}class y3{constructor(e){this.pickable=!1,this.resources=new Ze,this.model=null,this.id=Ke(e,"terrain-layer"),this.visible=qe(e),this.input=e.data,this.elevationScale=e.elevationScale??1,this.maxSize=e.maxSize??128,this.image=e.image;const t=nt(e.fill??"#6c9f5d");this.color=[t[0],t[1],t[2],t[3]*ze(e)]}async build({device:e},t){this.resources.destroy();const i=typeof this.input=="string"?await pI(this.input,this.maxSize,t):this.input,r=yI(i),s=typeof this.image=="string"?await Jn(this.image,t):this.image;this.model=Db(e,this.resources,this.id,r,s)}draw(e,t){this.model&&Fb(this.model,e,t,this.elevationScale,this.color,!!this.image)}pick(){return null}destroy(){this.resources.destroy(),this.model=null}}class _u extends ke{windingPath;instanceMirrored=!1;sharedWinding=!1;skeletonWinding=!1;windingBatchBounds;mirrored=!1;baseline;reflectedParameters;get usesSkin(){return!!this.props.defines.HAS_SKIN}draw(e,t){return this.updateWinding(),super.draw(e,t)}drawIndirect(e,t,i=0,r){return this.updateWinding(),super.drawIndirect(e,t,i,r)}_getDrawParameters(){return this.mirrored?((this.baseline!==this.parameters||!this.reflectedParameters)&&(this.baseline=this.parameters,this.reflectedParameters={...this.parameters,frontFace:this.parameters.frontFace==="cw"?"ccw":"cw"}),this.reflectedParameters):this.parameters}updateWinding(){if(!this.windingPath)return;let e=this.instanceMirrored;const t=this.skeletonWinding||this.userData.gltfAnimatedCrowd?void 0:this.shaderInputs.getUniformValues().pbrProjection?.modelMatrix;if(t&&typeof t=="object"&&"length"in t&&t.length===16){const i=new Q(t).determinant()<0;e=e!==i}else if(!this.sharedWinding)for(const i of this.windingPath)i.matrix.determinant()<0&&(e=!e);this.mirrored!==e&&(this.mirrored=e,this.device.type!=="webgl"&&this._setPipelineNeedsUpdate("front face"))}}function v3(n){const e=new lT,i=n.extensions?.KHR_xmp_json_ld?.packets||[],r=[["asset",[n.asset]],["scene",n.scenes||[]],["node",n.nodes||[]],["mesh",n.meshes||[]],["material",n.materials||[]],["image",n.images||[]],["animation",n.animations||[]]];for(const[s,o]of r)o.forEach((a,c)=>{const l=a?.extensions?.KHR_xmp_json_ld;if(!l)return;const u=l.packet;if(!Number.isInteger(u)||u<0||u>=i.length)throw new Error(`glTF: invalid XMP packet index ${u}`);const h=i[u];if(!h||typeof h!="object"||Array.isArray(h))throw new Error(`glTF: invalid XMP packet ${u}`);e.set(s,c,h)});return e}const Ua="KHR_physics_rigid_bodies";function ci(n){if(!n||typeof n!="object"||Array.isArray(n))throw new Error("Expected joint object");return n}function Is(n,e){for(const t of Object.keys(n))if(!e.includes(t)&&!["extras","name"].includes(t))throw new Error(`Unsupported joint field: ${t}`)}function Pt(n){if(n!==void 0){if(typeof n!="number"||!Number.isFinite(n))throw new Error("Expected joint number");return n}}function Es(n){if(n===void 0)return[];if(!Array.isArray(n))throw new Error("Expected joint list");return n}function _3(n,e){const t=n.nodes??[],i=ci(n.extensions?.[Ua]??{}),r=Es(i.physicsJoints),s=[],o=[];for(const a of e.keys()){const c=t[a].extensions?.[Ua],l=c===void 0?void 0:ci(c).joint;if(l!==void 0)try{const u=ci(l);Is(u,["joint","connectedNode","enableCollision"]);const h=Pt(u.joint),f=Pt(u.connectedNode);if(h===void 0||!Number.isInteger(h)||!r[h]||f===void 0)throw new Error("Invalid joint reference");if(u.enableCollision!==void 0&&typeof u.enableCollision!="boolean")throw new Error("Invalid connected collision flag");const d=ci(r[h]);Is(d,["limits","drives"]);const p=e.get(a),m=e.get(f);if(!p||!m)throw new Error("Joint attachment must be in the selected scene");const g=[],y=[];for(const v of Es(d.limits)){const b=ci(v);if(Is(b,["linearAxes","angularAxes","min","max","stiffness","damping"]),b.linearAxes===void 0==(b.angularAxes===void 0))throw new Error("A limit needs exactly one axis kind");const x=Es(b.linearAxes??b.angularAxes).map(_=>{if(typeof _!="number")throw new Error("Invalid limit axis");return _});g.push({axes:x,angular:b.angularAxes!==void 0,minimum:Pt(b.min),maximum:Pt(b.max),stiffness:Pt(b.stiffness),damping:Pt(b.damping)})}for(const v of Es(d.drives)){const b=ci(v);if(Is(b,["type","mode","axis","maxForce","positionTarget","velocityTarget","stiffness","damping"]),!["linear","angular"].includes(String(b.type))||b.mode!=="force"&&b.mode!=="acceleration")throw new Error("Invalid drive type");if(b.positionTarget===void 0!=(b.stiffness===void 0)||b.velocityTarget===void 0!=(b.damping===void 0))throw new Error("Drive targets require matching response coefficients");const x=Pt(b.axis);if(x===void 0)throw new Error("Missing drive axis");y.push({angular:b.type==="angular",axis:x,mode:b.mode==="acceleration"?"acceleration":"force",maximumForce:Pt(b.maxForce),positionTarget:Pt(b.positionTarget),velocityTarget:Pt(b.velocityTarget),stiffness:Pt(b.stiffness),damping:Pt(b.damping)})}s.push({nodeIndex:a,connectedNodeIndex:f,jointIndex:h,joint:{id:t[a].name??`node-${a}`,first:p,second:m,limits:g,drives:y,collideConnected:u.enableCollision===!0}})}catch(u){o.push({code:"unsupported-or-invalid-joint",path:`/nodes/${a}/extensions/${Ua}/joint`,message:u instanceof Error?u.message:String(u)})}}return{declarations:s,issues:o}}const Fr=3;class xu{device;modules;_materialBindingNames;_materialModuleNames;constructor(e,t={}){this.device=e,this.modules=t.modules||[];const i=new Cl(Object.fromEntries(this.modules.map(r=>[r.name,r])));this._materialBindingNames=x3(i),this._materialModuleNames=S3(i)}createMaterial(e={}){return new w3(this.device,{...e,factory:this})}getBindingNames(){return Array.from(this._materialBindingNames)}ownsBinding(e){if(this._materialBindingNames.has(e))return!0;const t=Vb(e);return t?this._materialModuleNames.has(t):!1}ownsModule(e){return this._materialModuleNames.has(e)}getBindingsByGroup(e){return Object.keys(e).length>0?{[Fr]:e}:{}}}function Vb(n){return n.endsWith("Uniforms")?n.slice(0,-8):null}function x3(n){const e=new Set;for(const t of Object.values(n.modules))for(const i of t.bindingLayout||[])i.group===Fr&&e.add(i.name);return e}function S3(n){const e=new Set;for(const t of Object.values(n.modules))t.name&&t.bindingLayout?.some(i=>i.group===Fr&&i.name===t.name)&&e.add(t.name);return e}class w3 extends gt{id;metadata={};device;factory;shaderInputs;bindings={};_uniformStore;_bindGroupCacheToken={};_dynamicResourceGenerations={};constructor(e,t={}){super(),this.id=t.id||Mo("material"),this.device=e,this.factory=t.factory||new xu(e,{modules:t.modules||t.shaderInputs?.getModules()||[]});const i=Object.fromEntries((t.shaderInputs?.getModules()||this.factory.modules).map(r=>[r.name,r]));this.shaderInputs=t.shaderInputs||new Cl(i),this._uniformStore=new tc(this.device,this.shaderInputs.modules,{owner:this});for(const[r,s]of Object.entries(this.shaderInputs.modules))if(this.ownsModule(r)&&Tl(s)){const o=this._uniformStore.getManagedUniformBuffer(r);this.bindings[`${r}Uniforms`]=o}this.updateShaderInputs(),t.bindings&&this._replaceOwnedBindings(t.bindings)}clone(e={}){const t=this.factory.createMaterial({id:e.id,shaderInputs:e.shaderInputs,bindings:{...this.getResourceBindings(),...e.bindings}});return e.shaderInputs||t.setProps(this.shaderInputs.getUniformValues()),e.moduleProps&&t.setProps(e.moduleProps),t.metadata={...this.metadata},t.updateShaderInputs(),t}ownsBinding(e){return this.factory.ownsBinding(e)}ownsModule(e){return this.factory.ownsModule(e)}setProps(e){this.shaderInputs.setProps(e)}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e),this._setOwnedBindings(this.shaderInputs.getBindingValues())&&(this._bindGroupCacheToken={})}getResourceBindings(){const e={};for(const[t,i]of Object.entries(this.bindings))Vb(t)||(e[t]=i);return e}getBindings(e={bindings:[]}){this._syncDynamicResourceGenerations();const t={},i=t;for(const[r,s]of Object.entries(this.bindings))if(qn(s)){const o=um(e,r,{fallbackGroup:Fr}),a=o?s.resolveTextureBinding(o):null;a&&(i[r]=a)}else s instanceof Tt?i[r]=s.buffer:Ii(s)?i[r]=tm(s):i[r]=s;return this._syncDynamicResourceGenerations(),t}getBindingsByGroup(e={bindings:[]}){return this.factory.getBindingsByGroup(this.getBindings(e))}getBindGroupCacheKey(e){return this._syncDynamicResourceGenerations(),e===Fr?this._bindGroupCacheToken:null}getBindingsUpdateTimestamp(){let e=0;for(const t of Object.values(this.bindings))t instanceof Ri?e=Math.max(e,t.texture.updateTimestamp):t instanceof W||t instanceof ue||t instanceof wo||t instanceof Tt?e=Math.max(e,t.updateTimestamp):qn(t)?e=t.isReady?Math.max(e,t.updateTimestamp):1/0:Ii(t)&&(e=Math.max(e,(t.buffer instanceof Tt,t.buffer.updateTimestamp)));return e}_replaceOwnedBindings(e){this._setOwnedBindings(e)&&(this._bindGroupCacheToken={})}_setOwnedBindings(e){let t=!1;for(const[i,r]of Object.entries(e))r!==void 0&&this.ownsBinding(i)&&this.bindings[i]!==r&&(this.bindings[i]=r,t=!0);return t}_syncDynamicResourceGenerations(){const e={};let t=!1;for(const[i,r]of Object.entries(this.bindings)){const s=M3(r);s!==null&&(e[i]=s,this._dynamicResourceGenerations[i]!==s&&(t=!0))}Object.keys(e).length!==Object.keys(this._dynamicResourceGenerations).length&&(t=!0),this._dynamicResourceGenerations=e,t&&(this._bindGroupCacheToken={})}}function M3(n){return qn(n)?n.generation:MM(n)?.generation??null}function T3(n){return{scenes:n.scenes,bindings:A3(n)}}function A3(n){const{gltf:e,gltfNodeIndexToNodeMap:t}=n,i=[],r=e.skins||[],s=new Set;for(const o of n.scenes)o.preorderTraversal(a=>{a instanceof Le&&s.add(a)});for(const[o,a]of e.nodes.entries()){const c=a.skin;if(c===void 0||!a.mesh)continue;const l=kb(e,c),u=r[l],h=t.get(o);if(!u||!h||!s.has(h))continue;const f=u.joints.flatMap(_=>{const S=t.get(_);return S?[S]:[]});if(f.length!==u.joints.length)continue;const d=a.mesh,p=h.userData.gltfMesh,m=p instanceof Le?p:h.children.find(_=>_ instanceof Le&&_.id===(d.name||d.id));if(!(m instanceof Le))continue;const g=[];m.preorderTraversal(_=>{_ instanceof sn&&g.push(_)});const y=u.inverseBindMatrices?.value,v=new Float32Array(f.length*16),b=g.some(_=>_.userData.gltfLargeSkinPalette===!0)&&(n.device.type==="webgpu"||f.length>pn);let x;b&&(x=hT(n.device,h.id,v)),i.push({node:h,joints:f,...y instanceof Float32Array?{inverseBindMatrices:y}:{},jointMatrices:v,...x?{skinJointMatrices:x}:{},models:g})}return i}function kb(n,e){return typeof e=="number"?e:(n.skins||[]).findIndex(t=>{if(t===e||e.id&&t.id===e.id)return!0;if(t.joints.length!==e.joints?.length||!t.joints.every((i,r)=>i===e.joints?.[r]))return!1;if(typeof e.inverseBindMatrices=="number"){const i=n.accessors[e.inverseBindMatrices];return!t.inverseBindMatrices||t.inverseBindMatrices===i}return!0})}const C3=`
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
`,I3=`#version 300 es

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
`,E3=`#version 300 es
  out vec4 fragmentColor;

  void main(void) {
    vec3 pos = pbr_vPosition;
    fragmentColor = pbr_filterColor(vec4(1.0));
  }
`;function Su(n,e){const t=e.materialFactory||new xu(n,{modules:[Ml]}),i={...e.parsedPPBRMaterial.uniforms};delete i.camera,delete i.environmentIntensity,delete i.environmentRotation,delete i.environmentMipCount;const r=Object.fromEntries(Object.entries({...i,...e.parsedPPBRMaterial.bindings}).filter(([o,a])=>t.ownsBinding(o)&&N3(a))),s=t.createMaterial({id:e.id,bindings:r});return e.resourceOwner&&s.transferOwnershipTo(e.resourceOwner),s.setProps({pbrMaterial:i}),s}class L3 extends gt{}function R3(n,e){const t=new L3;try{return P3(n,e,t)}catch(i){throw t.destroy(),i}}function P3(n,e,t){const{id:i,geometry:r,parsedPPBRMaterial:s,vertexCount:o,modelOptions:a={},instanceMatrices:c,usesLargeSkinPalette:l=!1,morphTargets:u=[]}=e;if(e.publishedTransforms&&n.type!=="webgpu")throw new Error("Published transforms require WebGPU");const h=a.userData?.gltfAnimatedCrowd;if(h&&c)throw new Error("Nested glTF crowd instancing is unsupported");k.info(4,"createGLTFModel defines: ",s.defines)();const f={depthWriteEnabled:!0,depthCompare:"less",depthFormat:"depth24plus",cullMode:"back"},d={},p=[],m=[],g=[],y=e.scenegraphGPUAnimation,v=y?.layout||h?.gpuAnimation,b=!!v,x=!!(c||h||y);if(x)for(let z=0;z<4;z++){const j=new Float32Array((h?.capacity||c?.length||1)*4);c?.forEach((re,ae)=>{for(let pe=0;pe<4;pe++)j[ae*4+pe]=re[z*4+pe]}),y&&(j[z]=1);const K=`instanceModelMatrixCol${z}`,G=n.createBuffer({id:`${i||"gltf"}-${K}`,data:j,usage:W.VERTEX|W.COPY_DST});d[K]=G,p.push({name:K,format:"float32x4",stepMode:"instance"}),t.adopt(G),m.push(G),g.push(j)}const _=!!s.defines.HAS_SKIN,S=!!(l&&_&&!h&&!b),A=!!(h&&_&&!b);let M,L;h&&A&&(L=new Float32Array(h.capacity*h.jointsPerInstance*16),M=n.type==="webgpu"?n.createBuffer({id:`${i||"gltf"}-crowd-joint-matrices`,byteLength:L.byteLength,usage:W.STORAGE|W.COPY_DST}):n.createTexture({id:`${i||"gltf"}-crowd-joint-matrices`,format:"rgba32float",width:h.jointsPerInstance*4,height:h.capacity,usage:ue.SAMPLE|ue.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}}),t.adopt(M));const R=u.length,B=Math.floor((r.attributes.POSITION?.value.length||0)/3);let N,D,O;if(R>0&&B>0){const z=new Float32Array(R*3*B*4);for(const[j,K]of u.entries())for(const[G,re]of["POSITION","NORMAL","TANGENT"].entries()){const ae=K[re];if(!ae)continue;const pe=re==="TANGENT"&&ae.length===B*4?4:3;for(let xe=0;xe<B;xe++){const Ae=((j*3+G)*B+xe)*4,Ie=xe*pe;z[Ae]=ae[Ie]||0,z[Ae+1]=ae[Ie+1]||0,z[Ae+2]=ae[Ie+2]||0}}if(N=sc(n,`${i||"gltf"}-crowd-morph-targets`,z,B,R*3),t.adopt(N),!b){const j=Math.ceil(R/4),K=h?.capacity||1;D=new Float32Array(K*j*4),O=sc(n,`${i||"gltf"}-crowd-morph-weights`,D,j,K),t.adopt(O)}}const C=_&&(y?.jointCount||h?.jointsPerInstance)||0,I=sl(C,R),P=v?new yx(n,v,C,R,h?.capacity||1,i):void 0,F=P?.animationFrames;P&&(Object.assign(d,P.attributes),p.push(...P.bufferLayout),t.adopt(P));let T=C3;for(const[z,j]of[["CROWD_JOINTS_PER_INSTANCE",h?.jointsPerInstance||0],["CROWD_MORPH_VERTEX_COUNT",B],["CROWD_MORPH_TARGET_COUNT",R],["CROWD_ANIMATION_JOINT_COUNT",C],["CROWD_ANIMATION_FRAME_STRIDE",I]])T=T.replaceAll(`u32(${z})`,`u32(${j})`);const E={id:i,source:T,vs:I3,fs:E3,geometry:e.gpuGeometry??r,...e.gpuGeometry?{sourceGeometry:r}:{},topology:r.topology,vertexCount:o,modules:[Ml,Bw,...P||N?[Uw]:[],...e.publishedTransforms?[_T]:[]],...a,...x?{attributes:{...a.attributes,...d},bufferLayout:[...a.bufferLayout||[],...p],instanceCount:y?1:c?.length||0,isInstanced:!0}:{},defines:{...s.defines,...e.publishedTransforms?{HAS_PUBLISHED_TRANSFORMS:!0}:{},...a.defines,...x?{HAS_GLTF_INSTANCING:!0}:{},...A?{HAS_INSTANCED_SKIN:!0,CROWD_JOINTS_PER_INSTANCE:h.jointsPerInstance}:{},...S?{HAS_LARGE_SKIN:!0}:{},...P?.defines,...N?{HAS_INSTANCED_MORPH:!0,CROWD_MORPH_TARGET_COUNT:R}:{},...P||N?{CROWD_ANIMATION_JOINT_COUNT:C}:{}},parameters:{...f,...s.parameters,...a.parameters}};x&&n.type==="webgpu"&&E.source===T&&!E.modules?.some(z=>z.name===Vh.name)&&(E.modules=[...E.modules??[],Vh]);const V=e.material||Su(n,{id:i?`${i}-material`:void 0,parsedPPBRMaterial:s,resourceOwner:e.resourceOwner});E.material=V;const H=t.adopt(new _u(n,E)),fe={...s.uniforms,...a.uniforms,...s.bindings,...a.bindings},J=B3(H.shaderInputs.getModules(),V,fe);H.shaderInputs.setProps(J),e.publishedTransforms&&H.shaderInputs.setProps({publishedTransforms:{publishedBodyMatrices:e.publishedTransforms,bodyIndex:-1}}),M&&H.shaderInputs.setProps({skin:{jointMatrices:[],skinJointMatrices:M}}),(F||N||O)&&H.shaderInputs.setProps({gpuAnimation:{...P?.bindings,...N?{gpuMorphTargets:N}:{},...O?{gpuMorphWeights:O}:{}}});const le=new sn({owner:e.nodeOwner,gpuAnimation:P,model:H,bounds:e.bounds,instanceMatrices:c});return le.userData.gltfLargeSkinPalette=S,D&&O&&!h&&(le.userData.morphWeightTransport={values:D,data:O,packedTargetCount:Math.ceil(R/4)}),h&&(le.userData.gltfAnimatedCrowd={transformBuffers:m,transformColumns:g,skinJointMatrices:M,jointMatrices:L,jointsPerInstance:h.jointsPerInstance,morphTargetCount:R,morphTargetData:N,morphWeights:D,morphWeightData:O,animationFrames:F,animationFrameValues:P?.animationFrameValues,animationFrameStride:I,animationJointCount:C,animationParameters:P?.animationParameters,animationParameterBuffer:P?.animationParameterBuffer,animationBlend:P?.animationBlend,animationBlendBuffer:P?.animationBlendBuffer}),le.takeOwnershipOf(H),le.takeOwnershipOf(t),le}function N3(n){return n instanceof W||n instanceof Al||n instanceof Ti||n instanceof ue||n instanceof Ri}function B3(n,e,t){const i=new Map;for(const s of n){for(const o of Object.keys(s.uniformTypes||{}))i.set(o,s.name);for(const o of s.bindingLayout||[])i.set(o.name,s.name)}const r={};for(const[s,o]of Object.entries(t)){if(o===void 0)continue;const a=i.get(s);!a||e.ownsModule(a)||(r[a]||={},r[a][s]=o)}return r}function O3(n,e){const t=e.extensions?.EXT_mesh_gpu_instancing?.attributes;if(!t||typeof t!="object")return null;const i={};let r;for(const[o,a]of Object.entries(t)){const c=typeof a=="number"?n.accessors[a]:a;if(!c||!ArrayBuffer.isView(c.value))throw new Error(`Invalid glTF instance accessor for ${o}`);if(r!==void 0&&c.count!==r)throw new Error("glTF instance attributes must have matching accessor counts");r=c.count,i[o]={value:c.value,size:c.components||D3(c.type),count:c.count,normalized:!!c.normalized}}const s=[];for(let o=0;o<(r||0);o++){const a=Va(i.TRANSLATION,o,[0,0,0]),c=Va(i.ROTATION,o,[0,0,0,1]),l=Va(i.SCALE,o,[1,1,1]),u=Math.hypot(...c);if(u>0)for(let h=0;h<c.length;h++)c[h]/=u;s.push(new Q().translate(a).multiplyRight(new Q().fromQuaternion(c)).scale(l))}return{matrices:s,attributes:i}}function Va(n,e,t){if(!n)return[...t];const i=n.value;return t.map((r,s)=>{const o=i[e*n.size+s];return o===void 0?r:n.normalized?n.value instanceof Int8Array?Math.max(o/127,-1):n.value instanceof Int16Array?Math.max(o/32767,-1):n.value instanceof Uint8Array?o/255:n.value instanceof Uint16Array?o/65535:o:o})}function D3(n){switch(n){case"VEC2":return 2;case"VEC3":return 3;case"VEC4":return 4;default:return 1}}function _d(n,e){const{matrices:t,attributes:i}=n,r=t.length>0&&t[0].determinant()<0;if(t.every(c=>c.determinant()<0===r))return[n];const s=[],o=[[],[]];let a=-1;for(const[c,l]of t.entries()){const u=+(l.determinant()<0);e?(u!==a&&s.push([]),s[s.length-1].push(c)):(o[u].length||s.push(o[u]),o[u].push(c)),a=u}return s.map(c=>({matrices:c.map(l=>t[l]),sourceIndices:c,attributes:Object.fromEntries(Object.entries(i).map(([l,u])=>{const h=u.value,f=h.slice(0,c.length*u.size);for(const[d,p]of c.entries())f.set(h.subarray(p*u.size,(p+1)*u.size),d*u.size);return[l,{...u,count:c.length,value:f}]}))}))}const wu=[Ge("baseColor","pbr_baseColorSampler","baseColorTexture",["pbrMetallicRoughness","baseColorTexture"]),Ge("metallicRoughness","pbr_metallicRoughnessSampler","metallicRoughnessTexture",["pbrMetallicRoughness","metallicRoughnessTexture"]),Ge("normal","pbr_normalSampler","normalTexture",["normalTexture"]),Ge("occlusion","pbr_occlusionSampler","occlusionTexture",["occlusionTexture"]),Ge("emissive","pbr_emissiveSampler","emissiveTexture",["emissiveTexture"]),Ge("specularColor","pbr_specularColorSampler","KHR_materials_specular.specularColorTexture",["extensions","KHR_materials_specular","specularColorTexture"]),Ge("specularIntensity","pbr_specularIntensitySampler","KHR_materials_specular.specularTexture",["extensions","KHR_materials_specular","specularTexture"]),Ge("transmission","pbr_transmissionSampler","KHR_materials_transmission.transmissionTexture",["extensions","KHR_materials_transmission","transmissionTexture"]),Ge("thickness","pbr_thicknessSampler","KHR_materials_volume.thicknessTexture",["extensions","KHR_materials_volume","thicknessTexture"]),Ge("clearcoat","pbr_clearcoatSampler","KHR_materials_clearcoat.clearcoatTexture",["extensions","KHR_materials_clearcoat","clearcoatTexture"]),Ge("clearcoatRoughness","pbr_clearcoatRoughnessSampler","KHR_materials_clearcoat.clearcoatRoughnessTexture",["extensions","KHR_materials_clearcoat","clearcoatRoughnessTexture"]),Ge("clearcoatNormal","pbr_clearcoatNormalSampler","KHR_materials_clearcoat.clearcoatNormalTexture",["extensions","KHR_materials_clearcoat","clearcoatNormalTexture"]),Ge("sheenColor","pbr_sheenColorSampler","KHR_materials_sheen.sheenColorTexture",["extensions","KHR_materials_sheen","sheenColorTexture"]),Ge("sheenRoughness","pbr_sheenRoughnessSampler","KHR_materials_sheen.sheenRoughnessTexture",["extensions","KHR_materials_sheen","sheenRoughnessTexture"]),Ge("iridescence","pbr_iridescenceSampler","KHR_materials_iridescence.iridescenceTexture",["extensions","KHR_materials_iridescence","iridescenceTexture"]),Ge("iridescenceThickness","pbr_iridescenceThicknessSampler","KHR_materials_iridescence.iridescenceThicknessTexture",["extensions","KHR_materials_iridescence","iridescenceThicknessTexture"]),Ge("anisotropy","pbr_anisotropySampler","KHR_materials_anisotropy.anisotropyTexture",["extensions","KHR_materials_anisotropy","anisotropyTexture"]),Ge("bump","pbr_bumpSampler","EXT_materials_bump.bumpTexture",["extensions","EXT_materials_bump","bumpTexture"]),Ge("diffuseTransmission","pbr_diffuseTransmissionSampler","KHR_materials_diffuse_transmission.diffuseTransmissionTexture",["extensions","KHR_materials_diffuse_transmission","diffuseTransmissionTexture"]),Ge("diffuseTransmissionColor","pbr_diffuseTransmissionColorSampler","KHR_materials_diffuse_transmission.diffuseTransmissionColorTexture",["extensions","KHR_materials_diffuse_transmission","diffuseTransmissionColorTexture"]),Ge("multiscatterColor","pbr_multiscatterColorSampler","KHR_materials_volume_scatter.multiscatterColorTexture",["extensions","KHR_materials_volume_scatter","multiscatterColorTexture"])],F3=new Map(wu.map(n=>[n.slot,n]));function Ge(n,e,t,i){return{slot:n,binding:e,displayName:t,pathSegments:i,colorSpace:n==="baseColor"||n==="emissive"||n==="specularColor"||n==="sheenColor"||n==="diffuseTransmissionColor"||n==="multiscatterColor"?"srgb":"linear",uvSetUniform:`${n}UVSet`,uvTransformUniform:`${n}UVTransform`}}function U3(){return wu}function Mu(n){const e=F3.get(n);if(!e)throw new Error(`Unknown PBR texture transform slot ${n}`);return e}function Fo(n){const e=n?.extensions?.KHR_texture_transform;return{offset:e?.offset?[e.offset[0],e.offset[1]]:[0,0],rotation:e?.rotation??0,scale:e?.scale?[e.scale[0],e.scale[1]]:[1,1]}}function Gi(n){return n?.extensions?.KHR_texture_transform?.texCoord??n?.texCoord??0}function V3(n){if(n[0]==="extensions"&&n[1]==="KHR_materials_scatter"){const e=n[2]==="scatterStrengthTexture"?"diffuseTransmission":n[2]==="multiscatterColorTexture"?"multiscatterColor":null;if(e&&n.length===3)return{...Mu(e),pathSegments:n}}return wu.find(e=>e.pathSegments.length===n.length&&e.pathSegments.every((t,i)=>n[i]===t))||null}function k3(n,e){$(n.lightmaps.length>0);const t=new Set;for(const i of n.lightmaps)$(Number.isInteger(i.primitive)&&i.primitive>=0&&i.primitive<e),$(!t.has(i.primitive)),t.add(i.primitive)}function xd(n,e={}){const t=n.intensity??1,i=e.intensity??1;$(Number.isFinite(t)&&t>=0),$(Number.isFinite(i)&&i>=0);const r=new jn(Tr({offset:e.offset??[0,0],rotation:e.rotation??0,scale:e.scale??[1,1]})),s=Tr(Fo(n.lightmapTexture));return{textureIndex:n.lightmapTexture.index,texCoord:Gi(n.lightmapTexture),transform:r.multiplyRight(s),intensity:t*i}}function G3(n){const e=["_LIGHTMAP_OFFSET","_LIGHTMAP_SCALE","_LIGHTMAP_ROTATION","_LIGHTMAP_INTENSITY"];if(!e.some(i=>n.attributes[i]))return null;const t=[2,2,1,1];for(const[i,r]of e.entries()){const s=n.attributes[r];s&&($(s.value instanceof Float32Array&&!s.normalized),$(s.size===t[i]),$(s.count===n.matrices.length),$(s.value.length===s.count*s.size),$(s.value.every(o=>Number.isFinite(o)&&(r!=="_LIGHTMAP_INTENSITY"||o>=0))))}return n.matrices.map((i,r)=>{const s=n.attributes._LIGHTMAP_OFFSET?.value,o=n.attributes._LIGHTMAP_SCALE?.value,a=n.attributes._LIGHTMAP_ROTATION?.value,c=n.attributes._LIGHTMAP_INTENSITY?.value;return{offset:s?[s[r*2],s[r*2+1]]:[0,0],scale:o?[o[r*2],o[r*2+1]]:[1,1],rotation:a?.[r]??0,intensity:c?.[r]??1}})}var ve;(function(n){n[n.POINTS=0]="POINTS",n[n.LINES=1]="LINES",n[n.LINE_LOOP=2]="LINE_LOOP",n[n.LINE_STRIP=3]="LINE_STRIP",n[n.TRIANGLES=4]="TRIANGLES",n[n.TRIANGLE_STRIP=5]="TRIANGLE_STRIP",n[n.TRIANGLE_FAN=6]="TRIANGLE_FAN",n[n.ONE=1]="ONE",n[n.SRC_ALPHA=770]="SRC_ALPHA",n[n.ONE_MINUS_SRC_ALPHA=771]="ONE_MINUS_SRC_ALPHA",n[n.FUNC_ADD=32774]="FUNC_ADD",n[n.LINEAR=9729]="LINEAR",n[n.NEAREST=9728]="NEAREST",n[n.NEAREST_MIPMAP_NEAREST=9984]="NEAREST_MIPMAP_NEAREST",n[n.LINEAR_MIPMAP_NEAREST=9985]="LINEAR_MIPMAP_NEAREST",n[n.NEAREST_MIPMAP_LINEAR=9986]="NEAREST_MIPMAP_LINEAR",n[n.LINEAR_MIPMAP_LINEAR=9987]="LINEAR_MIPMAP_LINEAR",n[n.TEXTURE_MAG_FILTER=10240]="TEXTURE_MAG_FILTER",n[n.TEXTURE_MIN_FILTER=10241]="TEXTURE_MIN_FILTER",n[n.TEXTURE_WRAP_S=10242]="TEXTURE_WRAP_S",n[n.TEXTURE_WRAP_T=10243]="TEXTURE_WRAP_T",n[n.REPEAT=10497]="REPEAT",n[n.CLAMP_TO_EDGE=33071]="CLAMP_TO_EDGE",n[n.MIRRORED_REPEAT=33648]="MIRRORED_REPEAT",n[n.UNPACK_FLIP_Y_WEBGL=37440]="UNPACK_FLIP_Y_WEBGL"})(ve||(ve={}));function $3(n){switch(n){case ve.POINTS:return"point-list";case ve.LINES:return"line-list";case ve.LINE_STRIP:return"line-strip";case ve.TRIANGLES:return"triangle-list";case ve.TRIANGLE_STRIP:return"triangle-strip";default:throw new Error(String(n))}}function z3(n,e,t){if(n!==ve.LINE_LOOP&&n!==ve.TRIANGLE_FAN)return{topology:$3(n)};const i=e?.length??t,r=n===ve.LINE_LOOP?i>=2?i*2:0:i>=3?(i-2)*3:0,s=e instanceof Uint32Array||!e&&t>65536?Uint32Array:Uint16Array,o=new s(r),a=c=>e?.[c]??c;if(n===ve.LINE_LOOP){for(let c=0;c<i;c++)o[c*2]=a(c),o[c*2+1]=a((c+1)%i);return{topology:"line-list",indices:o}}for(let c=0;c<i-2;c++)o[c*3]=a(0),o[c*3+1]=a(c+1),o[c*3+2]=a(c+2);return{topology:"triangle-list",indices:o}}function H3(n){const{diffuseTexture:e,specularTexture:t,brdfLUTTexture:i}=n;return $(!e.destroyed&&!t.destroyed&&!i.destroyed&&e.device===t.device&&e.device===i.device&&e.dimension==="cube"&&t.dimension==="cube"&&i.dimension==="2d"),{pbr_diffuseEnvSampler:e,pbr_specularEnvSampler:t,pbr_brdfLUT:i}}function j3(n){return{environmentIntensity:n.intensity??1,environmentRotation:n.rotation??0,environmentMipCount:n.specularTexture.mipLevels}}function W3(n={}){const e=n.wrapS??n.parameters?.[ve.TEXTURE_WRAP_S],t=n.wrapT??n.parameters?.[ve.TEXTURE_WRAP_T],i=n.magFilter??n.parameters?.[ve.TEXTURE_MAG_FILTER],r=n.minFilter??n.parameters?.[ve.TEXTURE_MIN_FILTER],s=Sd(e),o=Sd(t),a=K3(i);return{...s?{addressModeU:s}:{},...o?{addressModeV:o}:{},...a?{magFilter:a}:{},...q3(r)}}function Sd(n){switch(n){case ve.CLAMP_TO_EDGE:return"clamp-to-edge";case ve.REPEAT:return"repeat";case ve.MIRRORED_REPEAT:return"mirror-repeat";default:return}}function K3(n){switch(n){case ve.NEAREST:return"nearest";case ve.LINEAR:return"linear";default:return}}function q3(n){switch(n){case ve.NEAREST:return{minFilter:"nearest"};case ve.LINEAR:return{minFilter:"linear"};case ve.NEAREST_MIPMAP_NEAREST:return{minFilter:"nearest",mipmapFilter:"nearest"};case ve.LINEAR_MIPMAP_NEAREST:return{minFilter:"linear",mipmapFilter:"nearest"};case ve.NEAREST_MIPMAP_LINEAR:return{minFilter:"nearest",mipmapFilter:"linear"};case ve.LINEAR_MIPMAP_LINEAR:return{minFilter:"linear",mipmapFilter:"linear"};default:return{}}}const X3={NORMAL:["NORMAL","normals"],TANGENT:["TANGENT"],TEXCOORD_0:["TEXCOORD_0","texCoords"],TEXCOORD_1:["TEXCOORD_1","texCoords1"],JOINTS_0:["JOINTS_0"],WEIGHTS_0:["WEIGHTS_0"],JOINTS_1:["JOINTS_1"],WEIGHTS_1:["WEIGHTS_1"],COLOR_0:["COLOR_0","colors"]};function Y3(n){return"specularTexture"in n}function Z3(n,e,t,i){const r={defines:{MANUAL_SRGB:!0},bindings:{},uniforms:{camera:[0,0,0],metallicRoughnessValues:[1,1]},parameters:{},glParameters:{},textureCache:i.textureCache,textureOwner:i.textureOwner,generatedTextures:[]};r.defines.USE_TEX_LOD=!0;const{imageBasedLightingEnvironment:s}=i;if(s&&(Y3(s)?(Object.assign(r.bindings,H3(s)),Object.assign(r.uniforms,j3(s)),r.defines.USE_SCENE_ENVIRONMENT=!0):(r.bindings.pbr_diffuseEnvSampler=s.diffuseEnvSampler.texture,r.bindings.pbr_specularEnvSampler=s.specularEnvSampler.texture,r.bindings.pbr_brdfLUT=s.brdfLutTexture.texture),r.uniforms.IBLenabled=!0,r.uniforms.scaleIBLAmbient=[1,1]),i?.pbrDebug&&(r.defines.PBR_DEBUG=!0,r.uniforms.scaleDiffBaseMR=[0,0,0,0],r.uniforms.scaleFGDSpec=[0,0,0,0]),Mt(t,"NORMAL")&&(r.defines.HAS_NORMALS=!0),Mt(t,"TANGENT")&&i?.useTangents&&(r.defines.HAS_TANGENTS=!0),Mt(t,"TEXCOORD_0")&&(r.defines.HAS_UV=!0),Mt(t,"TEXCOORD_1")&&(r.defines.HAS_UV_1=!0),Mt(t,"JOINTS_0")&&Mt(t,"WEIGHTS_0")&&(r.defines.HAS_SKIN=!0),r.defines.HAS_SKIN&&Mt(t,"JOINTS_1")&&Mt(t,"WEIGHTS_1")&&(r.defines.HAS_SKIN_1=!0),Mt(t,"COLOR_0")&&(r.defines.HAS_COLORS=!0),i?.imageBasedLightingEnvironment&&(r.defines.USE_IBL=!0),i?.lights&&(r.defines.USE_LIGHTS=!0),e){if(i.validateAttributes!==!1){J3(e,t);const o=e.extensions?.KHR_lightmap;if(o&&i.validateLightmapAttributes!==!1){const a=Gi(o.lightmapTexture);$((a===0||a===1)&&Mt(t,a===0?"TEXCOORD_0":"TEXCOORD_1"))}}i.transmissionFramebuffer&&e.extensions?.KHR_materials_transmission&&(r.defines.USE_TRANSMISSION_FRAMEBUFFER=!0),eL(n,e,r,t,i.gltf,i.materialResourcesOnly)}return r}function J3(n,e){const t=wd(n,0);t.length>0&&!Mt(e,"TEXCOORD_0")&&k.warn(`glTF material uses ${t.join(", ")} but primitive is missing TEXCOORD_0; textured shading will sample the default UV coordinates`)();const i=wd(n,1);if(i.length>0&&!Mt(e,"TEXCOORD_1")&&k.warn(`glTF material uses ${i.join(", ")} with TEXCOORD_1 but primitive is missing TEXCOORD_1; those textures will be skipped`)(),!!(n.unlit||n.extensions?.KHR_materials_unlit)||Mt(e,"NORMAL"))return;const s=n.normalTexture?"lit PBR shading with normalTexture":"lit PBR shading";k.warn(`glTF primitive is missing NORMAL while using ${s}; shading will fall back to geometric normals`)()}function wd(n,e){const t=[];for(const i of U3()){const r=Q3(n,i.pathSegments);r&&Gi(r)===e&&t.push(i.displayName)}return t}function Mt(n,e){return X3[e].some(t=>!!n[t])}function Q3(n,e){let t=n;for(const i of e)if(t=t?.[i],!t)return null;return t}function eL(n,e,t,i,r,s=!1){if(t.parameters.cullMode=e.doubleSided?"none":"back",t.defines.DOUBLE_SIDED=!!e.doubleSided,t.uniforms.unlit=!!(e.unlit||e.extensions?.KHR_materials_unlit),e.pbrMetallicRoughness&&iL(n,e.pbrMetallicRoughness,t,i,r),e.normalTexture){Ve(n,e.normalTexture,"pbr_normalSampler",t,{featureOptions:{define:"HAS_NORMALMAP",enabledUniformName:"normalMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"normal"});const{scale:o=1}=e.normalTexture;t.uniforms.normalScale=o}if(e.occlusionTexture){Ve(n,e.occlusionTexture,"pbr_occlusionSampler",t,{featureOptions:{define:"HAS_OCCLUSIONMAP",enabledUniformName:"occlusionMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"occlusion"});const{strength:o=1}=e.occlusionTexture;t.uniforms.occlusionStrength=o}switch(t.uniforms.emissiveFactor=e.emissiveFactor||[0,0,0],e.emissiveTexture&&Ve(n,e.emissiveTexture,"pbr_emissiveSampler",t,{featureOptions:{define:"HAS_EMISSIVEMAP",enabledUniformName:"emissiveMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"emissive"}),rL(n,e.extensions,t,r,i,s),e.alphaMode||"OPAQUE"){case"OPAQUE":t.defines.ALPHA_OPAQUE=!0;break;case"MASK":{const{alphaCutoff:o=.5}=e;t.defines.ALPHA_CUTOFF=!0,t.uniforms.alphaCutoffEnabled=!0,t.uniforms.alphaCutoff=o;break}case"BLEND":t.uniforms.alphaBlendEnabled=!0,k.warn("glTF BLEND alphaMode might not work well because it requires mesh sorting")(),tL(t);break}}function tL(n){n.parameters.blend=!0,n.parameters.depthWriteEnabled=!1,n.parameters.blendColorOperation="add",n.parameters.blendColorSrcFactor="src-alpha",n.parameters.blendColorDstFactor="one-minus-src-alpha",n.parameters.blendAlphaOperation="add",n.parameters.blendAlphaSrcFactor="one",n.parameters.blendAlphaDstFactor="one-minus-src-alpha",n.glParameters.blend=!0,n.glParameters.depthMask=!1,n.glParameters.blendEquation=ve.FUNC_ADD,n.glParameters.blendFunc=[ve.SRC_ALPHA,ve.ONE_MINUS_SRC_ALPHA,ve.ONE,ve.ONE_MINUS_SRC_ALPHA]}function nL(n){n.parameters.blend=!0,n.parameters.depthWriteEnabled=!1,n.parameters.blendColorOperation="add",n.parameters.blendColorSrcFactor="one",n.parameters.blendColorDstFactor="one-minus-src-alpha",n.parameters.blendAlphaOperation="add",n.parameters.blendAlphaSrcFactor="one",n.parameters.blendAlphaDstFactor="one-minus-src-alpha",n.glParameters.blend=!0,n.glParameters.depthMask=!1,n.glParameters.blendEquation=ve.FUNC_ADD,n.glParameters.blendFunc=[ve.ONE,ve.ONE_MINUS_SRC_ALPHA,ve.ONE,ve.ONE_MINUS_SRC_ALPHA]}function iL(n,e,t,i,r){e.baseColorTexture&&Ve(n,e.baseColorTexture,"pbr_baseColorSampler",t,{featureOptions:{define:"HAS_BASECOLORMAP",enabledUniformName:"baseColorMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"baseColor"}),t.uniforms.baseColorFactor=e.baseColorFactor||[1,1,1,1],e.metallicRoughnessTexture&&Ve(n,e.metallicRoughnessTexture,"pbr_metallicRoughnessSampler",t,{featureOptions:{define:"HAS_METALROUGHNESSMAP",enabledUniformName:"metallicRoughnessMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"metallicRoughness"});const{metallicFactor:s=1,roughnessFactor:o=1}=e;t.uniforms.metallicRoughnessValues=[s,o]}function rL(n,e,t,i,r={},s=!1){if(!e)return;const o=e.KHR_lightmap;if(o){const c=o.intensity??1;$(Number.isFinite(c)&&c>=0),t.uniforms.lightmapIntensity=c,t.uniforms.lightmapUVSet=Gi(o.lightmapTexture),t.uniforms.lightmapUVTransform=new jn(Tr(Fo(o.lightmapTexture))),!s&&Object.keys(r).length>0&&Ve(n,o.lightmapTexture,"pbr_lightmapSampler",t,{gltf:i,attributes:r,featureOptions:{define:"HAS_LIGHTMAP",enabledUniformName:"lightmapMapEnabled"}})}sL(e)&&(t.defines.USE_MATERIAL_EXTENSIONS=!0),oL(n,e.KHR_materials_specular,t,i,r),aL(e.KHR_materials_ior,t),lL(n,e.EXT_materials_bump,t,i,r),cL(n,e.KHR_materials_transmission,t,i,r),Md(n,e.KHR_materials_diffuse_transmission,t,i,r),uL(n,e.KHR_materials_volume,t,i,r),Td(n,e.KHR_materials_volume_scatter,e.KHR_materials_volume,t,i,r);const a=e.KHR_materials_scatter;if(a&&e.KHR_materials_transmission){a.scatterStrengthTexture&&Md(n,{diffuseTransmissionTexture:a.scatterStrengthTexture},t,i,r),$(!e.KHR_materials_unlit&&!e.KHR_materials_diffuse_transmission&&!e.KHR_materials_pbrSpecularGlossiness);const c=a.scatterStrengthFactor??0,l=a.scatterAnisotropy??0;$(Number.isFinite(c)&&c>=0&&c<=1),$(Number.isFinite(l)&&l>-1&&l<1),t.defines.HAS_MATERIAL_SCATTER=!0,t.uniforms.scatterStrengthFactor=c,Td(n,a,{},t,i,r),t.uniforms.scatterAnisotropy=l,t.uniforms.multiscatterColorFactor=a.multiscatterColorFactor??a.multiscatterColor??[1,1,1]}hL(e.KHR_materials_dispersion,t),fL(n,e.KHR_materials_clearcoat,t,i,r),dL(n,e.KHR_materials_sheen,t,i,r),pL(n,e.KHR_materials_iridescence,t,i,r),mL(n,e.KHR_materials_anisotropy,t,i,r),gL(e.KHR_materials_emissive_strength,t)}function sL(n){return!!(n.KHR_materials_specular||n.KHR_materials_ior||n.EXT_materials_bump||n.KHR_materials_transmission||n.KHR_materials_diffuse_transmission||n.KHR_materials_volume||n.KHR_materials_volume_scatter||n.KHR_materials_dispersion||n.KHR_materials_clearcoat||n.KHR_materials_sheen||n.KHR_materials_iridescence||n.KHR_materials_anisotropy)}function oL(n,e,t,i,r={}){e&&(e.specularColorFactor&&(t.uniforms.specularColorFactor=e.specularColorFactor),e.specularFactor!==void 0&&(t.uniforms.specularIntensityFactor=e.specularFactor),e.specularColorTexture&&Ve(n,e.specularColorTexture,"pbr_specularColorSampler",t,{featureOptions:{define:"HAS_SPECULARCOLORMAP",enabledUniformName:"specularColorMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"specularColor"}),e.specularTexture&&Ve(n,e.specularTexture,"pbr_specularIntensitySampler",t,{featureOptions:{define:"HAS_SPECULARINTENSITYMAP",enabledUniformName:"specularIntensityMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"specularIntensity"}))}function aL(n,e){n?.ior!==void 0&&(e.uniforms.ior=n.ior)}function cL(n,e,t,i,r={}){e&&(e.transmissionFactor!==void 0&&(t.uniforms.transmissionFactor=e.transmissionFactor),e.transmissionTexture&&Ve(n,e.transmissionTexture,"pbr_transmissionSampler",t,{featureOptions:{define:"HAS_TRANSMISSIONMAP",enabledUniformName:"transmissionMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"transmission"}),!t.defines.USE_TRANSMISSION_FRAMEBUFFER&&((e.transmissionFactor??0)>0||e.transmissionTexture)&&(k.warn("KHR_materials_transmission uses a premultiplied-alpha blending approximation and may require mesh sorting")(),nL(t)))}function lL(n,e,t,i,r={}){e&&(t.uniforms.bumpFactor=Math.max(e.bumpFactor??1,0),e.bumpTexture&&Ve(n,e.bumpTexture,"pbr_bumpSampler",t,{featureOptions:{define:"HAS_BUMPMAP",enabledUniformName:"bumpMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"bump"}))}function Md(n,e,t,i,r={}){e&&(t.uniforms.diffuseTransmissionFactor=Math.min(Math.max(e.diffuseTransmissionFactor??0,0),1),t.uniforms.diffuseTransmissionColorFactor=e.diffuseTransmissionColorFactor||[1,1,1],e.diffuseTransmissionTexture&&Ve(n,e.diffuseTransmissionTexture,"pbr_diffuseTransmissionSampler",t,{featureOptions:{define:"HAS_DIFFUSETRANSMISSIONMAP",enabledUniformName:"diffuseTransmissionMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"diffuseTransmission"}),e.diffuseTransmissionColorTexture&&Ve(n,e.diffuseTransmissionColorTexture,"pbr_diffuseTransmissionColorSampler",t,{featureOptions:{define:"HAS_DIFFUSETRANSMISSIONCOLORMAP",enabledUniformName:"diffuseTransmissionColorMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"diffuseTransmissionColor"}))}function uL(n,e,t,i,r={}){e&&(e.thicknessFactor!==void 0&&(t.uniforms.thicknessFactor=e.thicknessFactor),e.thicknessTexture&&Ve(n,e.thicknessTexture,"pbr_thicknessSampler",t,{featureOptions:{define:"HAS_THICKNESSMAP"},gltf:i,attributes:r,textureTransformSlot:"thickness"}),e.attenuationDistance!==void 0&&(t.uniforms.attenuationDistance=e.attenuationDistance),e.attenuationColor&&(t.uniforms.attenuationColor=e.attenuationColor))}function Td(n,e,t,i,r,s={}){!e||!t||(i.uniforms.multiscatterColorFactor=e.multiscatterColorFactor||e.multiscatterColor||[0,0,0],i.uniforms.scatterAnisotropy=Math.min(Math.max(e.scatterAnisotropy??0,-.999),.999),e.multiscatterColorTexture&&Ve(n,e.multiscatterColorTexture,"pbr_multiscatterColorSampler",i,{featureOptions:{define:"HAS_MULTISCATTERCOLORMAP",enabledUniformName:"multiscatterColorMapEnabled"},gltf:r,attributes:s,textureTransformSlot:"multiscatterColor"}))}function hL(n,e){n?.dispersion!==void 0&&(e.uniforms.dispersion=Math.max(n.dispersion,0))}function fL(n,e,t,i,r={}){e&&(e.clearcoatFactor!==void 0&&(t.uniforms.clearcoatFactor=e.clearcoatFactor),e.clearcoatRoughnessFactor!==void 0&&(t.uniforms.clearcoatRoughnessFactor=e.clearcoatRoughnessFactor),e.clearcoatTexture&&Ve(n,e.clearcoatTexture,"pbr_clearcoatSampler",t,{featureOptions:{define:"HAS_CLEARCOATMAP",enabledUniformName:"clearcoatMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"clearcoat"}),e.clearcoatRoughnessTexture&&Ve(n,e.clearcoatRoughnessTexture,"pbr_clearcoatRoughnessSampler",t,{featureOptions:{define:"HAS_CLEARCOATROUGHNESSMAP",enabledUniformName:"clearcoatRoughnessMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"clearcoatRoughness"}),e.clearcoatNormalTexture&&Ve(n,e.clearcoatNormalTexture,"pbr_clearcoatNormalSampler",t,{featureOptions:{define:"HAS_CLEARCOATNORMALMAP"},gltf:i,attributes:r,textureTransformSlot:"clearcoatNormal"}))}function dL(n,e,t,i,r={}){e&&(e.sheenColorFactor&&(t.uniforms.sheenColorFactor=e.sheenColorFactor),e.sheenRoughnessFactor!==void 0&&(t.uniforms.sheenRoughnessFactor=e.sheenRoughnessFactor),e.sheenColorTexture&&Ve(n,e.sheenColorTexture,"pbr_sheenColorSampler",t,{featureOptions:{define:"HAS_SHEENCOLORMAP",enabledUniformName:"sheenColorMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"sheenColor"}),e.sheenRoughnessTexture&&Ve(n,e.sheenRoughnessTexture,"pbr_sheenRoughnessSampler",t,{featureOptions:{define:"HAS_SHEENROUGHNESSMAP",enabledUniformName:"sheenRoughnessMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"sheenRoughness"}))}function pL(n,e,t,i,r={}){e&&(e.iridescenceFactor!==void 0&&(t.uniforms.iridescenceFactor=e.iridescenceFactor),e.iridescenceIor!==void 0&&(t.uniforms.iridescenceIor=e.iridescenceIor),(e.iridescenceThicknessMinimum!==void 0||e.iridescenceThicknessMaximum!==void 0)&&(t.uniforms.iridescenceThicknessRange=[e.iridescenceThicknessMinimum??100,e.iridescenceThicknessMaximum??400]),e.iridescenceTexture&&Ve(n,e.iridescenceTexture,"pbr_iridescenceSampler",t,{featureOptions:{define:"HAS_IRIDESCENCEMAP",enabledUniformName:"iridescenceMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"iridescence"}),e.iridescenceThicknessTexture&&Ve(n,e.iridescenceThicknessTexture,"pbr_iridescenceThicknessSampler",t,{featureOptions:{define:"HAS_IRIDESCENCETHICKNESSMAP"},gltf:i,attributes:r,textureTransformSlot:"iridescenceThickness"}))}function mL(n,e,t,i,r={}){e&&(e.anisotropyStrength!==void 0&&(t.uniforms.anisotropyStrength=e.anisotropyStrength),e.anisotropyRotation!==void 0&&(t.uniforms.anisotropyRotation=e.anisotropyRotation),e.anisotropyTexture&&Ve(n,e.anisotropyTexture,"pbr_anisotropySampler",t,{featureOptions:{define:"HAS_ANISOTROPYMAP",enabledUniformName:"anisotropyMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"anisotropy"}))}function gL(n,e){n?.emissiveStrength!==void 0&&(e.uniforms.emissiveStrength=n.emissiveStrength)}function Ve(n,e,t,i,r={}){const{featureOptions:s={},gltf:o,attributes:a={},textureTransformSlot:c}=r,{define:l,enabledUniformName:u}=s,h=Gi(e);if(h>1){k.warn(`Skipping ${String(t)} because ${h} is not supported; only TEXCOORD_0 and TEXCOORD_1 are currently available`)();return}if(h===1&&!Mt(a,"TEXCOORD_1")){k.warn(`Skipping ${String(t)} because it requires TEXCOORD_1 but the primitive does not provide TEXCOORD_1`)();return}const f=yL(e,o),d=f.texture?.source?.image;if(!d){k.warn(`Skipping unresolved glTF texture for ${String(t)}`)();return}const p={id:f.uniformName||f.id,sampler:{addressModeU:"repeat",addressModeV:"repeat",minFilter:"linear",magFilter:"linear",...W3(f.texture.sampler)}},m=f.texture;let g=i.textureCache?.get(m);if(g||(g=bL(n,d,p),i.textureOwner&&g.transferOwnershipTo(i.textureOwner),i.textureCache?.set(m,g),i.generatedTextures.push(g)),i.bindings[t]=g,l&&(i.defines[l]=!0),u&&(i.uniforms[u]=!0),c){const y=Mu(c);i.uniforms[y.uvSetUniform]=h,i.uniforms[y.uvTransformUniform]=Tr(Fo(e))}}function bL(n,e,t){if("compressed"in e)return _L(n,e,{id:t.id,sampler:t.sampler});const i=t.width!==void 0&&t.height!==void 0?{width:t.width,height:t.height}:n.getExternalImageSize(e),r=t.sampler.mipmapFilter==="nearest"||t.sampler.mipmapFilter==="linear",s=r?n.getMipLevelCount(i.width,i.height):1,o=n.createTexture({id:t.id,sampler:t.sampler,width:i.width,height:i.height,mipLevels:s,...r?{usage:ue.SAMPLE|ue.RENDER|ue.COPY_DST|ue.COPY_SRC}:{},...t.colorSpace?{format:t.colorSpace==="srgb"?"rgba8unorm-srgb":"rgba8unorm"}:{},data:e});return s>1&&(n.type==="webgl"?o.generateMipmapsWebGL():n.type==="webgpu"&&n.generateMipmapsWebGPU(o)),o}function yL(n,e){if(n.texture||n.index===void 0||!e?.textures)return n;const t=e.textures[n.index];return t?"texture"in t&&t.texture?{...t,...n,texture:t.texture}:"source"in t?{...n,texture:t}:n:n}function Ls(n,e){return n.createTexture({...e,format:"rgba8unorm",width:1,height:1,mipLevels:1})}function Ad(n){return n.textureFormat}function vL(n,e,t){const{blockWidth:i=1,blockHeight:r=1}=rn.getInfo(t);let s=1;for(let o=1;;o++){const a=Math.max(1,n>>o),c=Math.max(1,e>>o);if(a<i||c<r)break;s++}return s}function _L(n,e,t){let i;if(Array.isArray(e.data)&&e.data[0]?.data?i=e.data:"mipmaps"in e&&Array.isArray(e.mipmaps)?i=e.mipmaps:i=[],i.length===0||!i[0]?.data)return k.warn("createCompressedTexture: compressed image has no valid mip levels, creating fallback")(),Ls(n,t);const r=i[0],s=r.width??e.width??0,o=r.height??e.height??0;if(s<=0||o<=0)return k.warn("createCompressedTexture: base level has invalid dimensions, creating fallback")(),Ls(n,t);const a=Ad(r);if(!a)return k.warn("createCompressedTexture: compressed image has no textureFormat, creating fallback")(),Ls(n,t);if(!n.isTextureFormatSupported(a))return k.warn(`createCompressedTexture: ${n.type} device does not support '${a}', creating fallback`)(),Ls(n,t);const c=vL(s,o,a),l=Math.min(i.length,c);let u=1;for(let f=1;f<l;f++){const d=i[f];if(!d.data||d.width<=0||d.height<=0){k.warn(`createCompressedTexture: mip level ${f} has invalid data/dimensions, truncating`)();break}const p=Ad(d);if(p&&p!==a){k.warn(`createCompressedTexture: mip level ${f} format '${p}' differs from base '${a}', truncating`)();break}const m=Math.max(1,s>>f),g=Math.max(1,o>>f);if(d.width!==m||d.height!==g){k.warn(`createCompressedTexture: mip level ${f} dimensions ${d.width}x${d.height} don't match expected ${m}x${g}, truncating`)();break}u++}const h=n.createTexture({...t,format:a,usage:ue.TEXTURE|ue.COPY_DST,width:s,height:o,mipLevels:u,data:r.data});for(let f=1;f<u;f++)h.writeData(i[f].data,{width:i[f].width,height:i[f].height,mipLevel:f});return h}const xL={properties:null,billboards:null,publishedTransforms:null,storageSkinPalettes:!1,modelOptions:{},scenegraphGPUAnimation:null,pbrDebug:!1,transmissionFramebuffer:!1,imageBasedLightingEnvironment:void 0,lights:!0,useTangents:!1,useByteColors:!0,strictExtensions:!1,excludeGaussianSplatPrimitives:!1};function SL(n,e,t={},i,r){const s=new Set,o=new Map,a={...xL,...t,generatedTextures:s,textureCache:new Map,geometryOwner:i,nodeOwner:r,geometryCache:new Map,materialInstances:o},c=!!a.modelOptions?.userData?.gltfAnimatedCrowd,l=new xu(n,{modules:[Ml]}),u=(e.materials||[]).map((b,x)=>Su(n,{id:EL(b,x),parsedPPBRMaterial:zc(n,b,{TEXCOORD_1:!0},{...a,gltf:e,validateAttributes:!1,materialResourcesOnly:!0}),materialFactory:l,resourceOwner:i})),h=new Map;(e.materials||[]).forEach((b,x)=>{h.set(b.id,u[x])});const f=new Map;e.meshes.forEach((b,x)=>{const _=Hc(n,b,e,h,{...a,validateLightmapAttributes:!1});f.set(b.id,_)});const d=new Map,p=new Map,m=new Set,g=new Set,y=new Map;e.nodes.forEach((b,x)=>{const _=wL(n,b,a);d.set(x,_),p.set(b.id,_)}),e.nodes.forEach((b,x)=>{if(d.get(x).add((b.children??[]).map(({id:_})=>{const S=p.get(_);if(!S)throw new Error(`Cannot find child ${_} of node ${x}`);return y.set(S,d.get(x)),S})),b.mesh){const _=b.mesh,S=O3(e,b),A=b.extensions?.KHR_lightmap;A&&k3(A,_.primitives.length);for(const[O,C]of _.primitives.entries()){const I=A?.lightmaps.find(P=>P.primitive===O)||C.material?.extensions?.KHR_lightmap;if(I){const P=Gi(I.lightmapTexture);$((P===0||P===1)&&!!C.attributes[`TEXCOORD_${P}`])}}const M=_.primitives.some(O=>!!O.targets?.length),R=m.has(_.id)&&(n.type==="webgpu"||c||M||a.scenegraphGPUAnimation||b.skin!==void 0||g.has(_.id)),B=f.get(_.id),N=A||S||R?Hc(n,_,e,h,a,S||void 0,A):B;if(!N)throw new Error(`Cannot find mesh child ${_.id} of node ${x}`);const D=d.get(x);if(D.add(N),D.userData.gltfMesh=N,N===B&&(m.add(_.id),b.skin!==void 0&&g.add(_.id)),M){const O=_.primitives.find(I=>I.targets?.length)?.targets?.length||0,C=b.weights||_.weights||new Array(O).fill(0);D.userData.morphMeshes=[N],a.scenegraphGPUAnimation||c?D.userData.morphWeights=[...C]:Lp(D,C)}}});const v=e.scenes.map(b=>{const x=(b.nodes||[]).map(({id:_})=>{const S=p.get(_);if(!S)throw new Error(`Cannot find child ${_} of scene ${b.name||b.id}`);return S});return new Le({owner:r,id:b.name||b.id,children:x})});for(const[b,x]of e.nodes.entries()){const _=d.get(b),S=_.userData.gltfMesh;if(!(S instanceof Le))continue;const A=ka(_,y),M=x.skin===void 0?void 0:e.skins?.[kb(e,x.skin)];let L;if(M?.joints.length)if(M.skeleton!==void 0){const R=d.get(M.skeleton);R&&(L=ka(R,y))}else for(const R of M.joints){const B=d.get(R);if(!B)continue;const N=ka(B,y);if(!L)L=N;else{let D=0;for(;D<L.length&&L[D]===N[D];)D++;L.length=D}}Gb(S,A,L,A.length)}return{scenes:v,materials:u,gltfMeshIdToNodeMap:f,gltfNodeIdToNodeMap:p,gltfNodeIndexToNodeMap:d,generatedTextures:s,materialInstances:o}}function ka(n,e){const t=[n];let i=e.get(n);for(;i;)t.push(i),i=e.get(i);return t.reverse()}function Gb(n,e,t,i){const r=[...e,n];if(n instanceof Le)for(const s of n.children)Gb(s,r,t,i);else n instanceof sn&&n.model instanceof _u&&n.model.topology.startsWith("triangle")&&(n.model.windingPath?n.model.sharedWinding=!0:(n.model.skeletonWinding=!!(n.model.usesSkin&&t),n.model.windingPath=n.model.usesSkin&&t?[...t,...r.slice(i)]:r),n.model.instanceMirrored=!!(n.instanceMatrices?.length&&new Q(n.instanceMatrices[0]).determinant()<0))}function zc(n,e,t,i){const r=Z3(n,e,t,{...i,textureOwner:i.geometryOwner});for(const s of r.generatedTextures)i.generatedTextures.add(s);return r}function wL(n,e,t){return new Le({owner:t.nodeOwner,id:e.name||e.id,children:[],matrix:e.matrix,display:e.extensions?.KHR_node_visibility?.visible!==!1,selectable:e.extensions?.KHR_node_selectability?.selectable!==!1,hoverable:e.extensions?.KHR_node_hoverability?.hoverable!==!1,position:e.translation,rotation:e.rotation,scale:e.scale})}function Hc(n,e,t,i,r,s,o,a){const c=e.primitives||[],l=s&&G3(s);if(l)return $(!!o?.lightmaps.length||c.some(m=>m.material?.extensions?.KHR_lightmap)),new Le({owner:r.nodeOwner,id:e.name||e.id,children:l.map((m,g)=>new Le({owner:r.nodeOwner,matrix:s.matrices[g],children:[Hc(n,e,t,i,r,void 0,o,m)]}))});let u,h;const f=m=>!s||(m.mode??4)<4?[s]:r.modelOptions?.parameters?.blend||m.material?.alphaMode==="BLEND"||m.material?.extensions?.KHR_materials_transmission||m.extensions?.KHR_materials_variants?(h??=_d(s,!0),h):(u??=_d(s,!1),u),d=c.flatMap((m,g)=>{if(r.excludeGaussianSplatPrimitives&&m.extensions?.KHR_gaussian_splatting)return[];const y=f(m).map(v=>ML({device:n,gltfPrimitive:m,primitiveIndex:g,gltfMesh:e,gltf:t,gltfMaterialIdToMaterialMap:i,options:r,instancing:v,nodeLightmap:o,lightmapInstance:a}));if(y.length>1){const v=To(),b=new Q;for(const x of y){const _=x.getBounds();_&&Ao(v,_,b)}if(ol(v))for(const x of y)x.model instanceof _u&&(x.model.windingBatchBounds=v)}return y});return new Le({owner:r.nodeOwner,id:e.name||e.id,children:d})}function ML({device:n,gltfPrimitive:e,primitiveIndex:t,gltfMesh:i,gltf:r,gltfMaterialIdToMaterialMap:s,options:o,instancing:a,nodeLightmap:c,lightmapInstance:l}){const u=e.name||`${i.name||i.id}-primitive-${t}`,h=CL(e.attributes),f=z3(e.mode??4,e.indices?.value,h),d=IL(u,e,f),p=d.vertexCount,m=AL(e,r,d),g=c?.lightmaps.find(M=>M.primitive===t),y=g?{...e.material,extensions:{...e.material?.extensions,KHR_lightmap:g}}:e.material,v=zc(n,y,d.attributes,{...o,gltf:r});if(l&&y?.extensions?.KHR_lightmap){const M=xd(y.extensions.KHR_lightmap,l);v.uniforms.lightmapUVTransform=M.transform,v.uniforms.lightmapIntensity=M.intensity}const b=e.extensions?.KHR_materials_variants?.mappings||[],x=b.map(M=>typeof M.material=="number"?r.materials[M.material]:M.material);o.transmissionFramebuffer&&x.some(M=>M?.extensions?.KHR_materials_transmission)&&(v.defines.USE_MATERIAL_EXTENSIONS=!0,v.defines.USE_TRANSMISSION_FRAMEBUFFER=!0);const _=y?.alphaMode??"OPAQUE";x.some(M=>(M?.alphaMode??"OPAQUE")!==_)&&(delete v.defines.ALPHA_OPAQUE,x.some(M=>M?.alphaMode==="MASK")&&(v.defines.ALPHA_CUTOFF=!0),v.defines.ALPHA_VARIANTS=!0);let S;o.geometryOwner&&!m&&o.modelOptions?.geometry===void 0&&(S=o.geometryCache.get(e),S||(S=gc(n,d,{owner:o.geometryOwner}),o.geometryCache.set(e,S)));const A=R3(n,{id:u,geometry:d,gpuGeometry:S,resourceOwner:o.geometryOwner,nodeOwner:o.nodeOwner,material:!y?.extensions?.KHR_lightmap&&e.material&&s.get(e.material.id)||null,parsedPPBRMaterial:v,modelOptions:o.modelOptions,scenegraphGPUAnimation:o.scenegraphGPUAnimation??void 0,publishedTransforms:o.publishedTransforms??void 0,vertexCount:p,bounds:[e.attributes.POSITION.min,e.attributes.POSITION.max],instanceMatrices:a?.matrices,usesLargeSkinPalette:o.storageSkinPalettes&&n.type==="webgpu"||TL(e.attributes.JOINTS_0,e.attributes.JOINTS_1),morphTargets:m?.targets});if(v.defines.USE_TRANSMISSION_FRAMEBUFFER&&(A.userData.gltfTransmissionFramebuffer=!0),e.material&&A.model.material){const M=r.materials.findIndex(L=>L.id===e.material.id);Cd(o.materialInstances,M,A.model.material)}if(a&&(A.userData.gltfInstancing=a),b.length){const M=new Map;for(const[L,R]of b.entries()){const B=x[L],N=g?{...B,extensions:{...B?.extensions,KHR_lightmap:g}}:B;let D=N&&s.get(N.id);if(!D)continue;const O=zc(n,N,d.attributes,{...o,gltf:r});if(N.extensions?.KHR_lightmap){if(l){const C=xd(N.extensions.KHR_lightmap,l);O.uniforms.lightmapUVTransform=C.transform,O.uniforms.lightmapIntensity=C.intensity}D=Su(n,{parsedPPBRMaterial:O,resourceOwner:o.geometryOwner})}Cd(o.materialInstances,r.materials.indexOf(B),D);for(const C of R.variants||[])M.set(C,{material:D,parameters:{...A.model.parameters,blend:o.modelOptions?.parameters?.blend??!1,...O.parameters,depthWriteEnabled:N.alphaMode!=="BLEND",cullMode:N.doubleSided?"none":"back"}})}A.userData.gltfMaterialVariants={defaultMaterial:A.model.material,defaultParameters:{...A.model.parameters},mappings:M}}return m&&(A.userData.morphTargets=m),A}function TL(...n){for(const e of n)if(e){if(e.max?.some(t=>t>=pn))return!0;for(let t=0;t<(e.value?.length||0);t++)if(e.value[t]>=pn)return!0}return!1}function AL(n,e,t){if(!n.targets?.length)return;const i={};for(const s of["POSITION","NORMAL","TANGENT"]){const o=t.attributes[s]?.value;o instanceof Float32Array&&(i[s]=new Float32Array(o))}const r=n.targets.map(s=>{const o={};for(const a of["POSITION","NORMAL","TANGENT"]){const c=s[a],l=typeof c=="number"?e.accessors[c]:c;l?.value&&ArrayBuffer.isView(l.value)&&(o[a]=cl(l))}return o});return{geometry:t,baseAttributes:i,targets:r}}function CL(n){let e=1/0;for(const t of Object.values(n))if(t){const{value:i,size:r,components:s}=t,o=r??s;i?.length!==void 0&&o>=1&&(e=Math.min(e,i.length/o))}if(!Number.isFinite(e))throw new Error("Could not determine vertex count from attributes");return e}function IL(n,e,t){const i={};for(const[r,s]of Object.entries(e.attributes)){const{components:o,size:a,value:c,normalized:l}=s,u=r==="POSITION"||r==="NORMAL"||r==="TANGENT",h=!!(e.targets?.length&&u);i[r]={size:a??o,value:h?cl({value:c,normalized:l}):c,normalized:h?!1:l}}return new al({id:n,topology:t.topology,indices:t.indices??e.indices?.value,attributes:i})}function EL(n,e){return n.name||n.id||`material-${e}`}function Cd(n,e,t){if(e<0)return;const i=n.get(e)||[];i.includes(t)||i.push(t),n.set(e,i)}function LL(n,e,t){if(!t.length)return[];const i=PL(n),r=[];for(const s of n){const o=RL(s),a=o===void 0?void 0:t[o];if(!a)continue;const c=[];let l=s;for(;l&&c.length<n.length;){const u=e.get(l.id);if(!u)break;c.push(u),l=i.get(l.id)}l||r.push({path:c.reverse(),definition:a})}return r}function RL(n){return n.light??n.extensions?.KHR_lights_punctual?.light}function PL(n){const e=new Map;for(const t of n)for(const i of t.children||[])e.set(i.id,t);return e}class NL extends JM{animation;sourceClip;materials;materialTextureTransformState;constructor(e){const t=new Map,i=e.animation.name||"unnamed",r=new il({name:i,tracks:e.animation.channels.map(s=>BL(s,e,t))});super(e.evaluateNodeTransforms===!1?vx(r):r,e.mixer),this.sourceClip=r,this.animation=e.animation,this.materials=e.materials||[],this.materialTextureTransformState=t}}function BL(n,e,t){const i=FL(n.sampler.interpolation);if(n.type==="property"){if(!e.properties)throw new Error(`Missing runtime property adapter for ${n.pointer}`);return new lr({name:n.pointer,times:n.sampler.input,values:n.sampler.output,interpolation:i,valueType:n.pointer.endsWith("/inertiaOrientation")?"quaternion":"vector",binding:cT(e.properties,n.pointer)})}if(n.type==="node")return new lr({name:`${n.targetNodeId}.${n.path}`,times:n.sampler.input,values:n.sampler.output,interpolation:i,valueType:n.path==="rotation"?"quaternion":"vector",binding:Rp(OL(e.gltfNodeIdToNodeMap,n.targetNodeId),n.path,{id:`node:${n.targetNodeId}:${n.path}`,onVisibilityChange:e.onVisibilityChange})});if(n.type==="camera"||n.type==="light"){const s=n.type==="camera"?(e.cameras||[])[n.targetCameraIndex]?.[n.projection]:(e.lightDefinitions||[])[n.targetLightIndex];if(!s)throw new Error(`Cannot find animation target ${n.pointer}`);let o=s;return n.type==="light"&&(n.property==="innerConeAngle"||n.property==="outerConeAngle")&&(s.spot||={},o=s.spot),new lr({name:n.pointer,times:n.sampler.input,values:n.sampler.output,interpolation:i,binding:tT(o,n.property,{id:n.pointer,component:n.type==="light"?n.component:void 0,onChange:n.type==="light"?e.onLightChange:void 0})})}const r=(e.materials||[])[n.targetMaterialIndex];if(!r)throw new Error(`Cannot find animation target material ${n.targetMaterialIndex} for ${n.pointer}`);return new lr({name:n.pointer,times:n.sampler.input,values:n.sampler.output,interpolation:i,binding:n.type==="material"?QM([...new Set([r,...e.materialInstances?.get(n.targetMaterialIndex)||[]])],n,n.pointer):eT([...new Set([r,...e.materialInstances?.get(n.targetMaterialIndex)||[]])],{...n,uniform:Mu(n.textureSlot).uvTransformUniform},t,n.pointer)})}function OL(n,e){const t=n.get(e);if(!t)throw new Error(`Cannot find animation target node ${e}`);return t}class DL extends ZM{constructor(e){const t=new rl;super(e.animations.map((i,r)=>{const s=i.name||`Animation-${r}`;return new NL({properties:e.properties,gltfNodeIdToNodeMap:e.gltfNodeIdToNodeMap,onVisibilityChange:e.onVisibilityChange,cameras:e.cameras,lightDefinitions:e.lightDefinitions,onLightChange:e.onLightChange,materials:e.materials,materialInstances:e.materialInstances,evaluateNodeTransforms:e.evaluateNodeTransforms,mixer:t,animation:{name:s,channels:i.channels}})}),t,e)}}function FL(n){switch(n){case"STEP":case"LINEAR":case"CUBICSPLINE":return n;default:throw new Error(`Unsupported animation interpolation: ${n}`)}}const Ga=[.5,.2,.01],UL="MSFT_lod";function VL(n,e){const t=typeof e=="number"?e:n.nodes.findIndex(u=>u===e),i=n.nodes[t];if(!i)return null;const r=i.extensions?.[UL];if(!r)return null;$(Array.isArray(r.ids)&&r.ids.length>0);const s=[t,...r.ids],o=new Set;for(const u of s)$(Number.isSafeInteger(u)&&u>=0&&u<n.nodes.length&&!o.has(u)),o.add(u);const c=kL(i.extras)?.MSFT_screencoverage,l=$L(s.length,Array.isArray(c)?c:void 0);return s.map((u,h)=>({level:h,nodeIndex:u,node:n.nodes[u],screenCoverage:l[h]}))}function kL(n){return GL(n)?n:typeof n=="string"?Object.fromEntries(Object.entries(n)):{}}function GL(n){return typeof n=="object"&&n!==null}function $L(n,e){return Array.from({length:n},(t,i)=>{const r=e?.[i]??Ga[i]??Ga[Ga.length-1]/2**(i-2);return $(Number.isFinite(r)&&r>0&&r<=1),r})}function $b(n){const e=/^(.*)\/(0|[1-9]\d*)$/.exec(n);if(e){const t=/\/(centerOfMass|inertiaDiagonal|linearVelocity|angularVelocity|size)$/.test(e[1])?3:/\/inertiaOrientation$/.test(e[1])?4:0;if(Number(e[2])<t)return $b(e[1])}return/^(?:\/extensions\/KHR_implicit_shapes)?\/shapes\/\d+\/(sphere\/radius|box\/size|(?:capsule|cylinder)\/(height|radiusBottom|radiusTop)|plane\/(sizeX|sizeZ|doubleSided))$/.test(n)||/^\/nodes\/\d+\/extensions\/KHR_physics_rigid_bodies\/(motion\/(isKinematic|mass|centerOfMass|inertiaDiagonal|inertiaOrientation|linearVelocity|angularVelocity|gravityFactor)|joint\/enableCollision)$/.test(n)||/^\/extensions\/KHR_physics_rigid_bodies\/physicsMaterials\/\d+\/(staticFriction|dynamicFriction|restitution)$/.test(n)||/^\/extensions\/KHR_physics_rigid_bodies\/physicsJoints\/\d+\/(limits\/\d+\/(min|max|stiffness|damping)|drives\/\d+\/(maxForce|positionTarget|velocityTarget|stiffness|damping))$/.test(n)}const zL={supportLevel:"none",standardStatus:"unknown",comment:"Not currently listed in the luma.gl glTF extension support registry."},zb={KHR_physics_rigid_bodies:{supportLevel:"none",standardStatus:"draft",comment:"The optional @luma.gl/engine/gltf/physics adapter validates a pinned subset; ordinary scenegraph loading does not execute physics."},KHR_implicit_shapes:{supportLevel:"none",standardStatus:"draft",comment:"The optional physics adapter supports sphere/box colliders; shapes alone do not define rendering or simulation."},EXT_lights_area:{supportLevel:"loader-only",standardStatus:"draft",comment:"Opt-in AreaLightController feeds the shared Light API. PBR supports four rect/disk lights with LTC diffuse, isotropic GGX and clearcoat; disks use a 32-gon and other lobes retain numerical integration. No shadows or indirect light; strict loading does not claim full draft conformance."},KHR_lightmap:{supportLevel:"loader-only",standardStatus:"draft",comment:"Draft irradiance rendering supports UV0/UV1, node overrides and atlas instances through individual draws. Strict required-extension loading does not claim full draft conformance."},KHR_billboard:{supportLevel:"loader-only",standardStatus:"draft",comment:"Optional BillboardController supports an explicit full-axis profile. Constrained-axis semantics remain ambiguous; strict required-extension loading does not claim full support."},KHR_audio_emitter:{supportLevel:"parsed-and-wired",standardStatus:"draft",comment:"Opt-in AudioController provides Web Audio playback; the application owns context activation and listener updates."},KHR_audio_environment:{supportLevel:"loader-only",standardStatus:"draft",comment:"Opt-in listener selection, environment zones, emitter sends and impulse-response or approximate parametric reverb. Doppler, air absorption and listener graph hooks remain unsupported."},KHR_audio_graph:{supportLevel:"loader-only",standardStatus:"draft",comment:"Opt-in AudioController implements a processing and scheduled-source profile; animation pointers and general pulse-width synthesis remain unsupported."},KHR_draco_mesh_compression:{supportLevel:"built-in",standardStatus:"ratified",comment:"Decoded by loaders.gl before luma.gl builds the scenegraph."},EXT_meshopt_compression:{supportLevel:"built-in",standardStatus:"ratified",comment:"EXT meshopt-compressed buffer views are decoded by loaders.gl before rendering."},KHR_meshopt_compression:{supportLevel:"built-in",standardStatus:"release-candidate",comment:"Decoded by loaders.gl v5 before luma.gl builds the scenegraph."},KHR_mesh_quantization:{supportLevel:"built-in",standardStatus:"ratified",comment:"Loader-materialized quantized accessors retain their typed values and normalization."},EXT_mesh_features:{supportLevel:"loader-only",standardStatus:"unknown",comment:"Feature identifiers are decoded by loaders.gl; automatic rendering and picking are application-owned."},EXT_structural_metadata:{supportLevel:"loader-only",standardStatus:"unknown",comment:"Structural metadata is decoded by loaders.gl; automatic rendering and querying are application-owned."},KHR_gaussian_splatting:{supportLevel:"none",standardStatus:"ratified",comment:"A splat adapter exists, but ordinary glTF scene creation does not integrate it."},KHR_interactivity:{supportLevel:"none",standardStatus:"ratified",comment:"The subset interpreter is not integrated into ordinary glTF scene creation."},KHR_node_selectability:{supportLevel:"none",standardStatus:"ratified",comment:"Authored selection semantics are not wired into scene picking."},KHR_node_hoverability:{supportLevel:"none",standardStatus:"ratified",comment:"Authored hover semantics are not wired into pointer dispatch."},KHR_lights_punctual:{supportLevel:"built-in",standardStatus:"ratified",comment:"Parsed into luma.gl Light objects."},KHR_materials_unlit:{supportLevel:"built-in",standardStatus:"ratified",comment:"Unlit materials bypass the default lighting path."},KHR_materials_emissive_strength:{supportLevel:"built-in",standardStatus:"ratified",comment:"Applied by the stock PBR shader."},KHR_texture_basisu:{supportLevel:"built-in",standardStatus:"ratified",comment:"BasisU / KTX2 textures pass through when the device supports them."},KHR_texture_transform:{supportLevel:"built-in",standardStatus:"ratified",comment:"Per-slot UV transforms and animated pointers are applied at runtime; avoid duplicate legacy loader-side baking."},EXT_texture_webp:{supportLevel:"loader-only",standardStatus:"ratified",comment:"Texture source is resolved during load; final support depends on browser and device decode support."},EXT_texture_avif:{supportLevel:"none",standardStatus:"unknown",comment:"Source selection depends on the loaders.gl version and decoder; luma.gl does not independently resolve AVIF sources."},KHR_materials_specular:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now applies specular factors and textures to the dielectric F0 term."},KHR_materials_ior:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now drives dielectric reflectance from the glTF IOR value."},KHR_materials_transmission:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now applies transmission to the base layer and exposes transparency through alpha, without a scene-color refraction buffer."},KHR_materials_volume:{supportLevel:"built-in",standardStatus:"ratified",comment:"Thickness and attenuation now tint transmitted light in the stock shader."},KHR_materials_clearcoat:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now adds a secondary clearcoat specular lobe."},KHR_materials_sheen:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now adds a sheen lobe for cloth-like materials."},KHR_materials_iridescence:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now tints specular response with a view-dependent thin-film iridescence approximation."},KHR_materials_anisotropy:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now shapes highlights and IBL response with an anisotropy-direction approximation."},KHR_materials_pbrSpecularGlossiness:{supportLevel:"loader-only",standardStatus:"archived",comment:"Extension data can be loaded, but it is not translated into the default metallic-roughness material path."},KHR_materials_variants:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Primitive material variants can be selected and restored on the generated scenegraph."},EXT_mesh_gpu_instancing:{supportLevel:"built-in",standardStatus:"ratified",comment:"Accessor-backed instance transforms use one instanced draw per source primitive."},KHR_node_visibility:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Recursive node visibility controls rendered geometry, punctual lights, and animation."},KHR_animation_pointer:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Node transforms, morph weights and visibility, material factors, texture transforms, camera projections, and punctual lights are wired to runtime updates."},EXT_materials_bump:{supportLevel:"built-in",standardStatus:"draft",comment:"The experimental bump-map draft perturbs the canonical surface normal from a linear height texture."},KHR_materials_diffuse_transmission:{supportLevel:"built-in",standardStatus:"release-candidate",comment:"The Khronos release candidate adds energy-conserving back-lit diffuse transmission and independent color/factor textures."},KHR_materials_dispersion:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"The canonical PBR shader separates red, green, and blue transmission using wavelength-dependent refraction."},KHR_materials_scatter:{supportLevel:"loader-only",standardStatus:"draft",comment:"Thin-wall rendering supports transmission-gated forward/backward diffuse scattering, alpha strength textures and sRGB scatter color. Volumes use the draft-permitted surface approximation with sampled thickness; strict required-extension loading does not claim full draft conformance."},KHR_materials_volume_scatter:{supportLevel:"parsed-and-wired",standardStatus:"draft",comment:"The unratified volume-scattering draft is approximated per surface; random-walk and screen-space diffusion are not implemented."},KHR_xmp:{supportLevel:"none",standardStatus:"archived",comment:"Metadata payloads remain in the loaded glTF, but luma.gl does not interpret them."},KHR_xmp_json_ld:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"XMP packet references are available through scene metadata."},EXT_lights_image_based:{supportLevel:"none",standardStatus:"multi-vendor",comment:"Use loadPBREnvironment() or custom environment setup instead."},EXT_texture_video:{supportLevel:"none",standardStatus:"multi-vendor",comment:"Video textures are not created automatically by the stock pipeline."},MSFT_lod:{supportLevel:"parsed-and-wired",standardStatus:"vendor",comment:"Node levels are parsed and selected by opt-in animated crowds; material LOD and GPU-driven selection are not implemented."}};function Hb(n,e){const t=Array.from(qL(n)).sort(),i=new Set(n.extensionsRequired||[]),r=t.map(s=>{const o=zb[s]||zL,a=WL(s,o,n,e);return[s,{extensionName:s,required:i.has(s),supported:XL(a.supportLevel),supportLevel:a.supportLevel,standardStatus:o.standardStatus,comment:a.comment}]});return new Map(r)}function HL(n,e){return Array.from(Hb(n,e).values()).filter(t=>t.required&&!t.supported)}function jL(n,e){const t=HL(n,e);if(t.length)throw new Error(`Unsupported required glTF extensions: ${t.map(i=>i.extensionName).join(", ")}. ${t.map(i=>`${i.extensionName}: ${i.comment}`).join(" ")}`)}function WL(n,e,t,i){if(n!=="KHR_texture_basisu"||!i)return e;const s=KL(t).find(o=>o===null||!i.isTextureFormatSupported(o));return s===void 0?e:{supportLevel:"none",comment:s===null?`The ${i.type} device cannot use a BasisU texture whose transcoded GPU format is missing.`:`The ${i.type} device does not support the transcoded BasisU texture format '${s}'.`}}function KL(n){const e=[];for(const t of n.textures||[]){const i=t?.source?.image;if(!i?.compressed)continue;const r=Array.isArray(i.data)?i.data[0]:Array.isArray(i.mipmaps)?i.mipmaps[0]:void 0;e.push(r?.textureFormat??null)}return e}function jb(n){return zb[n]||null}function qL(n){const e=n,t=new Set;return Rs(t,n.extensionsUsed),Rs(t,n.extensionsRequired),Rs(t,e.extensionsRemoved),Rs(t,Object.keys(n.extensions||{})),(e.lights?.length||(n.nodes||[]).some(i=>"light"in i))&&t.add("KHR_lights_punctual"),(n.materials||[]).some(i=>{const r=i;return r.unlit||r.extensions?.KHR_materials_unlit})&&t.add("KHR_materials_unlit"),t}function Rs(n,e=[]){for(const t of e)n.add(t)}function XL(n){return n==="built-in"||n==="parsed-and-wired"}function YL(n){const e=n.animations||[],t=new Map,i=new Map;return e.flatMap((r,s)=>{const o=r.name||`Animation-${s}`,a=new Map,c=r.channels.flatMap(({sampler:l,target:u})=>{const h=nR(n,u),f=`${l}:${h??0}`;let d=a.get(f);if(!d){const m=r.samplers[l];if(!m)throw new Error(`Cannot find animation sampler ${l}`);const{input:g,interpolation:y="LINEAR",output:v}=m,b=uR(n.accessors[g],t),x=hR(n.accessors[v],i);d={input:b,interpolation:y,output:h!==void 0?iR(x,b.length,y,h):x},a.set(f,d)}const p=ZL(n,u,d);return p?[p]:[]});return c.length?[{name:o,channels:c}]:[]})}function ZL(n,e,t){if(e.path==="pointer")return JL(n,e,t);const i=Wb(e.path);if(!i)return null;const r=n.nodes[e.node??0];if(!r)throw new Error(`Cannot find animation target ${e.node}`);return{type:"node",sampler:t,targetNodeId:r.id,path:i}}function JL(n,e,t){const i=e.extensions?.KHR_animation_pointer?.pointer;if(typeof i!="string"||!i.startsWith("/"))return k.warn("KHR_animation_pointer channel is missing a valid JSON pointer and will be skipped")(),null;if($b(i)){if(/(isKinematic|enableCollision)$/.test(i)&&t.interpolation!=="STEP")throw new Error("Boolean physics channels require STEP interpolation");return{type:"property",pointer:i,sampler:t}}const r=cR(i);switch(r[0]){case"nodes":return tR(n,r,t,i);case"materials":return rR(n,r,t,i);case"cameras":return QL(n,r,t,i);case"extensions":if(r[1]==="KHR_lights_punctual")return eR(n,r,t,i);break}return Ln(i,`top-level target "${r[0]}" has no runtime animation mapping`),null}function QL(n,e,t,i){const r=Number(e[1]),s=n.cameras?.[r],o=e[2],a=e[3],c=["aspectRatio","yfov","znear","zfar"],l=["xmag","ymag","znear","zfar"];return e.length!==4||!Number.isInteger(r)||!s||o!=="perspective"&&o!=="orthographic"||s.type!==o||!(o==="perspective"?c:l).includes(a)?(Ln(i,"camera pointers must target a supported projection property"),null):{type:"camera",sampler:t,pointer:i,targetCameraIndex:r,projection:o,property:a}}function eR(n,e,t,i){const r=Number(e[3]),s=n.lights||n.extensions?.KHR_lights_punctual?.lights,o=e[4]==="spot",a=o?e[5]:e[4],c=!o&&a==="color"?e[5]:void 0,l=["color","intensity","range","innerConeAngle","outerConeAngle"],u=o||c!==void 0?6:5;return e[2]!=="lights"||e.length!==u||!Number.isInteger(r)||!Array.isArray(s)||!s[r]||!l.includes(a)||o&&a!=="innerConeAngle"&&a!=="outerConeAngle"||c!==void 0&&(!/^[0-2]$/.test(c)||a!=="color")?(Ln(i,"punctual-light pointers must target supported typed light properties"),null):{type:"light",sampler:t,pointer:i,targetLightIndex:r,property:a,...c===void 0?{}:{component:Number(c)}}}function tR(n,e,t,i){const r=e.length===5&&e[2]==="extensions"&&e[3]==="KHR_node_visibility"&&e[4]==="visible",s=e.length===5&&e[2]==="extensions"&&e[3]==="KHR_node_selectability"&&e[4]==="selectable",o=e.length===5&&e[2]==="extensions"&&e[3]==="KHR_node_hoverability"&&e[4]==="hoverable",a=r||s||o;if(e.length!==3&&!a)return Ln(i,"node pointers must target transforms, morph weights, visibility, selectability, or hoverability"),null;const c=Number(e[1]),l=n.nodes[c];if(!Number.isInteger(c)||!l)return k.warn(`KHR_animation_pointer target ${i} references a missing node and will be skipped`)(),null;if(a&&t.interpolation!=="STEP")return Ln(i,"boolean node animation requires STEP interpolation"),null;const u=r?"visibility":s?"selectable":o?"hoverable":Wb(e[2]);return u?{type:"node",sampler:t,targetNodeId:l.id,path:u}:(Ln(i,`node property "${e[2]}" has no runtime animation mapping`),null)}function nR(n,e){let t;if(e.path==="weights")t=e.node;else if(e.path==="pointer"){const s=e.extensions?.KHR_animation_pointer?.pointer,o=typeof s=="string"?/^\/nodes\/(\d+)\/weights$/.exec(s):null;if(!o)return;t=Number(o[1])}else return;const i=n.nodes[t??0],r=typeof i?.mesh=="number"?n.meshes[i.mesh]:i?.mesh;return i?.weights?.length||r?.weights?.length||r?.primitives?.[0]?.targets?.length||1}function iR(n,e,t,i){const r=t==="CUBICSPLINE"?3:1,s=n.length/(Math.max(e,1)*r),o=i>1?i:Number.isInteger(s)&&s>1?s:i;if(o<=1)return n;const a=n.flat(),c=[];for(let l=0;l<a.length;l+=o)c.push(a.slice(l,l+o));return c}function rR(n,e,t,i){if(e.length<3)return Ln(i,"material pointers must include a material index and target property path"),null;const r=Number(e[1]),s=n.materials[r];if(!Number.isInteger(r)||!s)return k.warn(`KHR_animation_pointer target ${i} references a missing material and will be skipped`)(),null;const o=sR(s,e.slice(2));return"reason"in o?(Ln(i,o.reason),null):{sampler:t,pointer:i,targetMaterialIndex:r,...o}}function Wb(n){switch(n){case"translation":case"rotation":case"scale":case"weights":return n;default:return null}}function sR(n,e){const t=oR(n,e);if(!("reason"in t)||t.reason!=="not-a-texture-transform-target")return t;switch(e.join("/")){case"pbrMetallicRoughness/baseColorFactor":return n.pbrMetallicRoughness?{type:"material",property:"baseColorFactor"}:{reason:we(e)};case"pbrMetallicRoughness/metallicFactor":return n.pbrMetallicRoughness?{type:"material",property:"metallicRoughnessValues",component:0}:{reason:we(e)};case"pbrMetallicRoughness/roughnessFactor":return n.pbrMetallicRoughness?{type:"material",property:"metallicRoughnessValues",component:1}:{reason:we(e)};case"normalTexture/scale":return n.normalTexture?{type:"material",property:"normalScale"}:{reason:we(e)};case"occlusionTexture/strength":return n.occlusionTexture?{type:"material",property:"occlusionStrength"}:{reason:we(e)};case"emissiveFactor":return{type:"material",property:"emissiveFactor"};case"alphaCutoff":return{type:"material",property:"alphaCutoff"};case"extensions/KHR_materials_specular/specularFactor":return n.extensions?.KHR_materials_specular?{type:"material",property:"specularIntensityFactor"}:{reason:we(e)};case"extensions/KHR_materials_specular/specularColorFactor":return n.extensions?.KHR_materials_specular?{type:"material",property:"specularColorFactor"}:{reason:we(e)};case"extensions/KHR_materials_ior/ior":return n.extensions?.KHR_materials_ior?{type:"material",property:"ior"}:{reason:we(e)};case"extensions/EXT_materials_bump/bumpFactor":return n.extensions?.EXT_materials_bump?{type:"material",property:"bumpFactor"}:{reason:we(e)};case"extensions/KHR_materials_diffuse_transmission/diffuseTransmissionFactor":return n.extensions?.KHR_materials_diffuse_transmission?{type:"material",property:"diffuseTransmissionFactor"}:{reason:we(e)};case"extensions/KHR_materials_diffuse_transmission/diffuseTransmissionColorFactor":return n.extensions?.KHR_materials_diffuse_transmission?{type:"material",property:"diffuseTransmissionColorFactor"}:{reason:we(e)};case"extensions/KHR_materials_scatter/scatterStrengthFactor":return n.extensions?.KHR_materials_scatter?{type:"material",property:"scatterStrengthFactor"}:{reason:we(e)};case"extensions/KHR_materials_scatter/multiscatterColorFactor":case"extensions/KHR_materials_scatter/multiscatterColor":return n.extensions?.KHR_materials_scatter?{type:"material",property:"multiscatterColorFactor"}:{reason:we(e)};case"extensions/KHR_materials_scatter/scatterAnisotropy":return n.extensions?.KHR_materials_scatter?{type:"material",property:"scatterAnisotropy"}:{reason:we(e)};case"extensions/KHR_materials_volume_scatter/multiscatterColorFactor":case"extensions/KHR_materials_volume_scatter/multiscatterColor":return n.extensions?.KHR_materials_volume_scatter?{type:"material",property:"multiscatterColorFactor"}:{reason:we(e)};case"extensions/KHR_materials_volume_scatter/scatterAnisotropy":return n.extensions?.KHR_materials_volume_scatter?{type:"material",property:"scatterAnisotropy"}:{reason:we(e)};case"extensions/KHR_materials_dispersion/dispersion":return n.extensions?.KHR_materials_dispersion?{type:"material",property:"dispersion"}:{reason:we(e)};case"extensions/KHR_materials_transmission/transmissionFactor":return n.extensions?.KHR_materials_transmission?{type:"material",property:"transmissionFactor"}:{reason:we(e)};case"extensions/KHR_materials_volume/thicknessFactor":return n.extensions?.KHR_materials_volume?{type:"material",property:"thicknessFactor"}:{reason:we(e)};case"extensions/KHR_materials_volume/attenuationDistance":return n.extensions?.KHR_materials_volume?{type:"material",property:"attenuationDistance"}:{reason:we(e)};case"extensions/KHR_materials_volume/attenuationColor":return n.extensions?.KHR_materials_volume?{type:"material",property:"attenuationColor"}:{reason:we(e)};case"extensions/KHR_materials_clearcoat/clearcoatFactor":return n.extensions?.KHR_materials_clearcoat?{type:"material",property:"clearcoatFactor"}:{reason:we(e)};case"extensions/KHR_materials_clearcoat/clearcoatRoughnessFactor":return n.extensions?.KHR_materials_clearcoat?{type:"material",property:"clearcoatRoughnessFactor"}:{reason:we(e)};case"extensions/KHR_materials_sheen/sheenColorFactor":return n.extensions?.KHR_materials_sheen?{type:"material",property:"sheenColorFactor"}:{reason:we(e)};case"extensions/KHR_materials_sheen/sheenRoughnessFactor":return n.extensions?.KHR_materials_sheen?{type:"material",property:"sheenRoughnessFactor"}:{reason:we(e)};case"extensions/KHR_materials_iridescence/iridescenceFactor":return n.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceFactor"}:{reason:we(e)};case"extensions/KHR_materials_iridescence/iridescenceIor":return n.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceIor"}:{reason:we(e)};case"extensions/KHR_materials_iridescence/iridescenceThicknessMinimum":return n.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceThicknessRange",component:0}:{reason:we(e)};case"extensions/KHR_materials_iridescence/iridescenceThicknessMaximum":return n.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceThicknessRange",component:1}:{reason:we(e)};case"extensions/KHR_materials_anisotropy/anisotropyStrength":return n.extensions?.KHR_materials_anisotropy?{type:"material",property:"anisotropyStrength"}:{reason:we(e)};case"extensions/KHR_materials_anisotropy/anisotropyRotation":return n.extensions?.KHR_materials_anisotropy?{type:"material",property:"anisotropyRotation"}:{reason:we(e)};case"extensions/KHR_materials_emissive_strength/emissiveStrength":return n.extensions?.KHR_materials_emissive_strength?{type:"material",property:"emissiveStrength"}:{reason:we(e)};default:return{reason:we(e)}}}function oR(n,e){const t=e.lastIndexOf("extensions");if(t<0||e[t+1]!=="KHR_texture_transform"||t<1)return{reason:"not-a-texture-transform-target"};const i=V3(e.slice(0,t));if(!i)return{reason:lR(e.slice(0,t))};const r=aR(n,i.pathSegments);if(!r)return{reason:`texture-transform target "${e.slice(0,t).join("/")}" does not exist on the referenced material`};const s=e[t+2];if(s==="texCoord")return{reason:"animated KHR_texture_transform.texCoord is unsupported because texCoord selection is structural, not a runtime float/vector update"};if(s!=="offset"&&s!=="rotation"&&s!=="scale")return{reason:`KHR_texture_transform property "${s}" is not animatable; supported properties are offset, rotation, and scale`};const o=e[t+3];if(e.length>t+4)return{reason:`KHR_texture_transform.${s} does not support nested property paths`};let a;if(o!==void 0){if(a=Number(o),s==="rotation")return{reason:"KHR_texture_transform.rotation does not support component indices"};if(!Number.isInteger(a)||a<0||a>1)return{reason:`KHR_texture_transform.${s} component index "${o}" is invalid; only 0 and 1 are supported`}}return{type:"textureTransform",textureSlot:i.slot,path:s,component:a,baseTransform:Fo(r)}}function aR(n,e){let t=n;for(const i of e)if(t=t?.[i],!t)return null;return t}function cR(n){return n.slice(1).split("/").map(e=>e.replace(/~1/g,"/").replace(/~0/g,"~"))}function we(n){const e=Kb(n);if(e){const t=jb(e);if(t?.supportLevel==="none")return`${e} is referenced by this pointer, but ${t.comment.charAt(0).toLowerCase()}${t.comment.slice(1)}`}return`no runtime target exists for material property "${n.join("/")}"`}function lR(n){const e=Kb(n);if(e){const t=jb(e);if(t?.supportLevel==="none")return`${e} is referenced by this pointer, but ${t.comment.charAt(0).toLowerCase()}${t.comment.slice(1)}`}return`texture-transform target "${n.join("/")}" has no runtime texture-slot mapping`}function Kb(n){const e=n.indexOf("extensions"),t=n[e+1];return e>=0&&t?t:null}function Ln(n,e){k.warn(`KHR_animation_pointer target ${n} will be skipped because ${e}`)()}function uR(n,e){if(e.has(n))return e.get(n);const{value:t,components:i}=qb(n);_r(i===1,"accessorToJsArray1D must have exactly 1 component");const r=Array.from(t);return e.set(n,r),r}function hR(n,e){if(e.has(n))return e.get(n);const{value:t,components:i}=qb(n);_r(i>=1,"accessorToJsArray2D must have at least 1 component");const r=[];for(let s=0;s<t.length;s+=i)r.push(Array.from(t.slice(s,s+i)));return e.set(n,r),r}function qb(n){if(n.value)return _r(!(n.value instanceof BigInt64Array)&&!(n.value instanceof BigUint64Array),"glTF animation accessors cannot use BigInt component arrays"),{value:n.value,components:n.components};const e=n.bufferView?.data;_r(e!==void 0),_r(n.componentType===5126);const t=n.type==="SCALAR"?1:Number(n.type.slice(3));return{value:new Float32Array(e.buffer,e.byteOffset+(n.byteOffset||0),n.count*t),components:t}}function _r(n,e){if(!n)throw new Error(e)}function fR(n,e,t){if(e.enabled===!1||!n.animations?.length)return _h([],[],e,t);const i=n.animations.map((a,c)=>{let l=0;for(const u of a.samplers||[])for(const h of n.accessors[u.input]?.value||[]){const f=Number(h);if(!Number.isFinite(f)||f<0)return{name:a.name||`Animation-${c}`,duration:NaN};l=Math.max(l,f)}return{name:a.name||`Animation-${c}`,duration:l}}),r=Math.max(0,...(n.skins||[]).map(a=>a.joints.length)),s=new Map;for(const a of n.nodes)a.mesh&&s.set(a.mesh.id,(s.get(a.mesh.id)||0)+1);const o=n.meshes.flatMap(a=>a.primitives.map(c=>({jointCount:c.attributes.JOINTS_0&&c.attributes.WEIGHTS_0?r:0,morphTargetCount:c.targets?.length||0,count:Math.max(1,s.get(a.id)||0)})));return _h(i,o,e,t)}function dR(n,e){const t=new Map,i=new Set;for(const s of n.nodes){if(s.extensions?.EXT_mesh_gpu_instancing||s.scale?.some(o=>o===0)||s.matrix&&new Q(s.matrix).determinant()===0)return!1;(s.camera||typeof s.light=="number"||s.extensions?.KHR_lights_punctual)&&i.add(s.id);for(const o of s.children||[]){const a=t.get(o.id)||[];a.push(s.id),t.set(o.id,a)}}for(const s of i)for(const o of t.get(s)||[])i.add(o);const r=new Map(n.nodes.map(s=>[s.id,s]));return!e.some(s=>s.channels.some(o=>o.type==="node"&&o.path!=="weights"&&o.path!=="visibility"&&(i.has(o.targetNodeId)||o.path==="scale"&&(o.sampler.interpolation==="CUBICSPLINE"||o.sampler.output.some(a=>a.some((c,l)=>Math.sign(c)!==Math.sign(r.get(o.targetNodeId)?.scale?.[l]??1)))))))}function pR(n,e){const t=new Set;for(const a of n.scenes)a.preorderTraversal(c=>{c instanceof Le&&t.add(c)});const i=[...t].flatMap(a=>{const c=a.userData.gltfMesh;return c instanceof Le?c.children.flatMap(l=>l instanceof sn&&l.gpuAnimation?[{node:a,resources:l.gpuAnimation,relativeToBindPose:!0}]:[]):[]}),{animator:r}=n,s=_x({scenes:n.scenes,clips:r.getAnimations().map(a=>a.sourceClip),skins:n.skins.bindings,layout:e,targets:i}),o=()=>s(r);o(),r.setUpdateHandler(o)}function mR(n,e){const i=(n.extensions?.KHR_materials_variants?.variants||[]).map((o,a)=>({name:o.name||`Variant-${a}`,index:a})),r=new Set,s=[];for(const o of e)o.preorderTraversal(a=>{if(!(a instanceof sn)||r.has(a))return;const c=a.userData.gltfMaterialVariants;c&&(r.add(a),s.push({modelNode:a,...c}))});return{variants:i,bindings:s}}function Id(n){const e=[];return n.gltf.nodes.forEach((t,i)=>{const r=t.extensions?.KHR_billboard;if(!r)return;const s=n.gltfNodeIndexToNodeMap.get(i);$(s);const o=r.rotationAxis||["X","Y","Z"];$(o==="y"?n.allowLegacyYAxis===!0:o.length===3&&new Set(o).size===3&&o.every(a=>["X","Y","Z"].includes(a))),e.push({node:s,definition:{...r,...r.viewDirection?{viewDirection:[...r.viewDirection]}:{},...r.up?{up:[...r.up]}:{},rotationAxis:r.rotationAxis==="y"?"y":"all"},matrixAuthored:!!t.matrix})}),{scenes:n.scenes,bindings:e}}class gR extends xT{nodeOwner=new class extends gt{}({owner:this});constructor(e){super();try{e(this,this.nodeOwner)}catch(t){try{this.destroy()}catch(i){throw new AggregateError([t,i],"glTF conversion and cleanup failed")}throw t}}onBeforeDestroy(){try{this.skins?.destroy()}finally{try{this.billboards?.destroy()}finally{this.destroyResourceIfOwned(this.nodeOwner)}}}}function bR(n,e,t){return new gR((i,r)=>yR(i,r,n,e,t))}function yR(n,e,t,i,r){const s=v3(i);r?.strictExtensions&&jL(i,t);for(const T of i.nodes)if(T.boundingVolume&&!i.shapes?.[T.boundingVolume.shape])throw new Error("glTF boundingVolume refers to a missing shape");if(r?.billboards){const T=new Map;i.nodes.forEach((V,H)=>{V.extensions?.KHR_billboard&&T.set(H,new Le)}),new af(Id({gltf:i,scenes:[],gltfNodeIndexToNodeMap:T,allowLegacyYAxis:r.billboards.allowLegacyYAxis})).destroy()}const o=YL(i),a=r?.gpuAnimation?fR(i,r.gpuAnimation,t):null;a?.layout&&(!dR(i,o)||a.layout.clips.length!==o.length||new Set(o.map(T=>T.name)).size!==o.length)&&(a.layout=null,a.fallbackReason="unsupported-scene");const c=a?.layout,l=c?{...r,scenegraphGPUAnimation:{layout:c,jointCount:Math.max(0,...(i.skins||[]).map(T=>T.joints.length))}}:r,{scenes:u,materials:h,gltfMeshIdToNodeMap:f,gltfNodeIdToNodeMap:d,gltfNodeIndexToNodeMap:p,materialInstances:m}=SL(t,i,l,n,e);n.scenes=u,n.defaultSceneIndex=Math.max(0,i.scenes.indexOf(i.scene)),n.nodesByIndex=p,n.nodesById=d;const g=new Map;for(const[T,E]of p){const V=E.userData.gltfMesh;V instanceof Le&&g.set(E,{group:V,primitiveIndexCounts:i.nodes[T].mesh?.primitives.map(H=>H.indices?.count||H.indices?.value?.length)})}if(n.meshesByNode=g,r?.compileNodeLODs){const T=new Map;for(const E of p.keys()){const V=VL(i,E);V&&T.set(E,V.map(({nodeIndex:H,screenCoverage:fe})=>({nodeIndex:H,screenCoverage:fe})))}n.lodLevelsByNodeIndex=T}const y=r?.billboards?new af(Id({gltf:i,scenes:u,gltfNodeIndexToNodeMap:p,allowLegacyYAxis:r.billboards.allowLegacyYAxis})):null;n.billboards=y,u.forEach((T,E)=>{const V=s.get("scene",E);V&&(T.metadata.xmp=V);const H=i.scenes[E]?.extensions?.FB_geometry_metadata;H&&(T.metadata["fb:geometry"]=H)});const v=new Map;i.meshes.forEach((T,E)=>{const V=s.get("mesh",E);if(!V)return;v.set(T.id,V);const H=f.get(T.id);H&&(H.metadata.xmp=V)}),p.forEach((T,E)=>{const V=s.get("node",E);V&&(T.metadata.xmp=V);const H=i.nodes[E]?.boundingVolume;if(H){const z=i.shapes[H.shape];T.metadata.boundingVolume=structuredClone({volume:H,shape:z})}if(!v.size)return;const fe=i.nodes[E]?.mesh,J=fe&&v.get(fe.id),le=T.userData.gltfMesh;J&&le instanceof Le&&(le.metadata.xmp=J)}),h.forEach((T,E)=>{const V=s.get("material",E);if(V){T.metadata.xmp=V;for(const H of m.get(E)||[])H.metadata.xmp=V}});const b=_3(i,p),x=new vT(b.declarations.map(T=>T.joint)),S=(i.lights||i.extensions?.KHR_lights_punctual?.lights||[]).map(T=>({...T,...Array.isArray(T.color)?{color:[...T.color]}:{},...T.spot?{spot:{...T.spot}}:{}})),A=(i.cameras||[]).map(T=>{const E={...T};return T.perspective&&(E.perspective={...T.perspective}),T.orthographic&&(E.orthographic={...T.orthographic}),E}),M=LL(i.nodes,d,S),L=new dT(M,r?.useByteColors??!0),R=L.lights,B=()=>L.update(),N=new DL({onVisibilityChange:B,onLightChange:B,properties:r?.properties??void 0,cameras:A,lightDefinitions:S,animations:o,gltfNodeIdToNodeMap:n.nodesById,materials:h,materialInstances:m,...c?{autoplay:"first",evaluateNodeTransforms:!1}:{}}),D=new fT(mR(i,u)),O=Hb(i,t),C=new uT(T3({device:t,gltf:i,scenes:u,gltfNodeIndexToNodeMap:p}));n.skins=C;for(const T of C.bindings)for(const E of T.models){if(!E.bounds||!T.joints.length)continue;const V=To();for(let H=0;H<T.joints.length;H++)Ao(V,E.bounds,T.jointMatrices.subarray(H*16,H*16+16));E.bounds=V}const I=u.map(T=>Xb(T.getBounds())),P=vR(I);N.setUpdateHandler(()=>{C.update(),M.length&&B()});const F=new Set;for(const T of u)T.preorderTraversal(E=>{E instanceof sn&&E.userData.morphTargets&&F.add(E)});Object.assign(n,{metadata:s,materials:h,billboards:y,variants:D,joints:x,jointIssues:b.issues,cameras:A,animator:N,animations:o,animationStats:{mode:c?"gpu":"cpu",...c?{sampleRate:c.sampleRate}:{},frameCount:c?.frameCount||0,clipCount:c?.clips.length||0,morphGroupCount:F.size,estimatedByteLength:a?.estimatedByteLength||0,...a?.fallbackReason?{fallbackReason:a.fallbackReason}:{}},lights:R,punctualLights:L,extensionSupport:O,sceneBounds:I,modelBounds:P,gltfMeshIdToNodeMap:f,gltfNodeIdToNodeMap:d,gltfNodeIndexToNodeMap:p,skins:C,gltf:i}),c&&pR(n,c)}function Xb(n){if(!n)return{bounds:null,center:[0,0,0],size:[0,0,0],radius:.5,recommendedOrbitDistance:1};const e=[[n[0][0],n[0][1],n[0][2]],[n[1][0],n[1][1],n[1][2]]],t=[e[1][0]-e[0][0],e[1][1]-e[0][1],e[1][2]-e[0][2]],i=[e[0][0]+t[0]*.5,e[0][1]+t[1]*.5,e[0][2]+t[2]*.5],r=Math.max(t[0],t[1],t[2])*.5,s=Math.max(.5*Math.hypot(t[0],t[1],t[2]),.001);return{bounds:e,center:i,size:t,radius:s,recommendedOrbitDistance:Math.max(Math.max(r,.001)/Math.tan(Math.PI/6)*1.15,s*1.1)}}function vR(n){let e=null;for(const t of n)if(t.bounds){if(!e){e=[[...t.bounds[0]],[...t.bounds[1]]];continue}for(let i=0;i<3;i++)e[0][i]=Math.min(e[0][i],t.bounds[0][i]),e[1][i]=Math.max(e[1][i],t.bounds[1][i])}return Xb(e)}const _R={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5124:Int32Array,5125:Uint32Array,5126:Float32Array,5130:Float64Array,5131:up(),5134:BigInt64Array,5135:BigUint64Array};function Yb(n,e){const t=_R[n.componentType];$(t);const i=n.count*n.components*t.BYTES_PER_ELEMENT;return $(i>=0&&i<=e.byteLength),{ArrayType:t,byteLength:i}}function xR(n,e,t){return new Uint8Array(n,e,t).slice().buffer}function Ed(n,e,t=n.byteOffset||0,i=n.count){const{ArrayType:r}=Yb(n,e),o={MAT2:2,MAT3:3,MAT4:4}[n.type],a=o||1,c=n.components/a*n.bytesPerComponent,l=o?Math.ceil(c/4)*4:c,u=e.byteStride||a*l,h=i>0?(i-1)*u+(a-1)*l+c:0;$(t>=0&&t+h<=e.byteLength);const f=e.buffer,d=e.byteOffset||0;$(d>=0&&d+e.byteLength<=f.byteLength);const p=new Uint8Array(f.arrayBuffer,f.byteOffset+d+t,h),m=new Uint8Array(i*n.bytesPerElement);for(let g=0;g<i;g++)for(let y=0;y<a;y++){const v=g*u+y*l,b=g*n.bytesPerElement+y*c;m.set(p.subarray(v,v+c),b)}return new r(m.buffer)}const SR={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wR={5120:1,5121:1,5122:2,5123:2,5124:4,5125:4,5126:4,5130:8,5131:2,5134:8,5135:8},Nt={TEXTURE_MAG_FILTER:10240,TEXTURE_MIN_FILTER:10241,TEXTURE_WRAP_S:10242,TEXTURE_WRAP_T:10243,REPEAT:10497,LINEAR:9729,NEAREST_MIPMAP_LINEAR:9986},Ld={magFilter:Nt.TEXTURE_MAG_FILTER,minFilter:Nt.TEXTURE_MIN_FILTER,wrapS:Nt.TEXTURE_WRAP_S,wrapT:Nt.TEXTURE_WRAP_T},MR={[Nt.TEXTURE_MAG_FILTER]:Nt.LINEAR,[Nt.TEXTURE_MIN_FILTER]:Nt.NEAREST_MIPMAP_LINEAR,[Nt.TEXTURE_WRAP_S]:Nt.REPEAT,[Nt.TEXTURE_WRAP_T]:Nt.REPEAT};function TR(){return{id:"default-sampler",parameters:MR}}function Rd(n){return wR[n]}function Pd(n){return SR[n]}class AR{json;buffers=[];images=[];postProcess(e){const{json:t,buffers:i=[],images:r=[]}=e;$(t);const s=Math.max(t.buffers?.length||0,i.length);return this.buffers=Array.from({length:s},(o,a)=>({...t.buffers?.[a]||{},...i[a]||{}})),this.images=r,this.json=this._resolveTree(e.json),this.json.buffers=this.buffers,this.json.gaussianSplatPrimitives=e.gaussianSplatPrimitives,this.json}_resolveTree(e){const t={...e,accessors:e.accessors??[],animations:e.animations??[],buffers:e.buffers??[],bufferViews:e.bufferViews??[],cameras:e.cameras??[],images:e.images??[],materials:e.materials??[],meshes:e.meshes??[],nodes:e.nodes??[],samplers:e.samplers??[],scenes:e.scenes??[],skins:e.skins??[],textures:e.textures??[],extensionsUsed:e.extensionsUsed??[],extensionsRequired:e.extensionsRequired??[]};return this.json=t,e.bufferViews&&(t.bufferViews=e.bufferViews.map((i,r)=>this._resolveBufferView(i,r))),e.cameras&&(t.cameras=e.cameras.map((i,r)=>this._resolveCamera(i,r))),e.images&&(t.images=e.images.map((i,r)=>this._resolveImage(i,r))),t.asset=this._resolveAsset(e.asset),e.samplers&&(t.samplers=e.samplers.map((i,r)=>this._resolveSampler(i,r))),e.textures&&(t.textures=e.textures.map((i,r)=>this._resolveTexture(i,r))),e.accessors&&(t.accessors=e.accessors.map((i,r)=>this._resolveAccessor(i,r))),e.materials&&(t.materials=e.materials.map((i,r)=>this._resolveMaterial(i,r))),e.meshes&&(t.meshes=e.meshes.map((i,r)=>this._resolveMesh(i,r))),e.nodes&&(t.nodes=e.nodes.map((i,r)=>this._resolveNode(i,r)),t.nodes=t.nodes.map(i=>this._resolveNodeChildren(i))),e.skins&&(t.skins=e.skins.map((i,r)=>this._resolveSkin(i,r)),e.nodes?.forEach((i,r)=>{i.skin!==void 0&&(t.nodes[r].skin=this.getSkin(i.skin))})),e.scenes&&(t.scenes=e.scenes.map((i,r)=>this._resolveScene(i,r))),typeof this.json.scene=="number"&&t.scenes&&(t.scene=t.scenes[this.json.scene]),t}getScene(e){return this._get(this.json.scenes,e)}getNode(e){return this._get(this.json.nodes,e)}getSkin(e){return this._get(this.json.skins,e)}getMesh(e){return this._get(this.json.meshes,e)}getMaterial(e){return this._get(this.json.materials,e)}getAccessor(e){const t=this._get(this.json.accessors,e);if(typeof e=="object"){const i=Pd(t.type),r=Rd(t.componentType);return{...t,components:i,bytesPerComponent:r,bytesPerElement:i*r}}return t}getCamera(e){return this._get(this.json.cameras,e)}getTexture(e){return this._get(this.json.textures,e)}getSampler(e){return this._get(this.json.samplers,e)}getImage(e){return this._get(this.json.images,e)}getBufferView(e){return this._get(this.json.bufferViews,e)}getBuffer(e){return this._get(this.json.buffers,e)}_get(e,t){if(typeof t=="object")return t;const i=e&&e[t];return $(i),i}_resolveAsset(e){return{...e,thumbnail:e.thumbnail!==void 0?this.getImage(e.thumbnail):void 0}}_resolveScene(e,t){return{...e,id:e.id||`scene-${t}`,nodes:(e.nodes||[]).map(i=>this.getNode(i))}}_resolveNode(e,t){const i={...e,id:e?.id||`node-${t}`};return e.mesh!==void 0&&(i.mesh=this.getMesh(e.mesh)),e.camera!==void 0&&(i.camera=this.getCamera(e.camera)),e.skin!==void 0&&(i.skin=this.getSkin(e.skin)),i}_resolveNodeChildren(e){return e.children&&(e.children=e.children.map(t=>this.getNode(t))),e}_resolveSkin(e,t){const i=typeof e.inverseBindMatrices=="number"?this.getAccessor(e.inverseBindMatrices):void 0;return{...e,id:e.id||`skin-${t}`,inverseBindMatrices:i}}_resolveMesh(e,t){const i={...e,id:e.id||`mesh-${t}`,primitives:[]};return e.primitives&&(i.primitives=e.primitives.map((r,s)=>{const o={...r,attributes:{},indices:void 0,material:void 0},a=r.attributes;for(const c in a)o.attributes[c]=this.getAccessor(a[c]);return r.indices!==void 0&&(o.indices=this.getAccessor(r.indices)),r.material!==void 0&&(o.material=this.getMaterial(r.material)),CR(o,i.id,s)})),i}_resolveMaterial(e,t){const i={...e,id:e.id||`material-${t}`};if(i.normalTexture&&(i.normalTexture={...i.normalTexture},i.normalTexture.texture=this.getTexture(i.normalTexture.index)),i.occlusionTexture&&(i.occlusionTexture={...i.occlusionTexture},i.occlusionTexture.texture=this.getTexture(i.occlusionTexture.index)),i.emissiveTexture&&(i.emissiveTexture={...i.emissiveTexture},i.emissiveTexture.texture=this.getTexture(i.emissiveTexture.index)),i.emissiveFactor||(i.emissiveFactor=[0,0,0]),i.pbrMetallicRoughness){i.pbrMetallicRoughness={...i.pbrMetallicRoughness};const r=i.pbrMetallicRoughness;r.baseColorTexture&&(r.baseColorTexture={...r.baseColorTexture},r.baseColorTexture.texture=this.getTexture(r.baseColorTexture.index)),r.metallicRoughnessTexture&&(r.metallicRoughnessTexture={...r.metallicRoughnessTexture},r.metallicRoughnessTexture.texture=this.getTexture(r.metallicRoughnessTexture.index))}return i}_resolveAccessor(e,t){const i=Rd(e.componentType),r=Pd(e.type),s=i*r,o={...e,id:e.id||`accessor-${t}`,bytesPerComponent:i,components:r,bytesPerElement:s,value:void 0,bufferView:void 0,sparse:void 0};if(e.bufferView!==void 0&&(o.bufferView=this.getBufferView(e.bufferView)),e.value)$(e.value.length===o.count*o.components),o.value=e.sparse?Uint8Array.prototype.slice.call(e.value):e.value;else if(o.bufferView)o.value=Ed(o,o.bufferView);else{const{ArrayType:a}=Yb(o,{byteLength:o.count*o.bytesPerElement});o.value=new a(o.count*o.components)}return e.sparse&&this._applySparseAccessor(o,e.sparse),o}_applySparseAccessor(e,t){const i=IR(t.indices.componentType),r=this._getTypedArrayFromBufferView(i,this.getBufferView(t.indices.bufferView),t.indices.byteOffset||0,t.count),s=Ed({...e,count:t.count},this.getBufferView(t.values.bufferView),t.values.byteOffset||0,t.count);for(let o=0;o<t.count;o++){const a=Number(r[o]);$(Number.isInteger(a)&&a>=0&&a<e.count);for(let c=0;c<e.components;c++){const l=a*e.components+c,u=o*e.components+c;Reflect.set(e.value,l,s[u])}}}_getTypedArrayFromBufferView(e,t,i,r){const s=r*e.BYTES_PER_ELEMENT;$(i>=0&&s>=0&&i+s<=t.byteLength);const o=t.buffer,a=o.byteOffset+(t.byteOffset||0)+i,c=xR(o.arrayBuffer,a,s);return new e(c)}_resolveTexture(e,t){return{...e,id:e.id||`texture-${t}`,sampler:typeof e.sampler=="number"?this.getSampler(e.sampler):TR(),source:typeof e.source=="number"?this.getImage(e.source):void 0}}_resolveSampler(e,t){const i={id:e.id||`sampler-${t}`,...e,parameters:{}};for(const r of Object.keys(Ld)){const s=e[r];s!==void 0&&(i.parameters[Ld[r]]=s)}return i}_resolveImage(e,t){return{...e,id:e.id||`image-${t}`,image:this.images[t]??null,bufferView:e.bufferView!==void 0?this.getBufferView(e.bufferView):void 0}}_resolveBufferView(e,t){const i=e.buffer,r=this.buffers[i];$(r),$(r.byteOffset>=0&&r.byteLength>=0&&r.byteOffset+r.byteLength<=r.arrayBuffer.byteLength);const s=e.byteOffset||0;$(s>=0&&e.byteLength>=0&&s+e.byteLength<=r.byteLength);const o=r.byteOffset+s;return{id:`bufferView-${t}`,...e,buffer:this.buffers[i],data:new Uint8Array(r.arrayBuffer,o,e.byteLength)}}_resolveCamera(e,t){return{...e,id:e.id||`camera-${t}`}}}function CR(n,e,t){if(n.mode!==2&&n.mode!==6)return n;const i=n.indices?.value,r=n.indices?.count??ER(n),s=LR(i,r),o=s<=65535?Uint16Array:Uint32Array,a=n.mode===2?PR(i,r,o):NR(i,r,o);return n.mode=n.mode===2?1:4,n.indices={id:`${e}-primitive-${t}-portable-indices`,components:1,bytesPerComponent:o.BYTES_PER_ELEMENT,bytesPerElement:o.BYTES_PER_ELEMENT,componentType:o===Uint16Array?5123:5125,normalized:!1,count:a.length,type:"SCALAR",min:a.length?[RR(a)]:void 0,max:a.length?[s]:void 0,value:a},n}function IR(n){switch(n){case 5121:return Uint8Array;case 5123:return Uint16Array;case 5125:return Uint32Array;default:throw new Error(`Invalid glTF sparse index component type ${n}`)}}function ER(n){const e=Object.values(n.attributes)[0];return $(e),e.count}function LR(n,e){if(!n)return Math.max(0,e-1);let t=0;for(let i=0;i<e;i++)t=Math.max(t,Number(n[i]));return t}function RR(n){let e=1/0;for(const t of n)e=Math.min(e,t);return e}function xr(n,e){return n?Number(n[e]):e}function PR(n,e,t){if(e<2)return new t(0);const i=new t(e*2);for(let r=0;r<e;r++)i[r*2]=xr(n,r),i[r*2+1]=xr(n,(r+1)%e);return i}function NR(n,e,t){const i=Math.max(0,e-2),r=new t(i*3);for(let s=0;s<i;s++)r[s*3]=xr(n,0),r[s*3+1]=xr(n,s+1),r[s*3+2]=xr(n,s+2);return r}function BR(n){return new AR().postProcess(n)}function OR(n){const e=[],t=[],i=[];for(const{positions:r,indices:s,color:o}of n.primitives){const a=Math.floor(r.length/3),c=s?.length??a;if(!c)continue;U(c%3===0,"Model triangle index or vertex count must be a multiple of 3");const l=Float32Array.from(r).subarray(0,a*3),u=[1/0,1/0,1/0],h=[-1/0,-1/0,-1/0];for(let m=0;m<l.length;m++){const g=m%3;u[g]=Math.min(u[g],l[m]),h[g]=Math.max(h[g],l[m])}const f=e.push({type:"VEC3",componentType:5126,count:a,value:l,min:u,max:h})-1,d=t.push({doubleSided:!0,pbrMetallicRoughness:{baseColorFactor:nt(o??"#b8c2d1"),metallicFactor:0}})-1,p={attributes:{POSITION:f},material:d};s&&(p.indices=e.push({type:"SCALAR",componentType:5125,count:c,value:Uint32Array.from(s)})-1),i.push(p)}return{buffers:[],json:{asset:{version:"2.0"},accessors:e,materials:t,meshes:[{primitives:i}],nodes:[{mesh:0}],scenes:[{nodes:[0]}],scene:0}}}function DR(n,e,t,[i,r]){const s=n.transform([e,t,-1,1]),o=n.transform([e,t,1,1]);let a=0,c=1;for(let l=0;l<3;l++){const u=s[l]/s[3],h=o[l]/o[3]-u;if(Math.abs(h)<1e-10){if(u<i[l]||u>r[l])return!1;continue}const f=(i[l]-u)/h,d=(r[l]-u)/h;if(a=Math.max(a,Math.min(f,d)),c=Math.min(c,Math.max(f,d)),a>c)return!1}return!0}async function FR(n,e,t,i){let r;if(typeof e=="string"){const A=pu().model;U(A,'Import "@antv/l7/loaders/model" before loading a model URL');const M=A.load;r=await M(e,A.GLTFLoader,{core:{fetch:{signal:i}}})}else r=OR(e);i?.throwIfAborted();const s=BR(r),{animation:o}=t;U(!o||s.animations.some(({name:A})=>A===o),`glTF animation not found: ${o}`);const{scenes:a,animator:c,destroy:l}=bR(n,s,{modelOptions:{parameters:{...rt,depthFormat:"depth24plus-stencil8"}}}),u=a[r.json.scene??0];o&&c.selectClip(o);const h=performance.now(),[f,d,p]=t.coordinates,[m,g]=ct([f,Math.max(-Bt,Math.min(Bt,d))]),[y,v,b]=t.rotation,x=new Q().rotateX(Math.PI/2).rotateZ(b).rotateY(v).rotateX(y).scale(t.scale),_=new Set;u.traverse(A=>{A instanceof sn&&(A.model.material&&_.add(A.model.material),A.model.shaderInputs.setProps({lighting:{useByteColors:!1,lights:[{type:"ambient",color:[1,1,1],intensity:.55},{type:"directional",color:[1,1,1],direction:[.45,-.65,-1],intensity:1}]}}))});for(const A of _){const M=A.shaderInputs.getUniformValues().pbrMaterial?.baseColorFactor??[1,1,1,1];A.setProps({pbrMaterial:{baseColorFactor:M.map((L,R)=>L*t.color[R])}})}const S=A=>{const M=A.unitsPerMeter,L=m-Math.round((m-A.centerWorld[0])/512)*512,R=new Q(A.viewProjectionMatrix);if(A.projection==="globe"){const[B,N,D]=nn([f,d]),O=f*Math.PI/180,C=-Math.sin(O),I=Math.cos(O),P=1+p*M;R.translate([B*P,N*P,D*P]).multiplyRight([C,I,0,0,-D*I,D*C,B*I-N*C,0,B,N,D,0,0,0,0,1])}else{const B=A.projection==="cartesian"?[f,d,p*M]:[L,g,p*M];R.translate(B)}return R.scale(M),R};return{draw(A,M){o&&c.setTime(performance.now()-h);const L=S(M),R=L.clone().invert(),B=M.projection?R.transform([0,0,-1,1]):R.transform([0,0,1,0]),N=[B[0]/B[3],B[1]/B[3],B[2]/B[3]];u.traverse((D,{worldMatrix:O})=>{if(!(D instanceof sn))return;const C=O.clone().multiplyRight(D.matrix);D.model.shaderInputs.setProps({pbrProjection:{modelMatrix:C,modelViewProjectionMatrix:L.clone().multiplyRight(C),normalMatrix:C.clone().invert().transpose(),camera:N}}),D.draw(A)},{worldMatrix:x})},pick(A,M){const L=S(M),R=A[0]/M.width*2-1,B=1-A[1]/M.height*2;let N=!1;return u.traverse((D,{worldMatrix:O})=>{if(N||!(D instanceof sn))return;const C=D.getBounds();if(!C)return;const I=L.clone().multiplyRight(O).multiplyRight(D.matrix).invert();N=DR(I,R,B,C)},{worldMatrix:x}),N},destroy:l}}class UR{constructor(e){this.scene=null,this.invalidate=()=>{},this.id=Ke(e,"model-layer"),this.visible=qe(e),this.pickable=kt(e),this.onHover=e.onHover,this.onClick=e.onClick,this.input=e.data;const[t,i,r=0]=e.coordinates;U([t,i,r].every(Number.isFinite),"model.coordinates must contain finite longitude, latitude, and altitude");const s=e.scale??1,o=typeof s=="number"?[s,s,s]:[...s];U(o.every(Number.isFinite),"model.scale must contain only finite numbers");const[a,c,l,u]=nt(e.tint??"#ffffff");this.placement={coordinates:[t,i,r],scale:o,rotation:(e.rotation??[0,0,0]).map(h=>h*Math.PI/180),color:[a,c,l,u*ze(e)],animation:typeof e.data=="string"?e.animation:void 0}}async build({device:e,invalidate:t},i){this.destroy(),this.invalidate=t,this.scene=await FR(e,this.input,this.placement,i)}draw(e,t){this.scene&&(this.scene.draw(e,t),this.placement.animation&&this.invalidate())}pick(e,t){return this.pickable&&this.placement.color[3]>0&&this.scene?.pick(e,t)?0:null}destroy(){this.scene?.destroy(),this.scene=null,this.invalidate=()=>{}}}function VR([n,e,t],i){const r=i.unitsPerMeter,s=i.viewProjectionMatrix;let o,a,c,l;if(i.projection==="globe"){l=nn([n,e]);const h=n*Math.PI/180;a=[-Math.sin(h),Math.cos(h),0],c=[-l[2]*a[1],l[2]*a[0],l[0]*a[1]-l[1]*a[0]],o=l.map(f=>f*(1+t*r))}else if(a=[1,0,0],c=[0,1,0],l=[0,0,1],i.projection==="cartesian")o=[n,e,t*r];else{const[h,f]=ct([n,Math.max(-Bt,Math.min(Bt,e))]),d=i.wrapLongitude===!1?0:Math.round((h-i.centerWorld[0])/512)*512;o=[h-d,f,t*r]}const u=[];for(const h of[a,c,l])for(let f=0;f<4;f++)u.push(r*(s[f]*h[0]+s[f+4]*h[1]+s[f+8]*h[2]));for(let h=0;h<4;h++)u.push(s[h]*o[0]+s[h+4]*o[1]+s[h+8]*o[2]+s[h+12]);return u}const kR=`#version 300 es
in vec3 a_position;
in vec4 a_color;
uniform vec3 u_anchor;
uniform float u_point_size;
out vec4 v_color;
${vt}
void main(void) {
  gl_Position = projectOffset(u_anchor.xy, a_position + vec3(0.0, 0.0, u_anchor.z));
  gl_PointSize = u_point_size * u_dpr;
  v_color = a_color;
}
`,GR=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  float distanceToCenter = length(gl_PointCoord - 0.5);
  if (distanceToCenter > 0.5) discard;
  float edge = 1.0 - smoothstep(0.38, 0.5, distanceToCenter);
  fragColor = vec4(v_color.rgb, v_color.a * edge);
}
`;class $R{constructor(e){this.resources=new Ze,this.chunks=[],this.id=Ke(e,"point-cloud-layer"),this.visible=qe(e),this.pickable=kt(e),this.onHover=e.onHover,this.onClick=e.onClick;const[t,i,r=0]=e.coordinates;U([t,i,r].every(Number.isFinite),"point-cloud.coordinates must contain finite longitude, latitude, and altitude"),this.anchor=[t,i,r],this.radius=e.radius??1,this.input=e.data,this.color=e.fill??"#61dafb",this.opacity=ze(e),this.lod=e.lod??!1}async build({device:e},t){this.resources.destroy();const i=typeof this.input=="string"?await VI(this.input,t):this.input;t?.throwIfAborted();const r=kI(i,this.color,this.opacity);this.chunks.length=0;for(const[s,o]of DI(r,this.lod,this.pickable).entries()){if(o.counts[2]===0)continue;const a=this.resources.add(new ke(e,{id:`${this.id}-${s}`,vs:kR,fs:GR,topology:"point-list",bufferLayout:[{name:"a_position",stepMode:"vertex",format:"float32x3"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:o.counts[2],attributes:{a_position:this.resources.add(e.createBuffer({data:o.positions})),a_color:this.resources.add(e.createBuffer({data:o.colors}))},parameters:{...rt,depthWriteEnabled:!0,depthCompare:"less-equal"}}));this.chunks.push({model:a,center:o.center,counts:o.counts,drawnCount:0,picking:this.pickable?o:void 0})}}draw(e,t){const i={..._t(t),u_anchor:this.anchor,u_point_size:this.radius*2},r=t.metersPerUnit??1,s=u=>t.project(t.projection==="cartesian"?[this.anchor[0]+u[0]/r,this.anchor[1]+u[1]/r]:UI(this.anchor,u)),o=s([0,0,0]),a=s([100,0,0]),c=Math.hypot(a[0]-o[0],a[1]-o[1])/100,l=Math.hypot(t.width,t.height);for(const u of this.chunks){u.drawnCount=0;const h=s(u.center);if(h[0]<-64||h[0]>t.width+64||h[1]<-64||h[1]>t.height+64)continue;const f=Math.hypot(h[0]-t.width/2,h[1]-t.height/2)/l,d=u.model;d.props.uniforms=i,u.drawnCount=this.lod?FI(u.counts,c,f):u.counts[2],d.setVertexCount(u.drawnCount),d.draw(e)}}pick([e,t],i){if(!this.pickable)return null;const r=VR(this.anchor,i),s=(this.radius*i.dpr)**2;let o=1,a=null;for(const{picking:c,drawnCount:l}of this.chunks)if(c)for(let u=0;u<l;u++){if(c.colors[u*4+3]===0)continue;const h=c.positions[u*3],f=c.positions[u*3+1],d=c.positions[u*3+2],p=r[3]*h+r[7]*f+r[11]*d+r[15];if(p<=0)continue;const m=(r[2]*h+r[6]*f+r[10]*d+r[14])/p;if(m<-1||m>o)continue;const g=(r[0]*h+r[4]*f+r[8]*d+r[12])/p,y=(r[1]*h+r[5]*f+r[9]*d+r[13])/p;if(Math.abs(g)>1||Math.abs(y)>1)continue;const v=e-(g+1)*i.width/2,b=t-(1-y)*i.height/2;v*v+b*b<=s&&(o=m,a=c.indexes?.[u]??u)}return a}destroy(){this.resources.destroy(),this.chunks.length=0}}async function Nd(n){switch(U(typeof n.id=="string"&&n.id.trim().length>0,"Layer config requires a non-empty id"),n.type){case"point":return new Sb(await St(n.data),n);case"line":return new Kn(await St(n.data),n);case"arc":return new QI(await St(n.data),n);case"polygon":return new Nb(await St(n.data),n);case"heatmap":return new fE(await St(n.data),n);case"wind":return new bE(await St(n.data),n);case"grid":return new _E(await St(n.data),n);case"hexagon":return new ME(await St(n.data),n);case"cluster":return new EE(await St(n.data),n);case"bitmap":return new LE(n);case"icon":return new BE(await St(n.data),n);case"text":return new zE(await St(n.data),n);case"mask":return new qE(await St(n.data),n);case"raster-tile":return new XE(n);case"mvt":return new Vs(n);case"cog":return new l3(n);case"trips":return new m3(await St(n.data),n);case"column":return new ks(await St(n.data),n);case"terrain":return new y3(n);case"terrain-tile":return new o3(n);case"model":return new UR(n);case"point-cloud":return new $R(n)}U(!1,`Unsupported layer.type: ${String(n.type)}`)}class zR{constructor(e,t,i){this.layer=e,this.hoverStyle=t,this.selectionStyle=i}get hasHoverStyle(){return this.hoverStyle!==void 0}move(e){this.hoverStyle&&this.updateHighlights(e,this.selected)}leave(){this.updateHighlights(void 0,this.selected)}click(e){if(!this.selectionStyle)return;const t=e?.layer===this.layer?e.featureId:void 0;this.updateHighlights(this.hovered,t===this.selected?void 0:t)}restoreSelection(e){const t=e?.selected;t!==void 0&&this.selectionStyle&&e?.layer.hasStableFeatureId?.(t)&&this.layer.hasStableFeatureId?.(t)&&this.updateHighlights(void 0,t)}updateHighlights(e,t){const i=this.hovered,r=this.selected;if(e===i&&t===r)return;const{hoverStyle:s,selectionStyle:o}=this;this.hovered=e,this.selected=t;const a=new Map;for(const c of new Set([i,r,e,t])){if(c===void 0)continue;const l=c===r?o:c===i?s:void 0,u=c===t?o:c===e?s:void 0;l!==u&&a.set(c,u??null)}a.size&&this.layer.setFeatureHighlights?.(a)}}class HR{constructor(e){this.options=e,this.entries=[],this.buildController=null,this.queue=Promise.resolve(),this.destroyed=!1}waitForIdle(){return this.queue}add(e,t){return this.enqueue(async()=>{await this.options.ready(),U(!this.destroyed,"Cannot add a layer to a destroyed map");const i=e.id;U(!this.get(i),`Duplicate layer.id: ${i}`);const r=c2(e);U(r||t===void 0,"Set display options directly on the layer config");const s=r?e:await Nd(e);this.destroyed&&(s.destroy(),U(!1,"Cannot add a layer to a destroyed map")),await this.build(s),this.destroyed&&(s.destroy(),U(!1,"Cannot add a layer to a destroyed map"));const o=r?void 0:{...e};(o?.type==="raster-tile"||o?.type==="mvt"||o?.type==="terrain-tile")&&this.options.context().viewport.projection==="cartesian"&&console.warn(`[l7] ${o.type} layer "${s.id}" requires a geographic view; Cartesian views are not supported`);const{zIndex:a,minVisibleZoom:c,maxVisibleZoom:l}=o??t??{};return this.entries.push({layer:s,config:o,display:{zIndex:a,minVisibleZoom:c,maxVisibleZoom:l},interaction:this.createInteraction(s,o)}),this.options.invalidate(),s})}get(e){return this.entries.find(({layer:t})=>t.id===e)?.layer}getInteraction(e){return this.entries.find(t=>t.layer===e)?.interaction}hasHoverStyles(){return this.entries.some(({interaction:e})=>e?.hasHoverStyle)}selectFeature(e){for(const{interaction:t}of this.entries)t?.click(e)}update(e,t){return this.enqueue(async()=>{await this.options.ready(),U(!this.destroyed,"Cannot update a layer on a destroyed map");const i=this.entries.find(({layer:p})=>p.id===e);U(i,`Layer not found: ${e}`);const{layer:r,config:s,display:o}=i,a=Object.keys(t);if(a.length&&a.every(p=>p==="zIndex"||p==="minVisibleZoom"||p==="maxVisibleZoom"))return i.display={...o,...t},this.options.invalidate(),r;if(U(s,"Remove and re-add class-based layers to update their configuration"),a.length===1&&"elevationScale"in t&&(r instanceof Kn||r instanceof ks))return r.elevationScale.setTarget(t.elevationScale??1),i.config={...s,elevationScale:t.elevationScale},this.options.invalidate(),r;const c={...s,...o,...t,id:s.id,type:s.type},l=await Nd(c);this.destroyed&&(l.destroy(),U(!1,"Cannot update a layer on a destroyed map")),await this.build(l);const u=this.createInteraction(l,c);try{!this.destroyed&&this.entries.includes(i)&&this.options.beforeDestroy?.(r),U(!this.destroyed&&this.entries.includes(i),`Layer removed before update completed: ${e}`),u?.restoreSelection(i.interaction)}catch(p){throw l.destroy(),p}const{zIndex:h,minVisibleZoom:f,maxVisibleZoom:d}=c;return(l instanceof Kn||l instanceof ks)&&(r instanceof Kn||r instanceof ks)&&l.elevationScale.inherit(r.elevationScale),l instanceof Vs&&r instanceof Vs&&l.inheritVisibleTiles(r),i.layer=l,i.config=c,i.display={zIndex:h,minVisibleZoom:f,maxVisibleZoom:d},i.interaction=u,r.destroy(),this.options.invalidate(),l})}remove(e){const t=this.entries.findIndex(({layer:r})=>r.id===e);if(t<0)return!1;const[{layer:i}]=this.entries.splice(t,1);return this.options.beforeDestroy?.(i),i.destroy(),this.options.invalidate(),!0}visible(e){return this.entries.filter(({layer:t,display:i})=>t.visible&&e>=(i.minVisibleZoom??-1/0)&&e<=(i.maxVisibleZoom??1/0)).sort((t,i)=>(t.display.zIndex??0)-(i.display.zIndex??0)).map(({layer:t})=>t)}layersForRender(e){const t=this.visible(e),i=new Set(t);for(const{layer:r}of this.entries)r instanceof Vs&&!i.has(r)&&r.releaseVisibleTiles();return t}destroy(){if(!this.destroyed){this.destroyed=!0,this.buildController?.abort(),this.buildController=null;for(const{layer:e}of this.entries)e.destroy();this.entries.length=0}}createInteraction(e,t){if(!e.pickable||!e.setFeatureHighlights||!t)return;const i="hover"in t?t.hover:void 0,r="selection"in t?t.selection:void 0;if(i||r)return new zR(e,i,r)}enqueue(e){const t=this.queue.then(e);return this.queue=t.then(()=>{},()=>{}),t}async build(e){const t=new AbortController;this.buildController=t;try{await e.build(this.options.context(),t.signal)}catch(i){throw e.destroy(),i}finally{this.buildController=null}}}class jR{constructor(e,t,i,r,s){this.container=e,this.canvas=t,this.provider=i,this.getViewport=r,this.options=s,this.events=new AbortController,this.frame=new Ll(()=>this.flush()),this.suspensions=new Set,this.pointers=new Map,this.gesture="idle",this.touchStart=[],this.touching=!1,this.moved=!1,this.lastTouchZoom=-1/0,this.onDown=c=>{if(this.ignores(c))return;const l=c.pointerType==="touch";if(l&&!this.touchEnabled)return;const u=this.options.cooperativeGestures&&this.options.touchPitch!==!1?3:2;if(this.pointers.size&&(!l||!this.touching||this.pointers.size===u))return;const h=!l&&(c.button===2||c.button===0&&c.ctrlKey),f=!l&&c.button===0&&c.shiftKey&&this.options.boxZoom!==!1;if(!l&&!f&&(h?this.options.dragRotate===!1:c.button!==0))return;if(this.frame.renderNow(),this.pointers.size)this.gesture="touch",this.touchMode=void 0,this.moved=!0,this.tap=void 0;else if(this.moved=!1,this.touching=l,this.gesture=f?"box":h?"rotate":this.options.dragPan===!1||l&&this.options.cooperativeGestures?"idle":"pan",!l&&this.gesture==="idle")return;const d=this.pixel(c);this.pointers.set(c.pointerId,d),f&&(c.preventDefault(),this.boxStart=d),!l&&(f||this.options.keyboard!==!1)&&this.container.focus({preventScroll:!0}),this.gesture==="touch"&&(this.touchStart=[...this.pointers.values()]),(!l||!this.options.cooperativeGestures||this.pointers.size>1)&&this.container.setPointerCapture(c.pointerId)},this.onMove=c=>{const l=this.pointers.get(c.pointerId);if(!l)return;const u=this.pixel(c);if(!this.moved&&Math.hypot(u[0]-l[0],u[1]-l[1])<3*this.dpr)return;if(this.moved=!0,this.gesture==="idle"){this.pointers.set(c.pointerId,u);return}this.pending&&this.pending.gesture!==this.gesture&&this.frame.renderNow();const h=this.pending?.from??[...this.pointers.values()];this.pointers.set(c.pointerId,u),this.pending={from:h,to:[...this.pointers.values()],gesture:this.gesture},this.frame.invalidate()},this.onCancel=c=>{this.finish(c)&&(this.tap=void 0,this.gesture==="box"&&(this.pending=void 0,this.gesture="idle",this.clearBox()))},this.onUp=c=>{if(this.gesture==="box"&&this.finish(c)){const f=this.boxStart;this.pending=void 0,this.gesture="idle",this.clearBox(),f&&this.moved&&this.zoomToBox(f,this.pixel(c));return}const l=this.pointers.get(c.pointerId);if(!this.finish(c)||!this.touching||this.options.doubleClickZoom===!1)return;const u=this.pixel(c);if(this.moved||this.pointers.size||l&&Math.hypot(u[0]-l[0],u[1]-l[1])>10*this.dpr){this.tap=void 0;return}const h=performance.now();this.tap&&h-this.tap.time<300&&Math.hypot(u[0]-this.tap.pixel[0],u[1]-this.tap.pixel[1])<24*this.dpr?(this.tap=void 0,this.moved=!0,this.lastTouchZoom=h,this.zoomBy(1,u)):this.tap={pixel:u,time:h}},this.onClick=c=>{!this.moved||c.detail===0||this.ignores(c)||(this.moved=!1,c.preventDefault(),c.stopImmediatePropagation())},this.onContextMenu=c=>{this.ignores(c)||c.preventDefault()},this.onTouchMove=c=>{const l=this.pointers.size;l>=2&&(this.options.dragPan!==!1||this.options.touchZoomRotate!==!1||l>=3&&this.options.touchPitch!==!1)&&!this.ignores(c)&&c.preventDefault()},this.onWheel=c=>{if(this.ignores(c)||this.options.cooperativeGestures&&!c.ctrlKey&&!c.metaKey)return;c.preventDefault();const l=c.deltaMode===1?16:c.deltaMode===2?this.container.clientHeight:1;this.zoomBy(-c.deltaY*l*.002,this.pixel(c))},this.onDoubleClick=c=>{this.ignores(c)||performance.now()-this.lastTouchZoom<300||(c.preventDefault(),this.zoomBy(c.shiftKey?-1:1,this.pixel(c)))},this.onKeyDown=c=>{if(this.ignores(c)||c.altKey||c.ctrlKey||c.metaKey)return;if(c.key==="Escape"&&this.gesture==="box"){c.preventDefault();const d=this.moved;this.resetGesture(),this.moved=d;return}if(this.options.keyboard===!1||this.pointers.size)return;const l=this.getViewport();if(!l)return;const u=this.viewCenter(l);if(c.key==="+"||c.key==="="||c.key==="-"||c.key==="_"){c.preventDefault();const d=c.key==="-"||c.key==="_"?-1:1;this.zoomBy(d*(c.shiftKey?2:1),u);return}const h=+(c.key==="ArrowRight")-+(c.key==="ArrowLeft"),f=+(c.key==="ArrowDown")-+(c.key==="ArrowUp");if(!(!h&&!f))if(c.preventDefault(),c.shiftKey){const{bearing:d,pitch:p}=this.provider.getCameraState();this.changeCamera({bearing:d+h*15,pitch:p-f*10})}else{const d=l instanceof ht?Math.min(100*l.dpr,l.radius*.8):100*l.dpr;this.changeCamera({},[u[0]+h*d,u[1]+f*d],u)}},this.previousTouchAction=e.style.touchAction;const{signal:o}=this.events,a=s.keyboard!==!1||s.boxZoom!==!1;this.addedTabIndex=a&&!e.hasAttribute("tabindex"),this.addedTabIndex&&(e.tabIndex=s.keyboard===!1?-1:0),a&&e.addEventListener("keydown",this.onKeyDown,{signal:o}),this.touchEnabled=s.dragPan!==!1||s.touchZoomRotate!==!1||s.touchPitch!==!1||s.doubleClickZoom!==!1,this.touchEnabled&&(e.style.touchAction=s.cooperativeGestures?"pan-x pan-y":"none"),e.addEventListener("pointerdown",this.onDown,{signal:o}),e.addEventListener("pointermove",this.onMove,{signal:o}),e.addEventListener("pointerup",this.onUp,{signal:o}),e.addEventListener("pointercancel",this.onCancel,{signal:o}),e.addEventListener("lostpointercapture",this.onCancel,{signal:o}),e.addEventListener("click",this.onClick,{signal:o,capture:!0}),s.dragRotate!==!1&&e.addEventListener("contextmenu",this.onContextMenu,{signal:o}),s.scrollZoom!==!1&&e.addEventListener("wheel",this.onWheel,{signal:o,passive:!1}),s.doubleClickZoom!==!1&&e.addEventListener("dblclick",this.onDoubleClick,{signal:o}),s.cooperativeGestures&&this.touchEnabled&&e.addEventListener("touchmove",this.onTouchMove,{signal:o,passive:!1})}suspend(){const e=Symbol();return this.suspensions.add(e),this.resetGesture(),this.frame.renderNow(),()=>{this.suspensions.delete(e)}}destroy(){this.events.abort(),this.frame.destroy(),this.resetGesture(),this.suspensions.clear(),this.container.style.touchAction=this.previousTouchAction,this.addedTabIndex&&this.container.removeAttribute("tabindex")}resetGesture(){for(const e of this.pointers.keys())this.container.hasPointerCapture(e)&&this.container.releasePointerCapture(e);this.pointers.clear(),this.gesture="idle",this.touchStart=[],this.touchMode=void 0,this.touching=!1,this.moved=!1,this.pending=void 0,this.tap=void 0,this.lastTouchZoom=-1/0,this.clearBox()}get dpr(){return this.getViewport()?.dpr??1}ignores(e){return this.suspensions.size>0||e.defaultPrevented||vc(e.target,this.container)}pixel(e){return Fs(e,this.canvas)}finish(e){return this.pointers.has(e.pointerId)?(this.gesture==="touch"&&this.frame.renderNow(),this.pointers.delete(e.pointerId),this.pointers.size>=2?(this.touchStart=[...this.pointers.values()],this.touchMode=void 0):this.pointers.size===1&&(this.gesture=this.options.dragPan===!1||this.options.cooperativeGestures?"idle":"pan"),!0):!1}viewCenter(e){return e instanceof ht?e.centerPixel:[e.width/2,e.height/2]}updateBox(e){if(!this.boxStart)return;this.box||(this.box=this.container.ownerDocument.createElement("div"),this.box.setAttribute("aria-hidden","true"),this.box.style.cssText="position:absolute;z-index:1;pointer-events:none;box-sizing:border-box;border:1px solid #76b8ff;background:#76b8ff33",this.container.append(this.box));const[t,i]=this.boxStart;this.box.style.left=`${Math.min(t,e[0])/this.dpr}px`,this.box.style.top=`${Math.min(i,e[1])/this.dpr}px`,this.box.style.width=`${Math.abs(t-e[0])/this.dpr}px`,this.box.style.height=`${Math.abs(i-e[1])/this.dpr}px`}clearBox(){this.box?.remove(),this.box=void 0,this.boxStart=void 0}zoomToBox([e,t],[i,r]){const s=this.getViewport();if(!s)return;const o=Math.abs(e-i),a=Math.abs(t-r);if(Math.min(o,a)<3*s.dpr)return;const c=[(e+i)/2,(t+r)/2];if(!s.unproject(c).every(Number.isFinite))return;const l=Math.log2(Math.min(s.width/o,s.height/a));if(l<=0)return;const u=this.provider.constrainGestureZoom(this.provider.getCameraState().zoom+l);this.changeCamera({zoom:u},c,this.viewCenter(s))}zoomBy(e,t){this.frame.renderNow();const{zoom:i}=this.provider.getCameraState(),r=this.provider.constrainGestureZoom(i+e);r!==i&&this.changeCamera({zoom:r},t,t)}flush(){const e=this.pending;if(this.pending=void 0,!e)return;const{from:t,to:i,gesture:r}=e;if(r==="touch")this.moveTouch(t,i);else if(r==="box")this.updateBox(i[0]);else if(r==="pan")this.changeCamera({},t[0],i[0]);else if(r==="rotate"){const{bearing:s,pitch:o}=this.provider.getCameraState();this.changeCamera({bearing:s+(i[0][0]-t[0][0])*.35/this.dpr,pitch:o-(i[0][1]-t[0][1])*.35/this.dpr})}}moveTouch(e,t){const[i,r]=t,[s,o]=this.touchMode?e:this.touchStart;if(!this.touchMode){const x=Math.hypot(i[0]-s[0],i[1]-s[1]),_=Math.hypot(r[0]-o[0],r[1]-o[1]);if(Math.max(x,_)<5*this.dpr||Math.min(x,_)<2*this.dpr&&Math.max(x,_)<16*this.dpr)return}const{zoom:a,bearing:c,pitch:l}=this.provider.getCameraState(),u=Math.hypot(o[0]-s[0],o[1]-s[1]),h=Math.hypot(r[0]-i[0],r[1]-i[1]),f=Math.atan2(o[1]-s[1],o[0]-s[0]),p=Math.atan2(r[1]-i[1],r[0]-i[0])-f,m=Math.atan2(Math.sin(p),Math.cos(p)),g=i[1]-s[1],y=r[1]-o[1],v=Math.min(Math.abs(g),Math.abs(y)),b=g*y>0&&v>Math.max(Math.abs(i[0]-s[0]),Math.abs(r[0]-o[0]),Math.abs(h-u),Math.abs(m)*u);if(this.touchMode||(b&&this.options.touchPitch!==!1&&(!this.options.cooperativeGestures||t.length>=3)?this.touchMode="pitch":(this.options.dragPan!==!1||this.options.touchZoomRotate!==!1)&&(this.touchMode="transform")),this.touchMode==="pitch")this.changeCamera({pitch:l-(g+y)*.2/this.dpr});else if(this.touchMode==="transform"){const x=[(s[0]+o[0])/2,(s[1]+o[1])/2],_=this.options.dragPan===!1?x:[(i[0]+r[0])/2,(i[1]+r[1])/2],S=this.options.touchZoomRotate!==!1&&u>0&&h>0?{zoom:this.provider.constrainGestureZoom(a+Math.log2(h/u)),bearing:c-m*180/Math.PI}:{};this.changeCamera(S,x,_)}}changeCamera(e,t,i){const r=this.provider.getCameraState(),s={...r,...e};s.pitch=Math.max(0,Math.min(85,s.pitch));const o=this.getViewport();if(o&&t&&i){const a=Object.keys(e).length?this.provider.createViewport(o.width,o.height,o.dpr,s):o;Object.assign(s,HT(o,a,t,i,s))}(s.longitude!==r.longitude||s.latitude!==r.latitude||s.zoom!==r.zoom||s.pitch!==r.pitch||s.bearing!==r.bearing)&&this.provider.setCameraState(s)}}let rP=class{constructor(e){this.detach=[],this.components=new globalThis.Map,this.provider=null,this.ownsProvider=!0,this.basemapInstance=null,this.renderer=null,this.viewport=null,this.globeSurface=null,this.globeLighting=null,this.resizeObserver=null,this.viewListeners=new Set,this.viewKey="",this.hovered=null,this.hoverRefreshQueued=!1,this.destroyed=!1,this.dpr=1,this.onCameraChange=()=>{!this.renderer||!this.provider||this.scheduler.renderNow()},this.render=()=>{const l=this.renderer,u=this.provider;if(!l||!u)return;const[h,f]=this.canvasSize();l.device.getCanvasContext().setDrawingBufferSize(h,f);const d=u.createViewport?u.createViewport(h,f,this.dpr):new mt(u.getCameraState(),h,f,this.dpr);this.viewport=d;const p=this.layerManager.layersForRender(d.zoom);aA(p,d);for(const m of this.components.values())m.refresh(d);l.render(m=>{d instanceof ht&&(this.globeSurface??=new MT(l.device,this.globeAtmosphere,this.globeLighting),this.globeSurface.draw(m,d));const g=p.filter(y=>y.maskTargets&&y.drawMask);for(const y of p){if(y.maskTargets&&y.drawMask){y.draw(m,d);continue}const v=g.find(b=>b.maskTargets?.includes(y.id));if(!v){y.draw(m,d);continue}m.setParameters({stencilReference:1}),v.drawMask(m,d),m.setParameters({stencilReference:v.maskMode==="outside"?0:1}),y.draw(m,d),m.setParameters({stencilReference:0}),v.drawMask(m,d)}d instanceof ht&&this.globeSurface?.drawLighting(m,d)}),this.hovered&&!p.includes(this.hovered.layer)&&this.clearHover(),this.lastPointer&&(this.tooltipCallback||this.layerManager.hasHoverStyles()||p.some(m=>m.onHover))&&this.scheduleHoverRefresh(),this.notifyViewChange()},this.beforeLayerDestroy=l=>{this.hovered?.layer===l&&this.clearHover()},this.mapInput=e.map,this.tooltipCallback=e.tooltip;const t=e.map;let i;$a(t)?(i=Qb(t),U(i instanceof HTMLElement,"Basemap container is unavailable")):i=cA(e.container),this.container=i,getComputedStyle(i).position==="static"&&(i.style.position="relative");const r=document.createElement("canvas");r.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;",this.canvas=r,this.scheduler=new Ll(this.render),this.layerManager=new HR({ready:()=>this.readyPromise,context:()=>this.layerContext(),invalidate:this.scheduler.invalidate,beforeDestroy:this.beforeLayerDestroy}),this.attachEvents(e.onClick,e.onPointerMove),window.addEventListener("resize",this.scheduler.invalidate),this.detach.push(()=>window.removeEventListener("resize",this.scheduler.invalidate));const{minZoom:s,maxZoom:o,maxBounds:a}=e,c=this.init({minZoom:s,maxZoom:o,maxBounds:a});c.catch(l=>console.error("[l7] Map init failed:",l)),this.readyPromise=c}get ready(){return this.readyPromise}get instance(){return this.basemapInstance}getContainer(){return this.container}async exportImage(){await this.layerManager.waitForIdle(),await this.readyPromise,U(this.provider,"Cannot export an image from a destroyed map");const e=this.provider.getCanvas?.();U(!this.basemapInstance||e?.width&&e.height,"Cannot export an image without the basemap canvas"),this.scheduler.renderNow();const t=document.createElement("canvas");t.width=this.canvas.width,t.height=this.canvas.height;const i=t.getContext("2d");return U(i,"Could not create a 2D context for image export"),e&&i.drawImage(e,0,0,t.width,t.height),i.drawImage(this.canvas,0,0),new Promise((r,s)=>{t.toBlob(o=>{o?r(o):s(new Error("[l7] Could not encode the PNG image"))},"image/png")})}canSetCamera(){return!!this.provider?.setCameraState}async addComponent(e){await this.readyPromise,U(!this.destroyed,"Cannot add a component to a destroyed map");const{type:t}=e;U(t==="control"||t==="marker"||t==="popup"||t==="scale",`Unsupported component type: ${t}`),U(!this.components.has(e.id),`Duplicate component.id: ${e.id}`),this.controlOverlay??=wf(this.container);const i=e.type==="control"?new eA(this,this.controlOverlay,e,this.initialCamera):e.type==="popup"?new Mf(this,this.controlOverlay,e):e.type==="marker"?new nA(this,this.controlOverlay,e):new iA(this.controlOverlay,e,this.viewport);return this.components.set(i.id,i),i}getComponent(e){return this.components.get(e)}async updateComponent(e,t){await this.readyPromise;const i=this.components.get(e);return U(i,`Component not found: ${e}`),i.update(t),i}removeComponent(e){const t=this.components.get(e);return t?(this.components.delete(e),t.destroy(),!0):!1}getCamera(){return U(this.provider,"Camera is not ready; await map.ready"),this.provider.getCameraState()}getProjection(){return U(this.viewport,"Viewport is not ready; await map.ready"),this.viewport.projection??"mercator"}setProjection(e){U(this.provider,"Viewport is not ready; await map.ready"),U(this.provider instanceof mr,"setProjection requires a built-in geographic view"),this.provider.setProjection(e)}flyTo(e){return U(this.provider instanceof mr,"flyTo requires a ready built-in geographic view"),this.provider.flyTo(e,()=>{const{width:t,height:i,dpr:r}=this.viewport;return[t,i,r]})}subscribeView(e){const t=r=>e(r);this.viewListeners.add(t);const i=()=>{this.viewListeners.delete(t),this.viewListeners.size===0&&(this.viewKey="")};try{this.notifyViewChange(t)}catch(r){throw i(),r}return i}suspendGestures(){return this.navigation?.suspend()??(()=>{})}setCamera(e){const t=this.provider;U(t,"Camera is not ready; await map.ready"),U(t.setCameraState,"Camera provider does not support camera updates");const i=this.viewport;t.setCameraState(e),i===this.viewport&&this.onCameraChange()}getCenter(){const{longitude:e,latitude:t}=this.getCamera();return[e,t]}setCenter([e,t]){this.setCamera({longitude:e,latitude:t})}getZoom(){return this.getCamera().zoom}setZoom(e){this.setCamera({zoom:e})}getBearing(){return this.getCamera().bearing}setBearing(e){this.setCamera({bearing:e})}getPitch(){return this.getCamera().pitch}setPitch(e){this.setCamera({pitch:e})}setLighting(e){this.globeLighting=e,this.globeSurface?.setLighting(e),this.scheduler.renderNow()}getLighting(){return this.globeLighting}fitBounds(e,{padding:t,duration:i=0}={}){U(this.viewport,"Viewport is not ready; await map.ready");const r=jT(e,this.viewport,l2(t));if(i>0)return this.flyTo({...r,duration:i});this.setCamera(r)}project(e){const t=this.viewport;if(!t||(t.projectDepth?.(e)??0)>1)return null;const[i,r]=t.project(e);return[i/t.dpr,r/t.dpr]}unproject([e,t]){const i=this.viewport;return i?this.coordinateAt([e*i.dpr,t*i.dpr]):null}coordinateAt(e){const t=this.viewport?.unproject(e);return t&&t.every(Number.isFinite)?t:null}canvasSize(){return this.dpr=window.devicePixelRatio||1,[Math.max(1,Math.round(this.canvas.clientWidth*this.dpr)),Math.max(1,Math.round(this.canvas.clientHeight*this.dpr))]}async init(e){const t=await qT(this.container,this.mapInput,e);if(this.destroyed){t.ownsProvider&&t.provider.destroy?.();return}this.container.appendChild(this.canvas),[this.canvas.width,this.canvas.height]=this.canvasSize();const i=await El.create(this.canvas,t.backgroundColor);if(this.destroyed){i.device.destroy(),t.ownsProvider&&t.provider.destroy?.();return}this.provider=t.provider,this.initialCamera={...t.provider.getCameraState()},this.ownsProvider=t.ownsProvider,this.basemapInstance=t.instance,this.renderer=i,this.globeAtmosphere=t.atmosphere,this.globeLighting=t.lighting??null,this.provider.onCameraChange(this.onCameraChange),this.scheduler.renderNow(),t.provider instanceof mr&&t.navigation&&t.navigation.interactive!==!1&&(this.navigation=new jR(this.container,this.canvas,t.provider,()=>this.viewport,t.navigation)),this.resizeObserver=new ResizeObserver(()=>this.scheduler.renderNow()),this.resizeObserver.observe(this.canvas);let r=window.matchMedia(`(resolution: ${this.dpr}dppx)`);const s=()=>{r=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),r.addEventListener("change",s,{once:!0}),this.scheduler.invalidate()};r.addEventListener("change",s,{once:!0}),this.detach.push(()=>r.removeEventListener("change",s))}notifyViewChange(e){if(this.viewListeners.size===0)return;const t=this.viewport;U(t&&this.provider,"Viewport is not ready; await map.ready");const i=this.provider.getCameraState(),{longitude:r,latitude:s,zoom:o,bearing:a,pitch:c}=i,{width:l,height:u,dpr:h,projection:f="mercator"}=t,d=t instanceof ht?t:void 0,p=[l,u,h,f,r,s,o,a,c,d?.mercatorWeight,d?.mercator?.zoom,...t.viewProjectionMatrix].join(",");if(!e&&p===this.viewKey)return;this.viewKey=p;const m=Object.freeze({camera:Object.freeze({...i}),projection:f,width:l/h,height:u/h,dpr:h});if(e){e(m);return}for(const g of[...this.viewListeners]){if(this.viewKey!==p)break;this.viewListeners.has(g)&&g(m)}}addLayer(e,t){return this.layerManager.add(e,t)}getLayer(e){return this.layerManager.get(e)}updateLayer(e,t){return this.layerManager.update(e,t)}setData(e,t){return this.updateLayer(e,{data:t})}setFeatureStates(e,t){const i=this.getLayer(e);U(i?.setFeatureStates,`Layer not found or does not support feature state: ${e}`),i.setFeatureStates(t);const r=this.hovered;r?.layer===i&&r.featureId!==void 0&&t.get(r.featureId)?.visible===!1&&this.clearHover()}removeLayer(e){return this.layerManager.remove(e)}pick(e){const t=this.viewport;return t?this.pickDevice([e[0]*t.dpr,e[1]*t.dpr]):null}pickDevice(e){if(!this.viewport)return null;const t=this.layerManager.visible(this.viewport.zoom),i=t.filter(c=>c.maskTargets&&c.containsMaskPoint);let r;for(let c=t.length-1;c>=0;c--){const l=t[c];if(!l.pickable)continue;const u=i.find(d=>d.maskTargets?.includes(l.id));if(u){const d=u.containsMaskPoint(e,this.viewport);if(u.maskMode==="outside"&&d||u.maskMode!=="outside"&&!d)continue}const h=l.pickDepth?.(e,this.viewport);if(h!==void 0){h&&(!r||h.depth<r.depth)&&(r={layer:l,...h});continue}if(r)continue;const f=l.pick(e,this.viewport);if(f!==null){r={layer:l,featureIndex:f,depth:1/0};break}}if(!r)return null;const{layer:s,featureIndex:o}=r,a=s.getFeatureId?.(o)??s.data?.featureIds?.[o];return{layer:s,featureIndex:o,...a!==void 0&&{featureId:a},pixel:[e[0]/this.viewport.dpr,e[1]/this.viewport.dpr],coordinate:this.coordinateAt(e),properties:s.getFeatureProperties?s.getFeatureProperties(o):s.data?Xr(s.data,o):null}}destroy(){if(!this.destroyed){this.destroyed=!0;for(const e of this.components.values())e.destroy();this.components.clear(),this.tooltip?.destroy(),this.tooltip=void 0,this.controlOverlay?.remove(),this.controlOverlay=void 0,this.scheduler.destroy(),this.navigation?.destroy(),this.navigation=void 0,this.viewListeners.clear(),this.viewKey="",this.resizeObserver?.disconnect();for(const e of this.detach)e();this.detach.length=0,this.provider?.offCameraChange(this.onCameraChange),this.ownsProvider&&this.provider?.destroy?.(),this.provider=null,this.viewport=null,this.hovered=null,this.lastPointer=void 0,this.layerManager.destroy(),this.globeSurface?.destroy(),this.renderer?.device.destroy(),this.canvas.remove()}}layerContext(){return U(this.renderer&&this.viewport,"Layer runtime is not ready"),{device:this.renderer.device,viewport:this.viewport,invalidate:this.scheduler.invalidate}}clearHover(){this.updateHover(null)}scheduleHoverRefresh(){this.hoverRefreshQueued||(this.hoverRefreshQueued=!0,queueMicrotask(()=>{if(this.hoverRefreshQueued=!1,!this.lastPointer)return;const e=Fs(this.lastPointer,this.canvas),[t,i]=e;this.updateHover(t>=0&&i>=0&&t<this.canvas.width&&i<this.canvas.height?this.pickDevice(e):null)}))}updateHover(e){const t=this.hovered,i=e?.layer!==t?.layer||(e?.featureId!==void 0?e.featureId!==t?.featureId:t?.featureId!==void 0||e?.featureIndex!==t?.featureIndex);this.hovered=e,t&&t.layer!==e?.layer&&this.layerManager.getInteraction(t.layer)?.leave(),e&&this.layerManager.getInteraction(e.layer)?.move(e.featureId),this.updateTooltip(e),i&&(t?.layer.onHover?.(null),e?.layer.onHover?.(e))}updateTooltip(e){if(!this.tooltipCallback)return;const t=e?.coordinate,i=e&&t?this.tooltipCallback(e):void 0;if(this.destroyed||this.hovered!==e)return;const r=this.tooltip;!t||i==null||i===""?r?.options.visible&&r.update({visible:!1}):r?!r.options.visible||i!==r.options.content||t.some((s,o)=>s!==r.options.coordinates[o])?r.update({coordinates:t,content:i,visible:!0}):r.refresh():(this.controlOverlay??=wf(this.container),this.tooltip=new Mf(this,this.controlOverlay,{id:"map-tooltip",type:"popup",coordinates:t,content:i,visible:!0,closeButton:!1,interactive:!1,offsetY:-10}))}attachEvents(e,t){const i=(a,c,l)=>{const u=this.viewport?.dpr??this.dpr;return{pixel:l?.pixel??[c[0]/u,c[1]/u],coordinate:l?l.coordinate:this.coordinateAt(c),pickInfo:l,originalEvent:a}},r=a=>{if(vc(a.target,this.container)){this.lastPointer=void 0,this.clearHover();return}this.lastPointer=a;const c=Fs(a,this.canvas),l=this.pickDevice(c);this.updateHover(l),t?.(i(a,c,l))},s=a=>{if(vc(a.target,this.container))return;const c=Fs(a,this.canvas),l=this.pickDevice(c);this.layerManager.selectFeature(l),l&&l.layer.onClick?.(l),e?.(i(a,c,l))},o=()=>{this.lastPointer=void 0,this.clearHover()};this.container.addEventListener("mousemove",r),this.container.addEventListener("click",s),this.container.addEventListener("mouseleave",o),this.detach.push(()=>this.container.removeEventListener("mousemove",r)),this.detach.push(()=>this.container.removeEventListener("click",s)),this.detach.push(()=>this.container.removeEventListener("mouseleave",o))}};export{W as B,lt as D,rP as M,$t as R,tl as S,ue as T,Ov as a,XR as b,lp as c,ZR as d,JR as e,YR as f,$ as g,Ti as h,yo as i,Ri as j,V_ as k,k as l,hp as m,qR as n,E_ as o,QR as p,R1 as q,K1 as r,eP as s,rn as t,vo as u,Mi as v,Ws as w,iP as x,nP as y};
