import{O as i,X as l,g as u,i as m,f as p}from"./animation.Cs0pZIuO.js";/**
 * Anime.js - utils - ESM
 * @version v4.3.6
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */const f=(s=i)=>new l({duration:1*u.timeScale,onComplete:s},null,0).resume(),g=s=>{let e;return(...c)=>{let a,t,n,o;e&&(a=e.currentIteration,t=e.iterationProgress,n=e.reversed,o=e._alternate,e.revert());const r=s(...c);return r&&!m(r)&&r.revert&&(e=r),p(t)||(e.currentIteration=a,e.iterationProgress=(o&&a%2?!n:n)?1-t:t),r||i}};export{g as k,f as s};
