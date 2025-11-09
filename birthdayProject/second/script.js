const SMALL_COUNT = 1000;
const BIG_COUNT   = 400;
const DISC_COUNT  = 100;
const PARTICLE_AREA = 1600;
const wrap = document.getElementById('canvas-wrap');
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.setClearColor(0x000000, 1);
wrap.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 5000);
camera.position.z = 600;
function createParticleTexture(size = 256){
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d');
  const cx = size/2, cy = size/2;
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, size/2);
  grad.addColorStop(0, 'rgba(255,255,200,1)');
  grad.addColorStop(0.2, 'rgba(255,230,150,0.95)');
  grad.addColorStop(0.4, 'rgba(255,210,80,0.7)');
  grad.addColorStop(1, 'rgba(255,190,50,0)');
  ctx.fillStyle = grad; ctx.fillRect(0,0,size,size);
  return new THREE.CanvasTexture(c);
}
const particleTex = createParticleTexture(256);
particleTex.premultiplyAlpha = true;
function makePoints(count, sizeRange, speedRange, scaleBias=1){
  const geom = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const speeds = new Float32Array(count * 3);
  for(let i=0;i<count;i++){
    const x = (Math.random() - 0.5) * PARTICLE_AREA;
    const y = (Math.random() - 0.5) * (PARTICLE_AREA * 0.7);
    const z = (Math.random() - 0.5) * (PARTICLE_AREA * 0.6);
    pos[i*3] = x; pos[i*3+1] = y; pos[i*3+2] = z;
    const s = THREE.MathUtils.lerp(sizeRange[0], sizeRange[1], Math.random()) * scaleBias;
    sizes[i] = s;
    speeds[i*3+5] = (Math.random() - 0.9) * THREE.MathUtils.lerp(speedRange[0], speedRange[1], Math.random());
    speeds[i*3+1] = (Math.random() - 0.5) * THREE.MathUtils.lerp(speedRange[0], speedRange[1], Math.random());
    speeds[i*3+2] = (Math.random() - 0.5) * THREE.MathUtils.lerp(speedRange[0], speedRange[1], Math.random());
  }
  geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geom.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geom.userData = { speeds };
  const mat = new THREE.PointsMaterial({
    size: 15.0, // bigger particles
    sizeAttenuation: true,
    map: particleTex,
    transparent: true,
    opacity: 1.5,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    color: new THREE.Color(0, 1, 1) // golden color
  });
  const points = new THREE.Points(geom, mat);
  points.frustumCulled = false;
  points.userData = { speeds };
  return points;
}
// Medium sized particles (bigger now)
const smalls = makePoints(SMALL_COUNT, [30, 60], [0.02, 0.6], 1.5);
scene.add(smalls);
// Big glowing particles (even bigger)
const bigs = makePoints(BIG_COUNT, [80, 160], [0.002, 0.12], 2.5);
scene.add(bigs);
// Disc-shaped extra large particles (more 3D depth)
const discs = makePoints(DISC_COUNT, [200, 300], [0.0003, 0.01], 3.0);
discs.material.opacity = 0.5;
discs.material.color = new THREE.Color(1.0, 0.85, 0.3);
scene.add(discs);
const clouds = [smalls, bigs, discs];
let mouse = { x: 0, y: 0 };
let target = { x: 0, y: 0 };
window.addEventListener('mousemove', (e) => {
  const nx = (e.clientX / window.innerWidth) * 2 - 1;
  const ny = - (e.clientY / window.innerHeight) * 2 + 1;
  mouse.x = nx; mouse.y = ny;
});
window.addEventListener('touchmove', (e) => {
  if(e.touches && e.touches[0]){
    const t = e.touches[0];
    const nx = (t.clientX / window.innerWidth) * 2 - 1;
    const ny = - (t.clientY / window.innerHeight) * 2 + 1;
    mouse.x = nx; mouse.y = ny;
  }
}, { passive: true });
const clock = new THREE.Clock();
function animate(){
  const t = clock.elapsedTime;
  target.x += (mouse.x - target.x) * 0.06;
  target.y += (mouse.y - target.y) * 0.06;
  camera.position.x = target.x * 150;
  camera.position.y = target.y * 80;
  camera.lookAt(0,0,0);
  clouds.forEach((points, layerIdx) =>{
    const pos = points.geometry.attributes.position.array;
    const sizes = points.geometry.attributes.aSize.array;
    const speeds = points.userData.speeds;
    const len = pos.length/3;
    for(let i=0;i<len;i++){
      pos[i*3] += speeds[i*3] * (1 + layerIdx*0.25);
      pos[i*3+1] += speeds[i*3+1] * (1 + layerIdx*0.25);
      pos[i*3+2] += speeds[i*3+2] * (1 + layerIdx*0.25);
      const r = Math.sqrt(pos[i*3]*pos[i*3] + pos[i*3+1]*pos[i*3+1] + pos[i*3+2]*pos[i*3+2]);
      if(r > PARTICLE_AREA*0.9){
        pos[i*3] *= -0.92;
        pos[i*3+1] *= -0.92;
        pos[i*3+2] *= -0.92;
      }
    }
    points.geometry.attributes.position.needsUpdate = true;
    points.geometry.attributes.aSize.needsUpdate = true;
    const depthFactor = 1 + layerIdx * 0.35;
    points.position.x += (target.x * 250 - points.position.x) * 0.04 * depthFactor;
    points.position.y += (target.y * -150 - points.position.y) * 0.04 * depthFactor;
  });
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();
window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});


// gerlry drag controle/////////////

const gallery = document.getElementById("gallery");
let startX, startY, rotateX = -10, rotateY = 0;
function onMouseMove(e) {
  let deltaX = e.clientX - startX;
  let deltaY = e.clientY - startY;
  startX = e.clientX;
  startY = e.clientY;
  rotateY += deltaX * 0.4;
  rotateX -= deltaY * 0.4;
  gallery.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
}
gallery.addEventListener("mousedown", (e) => {
  startX = e.clientX;
  startY = e.clientY;
  document.addEventListener("mousemove", onMouseMove);
});
document.addEventListener("mouseup", () => {
  document.removeEventListener("mousemove", onMouseMove);
});
