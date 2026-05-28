import{j as o}from"./jsx-runtime.D_zvdyIk.js";import{r as l}from"./index._U7a4pEc.js";import{S as w,Y as P,aZ as M,_ as b,Z as h,T as D,w as S,a1 as C,r as j,u as R,P as E}from"./react-three-fiber.esm.BO2xyIe8.js";import{u as T}from"./useIsMobile.j-91WlEE.js";import{u as y}from"./Texture.DSI66HAp.js";import"./index.DxIDgsBc.js";function z(e,t,p,v){var s;return s=class extends w{constructor(n){super({vertexShader:t,fragmentShader:p,...n});for(const a in e)this.uniforms[a]=new P(e[a]),Object.defineProperty(this,a,{get(){return this.uniforms[a].value},set(m){this.uniforms[a].value=m}});this.uniforms=M.clone(this.uniforms)}},s.key=b.generateUUID(),s}const I=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,O=`
  uniform sampler2D uDiffuse;
  uniform sampler2D uDepth;
  uniform vec2      uMouse;
  uniform float     uPlaneAspect;
  uniform float     uDiffuseAspect;
  uniform float     uDepthAspect;
  uniform float     uStrength;
  uniform float     uPolyStrength;
  varying vec2      vUv;

  vec2 coverUv(vec2 uv, float planeAspect, float texAspect) {
    vec2 st = uv - 0.5;
    if (planeAspect > texAspect) {
      st.y *= texAspect / planeAspect;
    } else {
      st.x *= planeAspect / texAspect;
    }
    return st + 0.5;
  }

  void main() {
    // Offset souris centré : -0.5 → 0.5 (zéro au centre de l'écran)
    vec2 mouseOffset = uMouse - 0.5;

    vec2  uvDepth    = coverUv(vUv, uPlaneAspect, uDepthAspect);
    float depthPx    = texture2D(uDepth, uvDepth).r;
    float depthCurve = pow(depthPx, 0.345);

    // Déplacement global (parallax existant)
    vec2 displacement = mouseOffset * depthCurve * uStrength;

    // ─── Polygon facet displacement ───────────────────────────────────────────
    // Chaque cellule de la grille a un déplacement UV uniforme :
    // tous les fragments d'une même cellule bougent pareil → contours visibles = polygones

    float cellScale  = 6.0;
    // Grille en losange : rotation 45° dans l'espace écran (corrigé aspect)
    // (a, b) = (x*aspect + y, x*aspect - y) → carrés → losanges en espace UV
    vec2 pDiamond = vec2(
      vUv.x * uPlaneAspect + vUv.y,
      vUv.x * uPlaneAspect - vUv.y
    ) * cellScale;

    // Division du losange en 2 triangles selon la diagonale fract.x + fract.y = 1
    vec2  fD       = fract(pDiamond);
    vec2  cellId   = floor(pDiamond);
    vec2  triOff   = (fD.x + fD.y > 1.0) ? vec2(2.0/3.0, 2.0/3.0) : vec2(1.0/3.0, 1.0/3.0);

    // Centroïde du triangle en espace losange → retour en espace UV
    vec2 cD         = (cellId + triOff) / cellScale;
    vec2 cellCenter = vec2(
      (cD.x + cD.y) * 0.5 / uPlaneAspect,
      (cD.x - cD.y) * 0.5
    );

    // Distance cell center → souris (corrigée pour l'aspect)
    vec2  cellToMouse = uMouse - cellCenter;
    float cellDist    = length(vec2(cellToMouse.x * uPlaneAspect, cellToMouse.y));

    // Zone de la souris — masque en anneau progressif
    float radius    = 0.6;
    float proximity = 1.0 - smoothstep(0.2, radius, cellDist);
    proximity = pow(proximity, 1.8);
    proximity *= smoothstep(0.35, 1.0, vUv.x); // Plus fort sur les côtés (vUv.x) et atténuation globale (pow)

    // Profondeur lue au centre de la cellule (uniform par cell)
    vec2  cellUvDepth = coverUv(cellCenter, uPlaneAspect, uDepthAspect);
    float cellDepth   = texture2D(uDepth, cellUvDepth).r * 0.2;

    // Chaque cellule est déplacée vers la souris, modulée par la profondeur
    vec2 polyDisp = cellToMouse * proximity * cellDepth * uPolyStrength * 16.0;

    // UV finale : parallax global + déplacement polygonal
    vec2 uvDiffuse = coverUv(vUv - displacement - polyDisp, uPlaneAspect, uDiffuseAspect);
    vec3 color = texture2D(uDiffuse, uvDiffuse).rgb;
    color = mix(color, color * vec3(0.3, 0.3, 0.3), vUv.x - proximity); // Éclaircissement dans les zones profondes

    gl_FragColor = vec4(color, 1.0);
  }
`,A=z({uDiffuse:new D,uDepth:new D,uMouse:new h(.5,.5),uPlaneAspect:1,uDiffuseAspect:1,uDepthAspect:1,uStrength:.015,uPolyStrength:.5},I,O);S({ContactMaterial:A});const V=()=>{const e=l.useRef(null),t=l.useRef(null),{size:p,gl:v}=j(),s=y("/sandia/pictures/sandia-section-contact-diffusemap.webp"),n=y("/sandia/pictures/sandia-section-contact-depthmap.webp"),a=s.image?s.image.width/s.image.height:1,m=n.image?n.image.width/n.image.height:1,d=l.useRef(new h(.5,.5)),g=l.useRef(new h(.5,.5)),U=.04;return l.useEffect(()=>{const r=v.domElement,i=u=>{const c=r.getBoundingClientRect();d.current.set((u.clientX-c.left)/c.width,1-(u.clientY-c.top)/c.height)};return r.addEventListener("mousemove",i),()=>r.removeEventListener("mousemove",i)},[v]),R(({size:r})=>{if(!e.current||!t.current)return;const{width:i,height:u}=r,c=t.current.parameters;if(c.width!==i||c.height!==u){t.current.dispose();const x=new E(i,u);t.current.copy(x),x.dispose()}g.current.lerp(d.current,U);const f=e.current.uniforms;f.uMouse.value.copy(g.current),f.uPlaneAspect.value=r.width/r.height,f.uDiffuseAspect.value=a,f.uDepthAspect.value=m}),o.jsxs("mesh",{children:[o.jsx("planeGeometry",{ref:t,args:[p.width,p.height]}),o.jsx("contactMaterial",{ref:e,uDiffuse:s,uDepth:n},A.key)]})},k=()=>o.jsx(l.Suspense,{fallback:null,children:o.jsx(V,{})}),Z=e=>T()?o.jsx("img",{src:"/sandia/pictures/sandia-section-contact@mobile.webp",alt:"Contact background",className:e.className,style:{position:"absolute",inset:0,zIndex:0,width:"100%",height:"100%",objectFit:"cover"}}):o.jsx(C,{orthographic:!0,camera:{zoom:1,position:[0,0,100],near:.1,far:1e3},gl:{alpha:!1,antialias:!1},dpr:[1,1.5],style:{position:"absolute",inset:0,zIndex:0,width:"100%",height:"100%"},className:e.className,children:o.jsx(k,{})});export{Z as CanvasContact};
