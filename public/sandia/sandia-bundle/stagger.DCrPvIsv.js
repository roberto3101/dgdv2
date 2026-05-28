import{f as c,h as v,j as W,k as G,l as H,n as J,o as K,q as Q,r as Z,i as tt,t as st,u as X,v as Y,e as et,x as nt,y as ot,z as rt,A as N,B as at,C as ct,D as it}from"./animation.Cs0pZIuO.js";/**
 * Anime.js - timeline - ESM
 * @version v4.3.6
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */const ft=(n,t)=>{if(H(t,"<")){const s=t[1]==="<",e=n._tail,o=e?e._offset+e._delay:0;return s?o:o+e.duration}},lt=(n,t)=>{let s=n.iterationDuration;if(s===K&&(s=0),c(t))return s;if(v(+t))return+t;const e=t,o=n?n.labels:null,f=!J(o),i=ft(n,e),l=!c(i),S=W.exec(e);if(S){const u=S[0],a=e.split(u),g=f&&a[0]?o[a[0]]:s,p=l?i:f?g:s,R=+a[1];return G(p,R,u[0])}else return l?i:f?c(o[e])?s:o[e]:s};/**
 * Anime.js - utils - ESM
 * @version v4.3.6
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */const ut=(n=0,t=1,s=0)=>{const e=10**s;return Math.floor((Math.random()*(t-n+1/e)+n)*e)/e},gt=n=>{let t=n.length,s,e;for(;t;)e=ut(0,--t),s=n[t],n[t]=n[e],n[e]=s;return n};/**
 * Anime.js - utils - ESM
 * @version v4.3.6
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */const xt=(n,t={})=>{let s=[],e=0;const o=t.from,f=t.reversed,i=t.ease,l=!c(i),u=l&&!c(i.ease)?i.ease:l?Q(i):null,a=t.grid,g=t.axis,p=t.total,R=c(o)||o===0||o==="first",A=o==="center",_=o==="last",q=o==="random",d=rt(n),m=t.use,E=d?N(n[0]):N(n),F=d?N(n[1]):0,C=ot.exec((d?n[1]:n)+ct),I=t.start||0+(d?E:0);let h=R?0:v(o)?o:0;return($,L,j,T)=>{const[M]=Z($),O=c(p)?j:p,b=c(m)?!1:tt(m)?m(M,L,O):st(M,m),k=v(b)||at(b)&&v(+b)?+b:L;if(A&&(h=(O-1)/2),_&&(h=O-1),!s.length){for(let r=0;r<O;r++){if(!a)s.push(X(h-r));else{const z=A?(a[0]-1)/2:h%a[0],B=A?(a[1]-1)/2:Y(h/a[0]),P=r%a[0],U=Y(r/a[0]),V=z-P,y=B-U;let D=et(V*V+y*y);g==="x"&&(D=-V),g==="y"&&(D=-y),s.push(D)}e=it(...s)}u&&(s=s.map(r=>u(r/e)*e)),f&&(s=s.map(r=>g?r<0?r*-1:-r:X(e-r))),q&&(s=gt(s))}const w=d?(F-E)/e:E;let x=(T?lt(T,c(t.start)?T.iterationDuration:I):I)+(w*nt(s[k],2)||0);return t.modifier&&(x=t.modifier(x)),C&&(x=`${x}${C[2]}`),x}};export{xt as s};
