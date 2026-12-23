// Jato de perfume: gotas, névoa e véu entre cenas. Tudo calculado na placa de vídeo.
window.nevoa=(()=>{
const c=$('#nevoa'),g=c&&!calm&&c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!g){return{jato(){},veu(){},tam(){},pinta(){}}}
const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.warn(g.getShaderInfoLog(o));return o},p=g.createProgram();
g.attachShader(p,sh(g.VERTEX_SHADER,`precision highp float;attribute vec4 r;attribute float k;uniform vec2 R,N;uniform float S,T,M,D,H,G;varying float A,Z,B;varying vec2 Q;
void main(){float t,a,q=0.;vec2 o;B=0.;
if(M>1.5){t=T/1.7;float e=smoothstep(0.,.34,t)*(1.-smoothstep(.42,1.,t));o=vec2(r.x,r.y)*R*1.3-R*.15+vec2((r.z-.3)*.5,-.16*r.w)*R*t;q=max(R.x*.55,R.y*.62)*(.75+.6*r.z)*(.8+.5*t);A=.34*e*(.6+.4*r.w);}
else{float b=r.x*H;t=T-b;float s=(r.y+k-1.)*(M<.5?.44:.30);a=D+s;float kk=mix(2.1,4.6,r.z),v=(M<.5?mix(5.,15.,r.w*r.w*.6+r.z*.4):mix(1.2,17.,r.y*.65+r.w*.35))*S;
float w=(1.-exp(-kk*max(t,0.)))/kk;o=N+vec2(cos(a),sin(a))*v*w*(M<.5?1.:.82);
float u=max(t-.15,0.);vec2 f=vec2(sin(o.y/S*2.3+u*1.1+r.x*5.)+.5*sin(o.y/S*5.1-u*1.7),cos(o.x/S*2.1-u*.9+r.y*5.)+.5*cos(o.x/S*4.7+u*1.3));o+=f*S*.085*u+vec2(.10,-.05)*S*u;
if(M<.5){float L=mix(1.,3.2,r.y*k);B=step(.97,r.w);o.y+=.05*S*u*u*(1.-B);q=mix(1.3,3.1,r.z)*G*mix(1.,6.+9.*r.x,B);A=(1.-smoothstep(.35*L,L,t))*mix(.85,.13,B)*(.45+.55*sin(t*(9.+r.x*17.)+r.y*30.));if(B<.5)A*=smoothstep(0.,.03,t);}
else{float L=mix(2.2,4.2,r.w);float gr=(1.-exp(-1.15*max(t,0.)))*(.55+.7*r.y);q=S*(.12+1.45*gr);A=.21/(1.+13.*gr*gr+2.*gr)*(1.-smoothstep(.12*L,L,t))*smoothstep(0.,.05,t);}
if(t<0.)A=0.;}
A=max(A,0.);Z=r.x*6.283+t*(r.y-.5)*.7;Q=vec2(r.z,r.w);gl_PointSize=clamp(q,1.,P_MAX);gl_Position=A<=.0005?vec4(3.,3.,0.,1.):vec4(o.x/R.x*2.-1.,1.-o.y/R.y*2.,0.,1.);}`.replace('P_MAX',g.getParameter(g.ALIASED_POINT_SIZE_RANGE)[1].toFixed(1))));
g.attachShader(p,sh(g.FRAGMENT_SHADER,`precision mediump float;uniform sampler2D I;uniform vec3 C,E;uniform highp float M;uniform float O;varying float A,Z,B;varying vec2 Q;
void main(){vec2 v=gl_PointCoord-.5;float a;vec3 c=C;if(M<.5){float d=length(v)*2.;a=B>.5?smoothstep(1.,.86,d)*(.55+.45*d):smoothstep(1.,.15,d);c=mix(C,vec3(1.),.35);}
else{float s=sin(Z),k=cos(Z);vec2 q=mat2(k,-s,s,k)*v;if(dot(v,v)>.25)discard;a=texture2D(I,q+.5).r;c=mix(E,C,clamp(a*1.7+.25-v.y*.5,0.,1.));}
a*=A;gl_FragColor=vec4(c*a,a*O);}`));
g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)){console.warn(g.getProgramInfoLog(p));return{jato(){},veu(){},tam(){},pinta(){}}}g.useProgram(p);const u={};for(const n of ['R','N','S','T','M','D','H','G','C','E','O','I'])u[n]=g.getUniformLocation(p,n);
const n0=1500,n1=130,n2=22,d=new Float32Array((n0+n1+n2)*5);let s=7;const rn=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<d.length;i++)d[i]=rn();
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);const lr=g.getAttribLocation(p,'r'),lk=g.getAttribLocation(p,'k');g.enableVertexAttribArray(lr);g.vertexAttribPointer(lr,4,g.FLOAT,false,20,0);g.enableVertexAttribArray(lk);g.vertexAttribPointer(lk,1,g.FLOAT,false,20,16);
// textura de fumaça
{const z=256,px=new Uint8Array(z*z*4),G=[];for(let i=0;i<4096;i++)G[i]=rn();const h=(x,y)=>G[(x&63)+(y&63)*64],no=(x,y)=>{const a=Math.floor(x),b=Math.floor(y);let f=x-a,e=y-b;f=f*f*(3-2*f);e=e*e*(3-2*e);return(h(a,b)*(1-f)+h(a+1,b)*f)*(1-e)+(h(a,b+1)*(1-f)+h(a+1,b+1)*f)*e},fb=(x,y)=>no(x,y)*.5+no(x*2.1,y*2.1)*.27+no(x*4.3,y*4.3)*.15+no(x*8.7,y*8.7)*.08;
for(let y=0;y<z;y++)for(let x=0;x<z;x++){const a=x/z,b=y/z,w=fb(a*4+9,b*4),q=fb(a*5+w*1.6,b*5+w*1.3+4),r=Math.min(1,Math.hypot(a-.5,b-.5)*2),e=Math.pow(1-r*r,1.7);const v=Math.max(0,Math.min(1,(q*1.75-.34)*e*(.9+w*.4)));px[(y*z+x)*4]=v*255;px[(y*z+x)*4+3]=255}
g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGBA,z,z,0,g.RGBA,g.UNSIGNED_BYTE,px);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE)}
g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
// luz: [cor clara, sombra, opacidade]
const LUZ=[[[.93,.96,1],[.50,.58,.74],.72],[[1,.99,.96],[.80,.72,.62],1],[[1,.99,.96],[.80,.72,.62],1],[[1,.80,.52],[.42,.22,.09],.5]];
let L=[],K=1,sujo=false;
return{tam(){K=Math.min(devicePixelRatio||1,1.5);const w=c.clientWidth*K|0,h=c.clientHeight*K|0;if(c.width!==w||c.height!==h){c.width=w;c.height=h;g.viewport(0,0,w,h)}},
jato(x,y,w,l,dir=-.10,dur=.42){L.push({m:0,x,y,w,l,dir,dur,t:performance.now()});if(L.length>5)L.shift()},veu(l){L.push({m:2,l,t:performance.now()})},limpa(){L=L.filter(e=>e.m===2)},
pinta(n){L=L.filter(e=>n-e.t<(e.m?1700:4700));if(!L.length){if(sujo){g.clear(g.COLOR_BUFFER_BIT);sujo=false}return}sujo=true;g.clear(g.COLOR_BUFFER_BIT);g.uniform2f(u.R,c.width,c.height);g.uniform1f(u.G,K*Math.max(.75,Math.min(1.4,c.clientHeight/800)));
for(const e of L){const z=LUZ[e.l];g.uniform3fv(u.C,z[0]);g.uniform3fv(u.E,z[1]);g.uniform1f(u.O,z[2]);g.uniform1f(u.T,(n-e.t)/1000);if(e.m){g.uniform1f(u.O,1);g.uniform1f(u.M,2);g.drawArrays(g.POINTS,n0+n1,n2);continue}
g.uniform2f(u.N,e.x*K,e.y*K);g.uniform1f(u.S,e.w*K);g.uniform1f(u.D,e.dir);g.uniform1f(u.H,e.dur);g.uniform1f(u.M,1);g.drawArrays(g.POINTS,n0,n1);g.uniform1f(u.M,0);g.drawArrays(g.POINTS,0,n0)}}}
})();
