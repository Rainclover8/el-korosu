// Two pitch-shifted copies of the microphone, crossfaded delay taps.
class Koro extends AudioWorkletProcessor{constructor(){super();this.N=16384;this.b=new Float32Array(this.N);this.w=0;this.o=[1,1];this.h=[1,1];this.f=[0,.5];this.port.onmessage=e=>this.h=e.data}
process(i,o){const x=i[0][0],y=o[0];if(!x)return true;const L=2048,m=this.N-1;for(let n=0;n<x.length;n++){this.b[this.w&m]=x[n];for(let v=0;v<2;v++){this.o[v]+=(this.h[v]-this.o[v])*.0009;let f=this.f[v]+(1-this.o[v])/L;f-=Math.floor(f);this.f[v]=f;let s=0;for(let t=0;t<2;t++){let p=f+t*.5;p-=Math.floor(p);const d=p*L+64,r=this.w-d,k=Math.floor(r),a=r-k,g=Math.sin(Math.PI*p);s+=((1-a)*this.b[k&m]+a*this.b[(k+1)&m])*g*g}if(y[v])y[v][n]=s}this.w++}return true}}
registerProcessor("koro",Koro);
