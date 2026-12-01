import * as THREE from 'three';
const done=()=>document.documentElement.classList.remove('anim');
document.querySelector('.logos svg:last-child').addEventListener('animationend',done,{once:true});
setTimeout(done,2600);
const container=document.querySelector('.stage-shader');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const vertexShader="\r\n      void main() {\r\n        gl_Position = vec4( position, 1.0 );\r\n      }\r\n    ";
const homeShader="\r\n      #define TWO_PI 6.2831853072\r\n      #define PI 3.14159265359\r\n\r\n      precision highp float;\r\n      uniform vec2 resolution;\r\n      uniform float time;\r\n        \r\n      float random (in float x) {\r\n          return fract(sin(x)*1e4);\r\n      }\r\n      float random (vec2 st) {\r\n          return fract(sin(dot(st.xy,\r\n                               vec2(12.9898,78.233)))*\r\n              43758.5453123);\r\n      }\r\n      \r\n      varying vec2 vUv;\r\n\r\n      void main(void) {\r\n        vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);\r\n        \r\n        vec2 fMosaicScal = vec2(4.0, 2.0);\r\n        vec2 vScreenSize = vec2(256,256);\r\n        uv.x = floor(uv.x * vScreenSize.x / fMosaicScal.x) / (vScreenSize.x / fMosaicScal.x);\r\n        uv.y = floor(uv.y * vScreenSize.y / fMosaicScal.y) / (vScreenSize.y / fMosaicScal.y);       \r\n          \r\n        float t = time*0.06+random(uv.x)*0.4;\r\n        float lineWidth = 0.0008;\r\n\r\n        vec3 color = vec3(0.0);\r\n        for(int j = 0; j < 3; j++){\r\n          for(int i=0; i < 5; i++){\r\n            color[j] += lineWidth*float(i*i) / abs(fract(t - 0.01*float(j)+float(i)*0.01)*1.0 - length(uv));        \r\n          }\r\n        }\r\n\r\n        gl_FragColor = vec4(color[2],color[1],color[0],1.0);\r\n      }\r\n    ";
const featuresShader="\r\n      #define TWO_PI 6.2831853072\r\n      #define PI 3.14159265359\r\n\r\n      precision highp float;\r\n      uniform vec2 resolution;\r\n      uniform float time;\r\n\r\n      void main(void) {\r\n        vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);\r\n        float t = time*0.05;\r\n        float lineWidth = 0.002;\r\n\r\n        vec3 color = vec3(0.0);\r\n        for(int j = 0; j < 3; j++){\r\n          for(int i=0; i < 5; i++){\r\n            color[j] += lineWidth*float(i*i) / abs(fract(t - 0.01*float(j)+float(i)*0.01)*5.0 - length(uv) + mod(uv.x+uv.y, 0.2));\r\n          }\r\n        }\r\n        \r\n        vec3 base = vec3(0.105, 0.175, 0.255);\n        vec3 rays = vec3(color[0],color[1],color[2]);\n        gl_FragColor = vec4(base + rays * (1.0 - base), 1.0);\r\n      }\r\n    ";
const pricingShader="precision highp float;\nuniform vec2 resolution;\nuniform float time;\n\nvoid main() {\n  vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);\n  float t = time * 0.075;\n  vec3 light = vec3(0.0);\n  for (int i = 0; i < 7; i++) {\n    float f = float(i);\n    float wave = -0.92 + f * 0.145\n      + 0.26 * sin(uv.x * 1.1 + t + f * 0.18)\n      + 0.16 * uv.x * uv.x\n      + 0.045 * sin(uv.x * 3.1 - t * 0.7 + f * 0.3);\n    float d = uv.y - wave;\n    float envelope = 0.62 + 0.38 * sin(uv.x * 0.75 + f * 0.7 + t * 0.4);\n    vec3 spectral = vec3(\n      exp(-abs(d - 0.018) * 55.0),\n      exp(-abs(d) * 63.0),\n      exp(-abs(d + 0.026) * 48.0)\n    );\n    vec3 glowColor = mix(vec3(0.16, 0.38, 0.85), vec3(0.88, 0.40, 0.16),\n      0.5 + 0.5 * sin(uv.x * 1.5 + f * 0.7 + t * 0.35));\n    float glow = exp(-abs(d) * 8.0);\n    float core = exp(-d * d * 7200.0);\n    light += (spectral * 0.68 + glowColor * glow * 0.25 + core * 0.19) * envelope;\n  }\n  // Preserve darker space behind the plans, with light pooling around their edges.\n  float calmCenter = 1.0 - 0.52 * exp(-dot(uv * vec2(0.75, 1.05), uv * vec2(0.75, 1.05)) * 1.7);\n  light *= calmCenter;\n  light = 1.0 - exp(-light * 1.35);\n  float vignette = 1.0 - 0.25 * smoothstep(0.7, 2.5, length(uv));\n  vec3 base = vec3(0.18, 0.125, 0.23);\n  gl_FragColor = vec4(base + light * vignette * (1.0 - base), 1.0);\n}\r\n";
const shaderFor=view=>view==="pricing"?pricingShader:view==="features"?featuresShader:homeShader;
const fragmentShader=shaderFor(location.hash.slice(1));
const camera=new THREE.Camera();camera.position.z=1;
const scene=new THREE.Scene();
const geometry=new THREE.PlaneGeometry(2,2);
const uniforms={time:{type:'f',value:1.0},resolution:{type:'v2',value:new THREE.Vector2()}};
const material=new THREE.ShaderMaterial({uniforms,vertexShader,fragmentShader});
scene.add(new THREE.Mesh(geometry,material));
let renderer;
try{renderer=new THREE.WebGLRenderer({antialias:true});}catch(error){console.warn('WebGL unavailable',error.message);}
function selectBackground(view){
 material.fragmentShader=shaderFor(view);material.needsUpdate=true;uniforms.time.value=1;
 if(renderer)renderer.render(scene,camera);
}
if(renderer){
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);
let animationId=0,disposed=false,lost=false;
function onWindowResize(){
 if(disposed||lost)return;
 renderer.setPixelRatio(window.devicePixelRatio);
 renderer.setSize(container.clientWidth,container.clientHeight);
 uniforms.resolution.value.set(renderer.domElement.width,renderer.domElement.height);
 renderer.render(scene,camera);
}
function animate(){
 if(disposed||lost||document.hidden||reduced.matches){animationId=0;return;}
 animationId=requestAnimationFrame(animate);
 uniforms.time.value+=0.05;
 renderer.render(scene,camera);
}
function sync(){
 cancelAnimationFrame(animationId);animationId=0;
 if(disposed||lost)return;
 if(reduced.matches){uniforms.time.value=1;renderer.render(scene,camera);}
 else if(!document.hidden)animate();
}
onWindowResize();sync();
window.addEventListener('resize',onWindowResize);
document.addEventListener('visibilitychange',sync);
reduced.addEventListener('change',sync);
renderer.domElement.addEventListener('webglcontextlost',()=>{lost=true;cancelAnimationFrame(animationId);});
renderer.domElement.addEventListener('webglcontextrestored',()=>{lost=false;onWindowResize();sync();});
window.addEventListener('pagehide',event=>{
 cancelAnimationFrame(animationId);
 if(event.persisted)return;
 disposed=true;window.removeEventListener('resize',onWindowResize);document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',sync);
 renderer.dispose();geometry.dispose();material.dispose();
});
window.addEventListener('pageshow',event=>{if(event.persisted)sync();});
}
const frameElement=document.querySelector('.frame');
const homeView=document.querySelector('.hero');
const featuresView=document.querySelector('#features-view');
const pricingView=document.querySelector('#pricing-view');
const proof=document.querySelector('.proof');
function routeView(){
 const view=location.hash==='#pricing'?'pricing':location.hash==='#features'?'features':'home';
 homeView.hidden=view!=='home';proof.hidden=view!=='home';featuresView.hidden=view!=='features';pricingView.hidden=view!=='pricing';
 frameElement.classList.toggle('is-features',view!=='home');
 document.querySelector('#menu').checked=false;
 document.querySelectorAll('.links a,.sheet a').forEach(link=>{if(link.getAttribute('href')==='#'+view)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});
 selectBackground(view);
 const current=view==='features'?featuresView:view==='pricing'?pricingView:null;
 if(current){current.scrollTop=0;current.classList.remove('arrive');void current.offsetWidth;current.classList.add('arrive');}
}
window.addEventListener('hashchange',routeView);
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&location.hash!=='#home')location.hash='home';});
routeView();

