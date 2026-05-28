import{j as H}from"./jsx-runtime.D_zvdyIk.js";import{r as p}from"./index._U7a4pEc.js";import{M as mt,I as wn,S as He,D as _r,a as Mr,H as xe,F as $e,b as Qe,L as Be,R as vt,c as yn,u as Se,T as Ke,C as We,d as Ut,O as $t,P as Ft,W as Dt,U as Ct,e as xn,f as _n,g as Ht,h as Er,i as Mn,j as En,B as Sn,k as bn,l as zt,m as bt,n as Cn,o as Rn,p as dr,q as In,N as Tn,V as Me,r as Xe,s as Rt,t as An,E as Un,v as Fn,w as Sr,x as Dn,y as On,z as It,A as Bn,G as br,Q as Xt,J as hr,K as kn,X as Pe,Y as de,Z as Ee,_ as ge,$ as Ln,a0 as Nn,a1 as Pn}from"./react-three-fiber.esm.BO2xyIe8.js";import{v as Cr,_ as Ve,C as Te,u as pt,E as Hn,d as zn,S as Gn,w as Zn,q as Wn,y as jn,B as $n}from"./Gltf.CENOrqFn.js";import{$ as Xn,a as Vt}from"./index.B97GC-OF.js";import{u as Vn}from"./Texture.DSI66HAp.js";import{u as Ot}from"./useIsMobile.j-91WlEE.js";import"./index.DxIDgsBc.js";var Ie=Uint8Array,je=Uint16Array,Gt=Uint32Array,Rr=new Ie([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ir=new Ie([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Yn=new Ie([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Tr=function(a,t){for(var n=new je(31),o=0;o<31;++o)n[o]=t+=1<<a[o-1];for(var s=new Gt(n[30]),o=1;o<30;++o)for(var c=n[o];c<n[o+1];++c)s[c]=c-n[o]<<5|o;return[n,s]},Ar=Tr(Rr,2),Ur=Ar[0],qn=Ar[1];Ur[28]=258,qn[258]=28;var Kn=Tr(Ir,0),Jn=Kn[0],Zt=new je(32768);for(var oe=0;oe<32768;++oe){var Ze=(oe&43690)>>>1|(oe&21845)<<1;Ze=(Ze&52428)>>>2|(Ze&13107)<<2,Ze=(Ze&61680)>>>4|(Ze&3855)<<4,Zt[oe]=((Ze&65280)>>>8|(Ze&255)<<8)>>>1}var ht=function(a,t,n){for(var o=a.length,s=0,c=new je(t);s<o;++s)++c[a[s]-1];var l=new je(t);for(s=0;s<t;++s)l[s]=l[s-1]+c[s-1]<<1;var m;if(n){m=new je(1<<t);var d=15-t;for(s=0;s<o;++s)if(a[s])for(var f=s<<4|a[s],M=t-a[s],w=l[a[s]-1]++<<M,_=w|(1<<M)-1;w<=_;++w)m[Zt[w]>>>d]=f}else for(m=new je(o),s=0;s<o;++s)a[s]&&(m[s]=Zt[l[a[s]-1]++]>>>15-a[s]);return m},gt=new Ie(288);for(var oe=0;oe<144;++oe)gt[oe]=8;for(var oe=144;oe<256;++oe)gt[oe]=9;for(var oe=256;oe<280;++oe)gt[oe]=7;for(var oe=280;oe<288;++oe)gt[oe]=8;var Fr=new Ie(32);for(var oe=0;oe<32;++oe)Fr[oe]=5;var Qn=ht(gt,9,1),ea=ht(Fr,5,1),Lt=function(a){for(var t=a[0],n=1;n<a.length;++n)a[n]>t&&(t=a[n]);return t},Fe=function(a,t,n){var o=t/8|0;return(a[o]|a[o+1]<<8)>>(t&7)&n},Nt=function(a,t){var n=t/8|0;return(a[n]|a[n+1]<<8|a[n+2]<<16)>>(t&7)},ta=function(a){return(a/8|0)+(a&7&&1)},ra=function(a,t,n){(n==null||n>a.length)&&(n=a.length);var o=new(a instanceof je?je:a instanceof Gt?Gt:Ie)(n-t);return o.set(a.subarray(t,n)),o},na=function(a,t,n){var o=a.length;if(!o||n&&!n.l&&o<5)return t||new Ie(0);var s=!t||n,c=!n||n.i;n||(n={}),t||(t=new Ie(o*3));var l=function(Q){var ke=t.length;if(Q>ke){var Le=new Ie(Math.max(ke*2,Q));Le.set(t),t=Le}},m=n.f||0,d=n.p||0,f=n.b||0,M=n.l,w=n.d,_=n.m,L=n.n,U=o*8;do{if(!M){n.f=m=Fe(a,d,1);var B=Fe(a,d+1,3);if(d+=3,B)if(B==1)M=Qn,w=ea,_=9,L=5;else if(B==2){var T=Fe(a,d,31)+257,$=Fe(a,d+10,15)+4,z=T+Fe(a,d+5,31)+1;d+=14;for(var O=new Ie(z),Y=new Ie(19),y=0;y<$;++y)Y[Yn[y]]=Fe(a,d+y*3,7);d+=$*3;for(var R=Lt(Y),W=(1<<R)-1,q=ht(Y,R,1),y=0;y<z;){var V=q[Fe(a,d,W)];d+=V&15;var N=V>>>4;if(N<16)O[y++]=N;else{var K=0,P=0;for(N==16?(P=3+Fe(a,d,3),d+=2,K=O[y-1]):N==17?(P=3+Fe(a,d,7),d+=3):N==18&&(P=11+Fe(a,d,127),d+=7);P--;)O[y++]=K}}var se=O.subarray(0,T),j=O.subarray(T);_=Lt(se),L=Lt(j),M=ht(se,_,1),w=ht(j,L,1)}else throw"invalid block type";else{var N=ta(d)+4,k=a[N-4]|a[N-3]<<8,D=N+k;if(D>o){if(c)throw"unexpected EOF";break}s&&l(f+k),t.set(a.subarray(N,D),f),n.b=f+=k,n.p=d=D*8;continue}if(d>U){if(c)throw"unexpected EOF";break}}s&&l(f+131072);for(var Ae=(1<<_)-1,Ye=(1<<L)-1,Ue=d;;Ue=d){var K=M[Nt(a,d)&Ae],ae=K>>>4;if(d+=K&15,d>U){if(c)throw"unexpected EOF";break}if(!K)throw"invalid length/literal";if(ae<256)t[f++]=ae;else if(ae==256){Ue=d,M=null;break}else{var ze=ae-254;if(ae>264){var y=ae-257,le=Rr[y];ze=Fe(a,d,(1<<le)-1)+Ur[y],d+=le}var fe=w[Nt(a,d)&Ye],De=fe>>>4;if(!fe)throw"invalid distance";d+=fe&15;var j=Jn[De];if(De>3){var le=Ir[De];j+=Nt(a,d)&(1<<le)-1,d+=le}if(d>U){if(c)throw"unexpected EOF";break}s&&l(f+131072);for(var tt=f+ze;f<tt;f+=4)t[f]=t[f-j],t[f+1]=t[f+1-j],t[f+2]=t[f+2-j],t[f+3]=t[f+3-j];f=tt}}n.l=M,n.p=Ue,n.b=f,M&&(m=1,n.m=_,n.d=w,n.n=L)}while(!m);return f==t.length?t:ra(t,0,f)},aa=new Ie(0),ia=function(a){if((a[0]&15)!=8||a[0]>>>4>7||(a[0]<<8|a[1])%31)throw"invalid zlib data";if(a[1]&32)throw"invalid zlib data: preset dictionaries not supported"};function xt(a,t){return na((ia(a),a.subarray(2,-4)),t)}var oa=typeof TextDecoder<"u"&&new TextDecoder,sa=0;try{oa.decode(aa,{stream:!0}),sa=1}catch{}const la=a=>a&&a.isCubeTexture;class ca extends mt{constructor(t,n){var o,s;const c=la(t),m=((s=c?(o=t.image[0])==null?void 0:o.width:t.image.width)!=null?s:1024)/4,d=Math.floor(Math.log2(m)),f=Math.pow(2,d),M=3*Math.max(f,16*7),w=4*f,_=[c?"#define ENVMAP_TYPE_CUBE":"",`#define CUBEUV_TEXEL_WIDTH ${1/M}`,`#define CUBEUV_TEXEL_HEIGHT ${1/w}`,`#define CUBEUV_MAX_MIP ${d}.0`],L=`
        varying vec3 vWorldPosition;
        void main() 
        {
            vec4 worldPosition = ( modelMatrix * vec4( position, 1.0 ) );
            vWorldPosition = worldPosition.xyz;
            
            gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
        }
        `,U=_.join(`
`)+`
        #define ENVMAP_TYPE_CUBE_UV
        varying vec3 vWorldPosition;
        uniform float radius;
        uniform float height;
        uniform float angle;
        #ifdef ENVMAP_TYPE_CUBE
            uniform samplerCube map;
        #else
            uniform sampler2D map;
        #endif
        // From: https://www.shadertoy.com/view/4tsBD7
        float diskIntersectWithBackFaceCulling( vec3 ro, vec3 rd, vec3 c, vec3 n, float r ) 
        {
            float d = dot ( rd, n );
            
            if( d > 0.0 ) { return 1e6; }
            
            vec3  o = ro - c;
            float t = - dot( n, o ) / d;
            vec3  q = o + rd * t;
            
            return ( dot( q, q ) < r * r ) ? t : 1e6;
        }
        // From: https://www.iquilezles.org/www/articles/intersectors/intersectors.htm
        float sphereIntersect( vec3 ro, vec3 rd, vec3 ce, float ra ) 
        {
            vec3 oc = ro - ce;
            float b = dot( oc, rd );
            float c = dot( oc, oc ) - ra * ra;
            float h = b * b - c;
            
            if( h < 0.0 ) { return -1.0; }
            
            h = sqrt( h );
            
            return - b + h;
        }
        vec3 project() 
        {
            vec3 p = normalize( vWorldPosition );
            vec3 camPos = cameraPosition;
            camPos.y -= height;
            float intersection = sphereIntersect( camPos, p, vec3( 0.0 ), radius );
            if( intersection > 0.0 ) {
                
                vec3 h = vec3( 0.0, - height, 0.0 );
                float intersection2 = diskIntersectWithBackFaceCulling( camPos, p, h, vec3( 0.0, 1.0, 0.0 ), radius );
                p = ( camPos + min( intersection, intersection2 ) * p ) / radius;
            } else {
                p = vec3( 0.0, 1.0, 0.0 );
            }
            return p;
        }
        #include <common>
        #include <cube_uv_reflection_fragment>
        void main() 
        {
            vec3 projectedWorldPosition = project();
            
            #ifdef ENVMAP_TYPE_CUBE
                vec3 outcolor = textureCube( map, projectedWorldPosition ).rgb;
            #else
                vec3 direction = normalize( projectedWorldPosition );
                vec2 uv = equirectUv( direction );
                vec3 outcolor = texture2D( map, uv ).rgb;
            #endif
            gl_FragColor = vec4( outcolor, 1.0 );
            #include <tonemapping_fragment>
            #include <${Cr>=154?"colorspace_fragment":"encodings_fragment"}>
        }
        `,B={map:{value:t},height:{value:n?.height||15},radius:{value:n?.radius||100}},N=new wn(1,16),k=new He({uniforms:B,fragmentShader:U,vertexShader:L,side:_r});super(N,k)}set radius(t){this.material.uniforms.radius.value=t}get radius(){return this.material.uniforms.radius.value}set height(t){this.material.uniforms.height.value=t}get height(){return this.material.uniforms.height.value}}class ua extends Mr{constructor(t){super(t),this.type=xe}parse(t){const l=function(y,R){switch(y){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(R||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(R||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(R||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(R||""))}},M=`
`,w=function(y,R,W){R=R||1024;let V=y.pos,K=-1,P=0,se="",j=String.fromCharCode.apply(null,new Uint16Array(y.subarray(V,V+128)));for(;0>(K=j.indexOf(M))&&P<R&&V<y.byteLength;)se+=j,P+=j.length,V+=128,j+=String.fromCharCode.apply(null,new Uint16Array(y.subarray(V,V+128)));return-1<K?(y.pos+=P+K+1,se+j.slice(0,K)):!1},_=function(y){const R=/^#\?(\S+)/,W=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,q=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,V=/^\s*FORMAT=(\S+)\s*$/,K=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let se,j;for((y.pos>=y.byteLength||!(se=w(y)))&&l(1,"no header found"),(j=se.match(R))||l(3,"bad initial token"),P.valid|=1,P.programtype=j[1],P.string+=se+`
`;se=w(y),se!==!1;){if(P.string+=se+`
`,se.charAt(0)==="#"){P.comments+=se+`
`;continue}if((j=se.match(W))&&(P.gamma=parseFloat(j[1])),(j=se.match(q))&&(P.exposure=parseFloat(j[1])),(j=se.match(V))&&(P.valid|=2,P.format=j[1]),(j=se.match(K))&&(P.valid|=4,P.height=parseInt(j[1],10),P.width=parseInt(j[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||l(3,"missing format specifier"),P.valid&4||l(3,"missing image size specifier"),P},L=function(y,R,W){const q=R;if(q<8||q>32767||y[0]!==2||y[1]!==2||y[2]&128)return new Uint8Array(y);q!==(y[2]<<8|y[3])&&l(3,"wrong scanline width");const V=new Uint8Array(4*R*W);V.length||l(4,"unable to allocate buffer space");let K=0,P=0;const se=4*q,j=new Uint8Array(4),Ae=new Uint8Array(se);let Ye=W;for(;Ye>0&&P<y.byteLength;){P+4>y.byteLength&&l(1),j[0]=y[P++],j[1]=y[P++],j[2]=y[P++],j[3]=y[P++],(j[0]!=2||j[1]!=2||(j[2]<<8|j[3])!=q)&&l(3,"bad rgbe scanline format");let Ue=0,ae;for(;Ue<se&&P<y.byteLength;){ae=y[P++];const le=ae>128;if(le&&(ae-=128),(ae===0||Ue+ae>se)&&l(3,"bad scanline data"),le){const fe=y[P++];for(let De=0;De<ae;De++)Ae[Ue++]=fe}else Ae.set(y.subarray(P,P+ae),Ue),Ue+=ae,P+=ae}const ze=q;for(let le=0;le<ze;le++){let fe=0;V[K]=Ae[le+fe],fe+=q,V[K+1]=Ae[le+fe],fe+=q,V[K+2]=Ae[le+fe],fe+=q,V[K+3]=Ae[le+fe],K+=4}Ye--}return V},U=function(y,R,W,q){const V=y[R+3],K=Math.pow(2,V-128)/255;W[q+0]=y[R+0]*K,W[q+1]=y[R+1]*K,W[q+2]=y[R+2]*K,W[q+3]=1},B=function(y,R,W,q){const V=y[R+3],K=Math.pow(2,V-128)/255;W[q+0]=Qe.toHalfFloat(Math.min(y[R+0]*K,65504)),W[q+1]=Qe.toHalfFloat(Math.min(y[R+1]*K,65504)),W[q+2]=Qe.toHalfFloat(Math.min(y[R+2]*K,65504)),W[q+3]=Qe.toHalfFloat(1)},N=new Uint8Array(t);N.pos=0;const k=_(N),D=k.width,T=k.height,$=L(N.subarray(N.pos),D,T);let z,O,Y;switch(this.type){case $e:Y=$.length/4;const y=new Float32Array(Y*4);for(let W=0;W<Y;W++)U($,W*4,y,W*4);z=y,O=$e;break;case xe:Y=$.length/4;const R=new Uint16Array(Y*4);for(let W=0;W<Y;W++)B($,W*4,R,W*4);z=R,O=xe;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:D,height:T,data:z,header:k.string,gamma:k.gamma,exposure:k.exposure,type:O}}setDataType(t){return this.type=t,this}load(t,n,o,s){function c(l,m){switch(l.type){case $e:case xe:"colorSpace"in l?l.colorSpace="srgb-linear":l.encoding=3e3,l.minFilter=Be,l.magFilter=Be,l.generateMipmaps=!1,l.flipY=!0;break}n&&n(l,m)}return super.load(t,c,o,s)}}const st=Cr>=152;class da extends Mr{constructor(t){super(t),this.type=xe}parse(t){const R=Math.pow(2.7182818,2.2);function W(e,r){for(var i=0,u=0;u<65536;++u)(u==0||e[u>>3]&1<<(u&7))&&(r[i++]=u);for(var v=i-1;i<65536;)r[i++]=0;return v}function q(e){for(var r=0;r<16384;r++)e[r]={},e[r].len=0,e[r].lit=0,e[r].p=null}const V={l:0,c:0,lc:0};function K(e,r,i,u,v){for(;i<e;)r=r<<8|cr(u,v),i+=8;i-=e,V.l=r>>i&(1<<e)-1,V.c=r,V.lc=i}const P=new Array(59);function se(e){for(var r=0;r<=58;++r)P[r]=0;for(var r=0;r<65537;++r)P[e[r]]+=1;for(var i=0,r=58;r>0;--r){var u=i+P[r]>>1;P[r]=i,i=u}for(var r=0;r<65537;++r){var v=e[r];v>0&&(e[r]=v|P[v]++<<6)}}function j(e,r,i,u,v,h,x){for(var g=i,b=0,S=0;v<=h;v++){if(g.value-i.value>u)return!1;K(6,b,S,e,g);var C=V.l;if(b=V.c,S=V.lc,x[v]=C,C==63){if(g.value-i.value>u)throw"Something wrong with hufUnpackEncTable";K(8,b,S,e,g);var E=V.l+6;if(b=V.c,S=V.lc,v+E>h+1)throw"Something wrong with hufUnpackEncTable";for(;E--;)x[v++]=0;v--}else if(C>=59){var E=C-59+2;if(v+E>h+1)throw"Something wrong with hufUnpackEncTable";for(;E--;)x[v++]=0;v--}}se(x)}function Ae(e){return e&63}function Ye(e){return e>>6}function Ue(e,r,i,u){for(;r<=i;r++){var v=Ye(e[r]),h=Ae(e[r]);if(v>>h)throw"Invalid table entry";if(h>14){var x=u[v>>h-14];if(x.len)throw"Invalid table entry";if(x.lit++,x.p){var g=x.p;x.p=new Array(x.lit);for(var b=0;b<x.lit-1;++b)x.p[b]=g[b]}else x.p=new Array(1);x.p[x.lit-1]=r}else if(h)for(var S=0,b=1<<14-h;b>0;b--){var x=u[(v<<14-h)+S];if(x.len||x.p)throw"Invalid table entry";x.len=h,x.lit=r,S++}}return!0}const ae={c:0,lc:0};function ze(e,r,i,u){e=e<<8|cr(i,u),r+=8,ae.c=e,ae.lc=r}const le={c:0,lc:0};function fe(e,r,i,u,v,h,x,g,b,S){if(e==r){u<8&&(ze(i,u,v,x),i=ae.c,u=ae.lc),u-=8;var C=i>>u,C=new Uint8Array([C])[0];if(b.value+C>S)return!1;for(var E=g[b.value-1];C-- >0;)g[b.value++]=E}else if(b.value<S)g[b.value++]=e;else return!1;le.c=i,le.lc=u}function De(e){return e&65535}function tt(e){var r=De(e);return r>32767?r-65536:r}const Q={a:0,b:0};function ke(e,r){var i=tt(e),u=tt(r),v=u,h=i+(v&1)+(v>>1),x=h,g=h-v;Q.a=x,Q.b=g}function Le(e,r){var i=De(e),u=De(r),v=i-(u>>1)&65535,h=u+v-32768&65535;Q.a=h,Q.b=v}function zr(e,r,i,u,v,h,x){for(var g=x<16384,b=i>v?v:i,S=1,C;S<=b;)S<<=1;for(S>>=1,C=S,S>>=1;S>=1;){for(var E=0,ue=E+h*(v-C),A=h*S,F=h*C,G=u*S,Z=u*C,ee,re,he,we;E<=ue;E+=F){for(var ne=E,Oe=E+u*(i-C);ne<=Oe;ne+=Z){var ie=ne+G,ve=ne+A,Ne=ve+G;g?(ke(e[ne+r],e[ve+r]),ee=Q.a,he=Q.b,ke(e[ie+r],e[Ne+r]),re=Q.a,we=Q.b,ke(ee,re),e[ne+r]=Q.a,e[ie+r]=Q.b,ke(he,we),e[ve+r]=Q.a,e[Ne+r]=Q.b):(Le(e[ne+r],e[ve+r]),ee=Q.a,he=Q.b,Le(e[ie+r],e[Ne+r]),re=Q.a,we=Q.b,Le(ee,re),e[ne+r]=Q.a,e[ie+r]=Q.b,Le(he,we),e[ve+r]=Q.a,e[Ne+r]=Q.b)}if(i&S){var ve=ne+A;g?ke(e[ne+r],e[ve+r]):Le(e[ne+r],e[ve+r]),ee=Q.a,e[ve+r]=Q.b,e[ne+r]=ee}}if(v&S)for(var ne=E,Oe=E+u*(i-C);ne<=Oe;ne+=Z){var ie=ne+G;g?ke(e[ne+r],e[ie+r]):Le(e[ne+r],e[ie+r]),ee=Q.a,e[ie+r]=Q.b,e[ne+r]=ee}C=S,S>>=1}return E}function Gr(e,r,i,u,v,h,x,g,b,S){for(var C=0,E=0,ue=g,A=Math.trunc(v.value+(h+7)/8);v.value<A;)for(ze(C,E,i,v),C=ae.c,E=ae.lc;E>=14;){var F=C>>E-14&16383,G=r[F];if(G.len)E-=G.len,fe(G.lit,x,C,E,i,u,v,b,S,ue),C=le.c,E=le.lc;else{if(!G.p)throw"hufDecode issues";var Z;for(Z=0;Z<G.lit;Z++){for(var ee=Ae(e[G.p[Z]]);E<ee&&v.value<A;)ze(C,E,i,v),C=ae.c,E=ae.lc;if(E>=ee&&Ye(e[G.p[Z]])==(C>>E-ee&(1<<ee)-1)){E-=ee,fe(G.p[Z],x,C,E,i,u,v,b,S,ue),C=le.c,E=le.lc;break}}if(Z==G.lit)throw"hufDecode issues"}}var re=8-h&7;for(C>>=re,E-=re;E>0;){var G=r[C<<14-E&16383];if(G.len)E-=G.len,fe(G.lit,x,C,E,i,u,v,b,S,ue),C=le.c,E=le.lc;else throw"hufDecode issues"}return!0}function nr(e,r,i,u,v,h){var x={value:0},g=i.value,b=ye(r,i),S=ye(r,i);i.value+=4;var C=ye(r,i);if(i.value+=4,b<0||b>=65537||S<0||S>=65537)throw"Something wrong with HUF_ENCSIZE";var E=new Array(65537),ue=new Array(16384);q(ue);var A=u-(i.value-g);if(j(e,r,i,A,b,S,E),C>8*(u-(i.value-g)))throw"Something wrong with hufUncompress";Ue(E,b,S,ue),Gr(E,ue,e,r,i,C,S,h,v,x)}function Zr(e,r,i){for(var u=0;u<i;++u)r[u]=e[r[u]]}function ar(e){for(var r=1;r<e.length;r++){var i=e[r-1]+e[r]-128;e[r]=i}}function ir(e,r){for(var i=0,u=Math.floor((e.length+1)/2),v=0,h=e.length-1;!(v>h||(r[v++]=e[i++],v>h));)r[v++]=e[u++]}function or(e){for(var r=e.byteLength,i=new Array,u=0,v=new DataView(e);r>0;){var h=v.getInt8(u++);if(h<0){var x=-h;r-=x+1;for(var g=0;g<x;g++)i.push(v.getUint8(u++))}else{var x=h;r-=2;for(var b=v.getUint8(u++),g=0;g<x+1;g++)i.push(b)}}return i}function Wr(e,r,i,u,v,h){var ie=new DataView(h.buffer),x=i[e.idx[0]].width,g=i[e.idx[0]].height,b=3,S=Math.floor(x/8),C=Math.ceil(x/8),E=Math.ceil(g/8),ue=x-(C-1)*8,A=g-(E-1)*8,F={value:0},G=new Array(b),Z=new Array(b),ee=new Array(b),re=new Array(b),he=new Array(b);for(let te=0;te<b;++te)he[te]=r[e.idx[te]],G[te]=te<1?0:G[te-1]+C*E,Z[te]=new Float32Array(64),ee[te]=new Uint16Array(64),re[te]=new Uint16Array(C*64);for(let te=0;te<E;++te){var we=8;te==E-1&&(we=A);var ne=8;for(let ce=0;ce<C;++ce){ce==C-1&&(ne=ue);for(let J=0;J<b;++J)ee[J].fill(0),ee[J][0]=v[G[J]++],jr(F,u,ee[J]),$r(ee[J],Z[J]),Xr(Z[J]);Vr(Z);for(let J=0;J<b;++J)Yr(Z[J],re[J],ce*64)}let pe=0;for(let ce=0;ce<b;++ce){const J=i[e.idx[ce]].type;for(let Re=8*te;Re<8*te+we;++Re){pe=he[ce][Re];for(let qe=0;qe<S;++qe){const _e=qe*64+(Re&7)*8;ie.setUint16(pe+0*2*J,re[ce][_e+0],!0),ie.setUint16(pe+1*2*J,re[ce][_e+1],!0),ie.setUint16(pe+2*2*J,re[ce][_e+2],!0),ie.setUint16(pe+3*2*J,re[ce][_e+3],!0),ie.setUint16(pe+4*2*J,re[ce][_e+4],!0),ie.setUint16(pe+5*2*J,re[ce][_e+5],!0),ie.setUint16(pe+6*2*J,re[ce][_e+6],!0),ie.setUint16(pe+7*2*J,re[ce][_e+7],!0),pe+=8*2*J}}if(S!=C)for(let Re=8*te;Re<8*te+we;++Re){const qe=he[ce][Re]+8*S*2*J,_e=S*64+(Re&7)*8;for(let Ge=0;Ge<ne;++Ge)ie.setUint16(qe+Ge*2*J,re[ce][_e+Ge],!0)}}}for(var Oe=new Uint16Array(x),ie=new DataView(h.buffer),ve=0;ve<b;++ve){i[e.idx[ve]].decoded=!0;var Ne=i[e.idx[ve]].type;if(i[ve].type==2)for(var ot=0;ot<g;++ot){const te=he[ve][ot];for(var Ce=0;Ce<x;++Ce)Oe[Ce]=ie.getUint16(te+Ce*2*Ne,!0);for(var Ce=0;Ce<x;++Ce)ie.setFloat32(te+Ce*2*Ne,I(Oe[Ce]),!0)}}}function jr(e,r,i){for(var u,v=1;v<64;)u=r[e.value],u==65280?v=64:u>>8==255?v+=u&255:(i[v]=u,v++),e.value++}function $r(e,r){r[0]=I(e[0]),r[1]=I(e[1]),r[2]=I(e[5]),r[3]=I(e[6]),r[4]=I(e[14]),r[5]=I(e[15]),r[6]=I(e[27]),r[7]=I(e[28]),r[8]=I(e[2]),r[9]=I(e[4]),r[10]=I(e[7]),r[11]=I(e[13]),r[12]=I(e[16]),r[13]=I(e[26]),r[14]=I(e[29]),r[15]=I(e[42]),r[16]=I(e[3]),r[17]=I(e[8]),r[18]=I(e[12]),r[19]=I(e[17]),r[20]=I(e[25]),r[21]=I(e[30]),r[22]=I(e[41]),r[23]=I(e[43]),r[24]=I(e[9]),r[25]=I(e[11]),r[26]=I(e[18]),r[27]=I(e[24]),r[28]=I(e[31]),r[29]=I(e[40]),r[30]=I(e[44]),r[31]=I(e[53]),r[32]=I(e[10]),r[33]=I(e[19]),r[34]=I(e[23]),r[35]=I(e[32]),r[36]=I(e[39]),r[37]=I(e[45]),r[38]=I(e[52]),r[39]=I(e[54]),r[40]=I(e[20]),r[41]=I(e[22]),r[42]=I(e[33]),r[43]=I(e[38]),r[44]=I(e[46]),r[45]=I(e[51]),r[46]=I(e[55]),r[47]=I(e[60]),r[48]=I(e[21]),r[49]=I(e[34]),r[50]=I(e[37]),r[51]=I(e[47]),r[52]=I(e[50]),r[53]=I(e[56]),r[54]=I(e[59]),r[55]=I(e[61]),r[56]=I(e[35]),r[57]=I(e[36]),r[58]=I(e[48]),r[59]=I(e[49]),r[60]=I(e[57]),r[61]=I(e[58]),r[62]=I(e[62]),r[63]=I(e[63])}function Xr(e){const r=.5*Math.cos(.7853975),i=.5*Math.cos(3.14159/16),u=.5*Math.cos(3.14159/8),v=.5*Math.cos(3*3.14159/16),h=.5*Math.cos(5*3.14159/16),x=.5*Math.cos(3*3.14159/8),g=.5*Math.cos(7*3.14159/16);for(var b=new Array(4),S=new Array(4),C=new Array(4),E=new Array(4),ue=0;ue<8;++ue){var A=ue*8;b[0]=u*e[A+2],b[1]=x*e[A+2],b[2]=u*e[A+6],b[3]=x*e[A+6],S[0]=i*e[A+1]+v*e[A+3]+h*e[A+5]+g*e[A+7],S[1]=v*e[A+1]-g*e[A+3]-i*e[A+5]-h*e[A+7],S[2]=h*e[A+1]-i*e[A+3]+g*e[A+5]+v*e[A+7],S[3]=g*e[A+1]-h*e[A+3]+v*e[A+5]-i*e[A+7],C[0]=r*(e[A+0]+e[A+4]),C[3]=r*(e[A+0]-e[A+4]),C[1]=b[0]+b[3],C[2]=b[1]-b[2],E[0]=C[0]+C[1],E[1]=C[3]+C[2],E[2]=C[3]-C[2],E[3]=C[0]-C[1],e[A+0]=E[0]+S[0],e[A+1]=E[1]+S[1],e[A+2]=E[2]+S[2],e[A+3]=E[3]+S[3],e[A+4]=E[3]-S[3],e[A+5]=E[2]-S[2],e[A+6]=E[1]-S[1],e[A+7]=E[0]-S[0]}for(var F=0;F<8;++F)b[0]=u*e[16+F],b[1]=x*e[16+F],b[2]=u*e[48+F],b[3]=x*e[48+F],S[0]=i*e[8+F]+v*e[24+F]+h*e[40+F]+g*e[56+F],S[1]=v*e[8+F]-g*e[24+F]-i*e[40+F]-h*e[56+F],S[2]=h*e[8+F]-i*e[24+F]+g*e[40+F]+v*e[56+F],S[3]=g*e[8+F]-h*e[24+F]+v*e[40+F]-i*e[56+F],C[0]=r*(e[F]+e[32+F]),C[3]=r*(e[F]-e[32+F]),C[1]=b[0]+b[3],C[2]=b[1]-b[2],E[0]=C[0]+C[1],E[1]=C[3]+C[2],E[2]=C[3]-C[2],E[3]=C[0]-C[1],e[0+F]=E[0]+S[0],e[8+F]=E[1]+S[1],e[16+F]=E[2]+S[2],e[24+F]=E[3]+S[3],e[32+F]=E[3]-S[3],e[40+F]=E[2]-S[2],e[48+F]=E[1]-S[1],e[56+F]=E[0]-S[0]}function Vr(e){for(var r=0;r<64;++r){var i=e[0][r],u=e[1][r],v=e[2][r];e[0][r]=i+1.5747*v,e[1][r]=i-.1873*u-.4682*v,e[2][r]=i+1.8556*u}}function Yr(e,r,i){for(var u=0;u<64;++u)r[i+u]=Qe.toHalfFloat(qr(e[u]))}function qr(e){return e<=1?Math.sign(e)*Math.pow(Math.abs(e),2.2):Math.sign(e)*Math.pow(R,Math.abs(e)-1)}function sr(e){return new DataView(e.array.buffer,e.offset.value,e.size)}function Kr(e){var r=e.viewer.buffer.slice(e.offset.value,e.offset.value+e.size),i=new Uint8Array(or(r)),u=new Uint8Array(i.length);return ar(i),ir(i,u),new DataView(u.buffer)}function kt(e){var r=e.array.slice(e.offset.value,e.offset.value+e.size),i=xt(r),u=new Uint8Array(i.length);return ar(i),ir(i,u),new DataView(u.buffer)}function Jr(e){for(var r=e.viewer,i={value:e.offset.value},u=new Uint16Array(e.width*e.scanlineBlockSize*(e.channels*e.type)),v=new Uint8Array(8192),h=0,x=new Array(e.channels),g=0;g<e.channels;g++)x[g]={},x[g].start=h,x[g].end=x[g].start,x[g].nx=e.width,x[g].ny=e.lines,x[g].size=e.type,h+=x[g].nx*x[g].ny*x[g].size;var b=nt(r,i),S=nt(r,i);if(S>=8192)throw"Something is wrong with PIZ_COMPRESSION BITMAP_SIZE";if(b<=S)for(var g=0;g<S-b+1;g++)v[g+b]=Je(r,i);var C=new Uint16Array(65536),E=W(v,C),ue=ye(r,i);nr(e.array,r,i,ue,u,h);for(var g=0;g<e.channels;++g)for(var A=x[g],F=0;F<x[g].size;++F)zr(u,A.start+F,A.nx,A.size,A.ny,A.nx*A.size,E);Zr(C,u,h);for(var G=0,Z=new Uint8Array(u.buffer.byteLength),ee=0;ee<e.lines;ee++)for(var re=0;re<e.channels;re++){var A=x[re],he=A.nx*A.size,we=new Uint8Array(u.buffer,A.end*2,he*2);Z.set(we,G),G+=he*2,A.end+=he}return new DataView(Z.buffer)}function Qr(e){var r=e.array.slice(e.offset.value,e.offset.value+e.size),i=xt(r);const u=e.lines*e.channels*e.width,v=e.type==1?new Uint16Array(u):new Uint32Array(u);let h=0,x=0;const g=new Array(4);for(let b=0;b<e.lines;b++)for(let S=0;S<e.channels;S++){let C=0;switch(e.type){case 1:g[0]=h,g[1]=g[0]+e.width,h=g[1]+e.width;for(let E=0;E<e.width;++E){const ue=i[g[0]++]<<8|i[g[1]++];C+=ue,v[x]=C,x++}break;case 2:g[0]=h,g[1]=g[0]+e.width,g[2]=g[1]+e.width,h=g[2]+e.width;for(let E=0;E<e.width;++E){const ue=i[g[0]++]<<24|i[g[1]++]<<16|i[g[2]++]<<8;C+=ue,v[x]=C,x++}break}}return new DataView(v.buffer)}function lr(e){var r=e.viewer,i={value:e.offset.value},u=new Uint8Array(e.width*e.lines*(e.channels*e.type*2)),v={version:be(r,i),unknownUncompressedSize:be(r,i),unknownCompressedSize:be(r,i),acCompressedSize:be(r,i),dcCompressedSize:be(r,i),rleCompressedSize:be(r,i),rleUncompressedSize:be(r,i),rleRawSize:be(r,i),totalAcUncompressedCount:be(r,i),totalDcUncompressedCount:be(r,i),acCompression:be(r,i)};if(v.version<2)throw"EXRLoader.parse: "+it.compression+" version "+v.version+" is unsupported";for(var h=new Array,x=nt(r,i)-2;x>0;){var g=wt(r.buffer,i),b=Je(r,i),S=b>>2&3,C=(b>>4)-1,E=new Int8Array([C])[0],ue=Je(r,i);h.push({name:g,index:E,type:ue,compression:S}),x-=g.length+3}for(var A=it.channels,F=new Array(e.channels),G=0;G<e.channels;++G){var Z=F[G]={},ee=A[G];Z.name=ee.name,Z.compression=0,Z.decoded=!1,Z.type=ee.pixelType,Z.pLinear=ee.pLinear,Z.width=e.width,Z.height=e.lines}for(var re={idx:new Array(3)},he=0;he<e.channels;++he)for(var Z=F[he],G=0;G<h.length;++G){var we=h[G];Z.name==we.name&&(Z.compression=we.compression,we.index>=0&&(re.idx[we.index]=he),Z.offset=he)}if(v.acCompressedSize>0)switch(v.acCompression){case 0:var ie=new Uint16Array(v.totalAcUncompressedCount);nr(e.array,r,i,v.acCompressedSize,ie,v.totalAcUncompressedCount);break;case 1:var ne=e.array.slice(i.value,i.value+v.totalAcUncompressedCount),Oe=xt(ne),ie=new Uint16Array(Oe.buffer);i.value+=v.totalAcUncompressedCount;break}if(v.dcCompressedSize>0){var ve={array:e.array,offset:i,size:v.dcCompressedSize},Ne=new Uint16Array(kt(ve).buffer);i.value+=v.dcCompressedSize}if(v.rleRawSize>0){var ne=e.array.slice(i.value,i.value+v.rleCompressedSize),Oe=xt(ne),ot=or(Oe.buffer);i.value+=v.rleCompressedSize}for(var Ce=0,te=new Array(F.length),G=0;G<te.length;++G)te[G]=new Array;for(var pe=0;pe<e.lines;++pe)for(var ce=0;ce<F.length;++ce)te[ce].push(Ce),Ce+=F[ce].width*e.type*2;Wr(re,te,F,ie,Ne,u);for(var G=0;G<F.length;++G){var Z=F[G];if(!Z.decoded)switch(Z.compression){case 2:for(var J=0,Re=0,pe=0;pe<e.lines;++pe){for(var qe=te[G][J],_e=0;_e<Z.width;++_e){for(var Ge=0;Ge<2*Z.type;++Ge)u[qe++]=ot[Re+Ge*Z.width*Z.height];Re++}J++}break;case 1:default:throw"EXRLoader.parse: unsupported channel compression"}}return new DataView(u.buffer)}function wt(e,r){for(var i=new Uint8Array(e),u=0;i[r.value+u]!=0;)u+=1;var v=new TextDecoder().decode(i.slice(r.value,r.value+u));return r.value=r.value+u+1,v}function en(e,r,i){var u=new TextDecoder().decode(new Uint8Array(e).slice(r.value,r.value+i));return r.value=r.value+i,u}function tn(e,r){var i=rt(e,r),u=ye(e,r);return[i,u]}function rn(e,r){var i=ye(e,r),u=ye(e,r);return[i,u]}function rt(e,r){var i=e.getInt32(r.value,!0);return r.value=r.value+4,i}function ye(e,r){var i=e.getUint32(r.value,!0);return r.value=r.value+4,i}function cr(e,r){var i=e[r.value];return r.value=r.value+1,i}function Je(e,r){var i=e.getUint8(r.value);return r.value=r.value+1,i}const be=function(e,r){let i;return"getBigInt64"in DataView.prototype?i=Number(e.getBigInt64(r.value,!0)):i=e.getUint32(r.value+4,!0)+Number(e.getUint32(r.value,!0)<<32),r.value+=8,i};function me(e,r){var i=e.getFloat32(r.value,!0);return r.value+=4,i}function nn(e,r){return Qe.toHalfFloat(me(e,r))}function I(e){var r=(e&31744)>>10,i=e&1023;return(e>>15?-1:1)*(r?r===31?i?NaN:1/0:Math.pow(2,r-15)*(1+i/1024):6103515625e-14*(i/1024))}function nt(e,r){var i=e.getUint16(r.value,!0);return r.value+=2,i}function an(e,r){return I(nt(e,r))}function on(e,r,i,u){for(var v=i.value,h=[];i.value<v+u-1;){var x=wt(r,i),g=rt(e,i),b=Je(e,i);i.value+=3;var S=rt(e,i),C=rt(e,i);h.push({name:x,pixelType:g,pLinear:b,xSampling:S,ySampling:C})}return i.value+=1,h}function sn(e,r){var i=me(e,r),u=me(e,r),v=me(e,r),h=me(e,r),x=me(e,r),g=me(e,r),b=me(e,r),S=me(e,r);return{redX:i,redY:u,greenX:v,greenY:h,blueX:x,blueY:g,whiteX:b,whiteY:S}}function ln(e,r){var i=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],u=Je(e,r);return i[u]}function cn(e,r){var i=ye(e,r),u=ye(e,r),v=ye(e,r),h=ye(e,r);return{xMin:i,yMin:u,xMax:v,yMax:h}}function un(e,r){var i=["INCREASING_Y"],u=Je(e,r);return i[u]}function dn(e,r){var i=me(e,r),u=me(e,r);return[i,u]}function hn(e,r){var i=me(e,r),u=me(e,r),v=me(e,r);return[i,u,v]}function vn(e,r,i,u,v){if(u==="string"||u==="stringvector"||u==="iccProfile")return en(r,i,v);if(u==="chlist")return on(e,r,i,v);if(u==="chromaticities")return sn(e,i);if(u==="compression")return ln(e,i);if(u==="box2i")return cn(e,i);if(u==="lineOrder")return un(e,i);if(u==="float")return me(e,i);if(u==="v2f")return dn(e,i);if(u==="v3f")return hn(e,i);if(u==="int")return rt(e,i);if(u==="rational")return tn(e,i);if(u==="timecode")return rn(e,i);if(u==="preview")return i.value+=v,"skipped";i.value+=v}function fn(e,r,i){const u={};if(e.getUint32(0,!0)!=20000630)throw"THREE.EXRLoader: provided file doesn't appear to be in OpenEXR format.";u.version=e.getUint8(4);const v=e.getUint8(5);u.spec={singleTile:!!(v&2),longName:!!(v&4),deepFormat:!!(v&8),multiPart:!!(v&16)},i.value=8;for(var h=!0;h;){var x=wt(r,i);if(x==0)h=!1;else{var g=wt(r,i),b=ye(e,i),S=vn(e,r,i,g,b);S===void 0||(u[x]=S)}}if((v&-5)!=0)throw"THREE.EXRLoader: provided file is currently unsupported.";return u}function mn(e,r,i,u,v){const h={size:0,viewer:r,array:i,offset:u,width:e.dataWindow.xMax-e.dataWindow.xMin+1,height:e.dataWindow.yMax-e.dataWindow.yMin+1,channels:e.channels.length,bytesPerLine:null,lines:null,inputSize:null,type:e.channels[0].pixelType,uncompress:null,getter:null,format:null,[st?"colorSpace":"encoding"]:null};switch(e.compression){case"NO_COMPRESSION":h.lines=1,h.uncompress=sr;break;case"RLE_COMPRESSION":h.lines=1,h.uncompress=Kr;break;case"ZIPS_COMPRESSION":h.lines=1,h.uncompress=kt;break;case"ZIP_COMPRESSION":h.lines=16,h.uncompress=kt;break;case"PIZ_COMPRESSION":h.lines=32,h.uncompress=Jr;break;case"PXR24_COMPRESSION":h.lines=16,h.uncompress=Qr;break;case"DWAA_COMPRESSION":h.lines=32,h.uncompress=lr;break;case"DWAB_COMPRESSION":h.lines=256,h.uncompress=lr;break;default:throw"EXRLoader.parse: "+e.compression+" is unsupported"}if(h.scanlineBlockSize=h.lines,h.type==1)switch(v){case $e:h.getter=an,h.inputSize=2;break;case xe:h.getter=nt,h.inputSize=2;break}else if(h.type==2)switch(v){case $e:h.getter=me,h.inputSize=4;break;case xe:h.getter=nn,h.inputSize=4}else throw"EXRLoader.parse: unsupported pixelType "+h.type+" for "+e.compression+".";h.blockCount=(e.dataWindow.yMax+1)/h.scanlineBlockSize;for(var x=0;x<h.blockCount;x++)be(r,u);h.outputChannels=h.channels==3?4:h.channels;const g=h.width*h.height*h.outputChannels;switch(v){case $e:h.byteArray=new Float32Array(g),h.channels<h.outputChannels&&h.byteArray.fill(1,0,g);break;case xe:h.byteArray=new Uint16Array(g),h.channels<h.outputChannels&&h.byteArray.fill(15360,0,g);break;default:break}return h.bytesPerLine=h.width*h.inputSize*h.channels,h.outputChannels==4?h.format=vt:h.format=yn,st?h.colorSpace="srgb-linear":h.encoding=3e3,h}const yt=new DataView(t),pn=new Uint8Array(t),at={value:0},it=fn(yt,t,at),X=mn(it,yt,pn,at,this.type),ur={value:0},gn={R:0,G:1,B:2,A:3,Y:0};for(let e=0;e<X.height/X.scanlineBlockSize;e++){const r=ye(yt,at);X.size=ye(yt,at),X.lines=r+X.scanlineBlockSize>X.height?X.height-r:X.scanlineBlockSize;const u=X.size<X.lines*X.bytesPerLine?X.uncompress(X):sr(X);at.value+=X.size;for(let v=0;v<X.scanlineBlockSize;v++){const h=v+e*X.scanlineBlockSize;if(h>=X.height)break;for(let x=0;x<X.channels;x++){const g=gn[it.channels[x].name];for(let b=0;b<X.width;b++){ur.value=(v*(X.channels*X.width)+x*X.width+b)*X.inputSize;const S=(X.height-1-h)*(X.width*X.outputChannels)+b*X.outputChannels+g;X.byteArray[S]=X.getter(u,ur)}}}}return{header:it,width:X.width,height:X.height,data:X.byteArray,format:X.format,[st?"colorSpace":"encoding"]:X[st?"colorSpace":"encoding"],type:this.type}}setDataType(t){return this.type=t,this}load(t,n,o,s){function c(l,m){st?l.colorSpace=m.colorSpace:l.encoding=m.encoding,l.minFilter=Be,l.magFilter=Be,l.generateMipmaps=!1,l.flipY=!1,n&&n(l,m)}return super.load(t,c,o,s)}}function ha(a,t,n=.9){return t*n+a*(1-n)}const va=a=>Math.sqrt(1-Math.pow(a-1,2));class fa{constructor({size:t=256,maxAge:n=750,radius:o=.3,intensity:s=.2,interpolate:c=0,smoothing:l=0,minForce:m=.3,blend:d="screen",ease:f=va}={}){this.size=t,this.maxAge=n,this.radius=o,this.intensity=s,this.ease=f,this.interpolate=c,this.smoothing=l,this.minForce=m,this.blend=d,this.trail=[],this.force=0,this.initTexture()}initTexture(){this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=this.size;const t=this.canvas.getContext("2d");if(t===null)throw new Error("2D not available");this.ctx=t,this.ctx.fillStyle="black",this.ctx.fillRect(0,0,this.canvas.width,this.canvas.height),this.texture=new Ke(this.canvas),this.canvas.id="touchTexture",this.canvas.style.width=this.canvas.style.height=`${this.canvas.width}px`}update(t){this.clear(),this.trail.forEach((n,o)=>{n.age+=t*1e3,n.age>this.maxAge&&this.trail.splice(o,1)}),this.trail.length||(this.force=0),this.trail.forEach(n=>{this.drawTouch(n)}),this.texture.needsUpdate=!0}clear(){this.ctx.globalCompositeOperation="source-over",this.ctx.fillStyle="black",this.ctx.fillRect(0,0,this.canvas.width,this.canvas.height)}addTouch(t){const n=this.trail[this.trail.length-1];if(n){const o=n.x-t.x,s=n.y-t.y,c=o*o+s*s,l=Math.max(this.minForce,Math.min(c*1e4,1));if(this.force=ha(l,this.force,this.smoothing),this.interpolate){const m=Math.ceil(c/Math.pow(this.radius*.5/this.interpolate,2));if(m>1)for(let d=1;d<m;d++)this.trail.push({x:n.x-o/m*d,y:n.y-s/m*d,age:0,force:l})}}this.trail.push({x:t.x,y:t.y,age:0,force:this.force})}drawTouch(t){const n={x:t.x*this.size,y:(1-t.y)*this.size};let o=1;t.age<this.maxAge*.3?o=this.ease(t.age/(this.maxAge*.3)):o=this.ease(1-(t.age-this.maxAge*.3)/(this.maxAge*.7)),o*=t.force,this.ctx.globalCompositeOperation=this.blend;const s=this.size*this.radius*o,c=this.ctx.createRadialGradient(n.x,n.y,Math.max(0,s*.25),n.x,n.y,Math.max(0,s));c.addColorStop(0,`rgba(255, 255, 255, ${this.intensity})`),c.addColorStop(1,"rgba(0, 0, 0, 0.0)"),this.ctx.beginPath(),this.ctx.fillStyle=c,this.ctx.arc(n.x,n.y,Math.max(0,s),0,Math.PI*2),this.ctx.fill()}}function ma(a={}){const{size:t,maxAge:n,radius:o,intensity:s,interpolate:c,smoothing:l,minForce:m,blend:d,ease:f}=a,M=p.useMemo(()=>new fa(a),[t,n,o,s,c,l,m,d,f]);Se((_,L)=>void M.update(L));const w=p.useCallback(_=>M.addTouch(_.uv),[M]);return[M.texture,w]}const Pt=(a,t)=>{a.updateRanges[0]=t};function pa(a,t){const n=a+"Geometry";return p.forwardRef(({args:o,children:s,...c},l)=>{const m=p.useRef(null);return p.useImperativeHandle(l,()=>m.current),p.useLayoutEffect(()=>void t?.(m.current)),p.createElement("mesh",Ve({ref:m},c),p.createElement(n,{attach:"geometry",args:o}),s)})}const ga=pa("plane"),Dr=(a,t,n)=>{let o;switch(a){case zt:o=new Uint8ClampedArray(t*n*4);break;case xe:o=new Uint16Array(t*n*4);break;case bn:o=new Uint32Array(t*n*4);break;case Sn:o=new Int8Array(t*n*4);break;case En:o=new Int16Array(t*n*4);break;case Mn:o=new Int32Array(t*n*4);break;case $e:o=new Float32Array(t*n*4);break;default:throw new Error("Unsupported data type")}return o};let _t;const wa=(a,t,n,o)=>{if(_t!==void 0)return _t;const s=new Dt(1,1,o);t.setRenderTarget(s);const c=new mt(new Ft,new Er({color:16777215}));t.render(c,n),t.setRenderTarget(null);const l=Dr(a,s.width,s.height);return t.readRenderTargetPixels(s,0,0,s.width,s.height,l),s.dispose(),c.geometry.dispose(),c.material.dispose(),_t=l[0]!==0,_t};class Yt{constructor(t){var n,o,s,c,l,m,d,f,M,w,_,L,U,B,N,k;this._rendererIsDisposable=!1,this._supportsReadPixels=!0,this.render=()=>{this._renderer.setRenderTarget(this._renderTarget);try{this._renderer.render(this._scene,this._camera)}catch(T){throw this._renderer.setRenderTarget(null),T}this._renderer.setRenderTarget(null)},this._width=t.width,this._height=t.height,this._type=t.type,this._colorSpace=t.colorSpace;const D={format:vt,depthBuffer:!1,stencilBuffer:!1,type:this._type,colorSpace:this._colorSpace,anisotropy:((n=t.renderTargetOptions)===null||n===void 0?void 0:n.anisotropy)!==void 0?(o=t.renderTargetOptions)===null||o===void 0?void 0:o.anisotropy:1,generateMipmaps:((s=t.renderTargetOptions)===null||s===void 0?void 0:s.generateMipmaps)!==void 0?(c=t.renderTargetOptions)===null||c===void 0?void 0:c.generateMipmaps:!1,magFilter:((l=t.renderTargetOptions)===null||l===void 0?void 0:l.magFilter)!==void 0?(m=t.renderTargetOptions)===null||m===void 0?void 0:m.magFilter:Be,minFilter:((d=t.renderTargetOptions)===null||d===void 0?void 0:d.minFilter)!==void 0?(f=t.renderTargetOptions)===null||f===void 0?void 0:f.minFilter:Be,samples:((M=t.renderTargetOptions)===null||M===void 0?void 0:M.samples)!==void 0?(w=t.renderTargetOptions)===null||w===void 0?void 0:w.samples:void 0,wrapS:((_=t.renderTargetOptions)===null||_===void 0?void 0:_.wrapS)!==void 0?(L=t.renderTargetOptions)===null||L===void 0?void 0:L.wrapS:We,wrapT:((U=t.renderTargetOptions)===null||U===void 0?void 0:U.wrapT)!==void 0?(B=t.renderTargetOptions)===null||B===void 0?void 0:B.wrapT:We};if(this._material=t.material,t.renderer?this._renderer=t.renderer:(this._renderer=Yt.instantiateRenderer(),this._rendererIsDisposable=!0),this._scene=new Ut,this._camera=new $t,this._camera.position.set(0,0,10),this._camera.left=-.5,this._camera.right=.5,this._camera.top=.5,this._camera.bottom=-.5,this._camera.updateProjectionMatrix(),!wa(this._type,this._renderer,this._camera,D)){let T;switch(this._type){case xe:T=this._renderer.extensions.has("EXT_color_buffer_float")?$e:void 0;break}T!==void 0?this._type=T:this._supportsReadPixels=!1}this._quad=new mt(new Ft,this._material),this._quad.geometry.computeBoundingBox(),this._scene.add(this._quad),this._renderTarget=new Dt(this.width,this.height,D),this._renderTarget.texture.mapping=((N=t.renderTargetOptions)===null||N===void 0?void 0:N.mapping)!==void 0?(k=t.renderTargetOptions)===null||k===void 0?void 0:k.mapping:Ct}static instantiateRenderer(){const t=new xn;return t.setSize(128,128),t}toArray(){if(!this._supportsReadPixels)throw new Error("Can't read pixels in this browser");const t=Dr(this._type,this._width,this._height);return this._renderer.readRenderTargetPixels(this._renderTarget,0,0,this._width,this._height,t),t}toDataTexture(t){const n=new _n(this.toArray(),this.width,this.height,vt,this._type,t?.mapping||Ct,t?.wrapS||We,t?.wrapT||We,t?.magFilter||Be,t?.minFilter||Be,t?.anisotropy||1,Ht);return n.generateMipmaps=t?.generateMipmaps!==void 0?t?.generateMipmaps:!1,n}disposeOnDemandRenderer(){this._renderer.setRenderTarget(null),this._rendererIsDisposable&&(this._renderer.dispose(),this._renderer.forceContextLoss())}dispose(t){this.disposeOnDemandRenderer(),t&&this.renderTarget.dispose(),this.material instanceof He&&Object.values(this.material.uniforms).forEach(n=>{n.value instanceof Ke&&n.value.dispose()}),Object.values(this.material).forEach(n=>{n instanceof Ke&&n.dispose()}),this.material.dispose(),this._quad.geometry.dispose()}get width(){return this._width}set width(t){this._width=t,this._renderTarget.setSize(this._width,this._height)}get height(){return this._height}set height(t){this._height=t,this._renderTarget.setSize(this._width,this._height)}get renderer(){return this._renderer}get renderTarget(){return this._renderTarget}set renderTarget(t){this._renderTarget=t,this._width=t.width,this._height=t.height}get material(){return this._material}get type(){return this._type}get colorSpace(){return this._colorSpace}}const ya=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,xa=`
// min half float value
#define HALF_FLOAT_MIN vec3( -65504, -65504, -65504 )
// max half float value
#define HALF_FLOAT_MAX vec3( 65504, 65504, 65504 )

uniform sampler2D sdr;
uniform sampler2D gainMap;
uniform vec3 gamma;
uniform vec3 offsetHdr;
uniform vec3 offsetSdr;
uniform vec3 gainMapMin;
uniform vec3 gainMapMax;
uniform float weightFactor;

varying vec2 vUv;

void main() {
  vec3 rgb = texture2D( sdr, vUv ).rgb;
  vec3 recovery = texture2D( gainMap, vUv ).rgb;
  vec3 logRecovery = pow( recovery, gamma );
  vec3 logBoost = gainMapMin * ( 1.0 - logRecovery ) + gainMapMax * logRecovery;
  vec3 hdrColor = (rgb + offsetSdr) * exp2( logBoost * weightFactor ) - offsetHdr;
  vec3 clampedHdrColor = max( HALF_FLOAT_MIN, min( HALF_FLOAT_MAX, hdrColor ));
  gl_FragColor = vec4( clampedHdrColor , 1.0 );
}
`;class _a extends He{constructor({gamma:t,offsetHdr:n,offsetSdr:o,gainMapMin:s,gainMapMax:c,maxDisplayBoost:l,hdrCapacityMin:m,hdrCapacityMax:d,sdr:f,gainMap:M}){super({name:"GainMapDecoderMaterial",vertexShader:ya,fragmentShader:xa,uniforms:{sdr:{value:f},gainMap:{value:M},gamma:{value:new Me(1/t[0],1/t[1],1/t[2])},offsetHdr:{value:new Me().fromArray(n)},offsetSdr:{value:new Me().fromArray(o)},gainMapMin:{value:new Me().fromArray(s)},gainMapMax:{value:new Me().fromArray(c)},weightFactor:{value:(Math.log2(l)-m)/(d-m)}},blending:Tn,depthTest:!1,depthWrite:!1}),this._maxDisplayBoost=l,this._hdrCapacityMin=m,this._hdrCapacityMax=d,this.needsUpdate=!0,this.uniformsNeedUpdate=!0}get sdr(){return this.uniforms.sdr.value}set sdr(t){this.uniforms.sdr.value=t}get gainMap(){return this.uniforms.gainMap.value}set gainMap(t){this.uniforms.gainMap.value=t}get offsetHdr(){return this.uniforms.offsetHdr.value.toArray()}set offsetHdr(t){this.uniforms.offsetHdr.value.fromArray(t)}get offsetSdr(){return this.uniforms.offsetSdr.value.toArray()}set offsetSdr(t){this.uniforms.offsetSdr.value.fromArray(t)}get gainMapMin(){return this.uniforms.gainMapMin.value.toArray()}set gainMapMin(t){this.uniforms.gainMapMin.value.fromArray(t)}get gainMapMax(){return this.uniforms.gainMapMax.value.toArray()}set gainMapMax(t){this.uniforms.gainMapMax.value.fromArray(t)}get gamma(){const t=this.uniforms.gamma.value;return[1/t.x,1/t.y,1/t.z]}set gamma(t){const n=this.uniforms.gamma.value;n.x=1/t[0],n.y=1/t[1],n.z=1/t[2]}get hdrCapacityMin(){return this._hdrCapacityMin}set hdrCapacityMin(t){this._hdrCapacityMin=t,this.calculateWeight()}get hdrCapacityMax(){return this._hdrCapacityMax}set hdrCapacityMax(t){this._hdrCapacityMax=t,this.calculateWeight()}get maxDisplayBoost(){return this._maxDisplayBoost}set maxDisplayBoost(t){this._maxDisplayBoost=Math.max(1,Math.min(65504,t)),this.calculateWeight()}calculateWeight(){const t=(Math.log2(this._maxDisplayBoost)-this._hdrCapacityMin)/(this._hdrCapacityMax-this._hdrCapacityMin);this.uniforms.weightFactor.value=Math.max(0,Math.min(1,t))}}class Or extends Error{}class Br extends Error{}const lt=(a,t,n)=>{const o=new RegExp(`${t}="([^"]*)"`,"i").exec(a);if(o)return o[1];const s=new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`,"i").exec(a);if(s){const c=s[1].match(/<rdf:li>([^<]*)<\/rdf:li>/g);return c&&c.length===3?c.map(l=>l.replace(/<\/?rdf:li>/g,"")):s[1].trim()}if(n!==void 0)return n;throw new Error(`Can't find ${t} in gainmap metadata`)},Ma=a=>{let t;typeof TextDecoder<"u"?t=new TextDecoder().decode(a):t=a.toString();let n=t.indexOf("<x:xmpmeta");for(;n!==-1;){const o=t.indexOf("x:xmpmeta>",n),s=t.slice(n,o+10);try{const c=lt(s,"hdrgm:GainMapMin","0"),l=lt(s,"hdrgm:GainMapMax"),m=lt(s,"hdrgm:Gamma","1"),d=lt(s,"hdrgm:OffsetSDR","0.015625"),f=lt(s,"hdrgm:OffsetHDR","0.015625"),M=/hdrgm:HDRCapacityMin="([^"]*)"/.exec(s),w=M?M[1]:"0",_=/hdrgm:HDRCapacityMax="([^"]*)"/.exec(s);if(!_)throw new Error("Incomplete gainmap metadata");const L=_[1];return{gainMapMin:Array.isArray(c)?c.map(U=>parseFloat(U)):[parseFloat(c),parseFloat(c),parseFloat(c)],gainMapMax:Array.isArray(l)?l.map(U=>parseFloat(U)):[parseFloat(l),parseFloat(l),parseFloat(l)],gamma:Array.isArray(m)?m.map(U=>parseFloat(U)):[parseFloat(m),parseFloat(m),parseFloat(m)],offsetSdr:Array.isArray(d)?d.map(U=>parseFloat(U)):[parseFloat(d),parseFloat(d),parseFloat(d)],offsetHdr:Array.isArray(f)?f.map(U=>parseFloat(U)):[parseFloat(f),parseFloat(f),parseFloat(f)],hdrCapacityMin:parseFloat(w),hdrCapacityMax:parseFloat(L)}}catch{}n=t.indexOf("<x:xmpmeta",o)}};class Ea{constructor(t){this.options={debug:t&&t.debug!==void 0?t.debug:!1,extractFII:t&&t.extractFII!==void 0?t.extractFII:!0,extractNonFII:t&&t.extractNonFII!==void 0?t.extractNonFII:!0}}extract(t){return new Promise((n,o)=>{const s=this.options.debug,c=new DataView(t.buffer);if(c.getUint16(0)!==65496){o(new Error("Not a valid jpeg"));return}const l=c.byteLength;let m=2,d=0,f;for(;m<l;){if(++d>250){o(new Error(`Found no marker after ${d} loops 😵`));return}if(c.getUint8(m)!==255){o(new Error(`Not a valid marker at offset 0x${m.toString(16)}, found: 0x${c.getUint8(m).toString(16)}`));return}if(f=c.getUint8(m+1),f===226){const M=m+4;if(c.getUint32(M)===1297106432){const w=M+4;let _;if(c.getUint16(w)===18761)_=!1;else if(c.getUint16(w)===19789)_=!0;else{o(new Error("No valid endianness marker found in TIFF header"));return}if(c.getUint16(w+2,!_)!==42){o(new Error("Not valid TIFF data! (no 0x002A marker)"));return}const L=c.getUint32(w+4,!_);if(L<8){o(new Error("Not valid TIFF data! (First offset less than 8)"));return}const U=w+L,B=c.getUint16(U,!_),N=U+2;let k=0;for(let z=N;z<N+12*B;z+=12)c.getUint16(z,!_)===45057&&(k=c.getUint32(z+8,!_));const T=U+2+B*12+4,$=[];for(let z=T;z<T+k*16;z+=16){const O={MPType:c.getUint32(z,!_),size:c.getUint32(z+4,!_),dataOffset:c.getUint32(z+8,!_),dependantImages:c.getUint32(z+12,!_),start:-1,end:-1,isFII:!1};O.dataOffset?(O.start=w+O.dataOffset,O.isFII=!1):(O.start=0,O.isFII=!0),O.end=O.start+O.size,$.push(O)}if(this.options.extractNonFII&&$.length){const z=new Blob([c]),O=[];for(const Y of $){if(Y.isFII&&!this.options.extractFII)continue;const y=z.slice(Y.start,Y.end+1,"image/jpeg");O.push(y)}n(O)}}}m+=2+c.getUint16(m+2)}})}}const Sa=async a=>{const t=Ma(a);if(!t)throw new Br("Gain map XMP metadata not found");const o=await new Ea({extractFII:!0,extractNonFII:!0}).extract(a);if(o.length!==2)throw new Or("Gain map recovery image not found");return{sdr:new Uint8Array(await o[0].arrayBuffer()),gainMap:new Uint8Array(await o[1].arrayBuffer()),metadata:t}},vr=a=>new Promise((t,n)=>{const o=document.createElement("img");o.onload=()=>{t(o)},o.onerror=s=>{n(s)},o.src=URL.createObjectURL(a)});class kr extends Cn{constructor(t,n){super(n),t&&(this._renderer=t),this._internalLoadingManager=new Rn}setRenderer(t){return this._renderer=t,this}setRenderTargetOptions(t){return this._renderTargetOptions=t,this}prepareQuadRenderer(){this._renderer;const t=new _a({gainMapMax:[1,1,1],gainMapMin:[0,0,0],gamma:[1,1,1],offsetHdr:[1,1,1],offsetSdr:[1,1,1],hdrCapacityMax:1,hdrCapacityMin:0,maxDisplayBoost:1,gainMap:new Ke,sdr:new Ke});return new Yt({width:16,height:16,type:xe,colorSpace:Ht,material:t,renderer:this._renderer,renderTargetOptions:this._renderTargetOptions})}async render(t,n,o,s){const c=s?new Blob([s],{type:"image/jpeg"}):void 0,l=new Blob([o],{type:"image/jpeg"});let m,d,f=!1;if(typeof createImageBitmap>"u"){const _=await Promise.all([c?vr(c):Promise.resolve(void 0),vr(l)]);d=_[0],m=_[1],f=!0}else{const _=await Promise.all([c?createImageBitmap(c,{imageOrientation:"flipY"}):Promise.resolve(void 0),createImageBitmap(l,{imageOrientation:"flipY"})]);d=_[0],m=_[1]}const M=new Ke(d||new ImageData(2,2),Ct,We,We,Be,dr,vt,zt,1,Ht);M.flipY=f,M.needsUpdate=!0;const w=new Ke(m,Ct,We,We,Be,dr,vt,zt,1,In);w.flipY=f,w.needsUpdate=!0,t.width=m.width,t.height=m.height,t.material.gainMap=M,t.material.sdr=w,t.material.gainMapMin=n.gainMapMin,t.material.gainMapMax=n.gainMapMax,t.material.offsetHdr=n.offsetHdr,t.material.offsetSdr=n.offsetSdr,t.material.gamma=n.gamma,t.material.hdrCapacityMin=n.hdrCapacityMin,t.material.hdrCapacityMax=n.hdrCapacityMax,t.material.maxDisplayBoost=Math.pow(2,n.hdrCapacityMax),t.material.needsUpdate=!0,t.render()}}class ba extends kr{load([t,n,o],s,c,l){const m=this.prepareQuadRenderer();let d,f,M;const w=async()=>{if(d&&f&&M){try{await this.render(m,M,d,f)}catch(R){this.manager.itemError(t),this.manager.itemError(n),this.manager.itemError(o),typeof l=="function"&&l(R),m.disposeOnDemandRenderer();return}typeof s=="function"&&s(m),this.manager.itemEnd(t),this.manager.itemEnd(n),this.manager.itemEnd(o),m.disposeOnDemandRenderer()}};let _=!0,L=0,U=0,B=!0,N=0,k=0,D=!0,T=0,$=0;const z=()=>{if(typeof c=="function"){const R=L+N+T,W=U+k+$,q=_&&B&&D;c(new ProgressEvent("progress",{lengthComputable:q,loaded:W,total:R}))}};this.manager.itemStart(t),this.manager.itemStart(n),this.manager.itemStart(o);const O=new bt(this._internalLoadingManager);O.setResponseType("arraybuffer"),O.setRequestHeader(this.requestHeader),O.setPath(this.path),O.setWithCredentials(this.withCredentials),O.load(t,async R=>{if(typeof R=="string")throw new Error("Invalid sdr buffer");d=R,await w()},R=>{_=R.lengthComputable,U=R.loaded,L=R.total,z()},R=>{this.manager.itemError(t),typeof l=="function"&&l(R)});const Y=new bt(this._internalLoadingManager);Y.setResponseType("arraybuffer"),Y.setRequestHeader(this.requestHeader),Y.setPath(this.path),Y.setWithCredentials(this.withCredentials),Y.load(n,async R=>{if(typeof R=="string")throw new Error("Invalid gainmap buffer");f=R,await w()},R=>{B=R.lengthComputable,k=R.loaded,N=R.total,z()},R=>{this.manager.itemError(n),typeof l=="function"&&l(R)});const y=new bt(this._internalLoadingManager);return y.setRequestHeader(this.requestHeader),y.setPath(this.path),y.setWithCredentials(this.withCredentials),y.load(o,async R=>{if(typeof R!="string")throw new Error("Invalid metadata string");M=JSON.parse(R),await w()},R=>{D=R.lengthComputable,$=R.loaded,T=R.total,z()},R=>{this.manager.itemError(o),typeof l=="function"&&l(R)}),m}}class Ca extends kr{load(t,n,o,s){const c=this.prepareQuadRenderer(),l=new bt(this._internalLoadingManager);return l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setPath(this.path),l.setWithCredentials(this.withCredentials),this.manager.itemStart(t),l.load(t,async m=>{if(typeof m=="string")throw new Error("Invalid buffer, received [string], was expecting [ArrayBuffer]");const d=new Uint8Array(m);let f,M,w;try{const _=await Sa(d);f=_.sdr,M=_.gainMap,w=_.metadata}catch(_){if(_ instanceof Br||_ instanceof Or)w={gainMapMin:[0,0,0],gainMapMax:[1,1,1],gamma:[1,1,1],hdrCapacityMin:0,hdrCapacityMax:1,offsetHdr:[0,0,0],offsetSdr:[0,0,0]},f=d;else throw _}try{await this.render(c,w,f,M)}catch(_){this.manager.itemError(t),typeof s=="function"&&s(_),c.disposeOnDemandRenderer();return}typeof n=="function"&&n(c),this.manager.itemEnd(t),c.disposeOnDemandRenderer()},o,m=>{this.manager.itemError(t),typeof s=="function"&&s(m)}),c}}const ft={apartment:"lebombo_1k.hdr",city:"potsdamer_platz_1k.hdr",dawn:"kiara_1_dawn_1k.hdr",forest:"forest_slope_1k.hdr",lobby:"st_fagans_interior_1k.hdr",night:"dikhololo_night_1k.hdr",park:"rooitou_park_1k.hdr",studio:"studio_small_03_1k.hdr",sunset:"venice_sunset_1k.hdr",warehouse:"empty_warehouse_01_1k.hdr"},Lr="https://raw.githack.com/pmndrs/drei-assets/456060a26bbeb8fdf79326f224b6d99b8bcce736/hdri/",et=a=>Array.isArray(a),qt=["/px.png","/nx.png","/py.png","/ny.png","/pz.png","/nz.png"];function Bt({files:a=qt,path:t="",preset:n=void 0,colorSpace:o=void 0,extensions:s}={}){n&&(Kt(n),a=ft[n],t=Lr);const c=et(a),{extension:l,isCubemap:m}=Jt(a),d=Qt(l);if(!d)throw new Error("useEnvironment: Unrecognized file extension: "+a);const f=Xe(L=>L.gl);p.useLayoutEffect(()=>{if(l!=="webp"&&l!=="jpg"&&l!=="jpeg")return;function L(){Rt.clear(d,c?[a]:a)}f.domElement.addEventListener("webglcontextlost",L,{once:!0})},[a,f.domElement]);const M=Rt(d,c?[a]:a,L=>{(l==="webp"||l==="jpg"||l==="jpeg")&&L.setRenderer(f),L.setPath==null||L.setPath(t),s&&s(L)});let w=c?M[0]:M;if(l==="jpg"||l==="jpeg"||l==="webp"){var _;w=(_=w.renderTarget)==null?void 0:_.texture}return w.mapping=m?An:Un,w.colorSpace=o??(m?"srgb":"srgb-linear"),w}const Ra={files:qt,path:"",preset:void 0,extensions:void 0};Bt.preload=a=>{const t={...Ra,...a};let{files:n,path:o=""}=t;const{preset:s,extensions:c}=t;s&&(Kt(s),n=ft[s],o=Lr);const{extension:l}=Jt(n);if(l==="webp"||l==="jpg"||l==="jpeg")throw new Error("useEnvironment: Preloading gainmaps is not supported");const m=Qt(l);if(!m)throw new Error("useEnvironment: Unrecognized file extension: "+n);Rt.preload(m,et(n)?[n]:n,d=>{d.setPath==null||d.setPath(o),c&&c(d)})};const Ia={files:qt,preset:void 0};Bt.clear=a=>{const t={...Ia,...a};let{files:n}=t;const{preset:o}=t;o&&(Kt(o),n=ft[o]);const{extension:s}=Jt(n),c=Qt(s);if(!c)throw new Error("useEnvironment: Unrecognized file extension: "+n);Rt.clear(c,et(n)?[n]:n)};function Kt(a){if(!(a in ft))throw new Error("Preset must be one of: "+Object.keys(ft).join(", "))}function Jt(a){var t;const n=et(a)&&a.length===6,o=et(a)&&a.length===3&&a.some(l=>l.endsWith("json")),s=et(a)?a[0]:a;return{extension:n?"cube":o?"webp":s.startsWith("data:application/exr")?"exr":s.startsWith("data:application/hdr")?"hdr":s.startsWith("data:image/jpeg")?"jpg":(t=s.split(".").pop())==null||(t=t.split("?"))==null||(t=t.shift())==null?void 0:t.toLowerCase(),isCubemap:n,isGainmap:o}}function Qt(a){return a==="cube"?Fn:a==="hdr"?ua:a==="exr"?da:a==="jpg"||a==="jpeg"?Ca:a==="webp"?ba:null}const Ta=a=>a.current&&a.current.isScene,Aa=a=>Ta(a)?a.current:a;function er(a,t,n,o,s={}){var c,l,m,d;s={backgroundBlurriness:0,backgroundIntensity:1,backgroundRotation:[0,0,0],environmentIntensity:1,environmentRotation:[0,0,0],...s};const f=Aa(t||n),M=f.background,w=f.environment,_={backgroundBlurriness:f.backgroundBlurriness,backgroundIntensity:f.backgroundIntensity,backgroundRotation:(c=(l=f.backgroundRotation)==null||l.clone==null?void 0:l.clone())!==null&&c!==void 0?c:[0,0,0],environmentIntensity:f.environmentIntensity,environmentRotation:(m=(d=f.environmentRotation)==null||d.clone==null?void 0:d.clone())!==null&&m!==void 0?m:[0,0,0]};return a!=="only"&&(f.environment=o),a&&(f.background=o),It(f,s),()=>{a!=="only"&&(f.environment=w),a&&(f.background=M),It(f,_)}}function tr({scene:a,background:t=!1,map:n,...o}){const s=Xe(c=>c.scene);return p.useLayoutEffect(()=>{if(n)return er(t,a,s,n,o)}),null}function Nr({background:a=!1,scene:t,blur:n,backgroundBlurriness:o,backgroundIntensity:s,backgroundRotation:c,environmentIntensity:l,environmentRotation:m,...d}){const f=Bt(d),M=Xe(w=>w.scene);return p.useLayoutEffect(()=>er(a,t,M,f,{backgroundBlurriness:n??o,backgroundIntensity:s,backgroundRotation:c,environmentIntensity:l,environmentRotation:m})),p.useEffect(()=>()=>{f.dispose()},[f]),null}function Ua({children:a,near:t=.1,far:n=1e3,resolution:o=256,frames:s=1,map:c,background:l=!1,blur:m,backgroundBlurriness:d,backgroundIntensity:f,backgroundRotation:M,environmentIntensity:w,environmentRotation:_,scene:L,files:U,path:B,preset:N=void 0,extensions:k}){const D=Xe(y=>y.gl),T=Xe(y=>y.scene),$=p.useRef(null),[z]=p.useState(()=>new Ut),O=p.useMemo(()=>{const y=new Dn(o);return y.texture.type=xe,y},[o]);p.useEffect(()=>()=>{O.dispose()},[O]),p.useLayoutEffect(()=>{if(s===1){const y=D.autoClear;D.autoClear=!0,$.current.update(D,z),D.autoClear=y}return er(l,L,T,O.texture,{backgroundBlurriness:m??d,backgroundIntensity:f,backgroundRotation:M,environmentIntensity:w,environmentRotation:_})},[a,z,O.texture,L,T,l,s,D]);let Y=1;return Se(()=>{if(s===1/0||Y<s){const y=D.autoClear;D.autoClear=!0,$.current.update(D,z),D.autoClear=y,Y++}}),p.createElement(p.Fragment,null,On(p.createElement(p.Fragment,null,a,p.createElement("cubeCamera",{ref:$,args:[t,n,O]}),U||N?p.createElement(Nr,{background:!0,files:U,preset:N,path:B,extensions:k}):c?p.createElement(tr,{background:!0,map:c,extensions:k}):null),z))}function Fa(a){var t,n,o,s;const c=Bt(a),l=a.map||c;p.useMemo(()=>Sr({GroundProjectedEnvImpl:ca}),[]),p.useEffect(()=>()=>{c.dispose()},[c]);const m=p.useMemo(()=>[l],[l]),d=(t=a.ground)==null?void 0:t.height,f=(n=a.ground)==null?void 0:n.radius,M=(o=(s=a.ground)==null?void 0:s.scale)!==null&&o!==void 0?o:1e3;return p.createElement(p.Fragment,null,p.createElement(tr,Ve({},a,{map:l})),p.createElement("groundProjectedEnvImpl",{args:m,scale:M,height:d,radius:f}))}function Da(a){return a.ground?p.createElement(Fa,a):a.map?p.createElement(tr,a):a.children?p.createElement(Ua,a):p.createElement(Nr,a)}const fr=p.forwardRef(({light:a,args:t,map:n,toneMapped:o=!1,color:s="white",form:c="rect",intensity:l=1,scale:m=1,target:d=[0,0,0],children:f,...M},w)=>{const _=p.useRef(null);return p.useImperativeHandle(w,()=>_.current,[]),p.useLayoutEffect(()=>{!f&&!M.material&&(It(_.current.material,{color:s}),_.current.material.color.multiplyScalar(l))},[s,l,f,M.material]),p.useLayoutEffect(()=>{M.rotation||_.current.quaternion.identity(),d&&!M.rotation&&(typeof d=="boolean"?_.current.lookAt(0,0,0):_.current.lookAt(Array.isArray(d)?new Me(...d):d))},[d,M.rotation]),m=Array.isArray(m)&&m.length===2?[m[0],m[1],1]:m,p.createElement("mesh",Ve({ref:_,scale:m},M),c==="circle"?p.createElement("ringGeometry",{args:t||[0,.5,64]}):c==="ring"?p.createElement("ringGeometry",{args:t||[.25,.5,64]}):c==="rect"||c==="plane"?p.createElement("planeGeometry",{args:t||[1,1]}):c==="box"?p.createElement("boxGeometry",{args:t||[1,1,1]}):p.createElement(c,{args:t}),f||p.createElement("meshBasicMaterial",{toneMapped:o,map:n,side:_r}),a&&p.createElement("pointLight",Ve({castShadow:!0},a)))}),Oa="https://rawcdn.githack.com/pmndrs/drei-assets/9225a9f1fbd449d9411125c2f419b843d0308c9f/cloud.png",mr=new br,Mt=new Me,Et=new Xt,pr=new Me,gr=new Xt,ct=new Me,rr=p.createContext(null),Pr=p.forwardRef(({children:a,material:t=Bn,texture:n=Oa,range:o,limit:s=200,frustumCulled:c,...l},m)=>{var d,f;const M=p.useMemo(()=>class extends t{constructor(){super();const y=parseInt(kn.replace(/\D+/g,""))>=154?"opaque_fragment":"output_fragment";this.onBeforeCompile=R=>{R.vertexShader=`attribute float cloudOpacity;
               varying float vOpacity;
              `+R.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
                 vOpacity = cloudOpacity;
                `),R.fragmentShader=`varying float vOpacity;
              `+R.fragmentShader.replace(`#include <${y}>`,`#include <${y}>
                 gl_FragColor = vec4(outgoingLight, diffuseColor.a * vOpacity);
                `)}}},[t]);Sr({CloudMaterial:M});const w=p.useRef(null),_=p.useRef([]),L=p.useMemo(()=>new Float32Array(Array.from({length:s},()=>1)),[s]),U=p.useMemo(()=>new Float32Array(Array.from({length:s},()=>[1,1,1]).flat()),[s]),B=Vn(n);let N=0,k=0,D;const T=new Xt,$=new Me(0,0,1),z=new Me;Se((y,R)=>{for(N=y.clock.elapsedTime,mr.copy(w.current.matrixWorld).invert(),y.camera.matrixWorld.decompose(pr,gr,ct),k=0;k<_.current.length;k++)D=_.current[k],D.ref.current.matrixWorld.decompose(Mt,Et,ct),Mt.add(z.copy(D.position).applyQuaternion(Et).multiply(ct)),Et.copy(gr).multiply(T.setFromAxisAngle($,D.rotation+=R*D.rotationFactor)),ct.multiplyScalar(D.volume+(1+Math.sin(N*D.density*D.speed))/2*D.growth),D.matrix.compose(Mt,Et,ct).premultiply(mr),D.dist=Mt.distanceTo(pr);for(_.current.sort((W,q)=>q.dist-W.dist),k=0;k<_.current.length;k++)D=_.current[k],L[k]=D.opacity*(D.dist<D.fade-1?D.dist/D.fade:1),w.current.setMatrixAt(k,D.matrix),w.current.setColorAt(k,D.color);w.current.geometry.attributes.cloudOpacity.needsUpdate=!0,w.current.instanceMatrix.needsUpdate=!0,w.current.instanceColor&&(w.current.instanceColor.needsUpdate=!0)}),p.useLayoutEffect(()=>{const y=Math.min(s,o!==void 0?o:s,_.current.length);w.current.count=y,Pt(w.current.instanceMatrix,{start:0,count:y*16}),w.current.instanceColor&&Pt(w.current.instanceColor,{start:0,count:y*3}),Pt(w.current.geometry.attributes.cloudOpacity,{start:0,count:y})});let O=[(d=B.image.width)!==null&&d!==void 0?d:1,(f=B.image.height)!==null&&f!==void 0?f:1];const Y=Math.max(O[0],O[1]);return O=[O[0]/Y,O[1]/Y],p.createElement("group",Ve({ref:m},l),p.createElement(rr.Provider,{value:_},a,p.createElement("instancedMesh",{matrixAutoUpdate:!1,ref:w,args:[null,null,s],frustumCulled:c},p.createElement("instancedBufferAttribute",{usage:hr,attach:"instanceColor",args:[U,3]}),p.createElement("planeGeometry",{args:[...O]},p.createElement("instancedBufferAttribute",{usage:hr,attach:"attributes-cloudOpacity",args:[L,1]})),p.createElement("cloudMaterial",{key:t.name,map:B,transparent:!0,depthWrite:!1}))))}),wr=p.forwardRef(({opacity:a=1,speed:t=0,bounds:n=[5,1,1],segments:o=20,color:s="#ffffff",fade:c=10,volume:l=6,smallestVolume:m=.25,distribute:d=null,growth:f=4,concentrate:M="inside",seed:w=Math.random(),..._},L)=>{function U(){const T=Math.sin(w++)*1e4;return T-Math.floor(T)}const B=p.useContext(rr),N=p.useRef(null),k=p.useId(),D=p.useMemo(()=>[...new Array(o)].map((T,$)=>({segments:o,bounds:new Me(1,1,1),position:new Me,uuid:k,index:$,ref:N,dist:0,matrix:new br,color:new Pe,rotation:$*(Math.PI/o)})),[o,k]);return p.useLayoutEffect(()=>{D.forEach((T,$)=>{It(T,{volume:l,color:s,speed:t,growth:f,opacity:a,fade:c,bounds:n,density:Math.max(.5,U()),rotationFactor:Math.max(.2,.5*U())*t});const z=d?.(T,$);if(z||o>1){var O;T.position.copy(T.bounds).multiply((O=z?.point)!==null&&O!==void 0?O:{x:U()*2-1,y:U()*2-1,z:U()*2-1})}const Y=Math.abs(T.position.x),y=Math.abs(T.position.y),R=Math.abs(T.position.z),W=Math.max(Y,y,R);T.length=1,Y===W&&(T.length-=Y/T.bounds.x),y===W&&(T.length-=y/T.bounds.y),R===W&&(T.length-=R/T.bounds.z),T.volume=(z?.volume!==void 0?z.volume:Math.max(Math.max(0,m),M==="random"?U():M==="inside"?T.length:1-T.length))*l})},[M,n,c,s,a,f,l,w,o,t]),p.useLayoutEffect(()=>{const T=D;return B.current=[...B.current,...T],()=>{B.current=B.current.filter($=>$.uuid!==k)}},[D]),p.useImperativeHandle(L,()=>N.current,[]),p.createElement("group",Ve({ref:N},_))}),yr=p.forwardRef((a,t)=>p.useContext(rr)?p.createElement(wr,Ve({ref:t},a)):p.createElement(Pr,null,p.createElement(wr,Ve({ref:t},a)))),Ba=new He({transparent:!0,uniforms:{uTime:new de(0),uColor1:new de(new Pe(Te.gold[400])),uColor2:new de(new Pe(Te.gold[600]))},vertexShader:`
   varying vec2 vUv;
   void main() {
     vUv = uv;
     gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
   }
   `,fragmentShader:`
   uniform float uTime;
   uniform vec3 uColor1;
   uniform vec3 uColor2;
   varying vec2 vUv;
   
   vec2 hash(vec2 p) {
     p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
     return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
   }
   
   float noise(vec2 p) {
       vec2 i = floor(p);
       vec2 f = fract(p);
       vec2 u = f * f * (3.0 - 2.0 * f);
       
       return mix(mix(dot(hash(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0)),
                     dot(hash(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
                 mix(dot(hash(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
                     dot(hash(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x), u.y);
   }
   
    // Fractional Brownian Motion for more natural clouds
    float fbm(vec2 p) {
        float value = 0.0;
        float amplitude = 0.5;
        
        // Reduce octaves from 6 to 4 for performance
        for(int i = 0; i < 8; i++) {
            value += amplitude * noise(p);
            p *= 2.0;
            amplitude *= 0.5;
        }
        return value;
    }
   
   void main() {
     vec2 uv = vUv;
     float time = uTime * 0.1;

      vec2 motion1 = vec2(time * 0.1, -time * 0.2);
      vec2 motion2 = vec2(time * 0.2, -time * 0.1);

      float c1 = fbm((vec2(uv.x * 1.0 , uv.y) + motion1) * 4.0) * 0.6;
      float c2 = fbm((vec2(uv.x * 1.0 , uv.y) + motion2) * 3.0) * 0.5;

      // Combine noise and map to a more usable range
      float density = c1 + c2; // Range ~[-1.5, 1.5]
      density = density * 0.5 + 0.5; // Remap to ~[-0.25, 1.25]

      // Shape the clouds
      float shapedDensity = smoothstep(0.3, 0.7, density);

      // Final alpha
      float alpha = shapedDensity * shapedDensity ;

      // Color and brightness
      vec3 finalColor = mix(uColor1, uColor2, c1);
      finalColor *= 5.0;

      gl_FragColor = vec4(finalColor, alpha);
   }
   `}),ka=a=>{const t=p.useRef(null);return Se(({clock:n})=>{if(Xn.get()!=="section-1")return;const s=n.getElapsedTime();if(t.current){const c=t.current.material;c.uniforms.uTime.value=s}}),H.jsxs(H.Fragment,{children:[H.jsx(ga,{...a,ref:t,args:[1200,800],position:[0,100,-100],rotation:[1.2,0,0],material:Ba}),H.jsxs(Pr,{texture:"/sandia/pictures/cloud.webp",material:Er,children:[H.jsx(yr,{speed:.2,volume:100,segments:100,bounds:[200,1,1],seed:2,scale:1.8,color:Te.gray[800],position:[0,-20,-110]}),H.jsx(yr,{speed:.2,volume:100,segments:100,bounds:[100,1,1],seed:2,scale:1.8,color:Te.gold[400],position:[0,-20,-110]})]})]})},Tt=512,ut=new He({vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uBuffer;
      uniform vec2 uMouse;
      uniform float uMouseDelta;
      uniform vec2 uResolution;
      varying vec2 vUv;
  
      void main() {
        vec2 texel = (1.0 / uResolution);
        vec2 uv = vUv;
  
        // --- Advection & Diffusion ---
        // 1. Sample Neighbors
        vec4 n = texture2D(uBuffer, uv + vec2(0.0, texel.y));
        vec4 s = texture2D(uBuffer, uv - vec2(0.0, texel.y));
        vec4 e = texture2D(uBuffer, uv + vec2(texel.x, 0.0));
        vec4 w = texture2D(uBuffer, uv - vec2(texel.x, 0.0));
  
        // 2. Diffusion
        vec4 diffusedColor = (n + s + e + w) / 4.0;
  
        // 3. Self-advection based on gradient
        vec2 gradient = vec2(e.r - w.r, n.r - s.r);
        float advectionStrength = 4.0;
        vec2 advectedUv = uv + gradient * advectionStrength * texel;
  
        // Sample previous state from advected position
        vec4 advectedColor = texture2D(uBuffer, advectedUv);
  
        // --- Combine Advection and Diffusion ---
        vec4 color = mix(advectedColor, diffusedColor, 0.05);
  
        // --- Fading (Viscosity) ---
        color *= 0.975;
  
        // --- Add new "ink" outline at mouse position ---
        float radius = 0.05 * uMouseDelta;
        float thickness = 0.085 * uMouseDelta;
  
        float dist = distance(uv, uMouse);
  
        // Create a ring by subtracting a smaller circle from a larger one.
        float outer = smoothstep(radius + thickness, radius, dist);
        float inner = smoothstep(radius, radius - thickness, dist);
        float ink = outer - inner;
  
        // Add the ring to the simulation
        color.r += pow(ink, 4.0) * uMouseDelta * 10.0; // Boosted intensity a bit
  
        gl_FragColor = clamp(color, 0.0, 1.0);
      }
    `,uniforms:{uBuffer:new de(null),uMouse:new de(new Ee(-1,-1)),uMouseDelta:new de(0),uResolution:new de(new Ee(Tt,Tt))}}),La=new He({transparent:!0,wireframe:!0,uniforms:{uColor:new de(new Pe(Te.gold[200])),uSmearMap:new de(null)},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
    `,fragmentShader:`
    uniform vec3 uColor;
    uniform sampler2D uSmearMap;
    varying vec2 vUv;

    void main() {
      vec2 uv = vUv;
      float smearEffect = texture2D(uSmearMap, uv).r;
      smearEffect = pow(smearEffect, 2.0);
      float totalEffect = smearEffect;
      vec3 finalColor = uColor * 2.0;

      gl_FragColor = vec4(finalColor, totalEffect);
    }
    `}),Na=()=>{const{meshes:{sandia_title:a,sandia_title_detailed:t}}=pt("/sandia/models/sandia-title.glb"),n=p.useRef(null),o=p.useRef(null),s=p.useRef(null),c=p.useRef(null),l=p.useRef(new Ee(99,99)),m=p.useRef(!1),d=p.useMemo(()=>new Pe(Te.gold[400]),[]),f=p.useRef({smoothed:new Ee(-1,-1),target:new Ee(-1,-1),previous:new Ee(-1,-1),delta:0}),M=Ot(),w=p.useMemo(()=>{const U=new Dt(Tt,Tt,{type:xe}),B=U.clone();return{read:U,write:B}},[]),_=p.useMemo(()=>{const U=new Ut,B=new $t(-1,1,1,-1,0,1),N=new mt(new Ft(2,2),ut);return U.add(N),{scene:U,camera:B}},[]),{camera:L}=Xe();return p.useEffect(()=>{const U=Vt.get().on("scroll",B=>{const{animatedScroll:N}=B,k=N/window.innerHeight/2;o.current&&(o.current.position.y=ge.lerp(o.current.position.y,-k,.05)),s.current&&(s.current.position.y=ge.lerp(s.current.position.y,-k,.05))});return()=>U()},[L]),Se(U=>{if(M||!s.current)return;const{pointer:B,raycaster:N,camera:k,gl:D}=U;if(B.x!==l.current.x||B.y!==l.current.y){N.setFromCamera(B,k);const T=N.intersectObject(s.current);m.current;const $=T.length>0;m.current=$,$?f.current.target.copy(T[0].uv):f.current.target.set(-1,-1),l.current.copy(B)}f.current.previous.copy(f.current.smoothed),f.current.smoothed.copy(f.current.target),f.current.delta=Math.min(1,ge.lerp(f.current.delta,f.current.target.distanceTo(f.current.previous)*20,.218));{ut.uniforms.uBuffer.value=w.read.texture,ut.uniforms.uMouse.value=f.current.smoothed,ut.uniforms.uMouseDelta.value=ge.lerp(ut.uniforms.uMouseDelta.value,f.current.delta,.01),D.setRenderTarget(w.write),D.render(_.scene,_.camera),D.setRenderTarget(null);const T=w.read;w.read=w.write,w.write=T;const $=o.current.material;$?.uniforms&&"uSmearMap"in $?.uniforms&&($.uniforms.uSmearMap.value=w.read.texture);const z=s.current.material;"uSmearMap"in z.uniforms&&(z.uniforms.uSmearMap.value=w.read.texture)}n.current&&(n.current.rotation.y=ge.lerp(n.current.rotation.y,B.x*.1,.05),n.current.rotation.x=ge.lerp(n.current.rotation.x,-B.y*.1,.05));{const T=c.current;T&&(T.position.x=ge.lerp(T.position.x,B.x,.1))}}),H.jsxs("group",{ref:n,position:[0,-.39,3.8],children:[H.jsx("mesh",{ref:o,scale:[1-.15,.9-.15,.328],geometry:a.geometry,rotation:[0,0,0],children:H.jsx("meshStandardMaterial",{fog:!1,roughness:.7,color:d,flatShading:!0})}),H.jsx("mesh",{ref:s,scale:[1-.15,.9-.15,.328],geometry:t.geometry,position:[0,0,.005],rotation:[0,0,0],children:H.jsx("primitive",{object:La,attach:"material",flatShading:!0})}),H.jsx("pointLight",{ref:c,position:[0,0,.5],intensity:3,decay:.8,distance:1.8}),H.jsxs(Da,{environmentIntensity:.8,frames:2,children:[H.jsx(fr,{intensity:8,color:"gold",rotation:[Math.PI/2,0,0],position:[0,-5,-5],scale:[10,10,1]}),H.jsx(fr,{color:d,intensity:8,rotation:[Math.PI/2,0,0],position:[-5,5,-5],scale:[10,10,1]})]})]})},Pa=()=>{const{meshes:{LandscapeFarAway:a}}=pt("/sandia/models/mountain.glb");return H.jsx("mesh",{visible:!0,geometry:a.geometry,position:[0,-5,-150],scale:[5,9,-20],rotation:[.2,Math.PI/2,0],children:H.jsx("meshStandardMaterial",{emissive:Te.gold[400],emissiveIntensity:1,wireframe:!1})})},Ha=()=>{const a=p.useRef(null),{meshes:{LandscapeEdge:t}}=pt("/sandia/models/mountain.glb"),n=p.useMemo(()=>{const o=new Ln({emissive:new Pe(Te.gold[400]),flatShading:!0,transparent:!0});return o.customProgramCacheKey=()=>"mountain-edge",o.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <uv_pars_vertex>",`#include <uv_pars_vertex>
varying vec2 vEdgeUv;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vEdgeUv = uv;`),s.fragmentShader=s.fragmentShader.replace("#include <uv_pars_fragment>",`#include <uv_pars_fragment>
varying vec2 vEdgeUv;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
      // modifier le fragment ici via vEdgeUv (UV du mesh) et gl_FragColor
      float alphaLeft = smoothstep(0.3, 0.5, 1.0 - vEdgeUv.x);
      float alphaRight = smoothstep(0.2, 0.5, vEdgeUv.x);
      float alpha = alphaLeft * alphaRight;
      gl_FragColor.a *= alpha;
`)},o},[]);return Se(({clock:o})=>{const s=o.getElapsedTime();a.current&&(a.current.material.emissiveIntensity=ge.mapLinear(Math.sin(s),-1,1,10,50))}),H.jsx("mesh",{ref:a,name:"landscape-edge",geometry:t.geometry,scale:1.001,position:[0,-1,0],rotation:[.2,Math.PI/2,0],material:n})},xr=new He({uniforms:{uTime:new de(0),uColorTop:new de(new Pe(Te.gold[400])),uBgColor:new de(new Pe(Te.gray[950]))},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform float uTime;
    uniform vec3 uColorTop;
    uniform vec3 uBgColor;
    varying vec2 vUv;

    // Hash sin-based — 1 instruction GPU vs 4+ pour value noise
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }
    // Value noise 2D — 4 hash max, pas de boucle
    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1,0)), u.x),
        mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), u.x),
        u.y
      );
    }
    // FBM — 2 octaves suffisent pour un bruit large et visible
    float fbm(vec2 p) {
      return noise(p) * 0.5 + noise(p * 2.1) * 0.25;
    }

    void main() {
      // Offset UV.x lent précalculé une seule fois
      vec2 noiseUv = vUv * 12.0 + vec2(uTime * -0.2, 0.0);
      float n = fbm(noiseUv);

      float t = fract(vUv.y - uTime * 0.12);
      float tNoisy = t + (n - 0.5) * 1.196;

      float band = smoothstep(0.0, 1.0, tNoisy) * smoothstep(1.0, 0.55, tNoisy);
      float envelope = smoothstep(0.3, 0.88, t) * smoothstep(1.0, 0.22, t);

      gl_FragColor = vec4(mix(uBgColor, uColorTop, band * envelope), 1.0);
    }
  `}),za=()=>{const{meshes:{Landscape:a}}=pt("/sandia/models/mountain.glb"),t=p.useRef(null);return Se(({clock:n})=>{xr.uniforms.uTime.value=n.getElapsedTime()}),H.jsx("mesh",{ref:t,name:"landscape",geometry:a.geometry,position:[0,-1,0],rotation:[.2,Math.PI/2,0],material:xr})},At=1024,dt=new He({vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D uBuffer;
    uniform vec2 uMouse;
    uniform float uMouseDelta;
    uniform vec2 uResolution;

    varying vec2 vUv;

    void main() {
      vec2 texel = (1.0 / uResolution);
      vec2 uv = vUv;

      // --- Advection & Diffusion ---
      // 1. Sample Neighbors
      vec4 n = texture2D(uBuffer, uv + vec2(0.0, texel.y));
      vec4 s = texture2D(uBuffer, uv - vec2(0.0, texel.y));
      vec4 e = texture2D(uBuffer, uv + vec2(texel.x, 0.0));
      vec4 w = texture2D(uBuffer, uv - vec2(texel.x, 0.0));

      // 2. Diffusion
      vec4 diffusedColor = (n + s + e + w) / 4.0;

      // 3. Self-advection based on gradient
      vec2 gradient = vec2(e.r - w.r, n.r - s.r);
      float advectionStrength = 4.0;
      vec2 advectedUv = uv + gradient * advectionStrength * texel;

      // Sample previous state from advected position
      vec4 advectedColor = texture2D(uBuffer, advectedUv);

      // --- Combine Advection and Diffusion ---
      vec4 color = mix(advectedColor, diffusedColor, 0.05);

      // --- Fading (Viscosity) ---
      color *= 0.975;

      // --- Add new "ink" outline at mouse position ---
      float radius = 0.05 * uMouseDelta;
      float thickness = 0.085 * uMouseDelta;

      float dist = distance(uv, uMouse);

      // Create a ring by subtracting a smaller circle from a larger one.
      float outer = smoothstep(radius + thickness, radius, dist);
      float inner = smoothstep(radius, radius - thickness, dist);
      float ink = outer - inner;

      // Add the ring to the simulation
      color.r += pow(ink, 4.0) * uMouseDelta * 10.0; // Boosted intensity a bit

      float alphaLeft = smoothstep(0.2, 0.5, 1.0 - uv.x);
      float alphaRight = smoothstep(0.2, 0.5, uv.x);
      float alpha = alphaLeft * alphaRight;

      gl_FragColor = clamp(color, 0.0, alpha);
    }
  `,uniforms:{uBuffer:new de(null),uMouse:new de(new Ee(-1,-1)),uMouseDelta:new de(0),uResolution:new de(new Ee(At,At))}}),Ga=new He({transparent:!0,wireframe:!0,uniforms:{uColor1:new de(new Pe(Te.gold[400])),uSmearMap:new de(null)},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
    `,fragmentShader:`
    uniform vec3 uColor1;
    uniform sampler2D uSmearMap;
    varying vec2 vUv;

    void main() {
      vec2 uv = vUv;
      float smearEffect = texture2D(uSmearMap, uv).r;
      smearEffect = pow(smearEffect, 4.0);
      float totalEffect = smearEffect;
      vec3 finalColor = uColor1 * 6.0;

      gl_FragColor = vec4(finalColor, totalEffect);
    }
    `}),Za=()=>{const{meshes:{LandscapeDetailed:a}}=pt("/sandia/models/mountain.glb"),t=p.useRef(null),n=p.useRef(!1),o=p.useRef(new Ee(99,99)),{camera:s,gl:c}=Xe(),l=p.useMemo(()=>{const f=new Dt(At,At,{type:xe}),M=f.clone();return{read:f,write:M}},[]),m=p.useMemo(()=>{const f=new Ut,M=new $t(-1,1,1,-1,0,1),w=new mt(new Ft(2,2),dt);return f.add(w),{scene:f,camera:M}},[]),d=p.useRef({smoothed:new Ee(-1,-1),target:new Ee(-1,-1),previous:new Ee(-1,-1),delta:0});return p.useEffect(()=>{t.current&&(t.current.material.uniforms.uSmearMap.value=l.read.texture)},[l.read.texture]),Se(f=>{const{pointer:M,raycaster:w}=f;if(t.current){if(M.x!==o.current.x||M.y!==o.current.y){w.setFromCamera(M,s);const U=w.intersectObject(t.current);n.current;const B=U.length>0;n.current=B,B?d.current.target.copy(U[0].uv):d.current.target.set(-1,-1),o.current.copy(M)}d.current.previous.copy(d.current.smoothed),d.current.smoothed.copy(d.current.target),d.current.delta=Math.min(1,ge.lerp(d.current.delta,d.current.smoothed.distanceTo(d.current.previous)*30,.4185)),dt.uniforms.uBuffer.value=l.read.texture,dt.uniforms.uMouse.value=d.current.smoothed,dt.uniforms.uMouseDelta.value=ge.lerp(dt.uniforms.uMouseDelta.value,d.current.delta,.01),c.setRenderTarget(l.write),c.render(m.scene,m.camera),c.setRenderTarget(null);const _=l.read;l.read=l.write,l.write=_;const L=t.current.material;L.uniforms.uSmearMap.value=l.read.texture}}),H.jsx("mesh",{ref:t,geometry:a.geometry,scale:1,position:[0,-1,.01],rotation:[.2,Math.PI/2,0],material:Ga})},Wa=()=>{const a=p.useRef(null),{camera:t}=Xe(),n=Ot(),o=p.useRef(0),s=p.useRef(0),c=p.useRef(!1),l=p.useRef(!1),m=()=>{setTimeout(()=>{c.current=!0,setTimeout(()=>{l.current=!0},3e3)},1e3)};return p.useEffect(()=>{a.current&&(sessionStorage.getItem("sandia_preloaded")||(a.current.rotation.y=.4,a.current.position.z=-130));const d=a.current?.position.y??0;s.current=d,window.__heroReady?m():window.addEventListener("hero:ready",m,{once:!0});const f=Vt.get().on("scroll",M=>{const{animatedScroll:w}=M;o.current=w*.001,s.current=d-w*.03});return()=>{f(),window.removeEventListener("hero:ready",m)}},[t]),Se(()=>{if(!a.current)return;const d=l.current?.6:.015;c.current&&(a.current.rotation.y=ge.lerp(a.current.rotation.y,o.current,d),a.current.position.z=ge.lerp(a.current.position.z,-110,d))}),H.jsxs(H.Fragment,{children:[H.jsxs("group",{visible:!0,ref:a,name:"mountain",position:[-4.65,14,-110],rotation:[0,0,0],scale:[n?30:40,24,28],children:[!n&&H.jsx(Za,{}),H.jsx(za,{}),H.jsx(Ha,{})]}),!n&&H.jsx(Pa,{})]})},ja=new Nn,St=new Ee,$a=p.forwardRef((a,t)=>{const n=Ot(),o=p.useRef(null);class s extends Hn{constructor(){super("CustomEffect",`
        precision highp float;
        uniform float uTime;
        uniform sampler2D uTexture;
        uniform sampler2D uBrushTexture;
        void mainUv(inout vec2 uv) {
          float brush = texture2D(uBrushTexture, uv).b;
          uv += brush * 0.0215;
        }
        void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
          float brush = texture2D(uBrushTexture, uv).g * 0.45;
          vec3 diffuse = texture2D(uTexture, uv + brush).rgb;
          vec3 color = mix(inputColor.rgb, diffuse, brush);
          outputColor = vec4(color, 1.0);
          #include <colorspace_fragment>
        }
      `,{uniforms:new Map([["uTime",new de(0)],["uTexture",new de(null)],["uBrushTexture",new de(null)]])})}update(f,M,w){this.uniforms.get("uTexture").value=M.texture,this.uniforms.get("uBrushTexture").value=o.current,this.uniforms.get("uTime").value=ja.getElapsedTime()}}const c=p.useMemo(()=>new s,[]),[l,m]=ma({size:256/6,maxAge:800,blend:"screen",radius:.095,intensity:.135,minForce:0,interpolate:.5,smoothing:.05});return Se(({gl:d,pointer:f})=>{n||(St.x=(f.x+1)/2,St.y=(f.y+1)/2,m({uv:{x:St.x,y:St.y}}),o.current=l)}),n?null:H.jsx("primitive",{ref:t,object:c,dispose:null})}),Hr=85,Wt=95;let jt=!1;const Xa=a=>1-Math.pow(1-a,3),Va=()=>{const a=p.useRef(!1);return Se(()=>{a.current||(a.current=!0,window.dispatchEvent(new CustomEvent("hero:ready")))}),null},Ya=()=>{const a=p.useRef(null),t={near:300,far:50},n=p.useRef(0),o=p.useRef(!1),s=Ot();return p.useEffect(()=>{const c=Vt.get().on("scroll",l=>{const{animatedScroll:m}=l;a.current&&(a.current.far=t.far+m*.1)});return window.__sandiaPreloaderShown&&!jt&&window.addEventListener("preloader:hiding",()=>{o.current=!0},{once:!0}),()=>c()},[]),Se(({camera:c},l)=>{if(o.current&&n.current<1){n.current=Math.min(1,n.current+l*.55);const m=c;m.fov=Wt+(Hr-Wt)*Xa(n.current),m.updateProjectionMatrix(),n.current>=1&&(jt=!0)}}),Se(({pointer:c,camera:l})=>{s?l.position.z=6:(l.rotation.x=ge.lerp(l.rotation.x,c.y*.048,.025),l.rotation.y=ge.lerp(l.rotation.y,c.x*.048,.026),l.rotation.z=ge.lerp(l.rotation.z,c.x*.028,.026),l.position.z=ge.lerp(l.position.z,5,.05))}),H.jsxs(H.Fragment,{children:[H.jsx("fog",{ref:a,attach:"fog",args:[Te.gray[950],t.near,t.far]}),H.jsx(ka,{visible:!0}),H.jsx(Na,{}),H.jsx(Wa,{}),H.jsx(Va,{})]})},ai=()=>{const[a,t]=p.useState(0);return p.useEffect(()=>{let n=window.innerWidth;const o=()=>{window.innerWidth!==n&&(n=window.innerWidth,t(s=>s+1))};return window.addEventListener("resize",o),()=>window.removeEventListener("resize",o)},[]),H.jsx(H.Fragment,{children:H.jsxs(Pn,{camera:{near:.01,far:1e3,fov:window.__sandiaPreloaderShown&&!jt?Wt:Hr},dpr:[1,1.5],gl:{alpha:!0,antialias:!1},className:"mask-b-from-50% mask-b-to-90% w-screen!",children:[H.jsx(Ya,{}),H.jsxs(zn,{enabled:!0,enableNormalPass:!1,children:[H.jsx($a,{}),H.jsx(Gn,{brightness:-.05,contrast:-.13}),H.jsx(Zn,{luminanceThreshold:.55,luminanceSmoothing:.5,intensity:1.2,mipmapBlur:!0}),H.jsx(Wn,{eskil:!1,offset:.05,darkness:1.2}),H.jsx(jn,{blendFunction:$n.NORMAL,offset:[8e-4,8e-4]})]})]},a)})};export{ai as CanvasHero};
